# 《X区员工守则》 production kit — HANDOFF

Read this whole file before doing anything. It records everything the creator and Claude aligned on over EP01–EP03.
Treat it as binding. If a request conflicts with it, ask before building.

## 0. Start here (new session checklist)
1. Unzip `project.zip` (this kit). Run `pipeline/setup.sh` once (fluidsynth + FluidR3 soundfont, CJK + Latin Modern fonts, playwright, mido, sherpa-onnx + the placeholder voice model).
2. Smoke test: `python3 pipeline/build.py episodes/ep03_v2` → `python3 pipeline/frames.py episodes/ep03_v2/build/episode.html 1.0,27.4,54.8 t` → the frames must look like EP03 v2 (the ringing phone 「老李 来电」, the hop with 0.0 kg, the 72 kg freeze). EP02 and EP03 v1 still build the same way.
3. Reply to the creator with 5 bullets: the standards you will hold yourself to (sections 2–3). Wait for the go-ahead.
4. Work lean. One preview round (a few stills via `frames.py` + `sheet.py`), then one full render. Don't page through frames you don't need. Long contexts are expensive.

## 1. The project
- **What:** an entertaining 16:9 stickman educational series for Douyin (抖音), one high-school science topic per episode, wrapped in a rules-horror × detective × game story. Target: 1,000,000+ views per episode.
- **Core goal:** strong storytelling and entertainment WITHOUT reducing the depth or amount of knowledge. The physics must be exactly right.
- **Published so far:** EP01 《磁场区员工守则》 (magnetic field, 配速法, 4:12). EP02 《冰面区员工守则》 (momentum, 1:49). EP03 v1 (`episodes/ep03`, 1:20, death-loop version, superseded). **EP03 v2 「失重电梯」 (`episodes/ep03_v2`, 3:48.5 after polish pass 2): the current reference episode** — built after a long story rethink with the creator; read §6c before writing anything new.
- **The world:** a night-shift facility run by an unseen **SYSTEM** that posts 员工守则 (rules). Some rules are deadly-true, some are fake (planted by the veteran's ghost). Each zone = one physics topic. Breaking a true rule kills; every rule hides real physics.

## 2. Series bible
- **小白** (new employee **0417**, hard hat, blue "−" badge since EP01): the protagonist. He must actively deduce and bet his life on the physics. Never a passive listener.
- **老李** (tie, frizz): comic, panicky veteran worker. **阿飞** (goggles): cocky ice-zone regular. **老员工/the veteran** (ghost with a mug, only appears at night, plants fake rules). **林** (faceless silhouette, long hair, employee **0416**, the previous new hire, now "转岗"): the recurring antagonist and series mystery. **The 学霸's ghost** (EP01).
- **Series hooks to carry forward:** 0416 was "transferred → ▒▒区" and 0417's "next stop: ▒▒区". 林 weaponises physics (stopped 老李 with an exact-momentum throw; threw a 20 kg bag sized to stop them dead; in EP03 jammed the emergency brake with the 0416 badge). 林 standing on the ice without cracking it (EP02) and **林 standing on the scale in a stationary cab and reading 0.0 kg** (EP03) are the deliberate open mystery: 林 has no weight. The elevator goes to the ▒▒ floor (林 was waiting in its corridor). EP03 ends on **回档 · 第 4 次** (LOAD 4/3, the cab starts falling again): the System's death loop can exceed its own limit.
- **EP03 loop mechanic:** death → the System rewinds (回档) with lives ●●○. Reusable for any episode: each retry replays the same seconds with one more layer of understanding.
- **Colour roles:** System = red/white panels (`sysPanel`); 小白's reasoning = gold chalk (`CHALK #F2C46B`, `chalkTag('小白 · 推理')`); ice/info = `ICE #9FD3F2`; success = `C.green`; danger = `C.red`. In analysis mode (`ana.js`): gravity/danger = `A_G` red, support force/the scale = `A_N` ice, reasoning = gold, everything else white. **One accent per idea.**
- **Fonts:** SERIF Noto Serif CJK SC (story text, bubbles), SANS Noto Sans CJK SC (UI), MONO DejaVu Sans Mono (numbers/HUD), MATH Latin Modern italic (formulas).
- **Look:** CCTV night-shift framing (`hud`, REC, timestamp), glowing line-art characters on dark sets, lamp cones, fog, cold breath, gloom vignette, flickering lamps for horror beats, inversion impact frames.
- **Two visual registers (since EP03):** **LIVE** = horror, shown through a real CCTV look (`Acctv` post pass: barrel warp, cold desaturated tint, rolling bar, `Acctvhud` cam id/REC/timecode), no formulas on screen. **ANA** = knowledge, a clean black void with white line-art (`Avoid`, `cabSection`-style cross-sections, `Abrk` viewfinder brackets + micro HUD caption "定格 · 慢放分析"), big Latin Modern formulas whose **slots fill in while the viewer watches** (`Aform`), chips, stopwatch, s–t graph, growing force arrows. The switch between the two IS the edit (freeze, rewind). Inspired by the creator's 'formula = weapon' reference video, but horror stays in LIVE.
- **Series badge:** 《X区员工守则》 + EP number lives in the top-left corner from ~4 s on (no title card).
- **Game layer:** quest tracker with an objective list and a danger meter, achievement toasts that unlock on each physics idea, an A/B "你押哪个？" bet card, STAGE CLEAR screen, deduction mode (time freeze, desaturated), slow-motion with a label.
- **Music:** original orchestral score (music box, celesta, harp, strings, choir, horns, timpani, taiko) built on one recurring **System motif E–G–B–F#** in E minor. Out-of-tune music box = dread. Triumphant on rescues. Fanfare on STAGE CLEAR. Hits land on the impact frame with ~0.15 s of silence before.

## 3. Standards (non-negotiable)
**Creator's standing preferences**
- 16:9 landscape always (vertical only as a wrapper or as separate clips, if the creator asks).
- No cheesy on-screen text at the very start; frame 0 must already show the hook visually.
- System voice (TTS) only after its rule text is on screen.
- Characters always react (no stiffness): real gestures with anticipation and follow-through, mouth flaps, inertia lean, impact flail.
- Visible field/physics cues on bodies: speed tags, arrows, readouts.
- BGM is always included. Impact frames and inversions are welcome.
- Suspense and eerie atmosphere are part of the brand.

**Craft rules learned the hard way (EP01 + EP02 post-mortems)**
- No lectures that pause the story. Every formula appears while someone acts or is in danger.
- 小白 deduces it himself and bets his life on it: **predict → verify** (show the prediction big, then verify live with ✓ marks).
- Every character is introduced with a name card on first appearance; every cause is visible; no teleports; no line refers to something never set up.
- **Mobile text sizes:** bubbles 52 px, main lines/formulas 40–96 px, secondary ≥ 30 px. Never more than ~2 text layers fighting at once; hide the tracker when big overlays are up.
- No dead stretches: something changes at least every 1.5 s; check audio loudness per second for dips.
- The first 30 s must carry hook → stakes → first payoff (EP02: impact lands at 0:29).
- No "fake ending" title mid-video (the title lives as a 1 s stamp after the cold open).
- Physics consistency is checked numerically before building (see §6). Known simplifications are chosen deliberately and written down.
- Every cut is chosen on the frame centre time (`CT`), not the subframe, or you get double-exposed cuts.

**Hook rules (EP03 rebuild — the EP02 intro lost viewers)**
- EP02's diagnosis: frame 0 showed *nothing happening* (a paradox you had to read from two counters), no danger in 3 s, 4 text layers in the first second, a black title card at 0:05.5, logistics at 0:07, tiny characters at 0:10, first payoff at 0:29.
- The formula now: **frame 0 = an impossible image in a place everyone knows** (a mug that hangs in the air, scale reading 0.0) → **someone pays for it by ~3 s** → **rewind by ~4 s** → **the viewer's own question on screen at ~5 s** (one line, one red accent word) → **first knowledge payoff by ~12 s**.
- The impossible image must be physically right (in free fall things do not float up; they stop falling relative to the cab).
- No title card. No lore before 15 s. Name cards at the first calm beat, not in the cold open.
- Characters 35–45 % of frame height. On phones a 16:9 video is a thin strip.
- Pre-test hooks cheaply: render 2–3 six-second cold-open variants as vertical teasers and keep the one with the best 5 s retention.
- End shot rhymes with frame 0 so the video loops (rewatches push completion above 100 %).

## 4. Kit map
```
series/core/        base_head.html  canvas, fonts, txt(), glowPool, lamp/cone, motes, finish/grain, hud, vhs, base poses, physics paths
                    rig_ui.js       stick2() character rig, world(), sysPanel/sysRows (System panels), physAnno, ptxt/POST deferred crisp text, camera
                    scene_infra.js  world2, door, laser, console, extras (tie/frizz/cup…), zapFx, bubble, gauge, counterChip, vetDraw, xbaiDraw, fade, camPath
                    scene_helpers.js vArrow, ghost, wheel, stamp, fullPathAnno
series/engine/      fx.js     palette (MATH/ICE/CHALK), chalk/chalkTag/bigFormula/freezeTag, gloom, fog, breath, damp, withCT, dedOverlay
                    ana.js    (EP03) analysis-mode design system (+ v2: Aclues clue tray with note cards, Ainner inner-voice lines): Avoid, Abrk, Ahead, Aform (slot formulas), Acap, Achips, Aarrow, Aclock, Achecks,
                              Arewind, Aload, Alives, Alost, Agraph (s–t), Abet (A/B card), Acodex (守则图鉴 save card), Acctv + Acctvhud (CCTV post pass),
                              Alayer (fade any drawing: the kit's helpers set globalAlpha absolutely, so cross-fades must go through Alayer)
                    cast.js   laoli/afei/lin, snow, pose library (PAD, WAVE, CUP, POINT, SHRUG, THINK, SIGH, GRAB, LOOKDN, FIST, HOLDBAG, PUSHP, CROUCH, HOLDOUT, BRACE, PICKUP, HOLDCARD, P_THROW…), HD/rec
                    talk.js   bubbles + mouth flaps (DLG), nameTags (TAGS), vtag readouts
                    game.js   quest tracker (TRK_* globals), achievement toasts
series/audio/       sfx_lib.py   sound vocabulary (exec into an episode script after setting END): thud/whoosh/crack/shatter/timestop/heart/zap/whisper/alarm/achieve/typing/ui_open/voice/gvoice/cvoice(blip voices)/pad/bass/celesta…
                    score_lib.py orchestral score library: N/CH/RAMP/BEND/DR/hit/swell/arp + channel map + render_score(name)
pipeline/           setup.sh, build.py (episode.json → one HTML), frames.py (preview stills), sheet.py (2×2 contact sheets), render.py (chunked render), mux.sh (concat + mix + loudnorm −14 LUFS), tts.py (placeholder System voice)
episodes/ep02/      episode.json; js/world.js (ice rink, sleds, bags, cracks/hole), js/main.js (opening, game-layer wiring, film-time map, draw loop), js/rest.js (second half + ending)
                    audio/ sound_ep02.py (SFX + voice + mix), score_ep02.py (cue sheet), timemap.py (recut map), dlg.json, tags.json, voice/*.wav
episodes/ep03_v2/   episode.json (uses ep03/js/world.js); js/open.js (the locked opening), js/story.js (everything after the title), js/main.js (draw loop);
                    audio/ sound_ep03v2.py (SFX, blips, phone voices, System voice, gain-riding mix), score_ep03v2.py, voice/pa_fail.wav
episodes/ep03/      (v1, superseded) episode.json; js/world.js (physics fallState/reading, live cab in one-point perspective with steel-door reflections, cabSection, scale,
                    brake lever, mug, shaftMap level map, heroScale readout), js/main.js (SEGS timeline: {t0,t1,cctv,scene,ui}; draw loop with
                    6-sample blur → CCTV post → crisp UI once; slow-mo map tau3/u3)
                    audio/ sound_ep03.py (SFX + blips + voice + mix; execs sfx_lib), score_ep03.py (cue sheet on score_lib), voice/*.wav
```
Verified: building EP02 from this kit is pixel-identical to the delivered film (ana.js only defines functions; it draws nothing unless called).

## 5. Pipeline (how an episode is made)
1. **Beat sheet first** (in the production doc): hook → stakes → rules → fake rule → deduction → bet → payoff → twist → climax → reveal → save card → teaser. Write the physics claim list with every number.
2. **New episode folder:** `episodes/epXX/` with `episode.json` and `js/` files. **Preferred since EP03:** copy EP03's `main.js` structure: a `SEGS` list of `{t0,t1,cctv(u),scene(t,u),ui(t,u,fi)}`; `scene` is motion-blurred, `ui` (text, HUD, bubbles, cards) is drawn once, crisp. Older pattern — EP02's `main.js`: a `renderXX(t)` per segment, shots chosen on `CT`, characters drawn through `rec()` so bubbles/tags find their heads, `iceWorld`-style world function, overlays after the scene, `bubbles/nameTags/toasts/tracker` last. Draw loop: 6-sample motion blur (`SHUT .4`), deferred crisp text via `ptxt`, inversion via `res.inv`.
3. **Preview:** `build.py` → `frames.py page t1,t2,… p` → `sheet.py p`. One round.
4. **Voice:** `tts.py` (placeholder) or real VO files named `pa_*.wav`. Lines voiced only after the text is on screen.
5. **Sound:** a `sound_epXX.py` that sets `END`, execs `sfx_lib.py` (EP03 shows the exact pattern), places SFX/voices, loads the score wav, ducks music under voice and mixes (copy EP02's mix block: fx .6, synth .22, score .62, voice .72).
6. **Score:** `score_epXX.py` with `from score_lib import *`, cues in film seconds, `render_score('score_epXX')`.
7. **Render:** two `render.py` processes in parallel (2 cores), ~1 frame/s each → a 2-minute film is ~25 min wall time (EP03's 80 s rendered in ~6 min). Then `mux.sh` (two-pass loudnorm since EP03). To fix a few seconds, delete one chunk's mp4 and re-render only that chunk.
8. **Verify:** 1 fps contact sheets of the final MP4; check physics numbers, text overlaps and readability, and audio loudness per second.
9. **Recuts:** don't hand-edit hundreds of cue times. Add a time map (see `episodes/ep02/js/main.js` `f2o()` and `audio/timemap.py` `NEW()`) and route video (`withCT`) and audio (`MAP`) through it.

## 6. EP02 record (reference)
**Physics (all numbers consistent):** masses 60 kg per person+sled; bag 10 kg; rink 20 m (exit dock + steel curb at x = 20).
- The crime: 老李 at 1 m/s east catches a 10 kg bag thrown west at 6 m/s → 60×1 − 10×6 = 0 → stops. The thrower recoils 10×6 = 60×v′ → 1 m/s east → ends at the exit (林).
- Fake rule (paddle to shore) busted: paddling is internal force, p_total = 0 forever (x stays 6.00 m).
- Bet: equal mass + spring bumpers = elastic = velocities swap (阿飞 2 → 0, 小白 0 → 2). A collision freeze shows p 120 passing through the springs.
- Rescue latch: 60×2 = 130×v → 0.92 m/s.
- Trap (rule 3): 20 kg × 6 m/s = 120 = their momentum → catching it would stop them dead on the ice. They duck.
- Climax (rule 4: >1000 N kills): Δp = 120; hard edge 0.02 s → 6000 N; bag as a cushion 0.15 s → 800 N (F–t graph, equal areas).

**Deliberate simplifications (have pinned-comment answers ready):** the sled springs would also cushion the wall hit but would bounce them back (hidden behind the bag); 林 standing on the ice without cracking it (series mystery); the ice-crack rule is world-magic.

**Final cut timeline (1:49):**
- 0:00 cold open (stroke counter vs a frozen x = 6.00 m, the 林 apparition, ice snap)
- 0:04.4 flash-forward ("25 秒后——他押上了自己的命") + title stamp
- 0:06 corridor reroute
- 0:09 rule 1
- 0:14 fake rule
- 0:18 deduction
- 0:22 bet + A/B card
- 0:28 push-off
- 0:29 impact + freeze explainer
- 0:32 slow-mo ✓ → rescue 0.92 m/s
- 0:38 ice breaks
- 0:41 林 at the exit
- 0:44 rule-3 stinger
- 0:47 deduction mode (who threw it)
- 1:04 trap
- 1:08 rule 4
- 1:20 impulse climax
- 1:25 ashore
- 1:32 0416 badge
- 1:37 STAGE CLEAR
- 1:39 save card
- 1:45 teaser

## 6b. EP03 record (reference)
**Concept:** 《电梯区员工守则》· 失重. A 15-floor (45 m) free fall takes exactly 3.00 s. The cold open is that fall in real time and 小白 dies following the fake rule; the System rewinds (回档) and every retry replays the same seconds with one more layer of understanding.
**Physics (g = 10, 小白 60 kg, 1 floor = 3 m; all checked numerically):**
- Scale reads N/g; N = m(g + a). Free fall: a = −g → 0.0 kg; the mug, the people and the cab share a = g, so the mug hangs in the air (it does not float up).
- Myth: impact v = √(2·10·45) = 30 m/s (108 km/h). Best jump ≈ 3 m/s → 27 m/s ≈ a 36.45 m fall (≈ 12 floors). Pushing off the cab changes its speed by only ≈ 0.17 m/s. In free fall a jump just floats you to the ceiling.
- Clue: display says ↓ but scale reads 72 kg from rest → a = +2 m/s² up → they are going up (verified: doors open on ▒▒ at 15F).
- Brake with a = g: braking distance = falling distance (v² = 2gs = 2gd) → must pull before half height (22.5 m). Reading while braking = 120 kg (down, yet overweight: 超重看 a 不看 v).
- Half height is reached at √4.5 ≈ 2.12 s, not 1.5 s (at 1.5 s only 11.25 m = ¼).
- Loop 2: pull at 2.5 s → fallen 31.25 m, needs 31.25 m, 13.75 m left → hits at √350 ≈ 18.7 m/s. Loop 3: pull at 2.0 s → 20 m + 20 m braking → stops 5 m above the pit.
- Twist: 林 on the scale in a stationary cab (a = 0) reads 0.0 → N = 0 → "m = 0?".
**Deliberate simplifications (pinned-comment answers):** no air drag; constant brake deceleration; the scale displays N/g; real elevators have several cables, an overspeed governor (限速器), safety gear (安全钳) and buffers, so a free fall is extremely rare (stated on the save card).
**Timeline (1:20):** 0:00 cold open (mug in the air, 0.0 kg, jump) · 0:02.7 death · 0:03.4 rewind + LOAD 2/3 · 0:04.2 freeze "最后一秒跳起来——为什么没用？" · 0:06.2 myth bust on the shaft map · 0:13.5 ceiling bonk · 0:15 loop 2 (30 s earlier): name cards, rules, veteran in the door reflection · 0:23.3 72 kg deduction · 0:29.6 ✓ 15F · 0:30 doors open on ▒▒ + 林 · 0:32.1 snap · 0:32.3 why 0.0 · 0:36.3 late brake · 0:39 death 2 · 0:40.9 deduction (brake symmetry, A/B bet, s–t graph, 120 kg prediction) · 0:56 last try (jammed by the 0416 badge, slow-mo ×0.3, stopwatch with 2.12 s deadline) · 1:01.1 pull at 2.00 s · 1:03.2 stop 5 m above the pit · 1:04.6 STAGE CLEAR · 1:06.2 林 on the scale, 0.0 kg · 1:12.6 守则图鉴 · 1:17 it starts again · 1:19 回档 · 第 4 次.
**Voice:** System lines are placeholder TTS (pa_dead, pa_rule3 via gvoice = the fake rule, pa_last, pa_clear, pa_truth, pa_load4).

## 6c. EP03 v2 「失重电梯」 — the current standard (read this first)
**What changed and why.** v1 was a physics situation with characters inside it. The creator pushed, over several rounds, for: a real story (top suspense-web-novel / cinema-TV level), human psychology and mind games, a grounded premise, breathing room so viewers can think along, and a hook that survives today's feed. Every one of those is now a standing rule (below).
**Branding:** title card = kicker 「小白上班记 · 第 N 夜」 + episode title (EP03: 「失重电梯」, the 重 drifts upward) + tagline 「线索都在画面里。用物理，找出谁不是人。」; 《X区员工守则》 stays as small print. The interactive promise is 「收集线索，你来推理」.
**Story:** 小白 is on probation night 3. A smiling "老李" shares the elevator; the load reads 60 kg for two people; the real 老李 phones from B2. The man beside him is the veteran wearing 老李's face (his No.1 mug, his fake rule 3). The display says ▼ but 72 kg says up: he is being taken to ▒▒. Someone on the roof (林) drops a note 「读数归零，别跳。数到 2，拉闸。」 and cuts the cable just as the ▒▒ doors open. In free fall the fake 老李 rises through the ceiling (he alone is not falling). 小白 trusts the note over the rule and the "senior", frees the brake the mug was jammed into, pulls at 2.00 s, stops 5 m above the pit. 「果然。」 Then the 复盘, the real 老李 (120 kg — "李哥，你挺重的"), and the sting: footsteps on the roof never moved the scale; 「员工 0417 · 转岗失败。重新安排中。」; a fourth rule types itself: 「四、林是凶手。」
**Hook (0–10 s), the locked version:** frame 0 = a dark phone screen whose glass reflects 小白 with 老李 over his shoulder → it lights: 「老李 来电」 → pull back: 老李 is standing right there, both hands on his mug → 小白 hesitates, answers → 「我在 B2 等你半天了」 → 老李 sips → the phone: 「……你旁边，谁在喝东西？」 → CCTV: 「谁啊？」 → he turns his face up to the camera, pinpoint eyes, lights die → title.
**Story-craft rules (binding from EP03 v2 on):**
- Start from a person, not a phenomenon: a grounded want/fear (probation, a job to keep), a flaw (defers to rules and seniors), an arc (learns to ask who wrote the rule).
- Suspense = information asymmetry + mutual pretence. The scariest lines are polite (「新人啊……想太多，不好。」). The villain mentors; he never threatens.
- Fair-play clues, logged in the clue tray (`Aclues`) as they appear; the reveal snaps them together. Plant at least one clue that is never explained (EP03: ⑥ footsteps that weigh nothing) for the next episode and the comments.
- Physics within the first 40 s, as evidence (EP03: clue ① at 0:20, the hop at 0:27). One full freeze for the core concept (72 kg = 超重); everything else rides as 2–4 s clue notes or captions, and the big explanations come *after* he survives (「果然」 → 复盘), each one flipping a belief.
- Give beats room: holds, silence before hits, small talk. Extend the runtime rather than cram (EP03 v2 is 3:48.5) — but trim dead air: every hold must carry a thought, a sound or a reveal.
- Let the audience play: a 推理时间 pause before the reveal, an A/B bet at the life-or-death decision.
**Physics record (g = 10, 小白 60 kg, ▒▒ at 45 m):** two people 60 kg → one weighs nothing; hop: push 78 → air 0.0 → land ~90 → 60; ride start 72 (a = +2 ↑, display lies ▼); cruise 60; slowing while still rising 48 (失重 ≠ going down); snap at rest at 45 m: 0.0, everything real hangs, the ghost rises relative at ½gt²; 45 m in 3.00 s; jump myth 30 − 3 = 27 m/s ≈ 12F; brake a = g → d = s → pull before 22.5 m = 2.12 s (1.5 s is only ¼); pull at 2.00 s → 20 m + 20 m, stop 5 m above the pit; brake reading 120 kg while still falling; real 老李 + 小白 = 120 kg.
**Timeline (output, after the EDL):** 0:00 opening · 0:10.45 title (3.0 s, ends on two flash-forwards: the hair, the red fall at 0.0 kg) · 0:13.4 the lie (「……保安。」) · 0:18.1 60 kg (clue ①; the tray shows 「线索 0/7」 from here) · 0:24.8 the hop (②, labelled 蹬地/腾空/落地) · 0:32.8 「新人啊……」 · 0:38.5 the rules sheet (rule 2 tied to the scale by inner voice; ③ coffee ring) · 0:44.2 the mug into the brake (④) · 0:47.2 ride, 72 · 0:51.8 FREEZE 超重/失重 (⑤) · 1:02.8 the real 老李's second call dies · 1:09.8 「手机给我」 · 1:14.8 「最后一秒，跳」 · 1:21.8 roof footsteps, load unmoved (⑥ 未解) · 1:28.2 hair through the hatch · 1:34.2 the note (⑦) · 1:44.2 arrival 48 → 60, ▒▒ doors · 1:52.5 **shaft shot (new): 林 cuts the cable, the cab drops, she stays in the air** · 1:54.0 SNAP inside · 1:55.8 the rise · 2:01.8 frozen in his head · 2:10.8 the bet · 2:14.3 「一……」 · 2:19.2 「二——」 · 2:21.3 stop · 2:25.2 「果然。」 · 2:27.2 推理时间 · 2:30.7 复盘 ①–⑤ (① ends 「站在我旁边的，不是李哥。」) · 3:09.8 the real 老李 (「……这杯子，是老员工的。可他，早就不在了。」) · 3:33.2 「转岗失败」 · 3:41.8 守则图鉴 · 3:46.5 teaser · 3:48.6 end.
**Production notes:** `episodes/ep03_v2/js/open.js` (opening: `openScene/openUI`), `story.js` (all later segments `SEGS2`, the `cab(t,st)` state renderer, inserts: rules sheet, hatch, note, big load readout), `main.js` (one timeline, CT-based cuts, CCTV post per segment). **EDL:** `js/edl.js` is the one edit list (cuts + inserted shots) on the original story timeline; `main.js` maps every output frame through it and `audio/edl.py` maps every audio cue through the same file (`score_lib` hooks `MAP`/`MAPE`/`MAPC`: notes drop inside cuts, held notes shrink, controls clamp). To retime, edit the EDL — never re-number `S{}`. Inserted shots live in `INSERTS` (story.js). `audio/edl.py 120` prints where an original time lands. **Clue tray:** `Aclues` default mode is `dots` (a phone-readable 7-slot row with 「线索 n/7」 + a big note card); `mode:'list'` is the full chip list for 推理时间. **VO:** `VO_script.md` is the timed script for voice actors (generated from DLG2 + the EDL). `ROOM_NEAR` (world.js) widens the cab for close cinematic cameras (2.5) vs the CCTV corner (1.62). Audio: `sound_ep03v2.py` adds **gain riding** before the limiter (lifts quiet passages up to +9 dB; silence stays silent) — phone speakers need it; `score_ep03v2.py` is the cue sheet.

## 6d. EP04 「雪夜坠物」 · 《抛物区员工守则》 — the case-file format (current standard)
**Series formula (Conan-style, binding from EP04 on):**
1. Arrive in a new zone; the case lands within 2 s.
2. The zone staff become the suspects.
3. The official answer is wrong: the System and 老李 (the bumbling detective) settle on the obvious culprit using the obvious physics.
4. Three suspects, each with an alibi and a location; a case board (facade or level map) shows where each one is.
5. Investigation: one location → one clue → one *short* knowledge drop (a 2–4 s note card).
6. The flash: an everyday accident hands 小白 the key (a gold crack, desaturation, one tone).
7. 推理时间: an A/B/C card for the comments.
8. 推理秀 = the knowledge breakdown, opening with the catchphrase 「物理，不会说谎。」. Each step is one physics idea; the culprit rebuts; decisive evidence; unmasking.
9. The culprit's last move is beaten with the physics just taught (A/B bet).
10. Save card, then a sting that loops to frame 0.

**Story:** a padlock tagged 0416 spears into the snow between 小白 and 老李. Rule 4 blames 林. 老李 sights back along the hole and it points at the open 14th-row window. The suspects: 林 (14th row), 阿飞 (4F pantry), 王师傅 (B1 boiler room).
- Clues: ① 10 m out, so thrown · ② the sightline (false lead) · ③ elevator 7F→1F at 0.0 kg · ④ a second impact at the wall foot in the same frame · ⑤ the No.1 mug at the wall foot · ⑥ 小白's own file: 「03:00 · 抛物区墙根」.
- The flash: 阿飞 throws a noodle cup from 2F, and 老李 yells 「4 楼的！」.
- Decisive evidence: 王师傅 leaves no footprints (and, in every outdoor shot, no breath cloud and no footstep sound). 林 never leaves her window.
- Unmasking: 王师傅 is the veteran.
- Last move: at 03:00 the icicles drop and he says 「贴墙」. 小白 drags everyone clear.
- Sting: 林's coat appears on 小白 with no footprints around him, and rule 4 retypes to 「0417 是凶手」 (his prints are on the padlock; rule 二 was true).

**Physics (g = 10):**
- Padlock from 7F (20 m), v₀ = 5 m/s: t = 2.00 s, x = 10 m, tanθ = 4. The sightline back along the hole reaches 40 m (the 14th row) = 2h; it passes the true height at x/2.
- The mug, dropped from the same window at the same moment, lands in the same frame.
- Noodle cup from 2F (5 m), v₀ = 2 m/s: x = 2 m, sightline points to 10 m (4F).
- Icicles from 45 m: v₀ = 0, x = 0, t = 3.00 s, 30 m/s; the sound arrives in 0.13 s.
- Heights: floor n at 3(n−1) m, release point = floor + 2 m.
- Simplifications: no drag, no wind.

**Production:** `episodes/ep04/js/world.js` is a real 3D courtyard in metres (`cam3/lookAt/P3/poly3`; characters at true scale through `at3`), so every landing spot on screen is the computed one. `ana4.js` draws true-scale side sections. `story4.js` holds `S{}`, DLG, CLUES and SEGS. Audio scripts parse `S{}` and DLG straight from `story4.js`, so picture and sound cannot drift. `SCRIPT.md` records the viewer-first cuts, including pass 3 (the shipped cut); `VO_script.md` is the voice-actor script. Runtime 3:35.
**Pass 3 (scroll test) — now standard for every episode:**
- The first frame is readable on a phone strip: a big subject, plus a physics tracker (red box, live readout) on the threat.
- The viewer's physics question comes by about 10 s, as an image (every floor's arc lands in the same hole).
- A second hook by about 30 s: 「物理说：不是……」.
- No black title card (the title is stamped over action) and no lore before the viewer cares.
- **Clue moments:** every clue is about 4 s of slow motion, desaturation, a spotlight and gold ring on the evidence, and a band with the clue plus one line of working (`clueMoment()` in `pass3.js`). Inserted through `js/edl4.js`, same sound and music signature each time.
- The opening lives in `js/pass3.js` on its own 0–48.4 s timeline. Everything later is the original story timeline, mapped through `js/edl4.js`; the audio scripts map through the same file via `audio/edl4.py`.

## 7. Open items and decisions
- **EP04 posting:**
  - Title 「雪夜坠物」; cover question 「从几楼扔的？」.
  - Caption keywords: 平抛运动 / 抛体运动 / 高一物理 / 物理推理 / 悬疑.
  - Pinned comment: 「你押了 A、B 还是 C？」 + 「王师傅身上还有两个破绽，你发现了吗？」 (no breath clouds; silent footsteps) + 「林的外套是谁披上的？」.
  - Topical in December: icicles, and 高空抛物 news.
  - Vertical clips: the falling padlock (0–6 s), the sightline doubling (S2), the 2.00 s strobe, the icicle bet.
- **EP04 music:** the 推理 theme is original and is the series' deduction cue. Do not use Detective Conan tracks (copyright and Douyin content ID). A licensed track can be added from Douyin's library at posting.
- **Voice:** the System voice is a placeholder TTS. A real VO (cold, flat, slightly processed) is the top remaining production upgrade.
- **AI labelling:** content made with AI must be declared when posting (China's 《人工智能生成合成内容标识办法》, in force since 2025-09-01; Douyin has an AI-label function). Always declare.
- **Distribution:** cut 4–6 native vertical clips (15–45 s) per episode (e.g. fake-rule bust, collision freeze, F–t graph, rule-3 trap, 0416 reveal), each pointing to the full episode.
- **Posting checklist:** caption keywords (动量守恒/冲量定理/高中物理), a cover with the hook question, a pinned comment (the hidden ice-reflection ghost at ~0:17; "林为什么站在冰上不裂？"), add to the series playlist, read the retention curve and fix the biggest drop in the next episode.
- **Not done yet (agreed as worthwhile, deferred):** an ice/environment art pass for EP02 (ice sheen, reflections, set dressing, depth layers), more camera angles (close-ups, low angles). Done in EP03: a level-map shot (shaft map), a creepier veteran entrance (only visible as a reflection in the steel doors), a lens close-up callout (the 0416 badge).
- **EP03:** done (elevator, 超重/失重). Optional before posting: the 3-variant hook test (A: floating mug [built], B: countdown jump from 小白's eyes, C: 林 on a 0.0 scale).
- **EP03 v2 posting:** cover = the phone 「老李 来电」 with 老李 standing beside 小白; title 「失重电梯」; caption keywords 超重失重/牛顿第二定律/自由落体/高一物理/电梯/悬疑; pinned comment: 「你押了 A 还是 B？」 + 「车顶上的脚步声，为什么秤一格都没动？」 + the real-elevator safety note. Vertical clips: the phone call (0–10 s), the hop, the 72 kg freeze, the rise, the bet → pull.
- **Voice:** System lines are placeholder TTS; character lines are blip voices. The phone voice of the real 老李 is the beat that most needs a real VO. `episodes/ep03_v2/VO_script.md` has every line with output timecodes and acting notes, and how to swap recordings in.
- **Polish pass 2 (done):** first-time-viewer review → title 4.25 → 3.0 s with flash-forwards; clue tray redesigned for phones; 「不是李哥」 said outright; the cable cut shown; rule 2 tied to the scale; captions moved off the door reveal; hop phases labelled; ~11.4 s of dead air cut (title tail, after 「想太多」, rules, frozen-in-head, aftermath, three reveal tails, codex).
- **EP03 v1 posting (superseded):** cover = floating mug + "0.0 kg" + 「电梯坠落，最后一秒跳起来能活吗？」; caption keywords 超重失重/自由落体/牛顿第二定律/高一物理/电梯; pinned comment: the veteran's face in the steel doors at ~0:20, "林为什么没有重量？", plus the real-elevator safety note; the A/B bet at ~0:46 is the comment bait.
- **EP04:** done (平抛, 抛物区). **EP05 setup:** 小白 is now the System's suspect (「四、0417 是凶手」); 林 covered him with her coat. She is helping him, or claiming him. Carry the ▒▒ floor and "the dead have no weight". The new tells are no footprints, no breath and no sound.
