import type { Action, Emotion, GestureName, PropKind, RoleSlot, Story } from "../engine/types";
import { STORY_BY_KEY } from "../engine/stories";
import { alignItems, voiceSlice, mouthSlice } from "./sync";
import type { AudioCues } from "../engine/timeline";
import { SCENES } from "../engine/scenes";
import data from "./data/paras.json";

export const FPS = 30;
export const TOTAL_SEC: number = data.total;
const PARAS = data.paras as { t: string; s: number; e: number; segs: [number, number][] }[];

// ─────────────────────────── authoring helpers ───────────────────────────
type Item = { para: number; w: number; skip?: boolean };
type Opt = { emo?: Emotion; emo2?: Emotion; mix?: number; g?: GestureName; pointAt?: string };
const SENT = /[^।?!…]+[।?!…]*/g;
const VERB = /(কইলো|কইলাম|কইল|কইছিল|কইছিলাম|কইতাছিল|বলল|জিগাইলাম|জিগাইল)\s*[,،]\s*/;
const len = (s: string) => Math.max(6, [...s.replace(/\s/g, "")].length);

const EMO_WORDS: [RegExp, Emotion][] = [
  [/কান্দ|কাঁদ|চোখে পানি|দুঃখ|কষ্ট|মরে|হারাই|ক্ষতি|একা/, "sad"],
  [/ভয়|আতঙ্ক|বজ্র|ঝড়|অন্ধকার|ডুব|বিপদ|চিন্তা|ঘাবড়/, "worried"],
  [/হাস|খুশি|আনন্দ|সুন্দর|ভালো/, "happy"],
  [/অবাক|থমকে|চমকে|হঠাৎ|কী করে/, "surprised"],
  [/রাগ|ধমক|চিল্লা|বিরক্ত|ধানচোর/, "irritated"],
  [/ক্লান্ত|ঘুম|সারারাত|হাঁপা/, "tired"],
];
const KINDS = ["nod", "sigh", "tilt", "shake", "nod", "tilt"] as const;

class K {
  items: Item[] = [];
  roles: string[] = [];
  n = 0;
  /** no beat is ever "just narration over a statue": add motivated acting – feelings from the words, glances, reactions */
  auto = (para: number, text: string): Action[] => {
    const ids = this.roles;
    if (!ids.length) return [];
    const h = para * 7 + this.n++ * 13;
    const who = ids[h % ids.length];
    const out: Action[] = [];
    const hit = EMO_WORDS.find(([re]) => re.test(text));
    if (hit) out.push(emo(who, hit[1]));
    if (ids.length > 1) {
      let o = ids[(h + 1 + ((h >> 2) % (ids.length - 1))) % ids.length];
      if (o === who) o = ids[(ids.indexOf(who) + 1) % ids.length];
      out.push(look(who, o, 44 + (h % 5) * 12));
      if (h % 3 !== 0) out.push(later(24 + (h % 4) * 10, look(o, who, 40 + (h % 3) * 14)));
      const o2 = ids[(h + 3) % ids.length];
      if (o2 !== who && o2 !== o && hit) out.push(emo(o2, hit[1]));
    }
    if (h % 2 === 0 || hit) out.push(later(18 + (h % 6) * 8, react(ids[(h + 2) % ids.length], KINDS[(h >> 1) % KINDS.length], 36)));
    return out;
  };
  nar_ = (para: number, text: string, acts: Action[]): Action => {
    this.items.push({ para, w: len(text) });
    if (!acts.length) acts = this.auto(para, text);
    const n: Action = { t: "narrate", text };
    return acts.length ? { t: "par", actions: [n, ...acts] } : n;
  };
  /** whole paragraph as narration, optional parallel business */
  nar = (i: number, ...acts: Action[]): Action[] => [this.nar_(i, PARAS[i].t, acts)];
  /** narration sentence by sentence, each with its own parallel business */
  sent = (i: number, ...lists: Action[][]): Action[] => {
    const ss = (PARAS[i].t.match(SENT) ?? [PARAS[i].t]).map((s) => s.trim()).filter(Boolean);
    const merged: string[] = [];
    ss.forEach((s, k) => (k < lists.length || !merged.length ? merged.push(s) : (merged[merged.length - 1] += " " + s)));
    return merged.map((s, k) => this.nar_(i, s, lists[k] ?? []));
  };
  /** a spoken line: "<narration> কইলো, <quote>" is split into narrator caption + character speech */
  say = (i: number, who: string, to: string | string[], o: Opt = {}, pre: Action[] = []): Action[] => {
    const t = PARAS[i].t;
    const m = VERB.exec(t);
    const out: Action[] = [];
    let quote = t;
    if (m) {
      const head = t.slice(0, m.index + m[0].length).trim();
      quote = t.slice(m.index + m[0].length).trim();
      if ([...head].length >= 16) out.push(this.nar_(i, head, pre));
      else {
        this.items.push({ para: i, w: len(head), skip: true });
        if (pre.length) out.push({ t: "par", actions: pre });
      }
    } else if (pre.length) out.push({ t: "par", actions: pre });
    this.items.push({ para: i, w: len(quote) });
    out.push({ t: "say", who, to, text: quote, ...o });
    return out;
  };
}

