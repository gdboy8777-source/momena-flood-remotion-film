import assert from 'node:assert/strict';
import { alignItems, envFrame } from '../src/film/sync';
import { buildFilm } from '../src/film/script';

assert.equal(envFrame(-1), 0);
assert.equal(envFrame(1e9), 0);
for (const [a, b, weights] of [[0, 8, [1, 1, 1, 1]], [20, 25, [1, 9, 1, 1, 3]], [100, 101, [1]]] as [number, number, number[]][]) {
  const cues = alignItems(a, b, weights);
  assert.equal(cues.length, weights.length);
  cues.forEach((cue, i) => {
    assert.ok(cue.start >= a * 30 && cue.end <= b * 30 && cue.start <= cue.end);
    if (i) assert.ok(cues[i - 1].end <= cue.start);
  });
}
const film = buildFilm();
for (const [i, clip] of film.clips.entries()) {
  assert.equal(clip.audio.voice?.length, clip.frames);
  if (i) assert.equal(film.clips[i - 1].start + film.clips[i - 1].frames, clip.start);
  for (const cue of clip.audio.cues) assert.ok(cue.start <= cue.end);
}
console.log(`Sync invariants passed for ${film.clips.length} clips`);

// The edit must not cut off an authored walk, posture change, or spoken cue.
// The compiler's own duration includes post-roll and may legitimately be longer.
const { compile } = await import('../src/engine/timeline');
for (const clip of film.clips) {
  const tl = compile(clip.key, 1, { audio: clip.audio });
  assert.deepEqual(tl.issues.filter(i => i.level === 'error'), [], `${clip.def.id}: planning errors`);
  for (const [id, actor] of Object.entries(tl.by)) {
    for (const move of actor.moves) assert.ok(move.f1 <= clip.frames, `${clip.def.id}: ${id} movement clipped`);
    for (const post of actor.posts) assert.ok(post.f1 <= clip.frames, `${clip.def.id}: ${id} posture clipped`);
  }
  for (const line of tl.lines) assert.ok(line.end <= clip.frames, `${clip.def.id}: dialogue clipped`);
  for (const narr of tl.narr) assert.ok(narr.f1 <= clip.frames, `${clip.def.id}: narration clipped`);
  if (clip.def.id === 'c16-boarding') {
    const move = tl.by.care.moves.find(m => m.kind === 'walk');
    assert.ok(move && move.to.x >= 790 && move.f1 <= clip.frames, 'caretaker reaches the boat');
  }
}
const loaded = film.clips.find(c => c.def.id === 'c16b-boat-loaded');
assert.ok(loaded);
assert.equal(loaded.def.roles.length, 13, 'eleven passengers plus two rowers');
assert.ok(loaded.def.roles.every(r => r.spot.startsWith('m') || r.spot.startsWith('n') || r.spot === 'stern' || r.spot === 'bow'));
console.log('All clips: no reported planning errors or clipped movement/dialogue');

// Narrative continuity checks for the rescue and the repayment sequence.
const byId = (id: string) => {
  const clip = film.clips.find(c => c.def.id === id);
  assert.ok(clip, id);
  return { clip, tl: compile(clip.key, 1, { audio: clip.audio }) };
};
const opening = byId('c01-boat-arrives');
assert.equal(opening.clip.def.roles.filter(r => /^b(?:[1-9]|10|11)$/.test(r.spot)).length, 11);
const { frameOf, hasLapChild } = await import('../src/engine/perform');
for (const id of ['c01-boat-arrives', 'c02-abba-asks', 'c03-the-memory', 'c13-torch-school']) {
  const { tl } = byId(id);
  assert.ok(hasLapChild(tl));
  const actors = frameOf(tl, 100).actors;
  const mother = actors.find(a => a.id === 'momena')!;
  const child = actors.find(a => a.id === 'sohel')!;
  assert.ok(Math.abs(mother.x - child.x) < 50 && child.y < mother.y, `${id}: Sohel is held close`);
}
const rescue = byId('c12-first-push').tl;
for (const id of ['roni', 'narrator']) {
  const at = (f: number) => frameOf(rescue, f).actors.find(a => a.id === id)!.holds.find(h => h.kind === 'oar');
  assert.ok(at(100), `${id} has an oar`);
  assert.notEqual(at(100)!.rot, at(120)!.rot, `${id} strokes the oar`);
}
for (const id of ['c22-the-gamchha', 'c23-what-it-cost']) {
  assert.ok(byId(id).clip.def.roles.some(r => r.id === 'abba' && r.props?.includes('rice-bundle')), `${id}: tied rice cloth continuity`);
}
const sickleScene = byId('c05-the-sickle');
assert.ok(sickleScene.clip.def.roles.some(r => r.id === 'momena' && r.props?.includes('sickle') && r.props?.includes('rice-stalks')));
const lesson = byId('c25-rowing-lesson').tl;
const lessonCue = lesson.narr.find(n => n.text.includes('সোহেল দুই হাতে বৈঠা'));
assert.ok(lessonCue);
const beforeDeparture = frameOf(lesson, lessonCue.f0);
const afterDeparture = frameOf(lesson, lessonCue.f0 + 220);
assert.equal(beforeDeparture.ctx.boatDrift, 0);
assert.ok((afterDeparture.ctx.boatDrift ?? 0) > 150, 'boat departs during the rowing lesson');
for (const id of ['roni', 'sohel']) {
  const delta = afterDeparture.actors.find(a => a.id === id)!.x - beforeDeparture.actors.find(a => a.id === id)!.x;
  assert.ok(delta > 150, `${id} stays with the departing boat`);
}

