import type { CharSpec } from "../engine/types";
import { shade } from "../engine/math";

// LOCKED character designs for "মোমেনা" (see storyboard §4). Never re-rolled by a seed.
type P = Partial<CharSpec> & { name: string };
const mk = (id: string, p: P): CharSpec => {
  const top = p.top ?? "#7f9a55";
  return {
    id,
    name: p.name,
    archetype: id,
    archetypeLabel: p.name,
    tags: ["family", "passenger", "kid", "elder", "customer", "passerby", ...(p.tags ?? [])],
    age: p.age ?? "adult",
    gender: p.gender ?? "m",
    build: p.build ?? "mid",
    scale: p.scale ?? 1,
    skin: p.skin ?? "#c68e5f",
    hair: p.hair ?? "short",
    hairColor: p.hairColor ?? "#1d1520",
    beard: p.beard ?? "none",
    beardColor: p.beardColor ?? "#2b1d33",
    glasses: false,
    wrinkles: p.wrinkles ?? false,
    outfit: p.outfit ?? "lungi-shirt",
    top,
    topLight: shade(top, 38),
    bottom: p.bottom ?? "#2f3a5c",
    accent: p.accent ?? "#c4583a",
    footwear: p.footwear ?? "sandal",
    gamchha: p.gamchha ?? false,
    backpack: false,
    color: p.color ?? "#3b6ea5",
  };
};

export const CHARACTERS: Record<string, CharSpec> = {
  narrator: mk("narrator", { name: "আমি", skin: "#c08658", hair: "short", outfit: "lungi-shirt", top: "#3f8296", bottom: "#2f3a5c", color: "#3b6ea5", scale: 1.0 }),
  roni: mk("roni", { name: "রনি", build: "slim", scale: 0.97, skin: "#b07a4d", hair: "short", hairColor: "#2b1d33", outfit: "lungi-shirt", top: "#7f9a55", bottom: "#2f4a6a", color: "#4f8a4a" }),
  abba: mk("abba", { name: "আব্বা", build: "stocky", scale: 1.0, skin: "#a8734a", hair: "short", hairColor: "#8f8a95", beard: "moustache", beardColor: "#a39ca6", outfit: "panjabi", top: "#f1ead8", bottom: "#8a6a3c", gamchha: true, accent: "#c4583a", wrinkles: true, color: "#8a5a2c" }),
  amma: mk("amma", { name: "আম্মা", gender: "f", build: "mid", scale: 0.96, skin: "#b98558", hair: "bun", outfit: "saree", top: "#e8d49a", bottom: "#d8a94a", accent: "#5f9a94", color: "#b5832a" }),
  momena: mk("momena", { name: "মোমেনা", gender: "f", build: "slim", scale: 0.97, skin: "#a8744a", hair: "ghomta", outfit: "saree", top: "#c9b79c", bottom: "#9a5b62", accent: "#8fa0b0", footwear: "barefoot", color: "#a14f63" }),
  sohel: mk("sohel", { name: "সোহেল", age: "child", build: "slim", scale: 0.66, skin: "#b98558", hair: "crop", outfit: "tshirt-pant", top: "#4f9a94", bottom: "#3a3a3f", footwear: "barefoot", color: "#2f7f7a" }),
  rahim: mk("rahim", { name: "রহিম চাচা", age: "elder", build: "slim", scale: 0.93, skin: "#a8734a", hair: "bald", hairColor: "#b9b4bd", beard: "beard", beardColor: "#cfcad2", outfit: "panjabi", top: "#efe6d2", bottom: "#7a5a3c", gamchha: true, accent: "#9a959c", wrinkles: true, color: "#7a5a3c" }),
  rwife: mk("rwife", { name: "রহিমের বউ", age: "elder", gender: "f", build: "mid", scale: 0.92, skin: "#b07a4d", hair: "ghomta", outfit: "saree", top: "#c8c0ae", bottom: "#8fa39a", accent: "#a39ca6", wrinkles: true, color: "#6a8a7a" }),
  sisA: mk("sisA", { name: "বড় বোন", gender: "f", build: "mid", scale: 0.99, skin: "#c68e5f", hair: "bun", outfit: "saree", top: "#e9d3c4", bottom: "#c97b8c", accent: "#b25a70", color: "#c0396b" }),
  sisB: mk("sisB", { name: "ছোট বোন", gender: "f", build: "slim", scale: 0.92, skin: "#b98558", hair: "braid", outfit: "saree", top: "#dfe6dc", bottom: "#d6a84a", accent: "#2f7f7a", color: "#b5832a" }),
  kid1: mk("kid1", { name: "খুকি", age: "child", gender: "f", scale: 0.6, skin: "#c08658", hair: "twin", outfit: "frock", top: "#c9573b", bottom: "#c9573b", footwear: "barefoot", color: "#c9573b" }),
  kid2: mk("kid2", { name: "টুটুল", age: "child", scale: 0.55, skin: "#b07a4d", hair: "crop", outfit: "tshirt-pant", top: "#3b6ea5", bottom: "#5b4a3a", footwear: "barefoot", color: "#3b6ea5" }),
  kid3: mk("kid3", { name: "মিনু", age: "child", gender: "f", scale: 0.5, skin: "#c68e5f", hair: "braid", outfit: "frock", top: "#5a8f5a", bottom: "#5a8f5a", footwear: "barefoot", color: "#5a8f5a" }),
  care: mk("care", { name: "দপ্তরি", build: "stocky", scale: 1.0, skin: "#9a6a43", hair: "short", beard: "moustache", outfit: "lungi-shirt", top: "#d9d2c0", bottom: "#51423a", gamchha: true, accent: "#b5423a", color: "#51423a" }),
  preg: mk("preg", { name: "গর্ভবতী মহিলা", gender: "f", build: "stocky", scale: 0.95, skin: "#b98558", hair: "bun", outfit: "saree", top: "#cfd9c4", bottom: "#5a8a66", accent: "#33414a", color: "#2e7d5b" }),
};