const walk = (who: string, to: string | { near: string; gap?: number }): Action => ({ t: "walk", who, to });
const enter = (who: string, from: string, to: string | { near: string; gap?: number }): Action => ({ t: "enter", who, from, to });
const look = (who: string, at: string, dur = 60): Action => ({ t: "look", who, at, dur });
const emo = (who: string, e: Emotion): Action => ({ t: "emote", who, emo: e });
const react = (who: string, kind: "nod" | "shake" | "laugh" | "gasp" | "sigh" | "tilt", dur = 40): Action => ({ t: "react", who, kind, dur });
const wait = (frames: number): Action => ({ t: "wait", frames });
const later = (frames: number, ...a: Action[]): Action => ({ t: "seq", actions: [wait(frames), ...a] });
const give = (from: string, to: string, prop: PropKind, by: "giver" | "receiver" | "none" = "giver"): Action => ({ t: "give", from, to, prop, by });
const ev = (name: "thunder" | "blackout" | "candle" | "lights" | "door-open" | "door-close"): Action => ({ t: "event", name });
const write = (who: string, dur = 90): Action => ({ t: "write", who, dur });
export const use = (who: string, kind: "drink" | "wipe" | "count"): Action => ({ t: "use", who, kind });
const stand = (who: string): Action => ({ t: "stand", who });
const gesture = (who: string, g: GestureName, dur: number, pointAt?: string): Action => ({ t: "gesture", who, g, dur, pointAt });

const R = (id: string, spot: string, props: PropKind[] = [], hidden = false): RoleSlot => ({ id, pool: ["@" + id], spot, props, hidden });

export interface ClipDef {
  id: string;
  scene: string;
  from: number;
  to: number;
  roles: RoleSlot[];
  beats: (k: K) => Action[];
  title?: string;
  amb: string[];
  sfx?: { at: number; n: string }[];
  fade?: [number, number];
}

const roofCrew = (): RoleSlot[] => [
  R("roni", "bow", ["oar"]),
  R("narrator", "bow-2", ["oar"]),
  R("care", "roof-6"),
  R("kid1", "roof-11"),
  R("preg", "roof-5"),
  R("sisB", "roof-10"),
  R("kid2", "roof-4"),
  R("sisA", "roof-9"),
  R("sohel", "roof-3"),
  R("rwife", "roof-8"),
  R("momena", "roof-2"),
  R("rahim", "roof-7"),
  R("kid3", "roof-1"),
];
const boatCrew = (): RoleSlot[] => [
  R("roni", "bow", ["oar"]),
  R("narrator", "stern", ["oar"]),
  R("care", "m6"),
  R("kid1", "n5"),
  R("preg", "m5"),
  R("sisB", "n4"),
  R("kid2", "m4"),
  R("sisA", "n3"),
  R("sohel", "m3"),
  R("rwife", "n2"),
  R("momena", "m2"),
  R("rahim", "n1"),
  R("kid3", "m1"),
];

// ─────────────────────────── the film, shot by shot ───────────────────────────
const boatCrowd = (): RoleSlot[] => [
  R("roni", "bow", ["oar"]),
  R("momena", "b4"),
  R("sohel", "b3"),
  R("rahim", "b1"),
  R("rwife", "b2"),
  R("sisA", "b5"),
  R("kid1", "b6"),
  R("care", "b7"),
  R("preg", "b8"),
  R("sisB", "b9"),
  R("kid2", "b10"),
  R("kid3", "b11"),
  R("amma", "yard-A"),
  R("abba", "v-door"),
  R("narrator", "v-low"),
];