// Opening: the docking animation carries everyone with the hull, followed by
// a genuinely reclining, shivering passenger and cue-specific care action.
const startTimeline = opening.tl;
const dockStart = frameOf(startTimeline, 0);
const dockEnd = frameOf(startTimeline, 160);
assert.ok((dockStart.ctx.boatDrift ?? 0) > 200);
assert.equal(dockEnd.ctx.boatDrift, 0);
for (const id of ['roni', 'momena', 'rahim']) {
  const a = dockStart.actors.find(x => x.id === id)!;
  const b = dockEnd.actors.find(x => x.id === id)!;
  assert.ok(a.x - b.x > 200, `${id} moves with the arriving boat`);
}
const elder1 = frameOf(startTimeline, 450).actors.find(a => a.id === 'rahim')!;
const elder2 = frameOf(startTimeline, 453).actors.find(a => a.id === 'rahim')!;
assert.ok(Math.abs((elder1.visualRotate ?? 0) - 90) < 2);
assert.notEqual(elder1.visualRotate, elder2.visualRotate, 'elder visibly shivers');
const openingDialogue = byId('c02-abba-asks').tl;
const wipe = openingDialogue.narr.find(n => n.text.includes('মুখ মুছাইতে'))!;
assert.ok(frameOf(openingDialogue, Math.floor((wipe.f0 + wipe.f1) / 2)).actors.find(a => a.id === 'momena')!.wipeCloth);
assert.ok(!frameOf(openingDialogue, wipe.f0 - 1).actors.some(a => a.wipeCloth));
// Dialogue mouth animation is restricted to the attributed speaker's quote,
// and stays closed for the surrounding narrator-only introduction.
const speech = openingDialogue.lines.find(l => l.who === 'momena')!;
for (let f = wipe.f0; f <= wipe.f1; f += 10)
  assert.ok(!frameOf(openingDialogue, f).actors.find(a => a.id === 'momena')!.mouth.speaking);
const voiced = Array.from({length: speech.end - speech.start + 1}, (_, i) => speech.start + i)
  .find(f => parseInt(openingDialogue.audio!.mouthVoice![f], 36) / 35 > 0.2);
assert.notEqual(voiced, undefined);
assert.ok(frameOf(openingDialogue, voiced!).actors.find(a => a.id === 'momena')!.mouth.speaking);

// Across the film, dialogue mouths read the exact clip-local audio frame,
// including true pauses (no one-frame holdover after speech stops).
for (const clip of film.clips) {
  const tl = compile(clip.key, 1, { audio: clip.audio });
  assert.equal(clip.audio.mouthVoice?.length, clip.frames);
  for (const line of tl.lines) {
    for (let f = line.start; f <= line.end && f < clip.frames; f++) {
      const amp = parseInt(clip.audio.mouthVoice![f], 36) / 35;
      const actor = frameOf(tl, f).actors.find(a => a.id === line.who)!;
      // Drinking/eating can independently open a mouth, so only assert speech
      // at frames with voice; silence is checked in an isolated dialogue below.
      if (amp > 0.1) assert.ok(actor.mouth.speaking, `${clip.def.id}: ${line.who} f${f}`);
    }
  }
}
const quiet = Array.from({length: speech.end - speech.start + 1}, (_, i) => speech.start + i)
  .find(f => f > speech.start && parseInt(openingDialogue.audio!.mouthVoice![f - 1], 36) / 35 > 0.1 && parseInt(openingDialogue.audio!.mouthVoice![f], 36) / 35 <= 0.1);
assert.notEqual(quiet, undefined);
assert.equal(frameOf(openingDialogue, quiet!).actors.find(a => a.id === 'momena')!.mouth.speaking, false);
const openingCues = ['কারও কোলে', 'বুইড়া মানুষ', 'নৌকার এক কোনায়', 'নৌকার বৈঠা হাতে', 'আম্মা উঠানে'].map(text => startTimeline.narr.find(n => n.text.includes(text))!.f0);
assert.ok(openingCues.every((f, i) => i === 0 || f > openingCues[i-1]), 'opening camera cues follow narration order');

