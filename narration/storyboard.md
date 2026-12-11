# ULTRA-DETAILED STORYBOARD
## যে বিধবাকে ধানচোর বলছিলাম, বন্যার রাইতে তার দেখানো পথেই বাঁচল এগারোজন মানুষ

**Production:** Remotion + React + SVG, code-based 2D animation  
**Style reference:** `FIXED STYLE(1).zip` (user-provided)  
**Canvas:** 1920 × 1080  
**Frame rate:** 30 FPS (matches the uploaded reference project's `FPS = 30`)  
**Estimated runtime:** 25:00–26:00; editorial timings are provisional and must be retimed to the final narration audio.  
**Visual method:** Reuse the reference project's character renderer, rig, scene-depth sorting, camera system, prop language and palette. Build every new background and object as code-based SVG/React; do not use generated-AI images, stock backgrounds or raster scene plates.  
**Narration:** One continuous male narrator. Lip-sync only when a character is visibly speaking quoted dialogue. During descriptive narration, visible characters keep their mouths closed unless the narration is explicitly their spoken line.

---

# 1. DIRECTOR'S INTENT

The story must feel like a lived-in rural Bangladeshi village, not a generic cartoon village. The characters retain the reference style's simple geometric construction, expressive eyes, clear silhouettes and thick dark-plum outlines. The richness must come primarily from the environments, staging, props, depth, camera composition, lighting and small purposeful movements.

The emotional centre is not the flood itself. It is the narrator's gradual recognition that he judged Momena without knowing the unpaid labour and dignity behind her claim. The flood makes the characters depend on her knowledge; the ledger later proves her claim. Do not turn Momena into a flawless saint, and do not turn the father into a one-dimensional villain. Their restraint and discomfort should feel human.

**Visual hierarchy:**
1. Character silhouettes and expressions remain instantly readable.
2. Important props (sickle, old ledger, rice measure, oar, boat rope) must be visually clear.
3. Background detail supports place and story but must not compete with faces.
4. Environmental movement should be subtle and continuous, never random.
5. Every camera move must reveal information, intensify emotion or guide attention.

# 2. STYLE LOCK — MATCH THE UPLOADED REFERENCE

## Preserve
- Thick, dark plum/ink outlines, approximately 3–5 px at the 1920×1080 master canvas, with heavier outer contours and lighter internal detail.
- Simple vector-built heads, torsos, arms and legs; clear hand shapes; large expressive eyes; small readable mouths; restrained nose/eyebrow shapes.
- Warm, muted illustrated palette: cream, dusty tan, terracotta, mustard, teal, leaf green, muted blue, plum and charcoal.
- Flat colour blocks with limited secondary shading, contact shadows and graphic highlights.
- Slight paper/grain treatment only as a finishing layer. Do not add noisy texture to faces.
- Character scale and proportions consistent with the ZIP's `CharacterView`, skeleton and rig approach.

## Expand without changing the style
- Add more background architecture: tin-roof homes, mud-plastered walls, bamboo fencing, courtyards, raised plinths, tube-wells, cattle sheds, storage jars, drying lines, handcarts, school furniture and field boundaries.
- Use three clear depth planes: foreground occluders, midground story action, deep background silhouettes and landscape.
- Use multiple light/shadow shapes: roof shade, tree canopy shadows, window light, lightning flashes, reflected water light and warm dawn edges.
- Add local micro-life: rice leaves swaying, distant birds, hens scratching, ducks crossing a puddle, smoke from a clay stove, a loose cloth moving in wind, water drops from an eave, insects near a lamp.
- Use custom SVG patterns for mud, corrugated tin, woven bamboo, rice stalks, pond ripples and old wood. Keep each texture low-contrast and limited to its surface.

## Palette guide
Use the uploaded project colours as the main family, not a new unrelated palette:
- Ink: `#2B1D33`
- Paper / cream: `#FBF3E4`, `#FFFAF0`
- Mustard: `#E3A83B`
- Teal: `#2F7F7A`
- Rose / terracotta: `#D9503F`
- Leaf green: `#4F8A4A`, `#7F9A55`
- Muted blue: `#3B6EA5`
- Earth: warm clay, dry mud, dusty tan and brown variants.
- Flood palette: blue-grey, muted slate, deep desaturated teal, storm violet; reserve warm lantern/window light as contrast.

**Important:** Do not imitate photorealism, 3D rendering, anime, glossy gradients or a new outline style. Add detail through vector layers and authored shapes while retaining the same illustrated 2D language.

# 3. CONTINUITY FIXES TO APPLY TO THE SCRIPT / ANIMATION

These are required so the finished film does not contradict itself:

1. **Fajr timing:** The opening boat arrival and the rescue sequence must match. Use: the boat reaches the courtyard shortly after the Fajr azan begins. In the rescue sequence, the azan starts while the boat is returning; the boat reaches the house shortly afterwards. Do not say it returns before the azan in one place and after it in another.
2. **Boat location:** Momena warns the family to move the boat to high ground. The father quietly follows that advice after dismissing the warning publicly. Show him moving the large empty cargo boat from the low ghat to the raised courtyard edge before the storm. This explains why the brothers can launch it during the flood.
   - **Required narration insert:** “রাইতে সবাই ঘুমাইয়া পড়ার পর দেখি, আব্বা আর রনি নৌকাডা ঘাট থেইকা উঠানের উঁচা পাশে তুইলা রাখতাছে। তখন বুঝি নাই, আব্বা মোমেনার কথাডা মনে রাখছিল।” This line is needed because the current narration does not yet explain the move.
3. **Momena's paddy claim:** Show her setting aside only a small portion / checking the outstanding share, not secretly clearing the whole field. The ledger later confirms that Jaalal's unpaid share was six maunds. Her claim is about unpaid labour, not random theft.
4. **Eleven rescued people:** Maintain exactly eleven villagers as passengers: Momena, Sohail, Rahim Chacha, Rahim Chacha's wife, two sisters, the sisters' three children, the school caretaker and one pregnant woman. Narrator and Roni are the two rescuers, not part of the eleven.
5. **Boat capacity:** Use a broad, flat-bottomed agricultural cargo boat, empty of paddy sacks, with enough deck area for eleven seated passengers plus two rowers. Keep the passengers low and distribute their weight evenly.
6. **Old canal:** The old canal is not magically created by the flood. It is a real, shallow seasonal channel whose entrance is hidden by the bamboo grove and water plants in the dry season. During monsoon, it carries water and becomes navigable. Momena knows it from travelling with Jaalal.
7. **School geography:** Design the village primary school as a low two-storey flood-resilient building with an accessible upper veranda/roof edge. The eleven people shelter on the raised upper level, making the rescue staging physically readable.
8. **Ledger math:** The ledger must read: total due = eight maunds; already paid = two maunds; outstanding = six maunds. The father returns exactly the six maunds owed. Do not depict an unexplained extra amount as legal debt.
9. **Seasonal continuity:** The dispute happens before / early in monsoon. The flood happens in the same rainy season. The ledger and apology occur after the floodwater recedes. The final harvest is the following season, roughly a year later.
10. **Narrator's judgement:** Early shots must show that the narrator is dismissive and proud, but not cartoonishly cruel. His shame should develop gradually after seeing Momena's competence and then reading the ledger.

# 4. CHARACTER BIBLE — LOCKED DESIGNS

Do not redesign characters between scenes. Use fixed `CharSpec` IDs and a persistent costume palette. Expressions, posture and lighting may change; face proportions, hair, outfit and colour identity must not.

| Character ID | Age / build | Visual design | Costume lock | Performance notes |
|---|---|---|---|---|
| `NARRATOR_OLDER_BROTHER` | 23–26, medium build | Slightly long oval face, short black hair, thick brows, clean-shaven; confident eyes early, lowered gaze later | Muted blue/teal cotton shirt, deep charcoal or indigo lungi, simple sandals | Starts self-assured and judgemental; later avoids eye contact, has small hesitant gestures, finally speaks calmly. |
| `RONI` | 18–21, slim | Narrower face than narrator, short neat hair, clean-shaven, alert eyes | Muted leaf-green shirt, dark blue lungi/trousers, sandals; sleeves rolled for flood sequence | Quiet, practical, loyal to Sohail; decisive under pressure. No superhero posturing. |
| `ABBA` | 58–63, stocky | Broad face, salt-and-pepper moustache, slightly heavy eyelids, mild forehead lines | Off-white / cream panjabi, checked lungi, faded gamchha | Avoids Momena's gaze early; cautious but ashamed later. Keep his performance restrained. |
| `AMMA` | 50–56, medium build | Warm face, tired but expressive eyes, hair tied back | Muted mustard / dusty teal sari, anchal over shoulder | Reacts through looks and hand movements; worried during flood, quietly caring to Momena. |
| `MOMENA` | 38–43, lean | Sun-browned skin, angular but kind face, tired eyes, tied hair partly covered by sari anchal | Faded plum / muted brick sari, old blue-grey anchal, simple sandals or barefoot in field | Self-respecting, practical, guarded. Never make her permanently sad or angelic. She can show anger, fatigue, resolve and restrained warmth. |
| `SOHEL` | 10, slim child | Rounder face, large eyes, short dark hair | Faded teal / mustard shirt, dark shorts, worn sandals or bare feet | Attached to Roni; observes adult tension; shy but not silent in every scene. |
| `JAALAL_MEMORY` | 35–42, medium build | Memory-only appearance; broad shoulders, working hands, friendly face | Simple faded shirt, lungi, gamchha | Appears only in brief memory inserts / visual recollection. Never as a ghost or supernatural presence. |
| `RAHIM_CHACHA` | 65–70, thin | Grey beard, lined face, stooped posture | Cream panjabi, muted brown lungi, grey gamchha | Exhausted and frightened during flood; no broad comic expressions. |
| `RAHIM_WIFE` | 60–65, medium build | Weathered face, grey hair partly covered | Desaturated green / grey sari | Holds her husband's arm; shivers from cold. |
| `SISTER_A` / `SISTER_B` | 18–30 | Distinct heights and face shapes | One muted rose sari, one faded mustard / teal sari | Protective of children; must remain visually distinguishable. |
| `CHILD_1` / `CHILD_2` / `CHILD_3` | 3–9 | Three distinct heights and silhouettes | Simple village clothes in muted red, blue and green | One clings to mother, one sleepy, one frightened. Do not animate them all identically. |
| `SCHOOL_CARETAKER` | 50–58 | Slightly stocky, short hair, light moustache | Pale shirt, lungi, gamchha | Helps people board; uses one arm to steady the pregnant woman. |
| `PREGNANT_WOMAN` | 25–32 | Medium build with respectfully indicated pregnancy | Muted green sari, dark shawl | Exhausted, supported by caretaker and seated centrally in boat. No sensationalised distress. |

# 5. LOCATION / BACKGROUND BIBLE

Build each as a new dedicated SVG/React scene component where indicated. Existing ZIP scenes (courtyard, ghat, rainy-home, street, lane, tea-stall, bazaar) can be adapted as starting points, but do not simply reuse the same background for every event. New scene components must retain the existing `SceneDef` architecture and depth-layer conventions.

## BG_01 — Flooded family courtyard at dawn (NEW)
- Foreground: wet mud yard, shallow flowing water, floating straw, one tipped stool, a clay pot, a rope tied to a post.
- Midground: broad cargo boat, family veranda, stairs / raised plinth, wooden door, two bamboo posts, hanging gamchha.
- Background: tin-roof house, mango tree silhouette, banana trees, distant flooded field and pale dawn horizon.
- Motion: surface ripples drift left-to-right; hanging cloth moves gently; boat rocks 1–2 degrees; distant bird silhouettes cross once.
- Lighting: cool dawn blue-grey with warm pale gold edge on faces and roofline.

## BG_02 — West paddy field (NEW)
- Foreground: paddy leaves crossing lower frame, small muddy ridge / field bund, scattered cut stalks.
- Midground: Momena, narrator, sickle, small measured bundle of paddy; field water glints.
- Background: layered rice plots, distant bamboo grove, two tin-roof houses, coconut / date palms, a narrow footpath, egrets.
- Details: visible variation in rice height, water channels, a scarecrow made from old shirt, small drainage ditch.
- Motion: rice heads sway in separate wind phases; two birds lift from the bund; a dragonfly crosses foreground once.
- Lighting: warm late-afternoon sun, long soft shadows, muted amber highlights.

## BG_03 — Family veranda / hookah corner (NEW interior-facing composition)
- Timber posts, worn plaster wall, woven bamboo mat, old wooden chair, hookah, metal water pot, calendar without legible microtext, storage shelf, folded gamchha.
- Exterior visible through veranda: courtyard, mango tree and far paddy strip.
- Lighting: warm bounce from courtyard, shaded roof interior.
- The father sits near the same post in every return shot; use a fixed spatial anchor.

## BG_04 — Momena's modest courtyard (NEW)
- Small mud-plastered house with patch-repaired tin roof, bamboo fence, low gate, drying clothes, earthen stove, clay pots, worn stool, handpump, small chicken pen, stacked firewood and a narrow footpath.
- Do not make the home grotesquely poor. It should be modest, maintained and lived-in.
- Motion: smoke from stove, one hen scratching, cloth flutter, water dripping from one roof corner after rain.
- Lighting: overcast soft daylight; no pity-filter.

## BG_05 — Village lane and shared mango tree (NEW variation)
- Earthen lane with footprints, puddles, bamboo fence, a neem/mango canopy, distant pond edge, two neighbouring houses and a small tea vendor cart in deep background.
- Add background villagers doing purposeful tasks: woman carrying water pot, boy with schoolbag, man cycling past, two children playing marbles.
- Keep extras low contrast and behind main action.

## BG_06 — West embankment and old canal entrance (NEW)
- Raised earthen embankment, small cracks, grass tufts, muddy bank, hidden canal mouth behind a bamboo grove, water plants and a leaning tree.
- The canal should visually continue behind the bamboo, not end abruptly. Establish its geography in daylight before using it at night.
- Add a small wooden marker / old mooring post and a distinctive bent bamboo trunk as landmarks that reappear in the rescue sequence.

## BG_07 — Stormy family courtyard (NEW weather variant)
- Same family yard geometry as BG_01 but water rises from ankle to knee level across shots.
- Roof gutter overflow, roof drip lines, loose banana leaves bending, cattle shed, one cow tied on raised ground, door panels rattling.
- Lightning should briefly reveal background geometry; no continuous flashing.
- Blue-grey / muted violet storm lighting with warm lamp light from veranda.

## BG_08 — Flooded village navigation route (NEW multi-layer moving scene)
- Foreground: close water ripples and occasional floating leaf / straw crossing camera; no debris hitting characters randomly.
- Midground: moving boat with clear water contact, wake, oars and occupants.
- Background: half-submerged fences, tin roofs, tree trunks, banana plants, a floating hay bundle, distant palms, electric poles with wires above water.
- Use 3 parallax layers. Foreground water moves faster than midground houses; far landscape moves very slowly.
- The route must match geography: courtyard → flooded lane → bamboo-grove landmark → old canal → school.

## BG_09 — Two-storey village primary school flood shelter (NEW)
- Modest concrete school building, lower floor partly submerged, upper veranda/roof edge with painted railings, broad windows, visible stairwell, faded school signboard with simple readable Bangla if needed.
- Add school bell, flagpole, wall poster shapes, waterline marks, one broken classroom chair visible through window.
- The upper shelter area must comfortably hold eleven characters. Stage them in a readable row / cluster with safe silhouettes.
- Storm light; lightning can reveal the school sign and roofline but must not create strobing.

## BG_10 — Family room and ledger table (NEW)
- Interior: wooden almirah, metal trunk, old blue ledger, folded land papers, pen, small oil lamp / bulb, woven mat, wall shelf, tin roof underside.
- Establish the almirah's position early enough for the ledger reveal to feel spatially consistent.
- Light is still daylight after flood, soft and neutral; the ledger receives a controlled close-up light.

## BG_11 — Harvest field after one year (NEW seasonal variant of BG_02)
- Rice is golden and ready; bundles stacked; bamboo measuring pole; weighing scale; jute sacks; hand-written share ledger on a low wooden stool.
- Add workers cutting, binding and carrying paddy in deep background. Their action must be purposeful and varied.
- Warm late-afternoon light with long field shadows.

## BG_12 — Pond / canal bank at sunset (NEW ending location)
- Quiet water with reflected orange sky, mud bank, moored boat, bamboo pole, water hyacinth at frame edges, distant hut lights, a few birds returning to trees.
- foreground reeds frame the boat without covering character faces.
- Water surface has slow layered ripples, not a flat static colour.
- Sunset is warm, quiet and restrained; no exaggerated golden glow.

# 6. PROP BIBLE — KEEP OBJECTS CONSISTENT

- **Sickle:** old curved steel blade with wooden grip; same shape and brown grip in every field scene.
- **Paddy bundle:** tied with straw; small amount set aside during dispute; later show six maunds as measured sacks / baskets, not a single unrealistic giant bundle.
- **Blue ledger:** worn blue cloth cover, yellowed pages, dark handwritten entries. The close-up must visibly convey `মোট ৮ মণ / দেওয়া ২ মণ / বাকি ৬ মণ` without clutter. No random changing handwriting.
- **Hookah:** same brown clay base and stem, on the same veranda stool.
- **Boat:** wide low-sided wooden agricultural cargo boat; brown planks, visible ribs, simple painted bow detail, a distinct repaired plank on the starboard side. Keep same hull proportions in every shot.
- **Oars:** two long wooden oars, one assigned to narrator / one to Roni depending on blocking. Hands must visibly grip the handles; oar blade must enter water at the correct angle.
- **Rope:** thick brown mooring rope, tied to the same front post when boat is parked.
- **School torch:** small metal flashlight; beam cone direction must match the holder's hand.
- **Dry cloth:** faded cream / pale blue towel from Amma, used only after rescue.
- **Rice sacks:** consistent jute texture and size; labels should not change.
- **Weighing scale:** simple hanging / platform scale with visible hanging pan and weight; use it to establish the exact due amount.
- **Custom story props:** implement sickle, ledger, rice sack, rice-measuring container, hanging scale, mooring rope and school torch as dedicated SVG prop components (or extend `PropKind` and `PropArt`). Do not draw these as vague placeholder icons.

# 7. CHARACTER PERFORMANCE / ANIMATION RULES

- Use the reference project's `CharacterView`, rig solver, depth sorting, scene layers and camera system. Do not rebuild a second incompatible character system.
- Use the rig's planted-foot / IK logic. Every walk cycle must show alternating foot plant, hip shift, body bounce and arm counter-swing. No skating, floating feet, knee reversal or foot-through-ground.
- Hands must meet props: sickle grip, book transfer, oar handle, boat rope, ledger page and rice sack. No near-miss contact.
- Keep left/right orientation consistent within a shot. If a character turns, rotate the whole torso/head and update eye direction; do not mirror only the face.
- Character eye-lines must target the person/object they are addressing. Do not let characters stare into camera without narrative reason.
- Keep facial acting legible: Momena's restrained hurt is a lowered brow and tightened mouth, not permanent crying; narrator's guilt appears through lowered eyes and interrupted gestures; Abba's shame is a still body and avoided gaze.
- Dialogue lip-sync only on the visibly speaking character. Narration mouth stays closed. During a spoken quote inside narration, animate the quoted speaker only.
- Use mouth-shape / viseme changes linked to audio syllables where available; do not cycle mouth shapes randomly.
- Background extras should have low-amplitude purposeful loops: walking, carrying, sweeping, tending livestock, or watching. No random limb twitching.
- Boat movement requires hull bob, slight pitch, wake and rower counter-motion. Characters in the boat sit low with bent knees / stable posture; no standing on unstable boat unless a specific action requires it.
- Water does not pass through hulls, banks, buildings or characters. Maintain occlusion order: foreground ripple → boat hull → passengers / rowers as appropriate.
- Lightning is a single controlled flash with short recovery, not rapid flashing.

# 8. CAMERA LANGUAGE

- **Establishing wides:** 1.0–1.05× scale, reveal the geography and environment.
- **Medium two-shots:** 1.15–1.25×, use for relationship and dialogue blocking.
- **Close-ups:** 1.30–1.45×, use for key lines, ledger figures, hands, eyes and small emotional changes.
- **Slow push-ins:** 2–4% over 3–6 seconds only when the emotional focus genuinely tightens.
- **Lateral tracking:** use for walking through fields, moving along the lane and boat navigation.
- **Boat POV:** only short segments; alternate with side-wide and close shots so geography remains understandable.
- **No constant camera shake.** Handheld motion is reserved for severe storm / boat instability, with small amplitude.
- Use match cuts: sickle blade → curved boat oar; blue ledger cover → blue-grey flood reflection; rice stalks → reeds at sunset.

# 9. MASTER STORYBOARD — SEQUENCE BY SEQUENCE

Timings below are estimated edit targets, not word-accurate narration alignment. The final Remotion timeline must be shifted to the actual voice track. The numbered shots are production units; several can be extended / shortened without changing story logic.

---

## SEQUENCE 01 — COLD OPEN: THE BOAT RETURNS
**Target:** 00:00–01:20  
**Location:** BG_01, flooded family courtyard at dawn  
**Narrative purpose:** Begin with the impossible reversal: the woman called a thief is among the people the family has rescued.

### SHOT 01 — Dawn flood establish
- **Duration:** 14 sec (420 frames)
- **Camera:** Very wide high-angle aerial-style glide, then descend slightly toward the courtyard. Keep the family home at screen-left and waterlogged lane at screen-right.
- **Visual:** Floodwater covers the yard and path. The broad cargo boat approaches slowly. Distant tin roofs, bamboo fences, banana leaves and a submerged footpath establish the village.
- **Action:** Boat glides into frame with a low wake. Two distant villagers stand on a roofline.
- **Environment animation:** Water ripples move consistently toward the courtyard; loose straw drifts; a hanging gamchha moves under the veranda.
- **Lighting:** Cool dawn slate-blue with a thin pale-gold horizon.
- **Audio:** Narration starts immediately; low floodwater ambience, soft wind, distant azaan beginning near the end of the shot.

### SHOT 02 — Boat at courtyard edge
- **Duration:** 18 sec (540 frames)
- **Camera:** Eye-level medium-wide from the courtyard; boat occupies lower centre.
- **Visual:** Show the boat's repaired plank and wet wooden ribs. Eleven villagers are present, arranged in readable clusters; narrator and Roni are the rowers.
- **Action:** Roni uses the oar to steady the bow. Narrator holds the rope and guides it to the raised veranda edge.
- **Continuity:** Exactly eleven rescued passengers. Do not accidentally duplicate one of the children in the crowd.
- **Audio:** Oar knocks gently against wood; water slaps hull.

### SHOT 03 — Momena and Sohail
- **Duration:** 15 sec (450 frames)
- **Camera:** Medium close-up, slightly low angle from boat level.
- **Visual:** Momena sits in a corner with Sohail held close. Her faded anchal is wet; Sohail shivers. Behind them are the silhouettes of other rescued villagers.
- **Action:** Momena wipes Sohail's cheek. She does not look at the narrator.
- **Expression:** Momena exhausted and guarded, not smiling. Narrator watches her from foreground blur.
- **Audio:** Narration: the narrator recognises the woman he called a thief.

### SHOT 04 — Abba asks if everyone is safe
- **Duration:** 18 sec (540 frames)
- **Camera:** Medium two-plane composition: Abba on veranda foreground, boat and passengers behind.
- **Action:** Abba steps down from the veranda, one hand braced on a post. He asks whether everyone is safe. Roni answers with a tired nod.
- **Lip-sync:** Abba and Roni only during their quoted dialogue. All other mouths closed.
- **Lighting:** Warm veranda light softly touches Abba's face against cool floodlight.

### SHOT 05 — The question that opens the flashback
- **Duration:** 15 sec (450 frames)
- **Camera:** Close-up on narrator's eyes, then rack-like graphic focus shift to Momena's hand gripping Sohail's shoulder.
- **Action:** Narrator's gaze drops. Momena asks for warm water for her son; Amma turns toward the kitchen.
- **Transition:** A water ripple crosses the lens and becomes a paddy-field irrigation channel. Cut / match dissolve to four months earlier.
- **Audio:** Keep music restrained; no moral statement on screen.

---

## SEQUENCE 02 — FOUR MONTHS EARLIER: THE WEST PADDY FIELD
**Target:** 01:20–04:10  
**Location:** BG_02  
**Purpose:** Establish the land, Momena's unpaid claim, the narrator's wrong assumption and Abba's avoidance.

### SHOT 06 — The land before the dispute
- **Duration:** 20 sec (600 frames)
- **Camera:** Wide landscape pan from left to right across two bighas of paddy.
- **Visual:** Layered rice plots, mud ridges, narrow irrigation channel, bamboo boundary, distant tin roofs, palms and a white egret.
- **Action:** Wind ripples the rice heads in waves, not all at the same time. One farmer in deep background binds a sheaf.
- **Audio:** Narration describes the low field and winter crop.

### SHOT 07 — Momena checking the paddy share
- **Duration:** 24 sec (720 frames)
- **Camera:** Medium-wide, Momena on screen-right, narrator entering from screen-left along the bund.
- **Visual:** Momena holds the sickle down at her side and separates a small bundle of ripe stalks. She is checking the crop amount, not secretly clearing the field.
- **Action:** She measures a small bundle with her hands and places it beside the bund.
- **Continuity:** Show only a small separated bundle; never depict her stealing sacks or cutting the whole plot.

### SHOT 08 — First confrontation
- **Duration:** 24 sec (720 frames)
- **Camera:** Medium two-shot at eye level; slight push-in as narrator confronts her.
- **Blocking:** Narrator stands on the raised bund, Momena remains in the field below. Their height difference comes from ground level, not character scale.
- **Action:** Narrator points toward the land; Momena calmly turns to face him.
- **Dialogue cue:** Narrator asks what she is doing. Momena replies that she is checking her husband's due share.
- **Lip-sync:** Only the speaker's mouth moves; listener maintains eye-line.

### SHOT 09 — “পাওনা কি মানুষ মরলে মাইরা ফালাইতে হয়?”
- **Duration:** 22 sec (660 frames)
- **Camera:** Close-up Momena, 1.35×; background paddy becomes simplified but still layered.
- **Action:** Momena's eyes stay steady; her mouth tightens after the line. She lowers the sickle point toward the ground.
- **Expression:** Hurt and dignity, not angry shouting.
- **Lighting:** Warm side light catches her cheek; soft paddy shadow across anchal.

### SHOT 10 — Narrator's insult
- **Duration:** 20 sec (600 frames)
- **Camera:** Reverse close-up on narrator.
- **Action:** He gestures with one hand, then drops it. His chin lifts slightly, showing arrogance.
- **Dialogue cue:** He calls her a thief / tells her to ask Abba.
- **Performance:** Do not exaggerate into villainy; he believes he is defending family property.

### SHOT 11 — Momena's final warning
- **Duration:** 18 sec (540 frames)
- **Camera:** Side medium shot. Momena sets the small paddy bundle down and starts walking toward the lane.
- **Action:** She turns once, says Abba knows the truth, then exits behind the banana leaves / bamboo fence.
- **Environment:** Rice heads continue swaying; the field becomes empty after she exits.

### SHOT 12 — Abba with hookah
- **Duration:** 24 sec (720 frames)
- **Location:** BG_03.
- **Camera:** Interior-to-veranda medium shot; Abba seated on fixed stool, hookah in foreground.
- **Action:** Narrator enters from courtyard, tells him what happened. Abba pauses, exhales, avoids eye contact.
- **Dialogue cue:** “ওর কথা নিয়া মাথা ঘামাস না” and narrator asks why she is taking the crop.
- **Prop contact:** Abba's hand must actually hold the hookah stem; no floating fingers.

### SHOT 13 — Abba avoids the full answer
- **Duration:** 18 sec (540 frames)
- **Camera:** Tight two-shot with a veranda post between the characters, visually separating them.
- **Action:** Abba tells narrator not to interfere and says he will speak to her later. Narrator leaves unconvinced.
- **Subtext:** Abba's eyes move briefly toward the almirah room, hinting at the ledger.
- **Audio:** Hookah bubble / exhale, distant hens.

---

## SEQUENCE 03 — RONI AND SOHEL: TWO CHILDHOODS, TWO ATTITUDES
**Target:** 04:10–06:40  
**Locations:** BG_05, BG_04  
**Purpose:** Show the bond that will motivate the rescue, and the narrator's prejudice.

### SHOT 14 — Boys at the pond edge
- **Duration:** 25 sec (750 frames)
- **Camera:** Wide side view of small pond, bamboo fishing rods in foreground.
- **Visual:** Pond edge, water hyacinth, duck pair, banana grove, distant houses and a narrow path.
- **Action:** Roni and Sohail sit side by side, fishing. Sohail's line jerks; he nearly drops the rod; Roni steadies it.
- **Animation:** Correct hand-to-rod contact; subtle reflected ripples.

### SHOT 15 — Sharing the old shirt
- **Duration:** 25 sec (750 frames)
- **Camera:** Medium two-shot under mango tree.
- **Action:** Roni hands Sohail a folded shirt. Sohail accepts it shyly with both hands.
- **Expression:** Roni matter-of-fact; Sohail's eyes brighten, then he looks down.
- **Prop:** Shirt remains folded until it is in Sohail's hands.

### SHOT 16 — Narrator questions Roni
- **Duration:** 25 sec (750 frames)
- **Camera:** Medium three-quarter; narrator enters behind, slightly taller in frame due to closer plane.
- **Action:** Narrator gestures toward the shirt; Roni replies without raising his voice.
- **Dialogue cue:** “একটা শার্ট দিলে তোর কী ক্ষতি?”
- **Lip-sync:** Roni while speaking; narrator mouth closed while listening.
- **Blocking:** Roni and Sohail do not overlap; narrator does not pass through either character.

### SHOT 17 — Momena returns the schoolbook
- **Duration:** 25 sec (750 frames)
- **Location:** BG_05, edge of BG_04 courtyard.
- **Camera:** Medium from inside family yard looking out through open bamboo gate.
- **Action:** Momena stands outside with the book; Roni brings it to her. Narrator is visible near a post.
- **Prop contact:** Book visibly transfers from Roni's hand to Momena's two hands.

### SHOT 18 — “চোরের লগে মিশতে হয় না”
- **Duration:** 25 sec (750 frames)
- **Camera:** Shot/reverse-shot: narrator medium close-up, then Momena reaction.
- **Action:** Narrator delivers insult; Momena pauses, absorbs it, then takes Sohail's hand.
- **Expression:** Momena's eyes narrow briefly; she does not cry or argue.
- **Audio:** Keep background ambience low during the line.

### SHOT 19 — Separation on the lane
- **Duration:** 25 sec (750 frames)
- **Camera:** Wide static; Momena and Sohail exit to deep background; Roni stays under mango tree, narrator foreground.
- **Action:** Sohail looks back once. Roni watches him leave. Narrator turns away first.
- **Environment:** A woman carries a water pot in deep background; a bicycle passes slowly, not crossing the main characters.

---

## SEQUENCE 04 — MOMENA'S WARNING AND THE BOAT
**Target:** 06:40–08:50  
**Locations:** BG_06, BG_03, family courtyard  
**Purpose:** Foreshadow the flood route and make the boat's later availability plausible.

### SHOT 20 — The weakening embankment
- **Duration:** 25 sec (750 frames)
- **Camera:** Wide establishing shot from the embankment crest.
- **Visual:** Damp earth, visible cracks, grass pulled loose, water visibly pressing against the bank, bamboo grove masking the old canal mouth.
- **Action:** Momena walks along the bank, tests a soft patch with her foot and looks toward the village.
- **Audio:** Wind rises; water laps at the bank.

### SHOT 21 — Momena comes to warn Abba
- **Duration:** 25 sec (750 frames)
- **Camera:** Medium wide in family courtyard; Momena enters through bamboo gate.
- **Action:** She points toward the west embankment, then indicates the boat at the low ghat.
- **Dialogue cue:** She explains the bank is weakening and the boat should be moved to higher ground.
- **Lip-sync:** Momena only during her line.

### SHOT 22 — Narrator dismisses her
- **Duration:** 20 sec (600 frames)
- **Camera:** Medium over Momena's shoulder toward narrator.
- **Action:** Narrator leans on veranda post, gives a dismissive half-smile. Momena does not challenge him.
- **Dialogue cue:** He tells her to worry about her own house.
- **Expression:** Abba does not smile; he listens, eyes fixed toward the boat.

### SHOT 23 — Abba quietly moves the boat
- **Duration:** 35 sec (1050 frames)
- **Camera:** Blue-hour wide from the pond-side; no dialogue.
- **Action:** After everyone has gone inside, Abba and Roni pull the cargo boat from the low ghat up to the raised courtyard edge using rope. Narrator watches briefly from a window but does not understand why.
- **Important continuity:** This is the visual proof that Abba privately heeded Momena's warning.
- **Physics:** Rope tautens before boat moves; boat scrapes gently over wet ground on rollers / logs, then floats in shallow courtyard water as level rises.
- **Lighting:** Blue dusk with one warm window rectangle.

### SHOT 24 — Monsoon gathering
- **Duration:** 25 sec (750 frames)
- **Camera:** Slow tilt from roof eaves to darkening sky.
- **Visual:** First heavy clouds, banana leaves bend, clothesline flutters, a loose shutter taps.
- **Action:** Rain begins as a few drops, then becomes a curtain in foreground.
- **Transition:** Rain streaks fill frame to enter storm sequence.

---

## SEQUENCE 05 — THE FLOOD BREAKS THROUGH
**Target:** 08:50–11:20  
**Location:** BG_07 and BG_08  
**Purpose:** Escalate danger and give Roni a personal reason to risk the boat.

### SHOT 25 — Rain on the family roof
- **Duration:** 20 sec (600 frames)
- **Camera:** Close-up on roof edge; water pours off tin in streams.
- **Visual:** Lightning briefly shows banana grove and power wires.
- **Action:** Water hits earthen courtyard, forms expanding rings, then joins into a shallow flow.
- **Audio:** Rain, thunder, roof rattle; no music swell yet.

### SHOT 26 — Water enters the courtyard
- **Duration:** 20 sec (600 frames)
- **Camera:** Low tracking shot at ankle level moving toward veranda.
- **Visual:** Water travels around clay pots, stool legs and chicken pen; a hen flaps onto a raised ledge.
- **Action:** Amma lifts a metal pot; Abba brings the cows toward the veranda.
- **Continuity:** Waterline must rise progressively over shots, not reset.

### SHOT 27 — News of the broken embankment
- **Duration:** 20 sec (600 frames)
- **Camera:** Medium shot at open doorway; a soaked neighbour appears in the rain outside.
- **Action:** Neighbour grips doorframe and shouts that the west embankment has broken. Abba freezes; Amma pulls a child / household item away from water.
- **Dialogue:** The neighbour's line is brief and clear; no speech bubble.
- **Sound:** Rain dips under the urgent line, returns afterwards.

### SHOT 28 — The school shelter is in danger
- **Duration:** 20 sec (600 frames)
- **Camera:** Tight on Roni as he hears the school is occupied.
- **Action:** Roni looks toward the dark school direction, then toward the boat.
- **Expression:** Immediate concern, not panic.
- **Narration cue:** “সোহেলরা ওই স্কুলে আছিল ভাই।”

### SHOT 29 — Abba forbids the trip
- **Duration:** 20 sec (600 frames)
- **Camera:** Medium family triangle: Abba centre, Roni near door, narrator foreground.
- **Action:** Abba catches Roni's wrist. Roni stops, looks at Abba, then gently frees his hand.
- **Dialogue:** Abba warns that the current is dangerous; Roni says people will die if nobody goes.
- **Performance:** Abba's hand grip is firm; Roni's escape is controlled, not violent.

### SHOT 30 — Narrator chooses to go
- **Duration:** 25 sec (750 frames)
- **Camera:** Close two-shot of brothers, then slow push to narrator.
- **Action:** Narrator steps beside Roni and says he will not let him go alone. Roni gives a small nod.
- **Emotional beat:** The narrator's first protective action is for his brother, but this becomes the route to helping Momena.

### SHOT 31 — Launch from the raised courtyard
- **Duration:** 25 sec (750 frames)
- **Camera:** Wide, slight low angle; boat and veranda in same composition.
- **Action:** Brothers release the mooring rope. Abba stands under veranda roof; Amma holds the post with one hand.
- **Physics:** Rope loosens before boat drifts; hull clears the courtyard edge; oars are picked up after launch.
- **Lighting:** Lantern / window glow behind them, cold rain in foreground.

---

## SEQUENCE 06 — THE OLD CANAL AND THE RESCUE
**Target:** 11:20–17:20  
**Locations:** BG_08, BG_06, BG_09  
**Purpose:** The major action sequence. Keep geography understandable; do not turn it into random water chaos.

### SHOT 32 — First push into flooded lane
- **Duration:** 18 sec (540 frames)
- **Camera:** Side tracking shot, boat moves screen-left to screen-right.
- **Visual:** Submerged lane edges, half-covered fences, floating banana leaf, roofline and electric pole.
- **Action:** Roni rows from rear; narrator rows from front, alternating strokes. Their torsos counter-rotate naturally.
- **Animation:** Oar blade enters water, pushes, exits with droplets; hull wake follows behind.

### SHOT 33 — The missing road
- **Duration:** 18 sec (540 frames)
- **Camera:** Boat POV toward a familiar lane now entirely submerged.
- **Visual:** Only tops of boundary posts and a tree trunk show. One floating straw bundle passes camera, not colliding with boat.
- **Action:** Narrator scans left and right; Roni slows rowing.
- **Audio:** Voiceover says familiar road has disappeared.

### SHOT 34 — Boat hits a submerged object
- **Duration:** 18 sec (540 frames)
- **Camera:** Close on bow impact; quick controlled jolt, not violent shake.
- **Action:** Bow rises slightly, touches submerged fence / branch, then settles. Roni pulls oar back.
- **Physics:** One impact only. Do not let the boat pass through the object.

### SHOT 35 — Torch at the school
- **Duration:** 18 sec (540 frames)
- **Camera:** Long-lens composition across water; tiny torch beam in upper right, school silhouette behind rain.
- **Action:** Beam sweeps once, then steadies. A figure waves from upper level.
- **Lighting:** Beam cone visible through fine rain; lightning reveals school structure for one brief beat.

### SHOT 36 — Momena identifies the safe route
- **Duration:** 22 sec (660 frames)
- **Camera:** Over-boat shoulder toward school; Momena framed by parapet, school wall behind her.
- **Action:** Momena points left toward bamboo grove / old canal entrance. Roni looks; narrator hesitates.
- **Dialogue:** Momena warns not to take the strong-current route and points out the old canal.
- **Lip-sync:** Momena only. The flashlight beam points in same direction as her gesture.

### SHOT 37 — Reveal the canal entrance
- **Duration:** 22 sec (660 frames)
- **Camera:** Lateral pan from the bamboo grove to the narrow water channel.
- **Visual:** The bent bamboo trunk and old mooring post established in daylight now reappear in storm light. Water plants part near the canal entrance.
- **Action:** A stream of water flows through; canal is visibly a real channel, not a magical gap.
- **Audio:** Rain and current. Music starts to build subtly.

### SHOT 38 — Brothers turn into the canal
- **Duration:** 18 sec (540 frames)
- **Camera:** High three-quarter angle to show boat turn geometry, then follow from rear.
- **Action:** Roni gives a short corrective stroke; narrator pushes off bank with pole; bow turns gradually.
- **Continuity:** Boat direction and screen orientation must match the map; do not jump across the canal in a cut.

### SHOT 39 — Water calms inside the channel
- **Duration:** 21 sec (630 frames)
- **Camera:** Medium side shot at boat height.
- **Visual:** Bamboo stems frame the upper corners; calmer water; flooded field and rooflines behind.
- **Action:** Oar strokes become more measured. Roni exhales. Narrator glances toward Momena.
- **Narration cue:** The brothers realise Momena knows the route because she travelled it with Jaalal.

### SHOT 40 — Momena's remembered knowledge
- **Duration:** 20 sec (600 frames)
- **Camera:** Brief memory insert / match dissolve: warm-toned Jaalal rowing in daylight, Momena seated behind him, canal and paddy banks.
- **Visual:** Not a ghost. Use a softened warm memory grade and slightly simplified background, while keeping the same character design.
- **Action:** Jaalal rows; Momena watches the bend in the canal and learns the landmark.
- **Transition:** Water ripple returns us to present storm shot.

### SHOT 41 — School upper level reveal
- **Duration:** 17 sec (510 frames)
- **Camera:** Wide establishing from water level; school fills upper half; boat approaches lower third.
- **Visual:** Two-storey school, lower floor submerged, upper veranda crowded with eleven people. Rainwater streams from roof edge; faded signboard and flagpole establish location.
- **Action:** People wave carefully; caretaker steadies the pregnant woman.
- **Counting:** All eleven rescuees must be visible / clearly established before boarding. The boat then contains eleven passengers plus the two brothers. The brothers are not included in the eleven.

### SHOT 42 — Count and identify the eleven
- **Duration:** 21 sec (630 frames)
- **Camera:** Slow left-to-right pan across the upper veranda.
- **Visual blocking:** Momena and Sohail; Rahim Chacha and wife; two sisters; three children; school caretaker; pregnant woman.
- **Action:** One child holds his mother's sari; Rahim's wife supports his elbow; caretaker signals toward the boat.
- **Important:** No extra villagers hidden in doorway. Total is exactly eleven.

### SHOT 43 — First passengers board
- **Duration:** 18 sec (540 frames)
- **Camera:** Medium side angle between school landing and boat.
- **Action:** Narrator braces the boat with a bamboo pole. Roni stabilises the stern. Rahim Chacha and wife board first, one at a time.
- **Physics:** Each person steps down carefully; boat dips slightly but stays stable. Hands contact rail / boat edge.

### SHOT 44 — Children and sisters board
- **Duration:** 19 sec (570 frames)
- **Camera:** Medium close sequence with controlled cut-ins.
- **Action:** One sister passes a child to the caretaker, then steps aboard. Another child hesitates; Roni offers a hand. All three children are seated low.
- **Performance:** Frightened but cooperative; no comic expressions.

### SHOT 45 — Pregnant woman boards safely
- **Duration:** 19 sec (570 frames)
- **Camera:** Close-medium, stable frame.
- **Action:** Caretaker supports her elbow; narrator holds the boat edge; she lowers herself onto a central bench / floor cushion.
- **Safety:** No sudden lift, no awkward body deformation. Her posture remains dignified.

### SHOT 46 — Momena and Sohail board last
- **Duration:** 19 sec (570 frames)
- **Camera:** Medium on Momena, then brief close-up on her hand taking Roni's hand.
- **Action:** Momena passes Sohail to a seated sister, then boards. She tells everyone to sit low and keep weight balanced.
- **Dialogue cue:** A short practical instruction, not a heroic speech.
- **Emotional beat:** Narrator lets her board without speaking.

### SHOT 47 — Boat overloaded but stable
- **Duration:** 18 sec (540 frames)
- **Camera:** High angle showing passenger positions.
- **Visual:** Eleven passengers distributed along centre line; two rowers at ends; no one standing. Boat's freeboard is low but adequate.
- **Action:** Roni looks over the load; narrator nods; they push away.
- **Continuity:** Do not animate a passenger disappearing or changing seat in later shots.

### SHOT 48 — The submerged bamboo post
- **Duration:** 18 sec (540 frames)
- **Camera:** Side close-up on hand, pole and waterline.
- **Action:** Narrator reaches to push off, Momena warns him about the exposed bamboo point. He stops before touching it.
- **Prop contact:** Bamboo post stays fixed; narrator's hand withdraws; no puncture or injury.
- **Camera:** Small push to Momena's alert eyes, then back to the boat's safe turn.

### SHOT 49 — Returning through the canal
- **Duration:** 18 sec (540 frames)
- **Camera:** Rear three-quarter tracking, boat moves toward dawn glow.
- **Visual:** Bamboo canopy slides by; water reflection begins to lighten; rain eases.
- **Action:** Roni rows steadily. Narrator steers. Passengers remain low and balanced. One child sleeps against the sister's shoulder.
- **Audio:** First faint azaan begins near the end of the shot.

### SHOT 50 — The boat reaches home
- **Duration:** 18 sec (540 frames)
- **Camera:** Return to BG_01, wide from courtyard.
- **Action:** The boat touches the courtyard edge shortly after the Fajr azan begins. Abba and Amma approach; Roni steadies the hull.
- **Continuity fix:** This is the same moment as the cold open. Match boat position, dawn light and character order exactly.

---

## SEQUENCE 07 — AFTER THE RESCUE: THE FIRST CHANGE
**Target:** 17:20–18:40  
**Location:** BG_01 / family veranda  
**Purpose:** Let the rescue settle. Avoid turning the moment into an instant reconciliation.

### SHOT 51 — Amma gives Momena a dry cloth
- **Duration:** 20 sec (600 frames)
- **Camera:** Medium two-shot under veranda.
- **Action:** Amma hands Momena a folded dry cloth; Momena accepts it with both hands. Sohail shivers, then wraps it around his shoulders.
- **Performance:** Amma is caring; Momena's thanks is quiet.

### SHOT 52 — Momena explains the canal
- **Duration:** 20 sec (600 frames)
- **Camera:** Close-medium on Momena; narrator in soft foreground profile.
- **Dialogue cue:** She says Jaalal used that route and she often travelled beside him.
- **Action:** She glances toward the water, not at narrator. Narrator's hand closes around his injured palm.
- **Lip-sync:** Momena only during her line.

### SHOT 53 — Narrator sees his own injured hand
- **Duration:** 20 sec (600 frames)
- **Camera:** Insert on scraped palm, wet sleeve and trembling fingers; then narrator looks down.
- **Action:** He feels ashamed but cannot apologise yet.
- **Sound:** Rain drip from eave; no dialogue.

### SHOT 54 — Momena notices the injury
- **Duration:** 20 sec (600 frames)
- **Camera:** Medium side angle. Momena looks at narrator's hand and tells him to put medicine on it.
- **Action:** She turns away to sit with Sohail. Narrator remains standing.
- **Emotional beat:** Kindness without forgiveness; he has not earned it yet.

---

## SEQUENCE 08 — THE LEDGER
**Target:** 18:40–20:50  
**Locations:** BG_10 and BG_03  
**Purpose:** Confirm Momena's claim and reveal Abba's moral failure gradually.

### SHOT 55 — Four days after the flood
- **Duration:** 22 sec (660 frames)
- **Camera:** Short montage, three slow dissolves.
- **Visuals:** Water receding from courtyard; wet mud cracks; damaged paddy flattened; villagers cleaning houses; sacks drying on a raised platform.
- **Action:** Narrator carries a wet stool; Roni helps a neighbour move a clay pot.
- **Audio:** Narration notes that floodwater took four days to recede.

### SHOT 56 — Abba asks for the blue ledger
- **Duration:** 20 sec (600 frames)
- **Camera:** Medium in BG_10. Abba seated by almirah, narrator enters.
- **Action:** Abba asks for the blue ledger from the lower shelf. Narrator opens the almirah and removes it.
- **Prop continuity:** Same almirah established in earlier veranda/interior shots; ledger colour and wear fixed.

### SHOT 57 — Ledger close-up
- **Duration:** 20 sec (600 frames)
- **Camera:** Top-down insert on yellowed page; slow push-in.
- **Visual:** Handwritten lines with Jaalal's name and the exact sum. Use a clear legible graphic overlay only if needed: “মোট ৮ মণ / দেওয়া ২ মণ / বাকি ৬ মণ”.
- **Action:** Abba's finger stops at the outstanding amount; narrator's hand enters frame and holds the page edge.
- **Audio:** Narration reads the figures; do not add a different amount.

### SHOT 58 — Narrator challenges Abba
- **Duration:** 23 sec (690 frames)
- **Camera:** Medium two-shot with ledger between them.
- **Action:** Narrator turns toward Abba and asks why he said the account was settled. Abba closes the ledger slowly.
- **Dialogue:** Keep the exchange quiet; no shouting.
- **Expression:** Narrator's anger is mixed with shame; Abba looks away.

### SHOT 59 — Abba admits the delay
- **Duration:** 23 sec (690 frames)
- **Camera:** Close-up on Abba; very slow push-in.
- **Action:** Abba explains that Jaalal once lent him grain when his own crop failed; after Jaalal died, Abba promised to pay Momena the following season but kept delaying.
- **Visual memory insert:** Brief, warm memory of Jaalal working in the same field, carrying paddy and helping Abba. It is a recollection, not a literal flashback of a new event beyond the story's established past.
- **Performance:** Abba does not cry. He pauses, swallows, and keeps his gaze low.

### SHOT 60 — “মানুষের পাওনা…”
- **Duration:** 22 sec (660 frames)
- **Camera:** Close two-shot, narrator in foreground and Abba softened behind.
- **Action:** Abba says that repeated self-justification made the wrong easier to continue. Narrator closes the ledger carefully.
- **Emotional beat:** The narrator finally understands Momena was asking for her husband's due share.
- **Transition:** Blue ledger cover match-cuts to the blue-grey shade of Momena's doorway.

---

## SEQUENCE 09 — RETURNING WHAT WAS OWED
**Target:** 20:50–22:50  
**Location:** BG_04  
**Purpose:** Momena's dignity must remain central. The payment is justice, not charity.

### SHOT 61 — Abba and narrator arrive
- **Duration:** 17 sec (510 frames)
- **Camera:** Wide through bamboo gate, looking into Momena's courtyard.
- **Visual:** Momena sits sewing; earthen stove smoke rises; one hen scratches near the fence; a sari dries on a line.
- **Action:** Abba carries the tied rice bundle; narrator walks half a step behind him.

### SHOT 62 — Momena stands to receive them
- **Duration:** 17 sec (510 frames)
- **Camera:** Medium shot, eye level.
- **Action:** Momena puts her sewing down and stands. She does not rush forward.
- **Performance:** Cautious, not hostile.

### SHOT 63 — Abba admits the debt
- **Duration:** 17 sec (510 frames)
- **Camera:** Balanced three-shot; Abba centre-left, Momena centre-right, narrator slightly behind.
- **Dialogue cue:** Abba says Jaalal's six maunds remained unpaid and he delayed returning them.
- **Lip-sync:** Abba only. Momena listens without nodding too quickly.

### SHOT 64 — Momena names the hurt
- **Duration:** 17 sec (510 frames)
- **Camera:** Close-up Momena, then reaction insert on narrator.
- **Action:** Momena says she came several times; first she thought Abba was in difficulty, then thought he had forgotten, later understood he was avoiding her. She reminds narrator he called her a thief in front of Sohail.
- **Performance:** Her voice stays controlled. The hurt is in the stillness after the line.

### SHOT 65 — Narrator apologises
- **Duration:** 17 sec (510 frames)
- **Camera:** Close-up on narrator, eye-line lowered.
- **Action:** He says he was wrong and asks forgiveness. Momena looks at him, then toward Sohail's empty stool / schoolbook.
- **Dialogue:** Keep the apology short. Do not overstate remorse.

### SHOT 66 — “এইটা আমার পাওনা, দয়া না”
- **Duration:** 17 sec (510 frames)
- **Camera:** Insert on rice bundle as Abba places it on low stool; then Momena's hands.
- **Action:** Momena accepts the exact six maunds. She says it is her due share, not charity.
- **Prop contact:** Rice bundle makes contact with stool; Momena places one hand on it only after Abba releases.
- **Emotional beat:** Her dignity is preserved; Abba does not try to force extra grain on her.

### SHOT 67 — Quiet exit
- **Duration:** 18 sec (540 frames)
- **Camera:** Wide from inside Momena's yard toward gate.
- **Action:** Abba and narrator leave slowly. Momena sits back down and resumes sewing after a pause.
- **Environment:** Stove smoke, hen movement and cloth line continue; life carries on.

---

## SEQUENCE 10 — THE NEXT HARVEST
**Target:** 22:50–24:20  
**Location:** BG_11  
**Purpose:** Show that the family's behaviour changed in a practical, visible way.

### SHOT 68 — One year later, golden field
- **Duration:** 23 sec (690 frames)
- **Camera:** Wide pan across golden paddy, workers and grain stacks.
- **Visual:** Same field geography as the opening crop dispute, now golden. Add workers cutting, bundling and carrying sheaves; distant cows and birds.
- **Transition:** Seasonal colour and sun angle communicate the passage of time.

### SHOT 69 — Abba records each share
- **Duration:** 22 sec (660 frames)
- **Camera:** Medium on Abba at a wooden stool with the ledger and measuring scale.
- **Action:** He writes each share before distributing it. Narrator stands beside him and checks the measure.
- **Continuity:** The ledger is now open in daylight and used transparently.

### SHOT 70 — Momena's share is measured in public
- **Duration:** 23 sec (690 frames)
- **Camera:** Medium-wide with Momena and Sohail on one side, Abba and narrator on the other.
- **Action:** Grain is measured into sacks; narrator places a marked tally beside the correct sack. Momena watches the scale.
- **Performance:** No one hides the amount; Momena does not have to ask twice.

### SHOT 71 — Sohail counts the sacks
- **Duration:** 22 sec (660 frames)
- **Camera:** Low medium shot at Sohail's height.
- **Action:** Sohail counts the sacks and answers the narrator. Narrator gives a small genuine smile.
- **Dialogue cue:** Sohail says his mother taught him to understand his own account.
- **Audio:** Field workers continue quietly in background.

---

## SEQUENCE 11 — TEACHING THE NEXT GENERATION
**Target:** 24:20–25:20  
**Location:** BG_12  
**Purpose:** Return to the boat as a symbol of inherited knowledge, not as a grand moral prop.

### SHOT 72 — Roni teaches Sohail to row
- **Duration:** 15 sec (450 frames)
- **Camera:** Medium-wide at sunset, boat at water's edge.
- **Visual:** Reeds in foreground, pond/canal reflections, bamboo mooring pole, distant huts and tree silhouettes.
- **Action:** Roni sits in the boat beside Sohail and shows him how to hold the oar. Sohail grips it with both hands; Roni corrects his hand position gently.
- **Physics:** Boat rocks only slightly; oar blade stays clear of the bank; both characters sit securely.

### SHOT 73 — Momena watches
- **Duration:** 15 sec (450 frames)
- **Camera:** Over-shoulder from behind Momena, looking toward the boat.
- **Action:** Momena stands near the bank. Narrator joins her. She says Jaalal also learned to row when he was young.
- **Expression:** Small, private smile; no tears.

### SHOT 74 — The narrator looks at the field
- **Duration:** 15 sec (450 frames)
- **Camera:** Close side profile of narrator, then gentle pull back to include field and water.
- **Action:** He does not deliver a direct sermon. He simply watches Sohail and Roni.
- **Narration:** The narrator reflects that he had judged Momena without knowing her life.

### SHOT 75 — Final image: the boat moves into sunset
- **Duration:** 15 sec (450 frames)
- **Camera:** Wide rear shot; boat moves slowly along calm water, framed by reeds.
- **Action:** Sohail makes one careful oar stroke; Roni steadies him. Momena and narrator remain on the bank, small in frame.
- **Lighting:** Muted orange sunset reflection, dark-plum silhouettes, warm rim on faces and boat edge.
- **Sound:** Gentle oar splash, evening birds, natural ambience. Music resolves quietly.
- **End:** Fade out after the boat passes the old canal bend. No extra explanatory text or moral title card.

---

# 10. ENVIRONMENT RICHNESS CHECKLIST

The final film must not look like the same courtyard reused with different character positions. Ensure these distinct visual zones appear:

- Two-bigha paddy field with bunds, irrigation channels, varied rice heights and distant village homes.
- Family veranda with hookah, timber posts, woven mat, storage shelf and a consistent view into the yard.
- Shared mango-tree lane with schoolbook / shirt exchange.
- Momena's courtyard with mud wall, patched tin, sewing setup, handpump, hens and firewood.
- Embankment with erosion details and the old canal entrance behind bamboo.
- Night storm courtyard with visibly rising water, cattle shelter, dripping eaves and lightning-revealed geometry.
- Flooded lane with submerged fences, banana trees, tin roofs and power poles.
- Old canal with a recognisable bent bamboo trunk and mooring post.
- Two-storey primary school with a clearly readable upper refuge space.
- Boat close-ups with water wake and hull construction.
- Interior ledger room with almirah, ledger, papers, hookah continuity and controlled light.
- Next-season golden harvest field with workers, scale, sacks and transparent grain distribution.
- Sunset pond/canal with reeds, reflected sky and village silhouettes.

# 11. LIGHTING / COLOUR SCRIPT

| Story phase | Palette / lighting | Emotional function |
|---|---|---|
| Cold open dawn flood | Blue-grey, pale gold horizon, soft warm veranda light | Mystery, exhaustion, reversal |
| Paddy dispute | Warm amber, leaf green, dusty soil | Everyday life; conflict grows inside a familiar place |
| Roni and Sohail | Soft late-afternoon warmth, muted greens | Friendship and innocence |
| Momena's warning | Cloudy green-grey, muted sky, low contrast | Unease and foreshadowing |
| Storm | Desaturated indigo, slate, blue-grey; brief lightning | Danger and uncertainty |
| Old canal rescue | Deep blue-green water, narrow warm torch light | Navigation and courage |
| After rescue | Pale dawn, warm skin bounce, soft shadows | Relief without instant happiness |
| Ledger reveal | Neutral daylight, controlled warm highlight on page | Truth and accountability |
| Apology | Soft overcast daylight, natural earthy palette | Dignity and restraint |
| Harvest | Golden paddy, warm earth, muted green | Repair and practical justice |
| Sunset ending | Muted orange, plum silhouettes, dark teal water | Quiet closure |

# 12. ANIMATION DETAIL / MOTION REQUIREMENTS

## Character animation
- Idle is never a fully frozen still: use subtle breathing, one blink every few seconds, tiny eye shifts, weight settling and cloth movement.
- Do not overuse blinking; emotional close-ups can hold an unbroken gaze for a moment.
- Narrator's dismissive scene: chin slightly raised, one hand gesturing outward, shoulders open. Later guilt: shoulders lower, gaze drops, hand fidgets near injured palm.
- Abba's avoidance: long pause before answer, eyes move to ledger / hookah, fingers stop moving. Do not make him tremble dramatically.
- Momena's dignity: straight spine even when tired, measured steps, firm hand on sickle / rice sack, no pleading pose.
- Roni: lean-forward practical posture, steady oar rhythm, controlled breathing; do not animate him as an action hero.
- Sohail: smaller motion range; childlike gaze and grip; hand positions must be anatomically consistent.

## Environmental animation
- Paddies: two or three wind fields with staggered sine phases, not all stalks swaying identically.
- Trees: leaf clusters move asynchronously; trunks remain stable.
- Rain: separate near streaks and distant streaks; avoid one flat overlay that covers faces.
- Water: layered ripples and current vectors; the water direction must be consistent across consecutive cuts.
- Boat: hull bob, wake, slight roll, oar dip and splash timed to rowing. No boat sliding without strokes except when drifting with current.
- Smoke: slow rising curved paths from stove / cooking fire; no constant opaque cloud.
- Birds: limited, purposeful crossings at establishing shots only.
- Background villagers: give each extra one clear task; loop with start/end poses that do not pop.

## Lighting and shadows
- Character contact shadows remain attached to feet / seats and move with the character.
- In interiors, shadow direction should match window / doorway light.
- Flood reflections can tint the lower body slightly but must not erase the base costume colours.
- Lightning can add one-frame / short-duration rim highlights on roof and water; no strobe effect.
- Highlights should be simple vector accents on hair, shoulders, boat rail and wet roof edges, not glossy 3D shine.

# 13. AUDIO / LIP-SYNC / MIX

- One male narrator voice carries the whole story. Keep it close, warm and natural with the agreed rural Bangladeshi diction.
- Narration passages: all visible characters keep their mouths closed unless they are visibly speaking.
- Direct quoted dialogue: lip-sync the character who is speaking, even though the same narrator voice performs all roles. Use the reference rig's mouth/viseme system, and match the actual audio, not arbitrary mouth cycles.
- Character reactions during dialogue: use gaze and facial expression, not accidental mouth flapping.
- SFX: field wind, paddy rustle, distant birds, hookah bubble, hens, book / cloth handling, rain on tin, thunder, rising floodwater, rope friction, oar-water splashes, boat wood creak, school crowd murmur, azaan in distance, ledger page turn, grain pouring and sunset water.
- Music: original / properly licensed score only. Keep music under narration; thin out during important dialogue and the ledger reveal. Let environmental sound carry some moments.
- The azaan should be respectful, distant and brief; do not use it as a dramatic sting.

# 14. REMOTION IMPLEMENTATION PLAN

## Reuse from uploaded codebase
- `CharacterView.tsx`: character face, eyes, mouth, outfit and prop rendering.
- `rig.ts`, `skeleton.ts`: consistent hand / foot solving and body geometry.
- `behaviour.ts`, `perform.ts`: expression and action timing.
- `camera.ts`: camera keys / slow pushes / shot framing.
- `Episode.tsx`: scene composition, depth sorting, overlays and camera transforms.
- `types.ts`: `SceneDef`, `Spot`, `Layer`, `PropKind`, `Emotion`, `GestureName` and timeline action definitions.
- Existing scene modules can be reused as structural references but should not substitute for the new locations described in BG_01–BG_12.

## New scene components to implement
- `floodCourtyard.tsx`
- `paddyField.tsx`
- `momenaCourtyard.tsx`
- `embankmentCanal.tsx`
- `stormCourtyard.tsx`
- `floodRoute.tsx`
- `primarySchoolShelter.tsx`
- `ledgerRoom.tsx`
- `harvestField.tsx`
- `sunsetCanal.tsx`

Where practical, use parameterised variants for the same location at different times of day / water levels, but keep the geometry fixed so continuity is preserved.

## Rendering and QA
- Render a contact sheet of all scene establishing frames before full animation.
- Render every character alone on neutral background to verify costume and silhouette consistency.
- Check the boat from side, top and three-quarter views before animating the rescue.
- Verify exactly eleven passengers in the school shot and in the boat after boarding.
- Verify that the boat's screen direction, canal landmarks and school position remain consistent across the rescue sequence.
- Run foot-plant and hand-contact QA on walking, sickle use, book handover, rope pulling, oar rowing, ledger handling and sack transfer.
- Inspect every close-up for correct eye-line and expression.
- Inspect every scene transition for time-of-day / weather continuity.
- Keep a frame-level QA list for detached limbs, crossed arms, wrong hand-to-prop contact, floating feet, boat clipping, water clipping, inconsistent occlusion, duplicated crowd characters and costume drift.
- Do not begin the final high-quality render until the storyboard animatic, character sheet, scene contact sheets and rescue geography have passed review.

# 15. FINAL DIRECTOR'S NOTE

Do not play this story as a melodrama. Its power comes from ordinary details: a small bundle of paddy, a woman who has to ask for her husband's due share, a boy lending a shirt, an old man avoiding a ledger, a boat moved quietly at dusk, an oar scraping against a submerged post and a woman who still gives directions to the people who insulted her.

The rescue should be tense but physically believable. The apology should be uncomfortable, not sentimental. The final harvest should show changed behaviour rather than an abstract moral. End with the boy learning to row, so Jaalal's knowledge survives through Momena and Sohail.

**The visual rule for every shot:** keep the reference's simple expressive characters, but make the world around them feel inhabited, layered, specific and alive.