export const CLIPS: ClipDef[] = [
  // ───── SEQ 01 cold open ─────
  {
    id: "c01-boat-arrives",
    scene: "flood-dawn",
    from: 0,
    to: 3,
    roles: boatCrowd(),
    amb: ["water", "birds-dawn", "wind"],
    sfx: [{ at: 4, n: "splash" }],
    beats: (k) => [
      k.nar(0, look("amma", "boat", 90), look("narrator", "boat", 90), emo("roni", "tired")),
      k.sent(1, [emo("kid1", "worried"), emo("sisA", "worried")], [emo("rahim", "tired"), react("rahim", "sigh", 50)], [look("narrator", "momena", 60), emo("momena", "tired")], [emo("sohel", "tired")]),
      k.sent(2, [emo("roni", "tired"), look("roni", "house", 50)], [react("roni", "sigh", 40)], [emo("roni", "sad"), gesture("roni", "fidget", 70)]),
      k.nar(3, look("amma", "roni", 60), later(70, look("amma", "momena", 70)), later(30, walk("abba", "v-edge"))),
    ].flat(),
  },
  {
    id: "c02-abba-asks",
    scene: "flood-dawn",
    from: 4,
    to: 8,
    roles: boatCrowd(),
    amb: ["water", "birds-dawn"],
    fade: [6, 10],
    beats: (k) => [
      k.say(4, "abba", ["roni", "momena"], { emo: "worried" }, [walk("abba", "steps-bottom")]),
      k.say(5, "roni", "abba", { emo: "tired" }),
      k.say(6, "momena", "abba", { emo: "worried" }, [emo("sohel", "sad")]),
      k.nar(7, look("abba", "amma", 40), later(26, walk("amma", { near: "abba", gap: 150 }))),
      k.nar(8, look("narrator", "momena", 150), emo("narrator", "suspicious")),
    ].flat(),
  },
  {
    id: "c03-the-memory",
    scene: "flood-dawn",
    from: 9,
    to: 13,
    roles: boatCrowd().map((r) => (r.id === "abba" ? R("abba", "steps-bottom") : r.id === "amma" ? R("amma", "yard-A") : r)),
    amb: ["water", "birds-dawn"],
    fade: [6, 24],
    beats: (k) => [
      k.nar(9, emo("narrator", "embarrassed"), look("narrator", "momena", 120)),
      k.say(10, "momena", "narrator", { emo: "restrained-anger" }),
      k.nar(11, emo("narrator", "sad"), react("narrator", "sigh", 40)),
      k.nar(12, look("narrator", "boat", 100)),
      k.nar(13, emo("narrator", "worried")),
    ].flat(),
  },
  // ───── SEQ 02 four months earlier ─────
  {
    id: "c04-the-land",
    scene: "paddy",
    from: 14,
    to: 19,
    title: "চার মাস আগে",
    roles: [R("momena", "bund-far", ["basket"]), R("sohel", "bund-C", [], true)],
    amb: ["birds-day", "wind", "rustle"],
    beats: (k) => [
      k.nar(14, walk("momena", "bund-C")),
      k.nar(15),
      k.nar(16, look("momena", "field", 100)),
      k.nar(17, emo("momena", "tired"), enter("sohel", "right", { near: "momena", gap: 120 })),
      k.nar(18, walk("momena", "bund-A"), later(10, walk("sohel", { near: "momena", gap: 110 }))),
      k.nar(19, emo("momena", "sad")),
    ].flat(),
  },
  {
    id: "c05-the-sickle",
    scene: "paddy",
    from: 20,
    to: 31,
    roles: [R("momena", "field-edge", ["sickle", "rice-stalks"]), R("narrator", "bund-far", [], true)],
    amb: ["birds-day", "wind", "rustle"],
    beats: (k) => [
      k.nar(20, enter("narrator", "right", "bund-B"), look("momena", "field", 60)),
      k.say(21, "narrator", "momena", { emo: "neutral", g: "open" }, [walk("narrator", { near: "momena", gap: 330 })]),
      k.say(22, "momena", "narrator", { emo: "neutral" }),
      k.say(23, "narrator", "momena", { emo: "suspicious" }, [emo("narrator", "surprised")]),
      k.say(24, "momena", "narrator", { emo: "neutral", g: "explain" }),
      k.nar(25, emo("narrator", "laugh"), emo("momena", "irritated")),
      k.say(26, "narrator", "momena", { emo: "forced-smile", g: "shrug" }),
      k.say(27, "momena", "narrator", { emo: "restrained-anger" }),
      k.nar(28, emo("narrator", "irritated"), look("narrator", "momena", 50)),
      k.say(29, "narrator", "momena", { emo: "angry", g: "point" }),
      k.say(30, "momena", "narrator", { emo: "neutral" }),
      k.nar(31, emo("narrator", "grumpy"), look("narrator", "field", 42), look("momena", "narrator", 50)),
    ].flat(),
  },
  {
    id: "c06-abba-hookah",
    scene: "veranda",
    from: 32,
    to: 41,
    roles: [R("abba", "chair"), R("narrator", "v-B", [], true)],
    amb: ["hookah", "birds-day", "wind"],
    beats: (k) => [
      k.nar(32, enter("narrator", "right", "v-A")),
      k.nar(33, emo("abba", "neutral"), react("abba", "sigh", 50)),
      k.say(34, "abba", "narrator", { emo: "tired" }),
      k.say(35, "narrator", "abba", { emo: "irritated", g: "explain" }),
      k.nar(36, emo("abba", "grumpy"), look("abba", "narrator", 70)),
      k.say(37, "abba", "narrator", { emo: "restrained-anger", g: "talk" }),
      k.say(38, "narrator", "abba", { emo: "suspicious" }),
      k.say(39, "abba", "narrator", { emo: "tired" }),
      k.nar(40, emo("narrator", "disappointed"), react("narrator", "shake", 40)),
      k.nar(41, emo("narrator", "grumpy"), look("narrator", "yard", 120)),
    ].flat(),
  },
  // ───── SEQ 03 Roni & Sohel ─────
  {
    id: "c07-two-boys",
    scene: "lane",
    from: 42,
    to: 51,
    roles: [R("roni", "by-table", ["towel"]), R("sohel", "table-far"), R("narrator", "lane-R", [], true)],
    amb: ["birds-day", "wind"],
    beats: (k) => [
      k.nar(42, emo("roni", "happy"), emo("sohel", "happy")),
      k.nar(43, react("roni", "laugh", 50), react("sohel", "laugh", 50)),
      k.nar(44, give("roni", "sohel", "towel"), enter("narrator", "right", { near: "roni", gap: 300 })),
      k.say(45, "narrator", "roni", { emo: "grumpy", g: "open" }),
      k.say(46, "roni", "narrator", { emo: "worried" }),
      k.say(47, "narrator", "roni", { emo: "irritated" }),
      k.say(48, "roni", "narrator", { emo: "restrained-anger", g: "open" }),
      k.say(49, "narrator", "roni", { emo: "grumpy", g: "point", pointAt: "sohel" }),
      k.nar(50, emo("roni", "sad"), look("sohel", "roni", 60)),
      k.nar(51, emo("roni", "sad"), look("roni", "sohel", 65), later(28, look("sohel", "roni", 55))),
    ].flat(),
  },
  {
    id: "c08-the-book",
    scene: "courtyard",
    from: 52,
    to: 62,
    roles: [R("narrator", "pidi"), R("momena", "yard-right", ["book"], true), R("sohel", "yard-right", [], true), R("roni", "door-step", ["book"], true)],
    amb: ["birds-day", "hens"],
    beats: (k) => [
      k.nar(52, enter("momena", "right", "yard-book"), later(12, enter("sohel", "right", "yard-child"))),
      k.say(53, "momena", "narrator", { emo: "neutral" }),
      k.say(54, "narrator", "momena", { emo: "irritated" }),
      k.say(55, "momena", "narrator", { emo: "neutral", g: "explain" }),
      k.nar(56, enter("roni", "door", { near: "momena", gap: 360 }), later(70, give("roni", "momena", "book"))),
      k.say(57, "momena", "roni", { emo: "happy" }),
      k.nar(58, stand("narrator"), walk("momena", "yard-right"), look("narrator", "momena", 100), emo("narrator", "irritated")),
      k.say(59, "narrator", "momena", { emo: "grumpy", g: "point" }),
      k.nar(60, look("momena", "narrator", 90), later(100, walk("sohel", "exit-R")), later(150, walk("momena", "exit-L"))),
      k.nar(61, look("sohel", "roni", 60), look("roni", "sohel", 90)),
      k.nar(62, emo("roni", "sad")),
    ].flat(),
  },
  // ───── SEQ 04 warning ─────
  {
    id: "c09-the-warning",
    scene: "courtyard",
    from: 63,
    to: 78,
    roles: [R("abba", "pidi", ["notebook", "pen"]), R("narrator", "door-step"), R("momena", "yard-right", [], true)],
    amb: ["wind", "birds-day", "rain-far"],
    beats: (k) => [
      k.nar(63, look("abba", "sky", 80)),
      k.nar(64, look("narrator", "sky", 80)),
      k.nar(65, enter("momena", "right", "yard-center")),
      k.nar(66, write("abba", 150)),
      k.say(67, "momena", "abba", { emo: "worried", g: "point", pointAt: "path" }),
      k.say(68, "abba", "momena", { emo: "suspicious" }),
      k.say(69, "momena", "abba", { emo: "worried", g: "explain" }),
      k.say(70, "abba", "momena", { emo: "tired" }),
      k.say(71, "momena", "abba", { emo: "worried", g: "point" }),
      k.nar(72, look("narrator", "momena", 60)),
      k.say(73, "narrator", "momena", { emo: "irritated", g: "shrug" }),
      k.say(74, "momena", "abba", { emo: "restrained-anger" }, [look("momena", "narrator", 60)]),
      k.nar(75, walk("momena", "exit-R")),
      k.say(76, "narrator", "abba", { emo: "laugh", g: "explain" }),
      k.say(77, "abba", "narrator", { emo: "worried" }),
      k.nar(78, emo("narrator", "embarrassed"), look("abba", "path", 140)),
    ].flat(),
  },
  // ───── SEQ 05 the flood breaks ─────
  {
    id: "c10-storm-begins",
    scene: "storm-night",
    from: 79,
    to: 88,
    roles: [R("abba", "v-edge"), R("narrator", "v-far"), R("amma", "yard-A")],
    amb: ["rain", "wind", "crickets-low"],
    sfx: [{ at: 1, n: "thunder" }, { at: 30, n: "thunder" }],
    beats: (k) => [
      k.nar(79, ev("thunder"), look("narrator", "sky", 60)),
      k.nar(80, look("abba", "sky", 100)),
      k.nar(81, emo("narrator", "surprised")),
      k.say(82, "amma", ["abba", "narrator"], { emo: "worried", g: "open" }),
      k.nar(83, emo("abba", "surprised"), emo("narrator", "surprised")),
      k.nar(84, walk("abba", "steps-bottom"), later(20, walk("narrator", { near: "abba", gap: 260 }))),
      k.nar(85, look("abba", "boat", 100), look("narrator", "boat", 100)),
      k.nar(86, ev("thunder")),
      k.say(87, "abba", "narrator", { emo: "worried" }),
      k.nar(88, emo("narrator", "worried"), look("narrator", "west", 160)),
    ].flat(),
  },
  {
    id: "c11-roni-leaves",
    scene: "storm-night",
    from: 89,
    to: 107,
    roles: [R("roni", "steps-bottom"), R("abba", "v-edge"), R("narrator", "v-far"), R("amma", "yard-B", [], true)],
    amb: ["rain", "wind", "water"],
    sfx: [{ at: 20, n: "thunder" }, { at: 70, n: "thunder" }],
    beats: (k) => [
      k.nar(89, emo("roni", "worried")),
      k.say(90, "narrator", "roni", { emo: "worried" }),
      k.say(91, "roni", "narrator", { emo: "worried", g: "open" }),
      k.nar(92, emo("abba", "surprised"), look("abba", "roni", 60)),
      k.say(93, "abba", "roni", { emo: "angry", g: "point" }),
      k.nar(94, walk("roni", "yard-A")),
      k.say(95, "abba", "roni", { emo: "angry", g: "open" }),
      k.say(96, "roni", "abba", { emo: "worried" }),
      k.say(97, "abba", "roni", { emo: "angry", g: "explain" }),
      k.nar(98, emo("roni", "tired"), look("roni", "boat", 90)),
      k.say(99, "roni", "abba", { emo: "sad" }),
      k.nar(100, walk("abba", { near: "roni", gap: 100 }), later(60, walk("roni", "bow"))),
      k.nar(101, emo("narrator", "worried")),
      k.say(102, "narrator", "roni", { emo: "worried", g: "chest" }, [walk("narrator", { near: "roni", gap: 120 })]),
      k.nar(103, look("roni", "narrator", 90)),
      k.say(104, "roni", "narrator", { emo: "relieved" }),
      k.nar(105, look("narrator", "boat", 120), look("roni", "boat", 120)),
      k.nar(106, walk("narrator", "stern")),
      k.nar(107, enter("amma", "door", "v-far"), emo("amma", "sad"), look("abba", "boat", 150)),
    ].flat(),
  },
  // ───── SEQ 06 the old canal & the rescue ─────
  {
    id: "c12-first-push",
    scene: "night-route",
    from: 108,
    to: 113,
    roles: [R("roni", "bow", ["oar"]), R("narrator", "stern", ["oar"])],
    amb: ["rain", "river-rush", "oar", "wind"],
    sfx: [{ at: 14, n: "thunder" }, { at: 20, n: "bump" }],
    beats: (k) => [
      k.nar(108, emo("roni", "worried"), emo("narrator", "worried")),
      k.nar(109, emo("roni", "tired")),
      k.nar(110, look("narrator", "ahead", 100)),
      k.nar(111, ev("thunder"), emo("roni", "surprised"), emo("narrator", "surprised")),
      k.say(112, "roni", "narrator", { emo: "worried" }),
      k.nar(113, emo("narrator", "nervous")),
    ].flat(),
  },
  {
    id: "c13-torch-school",
    scene: "school-roof",
    from: 114,
    to: 122,
    roles: roofCrew().map((r) => r.id === "momena" ? R("momena", "roof-point") : r.id === "care" ? R("care", "roof-2") : r),
    amb: ["rain", "river-rush", "wind"],
    sfx: [{ at: 8, n: "thunder" }],
    beats: (k) => [
      k.nar(114, look("roni", "school", 90), look("narrator", "school", 90)),
      k.say(115, "care", "roni", { emo: "worried", g: "wave" }),
      k.nar(116, look("narrator", "school", 100)),
      k.nar(117, look("narrator", "momena", 100), emo("momena", "worried")),
      k.say(118, "roni", "momena", { emo: "worried", g: "wave" }),
      k.nar(119, look("momena", "canal", 70), gesture("momena", "point", 100, "canal")),
      k.say(120, "momena", "roni", { emo: "worried", g: "point", pointAt: "canal" }),
      k.say(121, "narrator", "momena", { emo: "disbelief" }),
      k.say(122, "momena", "narrator", { emo: "worried", g: "explain" }),
    ].flat(),
  },
  {
    id: "c14-the-canal",
    scene: "night-canal",
    from: 123,
    to: 127,
    roles: [R("roni", "bow", ["oar"]), R("narrator", "stern", ["oar"])],
    amb: ["rain-low", "water", "oar", "crickets-low"],
    beats: (k) => [
      k.nar(123, look("roni", "narrator", 80), emo("narrator", "nervous")),
      k.nar(124, react("narrator", "nod", 40)),
      k.nar(125, look("roni", "water", 120), emo("roni", "relieved")),
      k.nar(126, emo("narrator", "neutral")),
      k.nar(127),
    ].flat(),
  },
  {
    id: "c15-eleven",
    scene: "school-roof",
    from: 128,
    to: 131,
    roles: roofCrew(),
    amb: ["rain-low", "water", "wind"],
    beats: (k) => [
      k.nar(128),
      k.nar(
        129,
        look("narrator", "momena", 400),
      ),
      k.nar(130, emo("rahim", "tired"), emo("sisA", "tired"), emo("kid1", "sad"), emo("preg", "tired")),
      k.say(131, "rahim", "narrator", { emo: "sad", g: "open" }),
    ].flat(),
  },
  {
    id: "c16-boarding",
    scene: "school-roof",
    from: 132,
    to: 132,
    roles: roofCrew().map((r) => (r.id === "narrator" ? R("narrator", "bow-2") : r)),
    amb: ["rain-low", "water", "wind", "splash-soft"],
    // The renderer stages a compressed, staggered crossing for all eleven
    // passengers during this short narration, ending at the loaded-boat seats.
    beats: (k) => k.nar(132, walk("care", "m1"), look("momena", "care", 85)),
  },
  {
    id: "c16b-boat-loaded",
    scene: "school-roof",
    from: 133,
    to: 135,
    roles: boatCrew().map((r) => r.id === "care" ? R("care", "m1") : r.id === "kid3" ? R("kid3", "m6") : r),
    amb: ["rain-low", "water", "wind", "splash-soft"],
    beats: (k) => [
      k.nar(133, emo("roni", "worried"), look("narrator", "boat", 60)),
      k.say(134, "roni", "narrator", { emo: "worried" }),
      k.say(135, "narrator", "roni", { emo: "neutral", g: "open" }),
    ].flat(),
  },
  {
    id: "c17-bamboo-post",
    scene: "night-route",
    from: 136,
    to: 140,
    roles: boatCrew().map(r => r.id === "momena" ? R("momena", "n5") : r.id === "kid1" ? R("kid1", "m2") : r),
    amb: ["rain", "river-rush", "oar", "wind"],
    sfx: [{ at: 2, n: "bump" }, { at: 10, n: "thunder" }],
    beats: (k) => [
      k.nar(136, ev("thunder")),
      k.nar(137, emo("narrator", "surprised"), react("narrator", "gasp", 40)),
      k.say(138, "momena", "narrator", { emo: "worried", g: "point" }),
      k.nar(139, emo("narrator", "relieved")),
      k.nar(140, emo("roni", "tired"), look("roni", "ahead", 90)),
    ].flat(),
  },
  {
    id: "c18-return-lesson",
    scene: "dawn-return",
    from: 141,
    to: 142,
    roles: boatCrew(),
    amb: ["water", "oar", "birds-dawn", "azan-hush"],
    beats: (k) => [k.nar(141, emo("narrator", "neutral"), look("narrator", "momena", 200)), k.nar(142, emo("roni", "relieved"))].flat(),
  },
  // ───── SEQ 07 after the rescue ─────
  {
    id: "c19-dry-cloth",
    scene: "flood-dawn",
    from: 143,
    to: 152,
    roles: [R("momena", "b4"), R("sohel", "b3"), R("roni", "bow", ["oar"]), R("amma", "v-door", ["towel"]), R("narrator", "v-low")],
    amb: ["water", "birds-dawn", "wind"],
    beats: (k) => [
      k.nar(143, walk("momena", "steps-bottom"), later(12, walk("sohel", { near: "momena", gap: 100 }))),
      k.nar(144, walk("momena", { near: "amma", gap: 110 }), later(50, give("amma", "momena", "towel"))),
      k.say(145, "momena", "amma", { emo: "relieved" }),
      k.say(146, "amma", "momena", { emo: "worried", g: "open" }),
      k.say(147, "momena", "amma", { emo: "neutral", g: "explain" }),
      k.nar(148, look("narrator", "momena", 120)),
      k.say(149, "momena", "narrator", { emo: "neutral" }, [look("momena", "narrator", 70)]),
      k.nar(150, walk("sohel", { near: "momena", gap: 100 })),
      k.nar(151, emo("narrator", "embarrassed")),
      k.nar(152, look("narrator", "house", 150)),
    ].flat(),
  },
  // ───── SEQ 08 the ledger ─────
  {
    id: "c20-ledger-found",
    scene: "veranda",
    from: 153,
    to: 169,
    title: "বন্যার পঞ্চম দিন",
    roles: [R("abba", "chair"), R("narrator", "v-A")],
    amb: ["birds-day", "hookah", "wind"],
    beats: (k) => [
      k.nar(153, look("narrator", "yard", 120)),
      k.nar(154, emo("narrator", "tired")),
      k.nar(155, look("abba", "narrator", 60), walk("narrator", "almirah")),
      k.say(156, "abba", "narrator", { emo: "neutral" }),
      k.nar(157, { t: "seq", actions: [{ t: "take", who: "narrator", prop: "notebook", from: "almirah" }, give("narrator", "abba", "notebook")] }),
      k.nar(158, look("abba", "yard", 60)),
      k.nar(159, emo("abba", "neutral")),
      k.say(160, "abba", "narrator", { emo: "neutral", g: "talk" }),
      k.say(161, "narrator", "abba", { emo: "neutral" }),
      k.nar(162, emo("narrator", "surprised"), look("narrator", "abba", 100)),
      k.nar(163, look("narrator", "abba", 60)),
      k.say(164, "narrator", "abba", { emo: "surprised" }),
      k.say(165, "abba", "narrator", { emo: "tired" }),
      k.say(166, "narrator", "abba", { emo: "disbelief", g: "open" }),
      k.nar(167, emo("abba", "embarrassed")),
      k.say(168, "narrator", "abba", { emo: "restrained-anger", g: "point" }),
      k.nar(169, emo("abba", "sad"), react("abba", "sigh", 50)),
    ].flat(),
  },
  {
    id: "c21-abba-confesses",
    scene: "veranda",
    from: 170,
    to: 182,
    roles: [R("abba", "chair", ["notebook"]), R("narrator", "v-A")],
    amb: ["hookah", "birds-day", "wind"],
    beats: (k) => [
      k.say(170, "abba", "narrator", { emo: "sad", g: "talk" }),
      k.say(171, "narrator", "abba", { emo: "suspicious" }),
      k.nar(172, emo("abba", "tired"), react("abba", "sigh", 60)),
      k.say(173, "abba", "narrator", { emo: "embarrassed" }),
      k.say(174, "narrator", "abba", { emo: "worried" }),
      k.nar(175, look("abba", "narrator", 60)),
      k.say(176, "abba", "narrator", { emo: "embarrassed", g: "open" }),
      k.nar(177, emo("narrator", "shy"), look("narrator", "hookah", 100)),
      k.say(178, "abba", "narrator", { emo: "sad", g: "explain" }),
      k.nar(179, look("narrator", "almirah", 120)),
      k.nar(180, emo("narrator", "embarrassed")),
      k.nar(181, emo("narrator", "sad")),
      k.nar(182, emo("narrator", "disappointed"), react("narrator", "shake", 50)),
    ].flat(),
  },
  // ───── SEQ 09 returning what was owed ─────
  {
    id: "c22-the-gamchha",
    scene: "momena-yard",
    from: 183,
    to: 190,
    roles: [R("momena", "stool", ["fabric"]), R("abba", "gate-B", ["rice-bundle"]), R("narrator", "gate-A")],
    amb: ["hens", "birds-day", "wind-soft"],
    beats: (k) => [
      k.nar(183, look("abba", "doorstep", 100)),
      k.say(184, "abba", "narrator", { emo: "neutral" }),
      k.nar(185, walk("abba", "yard-mid"), later(15, walk("narrator", "gate-B"))),
      k.nar(186, emo("momena", "neutral"), gesture("momena", "fidget", 95)),
      k.nar(187, { t: "seq", actions: [{ t: "put", who: "momena", prop: "fabric", at: "cloth-rest" }, stand("momena")] }, look("momena", "abba", 60)),
      k.say(188, "abba", "momena", { emo: "embarrassed" }),
      k.nar(189, emo("momena", "neutral")),
      k.say(190, "abba", "momena", { emo: "sad" }),
    ].flat(),
  },
  {
    id: "c23-what-it-cost",
    scene: "momena-yard",
    from: 191,
    to: 207,
    roles: [R("momena", "doorstep"), R("abba", "yard-mid", ["rice-bundle"]), R("narrator", "gate-B")],
    amb: ["hens", "wind-soft"],
    beats: (k) => [
      k.say(191, "momena", "abba", { emo: "restrained-anger", g: "explain" }),
      k.nar(192, emo("abba", "embarrassed")),
      k.say(193, "momena", "abba", { emo: "sad", g: "explain" }),
      k.nar(194, emo("narrator", "nervous")),
      k.say(195, "momena", "narrator", { emo: "restrained-anger", g: "point" }),
      k.nar(196, emo("narrator", "embarrassed")),
      k.say(197, "narrator", "momena", { emo: "sad" }),
      k.say(198, "momena", "narrator", { emo: "sad", g: "open" }),
      k.nar(199, emo("narrator", "surprised")),
      k.say(200, "momena", ["abba", "narrator"], { emo: "restrained-anger", g: "chest" }),
      k.nar(201, give("abba", "momena", "rice-bundle")),
      k.say(202, "abba", "momena", { emo: "sad" }),
      k.nar(203, look("momena", "abba", 60), emo("momena", "neutral")),
      k.say(204, "momena", "abba", { emo: "relieved", emo2: "restrained-anger", mix: 0.4 }),
      k.say(205, "abba", "momena", { emo: "worried" }),
      k.nar(206, emo("momena", "neutral")),
      k.nar(207, look("momena", "abba", 140), emo("momena", "sad")),
    ].flat(),
  },
  // ───── SEQ 10 harvest ─────
  {
    id: "c24-the-next-harvest",
    scene: "paddy-harvest",
    from: 208,
    to: 216,
    title: "এক বছর পর",
    roles: [R("abba", "bund-far", ["notebook", "pen"]), R("momena", "bund-A", [], true), R("sohel", "sacks", [], true), R("narrator", "bund-B", [], true)],
    amb: ["birds-day", "wind", "rustle"],
    beats: (k) => [
      k.nar(208),
      k.nar(209, write("abba", 160), enter("momena", "right", "bund-A"), later(30, enter("sohel", "left", "sacks"))),
      k.nar(210, look("abba", "momena", 70), later(60, emo("momena", "happy"))),
      k.nar(211, emo("sohel", "happy"), gesture("sohel", "count", 120)),
      k.say(212, "narrator", "sohel", { emo: "happy" }, [enter("narrator", "left", { near: "sohel", gap: 200 })]),
      k.say(213, "sohel", "narrator", { emo: "happy", g: "count" }),
      k.say(214, "narrator", "sohel", { emo: "laugh" }),
      k.say(215, "sohel", "narrator", { emo: "happy", g: "chest" }),
      k.nar(216, emo("narrator", "shy"), look("momena", "sohel", 120), emo("momena", "happy")),
    ].flat(),
  },
  // ───── SEQ 11 teaching the next generation ─────
  {
    id: "c25-rowing-lesson",
    scene: "ghat",
    from: 217,
    to: 235,
    roles: [R("roni", "boat-stand", ["oar"]), R("sohel", "mid-lesson"), R("momena", "bank-watch"), R("narrator", "ghat-A", [], true)],
    amb: ["water-soft", "birds-eve", "wind-soft"],
    beats: (k) => [
      k.nar(217, look("momena", "boat", 150)),
      k.nar(218, emo("roni", "happy"), emo("sohel", "happy")),
      k.nar(219, enter("narrator", "left", "ghat-B")),
      k.say(220, "sohel", "narrator", { emo: "happy", g: "chest" }),
      k.say(221, "narrator", "sohel", { emo: "happy" }),
      k.say(222, "sohel", "narrator", { emo: "happy", g: "explain" }),
      k.say(223, "narrator", "sohel", { emo: "happy" }),
      k.say(224, "sohel", "narrator", { emo: "shy" }),
      k.say(225, "narrator", "sohel", { emo: "happy" }),
      k.nar(226, look("narrator", "river", 130)),
      k.nar(227, look("narrator", "sun", 130)),
      k.say(228, "roni", "sohel", { emo: "happy", g: "open" }, [give("roni", "sohel", "oar")]),
      k.nar(229, emo("sohel", "joy"), react("sohel", "laugh", 40)),
      k.nar(230, walk("narrator", { near: "momena", gap: 220 })),
      k.say(231, "momena", "narrator", { emo: "happy" }),
      k.say(232, "narrator", "momena", { emo: "happy", g: "open" }),
      k.nar(233, emo("momena", "happy"), react("momena", "laugh", 40)),
      k.say(234, "momena", "narrator", { emo: "happy" }),
      k.nar(235, look("narrator", "boat", 100)),
    ].flat(),
  },
  {
    id: "c26-reflection",
    scene: "paddy-harvest",
    from: 236,
    to: 239,
    roles: [R("narrator", "bund-B")],
    amb: ["birds-eve", "wind", "rustle"],
    beats: (k) => [
      k.nar(236, walk("narrator", "bund-C")),
      k.nar(237, look("narrator", "field", 200), gesture("narrator", "open", 85)),
      k.nar(238, emo("narrator", "sad")),
      k.nar(239, emo("narrator", "sad"), look("narrator", "sacks", 200), gesture("narrator", "point", 90, "sacks")),
    ].flat(),
  },
  {
    id: "c27-the-night-she-led",
    scene: "night-canal",
    from: 240,
    to: 242,
    roles: [R("roni", "bow", ["oar"]), R("narrator", "stern", ["oar"]), R("momena", "n4"), R("sohel", "m4"), R("rahim", "m1"), R("sisA", "m2")],
    amb: ["rain-low", "water", "oar", "crickets-low"],
    fade: [16, 20],
    beats: (k) => [
      k.nar(240, look("momena", "ahead", 200), gesture("momena", "point", 100, "ahead")),
      k.nar(241, emo("momena", "neutral")),
      k.nar(242, emo("momena", "relieved"), look("roni", "momena", 100)),
    ].flat(),
  },
  {
    id: "c28-abba-writes",
    scene: "veranda",
    from: 243,
    to: 248,
    roles: [R("abba", "chair", ["notebook", "pen"]), R("narrator", "v-A"), R("roni", "v-B")],
    amb: ["hookah", "birds-eve", "wind"],
    beats: (k) => [
      k.nar(243, emo("roni", "neutral"), look("roni", "yard", 150)),
      k.nar(244, write("abba", 200)),
      k.say(245, "narrator", "abba", { emo: "neutral" }),
      k.say(246, "abba", "narrator", { emo: "sad", g: "explain" }),
      k.nar(247, emo("abba", "tired")),
      k.nar(248, emo("narrator", "neutral"), look("narrator", "yard", 130)),
    ].flat(),
  },
  {
    id: "c29-small-fish",
    scene: "courtyard",
    from: 249,
    to: 252,
    roles: [R("narrator", "pidi"), R("roni", "door-step"), R("momena", "yard-right", [], true), R("sohel", "yard-right", ["fish"], true)],
    amb: ["birds-eve", "hens", "wind-soft"],
    beats: (k) => [
      k.nar(249, enter("momena", "right", "yard-center"), later(14, enter("sohel", "right", { near: "momena", gap: 120 })), look("narrator", "path", 150)),
      k.say(250, "narrator", "roni", { emo: "happy", g: "point", pointAt: "sohel" }),
      k.say(251, "roni", "narrator", { emo: "laugh" }),
      k.nar(252, emo("narrator", "neutral"), look("narrator", "sohel", 45), look("momena", "sohel", 45)),
    ].flat(),
  },
  {
    id: "c30-final-boat",
    scene: "ghat",
    from: 253,
    to: 254,
    title: "সমাপ্ত",
    roles: [R("roni", "stern-sit", ["oar"]), R("sohel", "mid-sit"), R("narrator", "bank-C"), R("momena", "ghat-B")],
    amb: ["water-soft", "birds-eve", "wind-soft"],
    fade: [20, 60],
    beats: (k) => [
      k.nar(253, look("narrator", "boat", 220), look("momena", "boat", 200)),
      k.nar(254, emo("narrator", "neutral"), emo("momena", "happy"), emo("sohel", "happy")),
    ].flat(),
  },
];