// Visual sprint regression: these are staging invariants, not a substitute
// for reviewing the rendered animation or listening to the narration.
const hazardTimeline = byId('c17-bamboo-post').tl;
assert.equal(frameOf(hazardTimeline, 0).ctx.boatHazard, false);
assert.equal(frameOf(hazardTimeline, 97).ctx.boatHazard, true);
assert.equal(hazardTimeline.cast.find(c => c.id === 'momena')!.spot, 'n5');
const disembark = byId('c19-dry-cloth').tl;
for (const f of [220, 740, 1260]) {
  const actors = frameOf(disembark, f).actors;
  const mother = actors.find(a => a.id === 'momena')!;
  const child = actors.find(a => a.id === 'sohel')!;
  assert.equal(child.x - mother.x, 75);
  assert.equal(child.y - mother.y, 2);
}
const confession = frameOf(byId('c21-abba-confesses').tl, 1000).actors.find(a => a.id === 'narrator')!;
assert.ok(confession.fc.smile <= 0 && !confession.laugh);
assert.equal(frameOf(byId('c29-small-fish').tl, 80).ctx.hideForegroundPlant, true);
assert.equal(frameOf(byId('c08-the-book').tl, 80).ctx.hideForegroundPlant, false);

// Shared rescue-boat staging keeps the same passengers in the same seats
// across consecutive shots and separates each row horizontally.
const boatRows = [['care', 'preg', 'sisB', 'kid2', 'sisA', 'kid1'], ['rahim', 'rwife', 'momena', 'sohel', 'kid3']];
for (const id of ['c16b-boat-loaded', 'c17-bamboo-post', 'c18-return-lesson']) {
  const group = frameOf(byId(id).tl, 100).actors;
  for (const row of boatRows) {
    const xs = row.map(name => group.find(a => a.id === name)!.x);
    for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 120, `${id}: seats are separated`);
  }
}

// The return route halts at the snag, then resumes during Roni's turn;
// the three recorded ledger values appear only during the relevant cue.
assert.equal(frameOf(hazardTimeline, 100).ctx.routeFrame, frameOf(hazardTimeline, 400).ctx.routeFrame);
assert.ok(frameOf(hazardTimeline, 620).ctx.routeFrame! > frameOf(hazardTimeline, 400).ctx.routeFrame!);
const ledgerTl = byId('c20-ledger-found').tl;
const ledgerNarr = ledgerTl.narr.find(n => n.text.includes('জালালের দুই মৌসুমের ফসলের ভাগ'))!;
const { LedgerInsert } = await import('../src/engine/LedgerInsert');
assert.equal(LedgerInsert({tl: ledgerTl, f: ledgerNarr.f0 - 1}), null);
assert.ok(LedgerInsert({tl: ledgerTl, f: Math.floor((ledgerNarr.f0 + ledgerNarr.f1) / 2)}));
assert.equal(LedgerInsert({tl: ledgerTl, f: ledgerNarr.f1 + 1}), null);

// All eleven roof passengers transition to their corresponding loaded seats.
const boarding = byId('c16-boarding');
const fullyLoaded = byId('c16b-boat-loaded');
const boardingNames = boatRows.flat();
for (const id of boardingNames) {
  const initial = frameOf(boarding.tl, 0).actors.find(a => a.id === id)!;
  const last = frameOf(boarding.tl, boarding.clip.frames - 1).actors.find(a => a.id === id)!;
  const next = frameOf(fullyLoaded.tl, 0).actors.find(a => a.id === id)!;
  assert.ok(last.x > initial.x + 100, `${id}: crossed from roof into boat`);
  assert.ok(Math.abs(last.x - next.x) < 1 && Math.abs(last.y - next.y) < 8, `${id}: consistent loaded seat`);
}
const caught = hazardTimeline.narr.find(n => n.text.includes('বাঁশের খুঁটিতে'))!;
const turnCue = hazardTimeline.narr.find(n => n.text.includes('নৌকাডা ঘুরাইল'))!;
const bump = byId('c17-bamboo-post').clip.def.sfx?.find(s => s.n === 'bump');
assert.ok(bump && bump.at * 30 >= caught.f0 && bump.at * 30 <= caught.f1, 'bump sound is scheduled within the estimated snag cue');
assert.equal(frameOf(hazardTimeline, turnCue.f0 - 1).ctx.routeFrame, 55);
assert.ok(frameOf(hazardTimeline, turnCue.f0 + 30).ctx.routeFrame! > 55);
