/* The GRE path, from the first look to a real sitting. One 45-minute block at a time; words have their own row.
   Format and timings: ets.org, checked December 2026. Page numbers are pages of the official PDFs. */
{
  const E = "https://www.ets.org/gre/test-takers/general-test/", P = "https://www.ets.org/content/dam/ets-org/pdfs/gre/", at = p => `${L.math}#page=${p}`;
  const KH = ["Free lessons", E + "prepare/khan-prep-videos.html"], GM = ["GregMat", L.greg], VB = E + "prepare/content/verbal-reasoning.html", WR = E + "prepare/content/analytical-writing.html", SAMPLE = P + "gre-sample-questions.pdf";
  const MISS = "Save every miss on the GRE tab.";
  const step = (t, d, links) => { const l = links.map(x => typeof x === "string" ? ["Open", x] : x); return l.length > 1 ? [t, d, l[0][1], l] : [t, d, (l[0] || ["", ""])[1]]; };

  /* 1. basics: maths and verbal take turns from the first week */
  const ex = (ch, half, a, b, ans) => step(`${ch}: exercises${half}`, `Try them before reading anything. Pages ${a} to ${b}, answers from page ${ans}. Mark each miss.`, [["Exercises", at(a)], ["Answers", at(ans)]]);
  const fix = (ch, a, b) => step(`${ch}: learn only what you missed`, `Read just those parts of pages ${a} to ${b}, then redo the misses. Missed almost nothing? Tick this and move on.`, [["Read", at(a)], KH]);
  const maths = [
    ex("Arithmetic", ", first half", 29, 30, 33), ex("Arithmetic", ", second half", 31, 32, 33), fix("Arithmetic", 4, 28),
    ex("Algebra", ", first half", 81, 83, 87), ex("Algebra", ", second half", 84, 86, 87), fix("Algebra", 37, 62), fix("Algebra graphs", 62, 80),
    ex("Geometry", "", 116, 123, 124), fix("Geometry", 93, 115),
    step("Data analysis: counting methods", "Pages 150 to 158. Done when you can say when order matters and when it doesn't.", [at(150)]),
    step("Data analysis: probability", "Pages 158 to 165. Done when you've made up one question of each kind.", [at(158)]),
    ex("Data analysis", "", 186, 194, 195), fix("Data analysis", 126, 181),
    step("Quantity A or quantity B?", "GRE's own question type. Try zero, a negative and a fraction before you choose. Done when you've fooled yourself once.", [E + "prepare/content/quantitative-reasoning.html"])
  ];
  const verbal = [
    step("How text completion works", "Read the official tips. Done when you can fill the blank with your own word before looking at the options.", [VB]),
    step("Text completion: the official examples", "Cover the options first. Done when you can point to the clue in every sentence.", [SAMPLE]),
    step("How sentence equivalence works", "Two answers, one meaning. Done when you can say why a word with no partner is usually wrong.", [VB]),
    step("Signal words", "However, although, because, indeed. Done when you have ten, sorted into \"turns\" and \"carries on\".", [VB]),
    step("Read a short passage", "Write one line for each paragraph: what is it doing? Then answer.", [SAMPLE]),
    step("Read a long passage", "Main point, then the author's attitude, then the questions. Done when every answer has a line in the text to prove it.", [SAMPLE]),
    step("Take an argument apart", "Find the conclusion, the evidence and the hidden assumption. Done when you can say what would weaken it.", [VB]),
    step("Why the wrong answers look right", "Too strong, half right, true but not asked. Done when you've labelled ten wrong options.", [SAMPLE])
  ];
  const zip = (...ls) => { const out = []; for (let i = 0; ls.some(l => i < l.length); i++) ls.forEach(l => l[i] && out.push(l[i])); return out; };

  /* 2. practice by topic, with reading and a look back every sixth block */
  const mt = "percents|ratios and mixtures|exponents and roots|odd, even, prime and divisible|remainders|linear equations|quadratic equations|inequalities and absolute value|speed and work|interest and profit|functions and sequences|lines on a graph|triangles|circles|polygons and shaded areas|solids|averages|spread and standard deviation|counting|probability|overlapping groups|the bell curve|charts and tables|comparing two quantities".split("|");
  const vt = ["one blank", "two blanks", "three blanks", "sentence equivalence", "short passages", "arguments", "long passages", "a mix of everything"];
  const timed = i => i < 10 ? "About 20 questions, no timer. Being right matters more than being fast." : "20 questions in 35 minutes. Skip and come back if one takes over two minutes.";
  const mdrill = mt.map((t, i) => step(`Maths practice: ${t}`, `${timed(i)} ${MISS}`, [GM, KH]));
  const vdrill = [1, 2, 3].flatMap(r => vt.map((t, i) => step(`Verbal practice: ${t}, set ${r}`, `${r === 1 ? "No timer. Prove each answer from the text." : r === 2 ? "Give yourself 90 seconds a question." : "Test speed: 15 questions in 23 minutes."} ${MISS}`, [GM, ["Official tips", VB]])));
  const reads = [["science", "science"], ["philosophy", "philosophy"], ["the mind", "psychology"], ["society", "society"], ["culture", "culture"]];
  const read = [...Array(12)].map((_, i) => step(`Read essay ${i + 1}: ${reads[i % 5][0]}`, "Pick one that looks hard. Done when you have three lines: the claim, the evidence, the author's attitude.", ["https://aeon.co/" + reads[i % 5][1]]));
  const redo = [...Array(12)].map((_, i) => step(`Redo your GRE mistakes, round ${i + 1}`, "Open the GRE tab and redo them from blank. Done when you can say the rule behind each one.", []));

  /* 3. official sections against the clock: 15 questions is today's real second section */
  const sect = [["Maths", 1, 18, 15, 26], ["Verbal", 1, 22, 15, 23], ["Maths", 1, 44, 20, 35], ["Verbal", 1, 44, 20, 31], ["Maths", 3, 18, 15, 26], ["Verbal", 3, 22, 15, 23], ["Maths", 3, 44, 20, 35], ["Verbal", 3, 46, 20, 31]].flatMap(([m, n, pg, q, min], i) => {
    const f = `${P}gre-practice-test-${n}-`, name = `${m} section, set ${i + 1}`;
    return [step(`Timed: ${name}`, `${q} official questions in ${min} minutes, starting on page ${pg}. Then stop.`, [["Questions", `${f}${m === "Maths" ? "quant" : "verbal"}-18-point.pdf#page=${pg}`]]),
      step(`Go through ${name}`, "Mark it. For each miss: didn't know it, careless, or too slow? Save them all.", [["Answers", `${f}answers-18-point.pdf`]])];
  });
  const essays = [step("Writing: read two scored essays", "Done when you can say what the top one does that the middle one doesn't.", [WR]),
    ...[1, 2, 3].map(n => step(`Writing: plan three essays, round ${n}`, "Ten minutes each: your view, two reasons, two examples, one honest objection.", ["https://www.ets.org/pdfs/gre/issue-pool.pdf"])),
    ...[1, 2, 3, 4, 5].map(n => step(`Writing: essay ${n} in 30 minutes`, "Any official topic. Done when you've read it aloud and fixed what sounds wrong.", ["https://www.ets.org/pdfs/gre/issue-pool.pdf"]))];

  /* 4. full tests, about one every two weeks */
  const full = [["GregMat free test 1", "https://www.gregmat.com/quizzes/quiz/full-practice-test-beta-1"], ["GregMat free test 2", L.greg], ["Official free test 1", L.pp], ["GregMat free test 3", L.greg], ["Official free test 2", L.pp]].flatMap(([n, u], i) => [
    step(`Full test: ${n}`, `Two hours, in one go, phone in another room. Let it replace something else today. ${i === 4 ? "Save this one for two weeks before the real test. " : ""}Then add your score on the GRE tab.`, [u]),
    step(`${n}: go through the maths`, "Every miss, and every lucky guess. Save them.", []), step(`${n}: go through the verbal`, "Find the line that proves each right answer.", []),
    step(`After ${n}: your weakest maths topic`, `Pick the one that cost you most. ${MISS}`, [GM, KH]), step(`After ${n}: your weakest verbal type`, `Pick the one that cost you most. ${MISS}`, [GM, ["Official tips", VB]]),
    step(`After ${n}: redo your mistakes`, "From blank, on the GRE tab.", []),
    ...(i === 2 ? [step("Decide when to book the real test", "Book it once two full tests in a row reach 328 or more, and leave time for a second try.", [E + "register.html"])] : [])
  ]);

  SKILLS.gre.steps = [
    step("See how the GRE works", "Five parts, just under two hours. Done when you can say each part and its time without looking.", [E + "prepare/test-structure.html"]),
    step("Try the official sample questions", "No timer, no score. Done when you know which kind felt hardest.", [SAMPLE]),
    ...zip(maths, verbal),
    step("Choose where your practice questions come from", "Free maths practice is plenty. Good free verbal questions run out, so this is the one place worth paying: GregMat, about $12 a month. Start it now, not earlier, and stop when the practice steps end.", [["Plans", "https://www.gregmat.com/pricing"], KH]),
    ...[...Array(12)].flatMap((_, i) => [mdrill[2 * i], vdrill[2 * i], mdrill[2 * i + 1], vdrill[2 * i + 1], read[i], redo[i]]),
    ...zip(sect, essays),
    ...full
  ];
}