// ─────────────────────────── compile data (stories + audio cues) ───────────────────────────
export interface FilmClip {
  def: ClipDef;
  key: string;
  start: number; // absolute frame in the final film
  frames: number;
  audio: AudioCues;
  tsec: number; // clip start (seconds in narration)
}

const sec = (v: number) => Math.round(v * FPS);

export function buildFilm(): { clips: FilmClip[]; frames: number } {
  const clips: FilmClip[] = [];
  const bounds: number[] = CLIPS.map((c, i) => (i === 0 ? 0 : (PARAS[CLIPS[i - 1].to].e + PARAS[c.from].s) / 2));
  const endT = TOTAL_SEC + 2.5;
  CLIPS.forEach((def, i) => {
    const t0 = bounds[i];
    const t1 = i + 1 < CLIPS.length ? bounds[i + 1] : endT;
    const f0 = sec(t0);
    const f1 = i + 1 < CLIPS.length ? sec(t1) : sec(endT);
    const k = new K();
    k.roles = def.roles.filter((r) => !r.hidden).map((r) => r.id);
    const beats = def.beats(k);
    // per paragraph: distribute its items over that paragraph's own speech segments
    const cues: { start: number; end: number }[] = [];
    const byPara = new Map<number, Item[]>();
    k.items.forEach((it) => byPara.set(it.para, [...(byPara.get(it.para) ?? []), it]));
    const order: number[] = [];
    k.items.forEach((it) => {
      if (order[order.length - 1] !== it.para) order.push(it.para);
    });
    order.forEach((p) => {
      const items = byPara.get(p)!;
      const c = alignItems(PARAS[p].s, PARAS[p].e, items.map((x) => x.w));
      c.forEach((q, qi) => {
        if (!items[qi].skip) cues.push({ start: Math.max(0, q.start - f0), end: Math.max(6, q.end - f0) });
      });
    });
    const key = "film-" + def.id;
    const story: Story = {
      key,
      title: def.id,
      en: def.id,
      scene: def.scene,
      logline: def.id,
      roles: def.roles,
      beats,
    };
    STORY_BY_KEY[key] = story;
    clips.push({ def, key, start: f0, frames: f1 - f0, audio: { cues, durationFrames: f1 - f0, voice: voiceSlice(f0, f1 - f0), mouthVoice: mouthSlice(f0, f1 - f0) }, tsec: t0 });
  });
  return { clips, frames: sec(endT) };
}

// every scene gets off-screen exit spots, and a "door" entrance where the house has one
for (const sc of Object.values(SCENES)) {
  const y = Math.round((sc.floor.y0 + sc.floor.y1) / 2) + 20;
  if (!sc.spots.find((q) => q.id === "exit-R")) sc.spots.push({ id: "exit-R", kind: "stand", x: 2060, y, face: 1, why: "দৃশ্যের বাইরে", roles: ["*"] });
  if (!sc.spots.find((q) => q.id === "exit-L")) sc.spots.push({ id: "exit-L", kind: "stand", x: -140, y, face: -1, why: "দৃশ্যের বাইরে", roles: ["*"] });
}
const door = SCENES["courtyard"].spots.find((q) => q.id === "door-step");
if (door && !SCENES["courtyard"].entrances.door) SCENES["courtyard"].entrances.door = { x: door.x, y: door.y };
