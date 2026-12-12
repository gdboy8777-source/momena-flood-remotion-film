# পূর্ণ টাইমলাইন পুনঃপরীক্ষা — বর্তমান working branch

**পরীক্ষার পরিধি:** ৩১টি clip, ৩৮,২৯৫ frame (২১:১৬.৫), ৩০ fps। এটি source timeline-এর যান্ত্রিক পরীক্ষা; প্রকাশিত ভিডিওর পরীক্ষা নয়। আগের `visual-sync-audit-bn.md` ঐতিহাসিক: সেখানে যে সমস্যাগুলো প্রথম পাওয়া গিয়েছিল, তার কিছু পরে সংশোধন করা হয়েছে।

## ফল

- সব ৩১টি clip compile হয়েছে; রিপোর্ট করা planning error বা warning নেই। পরীক্ষিত movement, posture, dialogue ও narration track clip-এর শেষে কাটা যায়নি।
- `npx tsc --noEmit`, `npx tsx tests/sync.ts`, `npm run build`, `git diff --check` পাস। Build-এ তৃতীয় পক্ষের Rollup annotation warning এসেছে, কিন্তু build সফল।
- Dialogue-এর প্রতি পঞ্চম frame-এ অভিনেতার দৃশ্যমান flag এবং camera-projected অবস্থান পরীক্ষায় কেউ আড়ালে নির্ধারিত বা আনুমানিক screen সীমার বাইরে পাওয়া যায়নি। এই জ্যামিতিক পরীক্ষা অন্য চরিত্র দিয়ে মুখ ঢাকা, প্রকৃত head position বা ঠোঁট চোখে দেখা যায় কি না নির্ণয় করে না।
- Frame-local narration envelope দিয়ে সংলাপের mouth animation চালানোর পরীক্ষা পাস; এই পরীক্ষায় আসল শব্দের সঙ্গে আনুমানিক dialogue cue বা viseme ঠিক কি না বোঝা যায় না।

## এখনও পর্যালোচনা প্রয়োজন

1. **আসল narration ও ঠোঁট:** quote onset/offset ও phoneme এখনও envelope ও পাঠ্য-দৈর্ঘ্য থেকে অনুমান। অডিও শুনে বা forced alignment দিয়ে word/phoneme timing পরীক্ষা হয়নি; তাই পুরো lip-sync সঠিক প্রমাণিত নয়।
2. **Scheduling diagnostic:** c11 ০৯:০১ +৩৩ frames; c24 ১৭:৪৯ +৩০; c01 শুরু +১২; c10 ০৭:৩০ +৮; c29 ২০:৫৩ +৮। এগুলো action chain-এর cue-তে পৌঁছানোর diagnostic, বাস্তব audio latency নয়। দৃশ্য ও অডিও একসঙ্গে দেখে যাচাই প্রয়োজন।
3. **নড়াচড়া পর্যালোচনার সূচক:** body-action track ছাড়া সর্বোচ্চ ধারাবাহিক সময় c26 ২৪.৪ s, c14 ২৩.৪ s, c15 ২১.৪ s, c27 ২০.৪ s, c04 ১৯.৯ s। মুখ, চোখ, camera, আবহ বা procedural motion এতে গণনা হয় না; একা এই সূচক দেখে দৃশ্য স্থির বা খারাপ বলা যায় না।
4. **ভিড় ও continuity:** শুরু এবং বোঝাই নৌকায় লোকজন আংশিক পরস্পরকে ঢাকে। c16-এ প্রথম যাত্রী ওঠে, বাকিদের ওঠা পরবর্তী shot-এ implied। c19-এ সোহেলের অবস্থান, c21-এ প্রতিক্রিয়া, c29-এ আড়াল হওয়া—আগের নমুনায় দেখা সন্দেহ, সম্পূর্ণ চলমান দৃশ্য যাচাই করা বাকি।
5. **Visual ও mix:** আগে ৩১টি clip-এর চারটি করে sample এবং কিছু অতিরিক্ত still দেখা হয়েছে। বর্তমান run-এ প্রতিটি frame চোখে দেখা বা ২১ মিনিটের narration-সহ final render শোনা হয়নি। `scripts/qa-film.tsx`-এর still final render-এর সব finishing পুনরুৎপাদন করে না। তাই সব mismatch, motion quality, মুখ আড়াল বা sound mix সম্পর্কে নিশ্চিত দাবি করা যায় না।

## পুনরুৎপাদন

- `npx tsx scripts/audit-film.ts` — সম্পূর্ণ timeline-এর body-action ও scheduling সূচক।
- `npx tsx scripts/qa-film.tsx check` — প্রতিটি clip-এর compiler ও clip-end পরীক্ষা।
- `npx tsx tests/sync.ts` — cue, frame-local mouth envelope ও নির্বাচিত continuity regression।
- `npx tsc --noEmit && npm run build && git diff --check` — type, build ও patch পরীক্ষা।
