/* EP04 · edit decision list (viewer pass 3). Times are on the STORY timeline (S{} in story4.js).
   Below O.END (48.4 s) the story timeline IS the new opening (pass3.js). cuts: [a,b) removed. ins: [at, dur, name] — an inserted shot played before story time `at`.
   main4.js maps output frames through this; audio/edl4.py reads this same file, so picture and sound always agree. */
const EDL={"cuts":[[48.4,49.0],[54.3,55.9],[80.0,82.5]],
  "ins":[[54.0,4.0,"c3"],[66.6,4.2,"c4"],[79.5,4.0,"c5"],[95.7,3.8,"c6"]]};
