import type { InkUnit } from "./types";
import { TIP_COLOR, PRACTICE_COLOR } from "./types";

/**
 * Ink-board treatment of Cambridge Primary Maths Stage 4, Unit 6 (Fractions,
 * decimals and percentages) - rewritten 2026-12-31 as the first unit to use
 * the Khan Academy-style "chalkboard" treatment: a dark board, bright
 * hand-drawn fraction bars/pies, and a progressive animated reveal instead
 * of a slide appearing fully formed. Real user direction, reacting to a
 * real Khan Academy fraction-basics video: "we have to comeup with innovate
 * way of teaching things esily and in details.. This is one option.. we can
 * build this with animation as well pickup one unit and we can test on it."
 * This is the single test unit - the previous content here was 100% generic
 * placeholder text with zero real worked examples, confirmed safe to
 * replace entirely.
 */
export const CAMBRIDGE_4_MATH_6_INK: InkUnit = {
  unitKey: "cambridge-4-math-6",
  title: "Fractions, decimals and percentages",
  badge: "Grade 4 · Unit 6",
  languageCode: "en-IN",

  topics: [
    {
      topicId: "6.1",
      title: "🍕 What a fraction means",
      scenes: [
        {
          label: "1. One whole, cut into parts",
          say: "A fraction tells us two things: how many equal parts something is cut into, and how many of those parts we have. Here is one whole bar, cut into four equal parts, with one part shaded.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "🍕 What a fraction means", x: 60, y: 60, color: "#facc15", size: 30 },
            { type: "barFraction", x: 120, y: 160, w: 700, h: 120, parts: 4, shaded: 1, color: "#e2e8f0", shadedColor: "#34d399", label: "1/4" },
            { type: "text", value: "1 part shaded out of 4 equal parts", x: 120, y: 350, color: "#e2e8f0", size: 24 },
            { type: "text", value: "top number = parts we have\nbottom number = parts in the whole", x: 120, y: 420, color: "#38bdf8", size: 22 },
          ],
        },
        {
          label: "2. Same idea, cut smaller",
          say: "If we cut the same bar into eight equal parts instead of four, each part is smaller. Shading one part now gives us one eighth - a smaller amount than one quarter, even though both are just one part shaded.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "Cut into more parts = smaller parts", x: 60, y: 60, color: "#facc15", size: 26 },
            { type: "barFraction", x: 120, y: 150, w: 700, h: 110, parts: 4, shaded: 1, color: "#e2e8f0", shadedColor: "#34d399", label: "1/4" },
            { type: "barFraction", x: 120, y: 330, w: 700, h: 110, parts: 8, shaded: 1, color: "#e2e8f0", shadedColor: "#f472b6", label: "1/8" },
            { type: "text", value: "1/8 is smaller than 1/4 - more cuts, smaller pieces", x: 120, y: 500, color: "#e2e8f0", size: 22 },
          ],
        },
        {
          label: "3. A pie, cut the same way",
          say: "A fraction looks the same whether we draw it as a bar or a circle. This pie is cut into six equal slices, with four slices shaded - four sixths.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "A pie works the same way", x: 60, y: 60, color: "#facc15", size: 26 },
            { type: "pieFraction", cx: 320, cy: 280, r: 150, parts: 6, shaded: 4, color: "#e2e8f0", shadedColor: "#60a5fa", label: "4/6" },
            { type: "text", value: "4 slices shaded out of 6 equal slices", x: 560, y: 220, color: "#e2e8f0", size: 24 },
            { type: "text", value: "Bar or pie - same fraction, same meaning", x: 560, y: 280, color: "#38bdf8", size: 22 },
          ],
        },
        {
          label: "4. 💡 Remember this",
          say: "Trick to remember: the bigger the bottom number, the smaller each part is. Imagine cutting a chapati into 4 pieces versus 8 pieces - the 8 pieces are smaller, even though you cut it more times.",
          ops: [
            { type: "text", value: "💡 Remember this", x: 60, y: 60, color: TIP_COLOR, size: 26 },
            { type: "box", x: 60, y: 120, w: 1260, h: 220, color: TIP_COLOR, label: "Bigger bottom number = smaller parts.\n\nThink of cutting one chapati into 4 pieces versus 8 pieces -\nthe 8 pieces are smaller, even though the chapati is the same size.", labelSize: 22 },
          ],
        },
        {
          label: "5. ✍️ Try it yourself",
          say: "Your turn. Which is bigger, one third or one fifth? Think about it before checking.",
          ops: [
            { type: "text", value: "✍️ Try it yourself", x: 60, y: 50, color: PRACTICE_COLOR, size: 24 },
            { type: "box", x: 60, y: 110, w: 1260, h: 280, color: PRACTICE_COLOR, label: "1. Which is bigger: 1/3 or 1/5?\n2. Draw a bar cut into 6 equal parts and shade 2 of them.\n   What fraction is shaded?", labelSize: 18 },
          ],
          revealOps: [
            { type: "box", x: 60, y: 410, w: 1260, h: 140, color: "#64748b", label: "1) 1/3 is bigger - fewer cuts means bigger parts.\n2) 2/6 is shaded (which is the same amount as 1/3).", labelSize: 18 },
          ],
        },
      ],
      questions: [
        { id: "6.1-q1", prompt: "A bar is cut into 8 equal parts and 3 are shaded. What fraction is shaded?", options: ["3/8", "8/3", "3/5", "5/8"], correctIndex: 0, explanation: "3 parts shaded out of 8 equal parts is 3/8.", visualOps: [{ type: "barFraction", x: 100, y: 110, w: 700, h: 120, parts: 8, shaded: 3, color: "#1e293b", shadedColor: "#34d399" }] },
        { id: "6.1-q2", prompt: "Which fraction describes the smallest piece: 1/4, 1/10, 1/2, or 1/3?", options: ["1/4", "1/10", "1/2", "1/3"], correctIndex: 1, explanation: "The bigger the bottom number, the more cuts, so the smaller each piece is. 1/10 has the most cuts.", visualOps: [
          { type: "barFraction", x: 60, y: 20, w: 760, h: 50, parts: 4, shaded: 1, color: "#1e293b", shadedColor: "#34d399", label: "1/4" },
          { type: "barFraction", x: 60, y: 130, w: 760, h: 50, parts: 10, shaded: 1, color: "#1e293b", shadedColor: "#f472b6", label: "1/10" },
          { type: "barFraction", x: 60, y: 240, w: 760, h: 50, parts: 2, shaded: 1, color: "#1e293b", shadedColor: "#60a5fa", label: "1/2" },
        ] },
      ],
    },

    {
      topicId: "6.2",
      title: "🟰 Equivalent fractions",
      scenes: [
        {
          label: "1. Different cuts, same amount",
          say: "Equivalent fractions look different but name exactly the same amount. One half and two quarters are shaded by the same length on these two bars.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "🟰 Equivalent fractions", x: 60, y: 60, color: "#facc15", size: 28 },
            { type: "barFraction", x: 120, y: 150, w: 700, h: 110, parts: 2, shaded: 1, color: "#e2e8f0", shadedColor: "#34d399", label: "1/2" },
            { type: "barFraction", x: 120, y: 330, w: 700, h: 110, parts: 4, shaded: 2, color: "#e2e8f0", shadedColor: "#f472b6", label: "2/4" },
            { type: "text", value: "1/2 = 2/4 - the shaded length is exactly the same", x: 120, y: 500, color: "#e2e8f0", size: 22 },
          ],
        },
        {
          label: "2. The rule behind it",
          say: "To find an equivalent fraction, multiply the top and bottom number by the same amount. One times two over two times two gives two quarters - the value never changes.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "Multiply top AND bottom by the same number", x: 60, y: 60, color: "#facc15", size: 24 },
            { type: "text", value: "1    1 x 2    2", x: 160, y: 220, color: "#e2e8f0", size: 40 },
            { type: "line", x1: 160, y1: 240, x2: 220, y2: 240, color: "#e2e8f0", width: 3 },
            { type: "text", value: "2    2 x 2    4", x: 160, y: 300, color: "#e2e8f0", size: 40 },
            { type: "line", x1: 160, y1: 280, x2: 220, y2: 280, color: "#e2e8f0", width: 3 },
            { type: "text", value: "Same number on top and bottom = same fraction, written differently", x: 160, y: 380, color: "#38bdf8", size: 20 },
          ],
        },
        {
          label: "3. 💡 Remember this",
          say: "Trick to remember: whatever you do to the bottom number, do the exact same thing to the top number. That keeps the fraction's value unchanged.",
          ops: [
            { type: "text", value: "💡 Remember this", x: 60, y: 60, color: TIP_COLOR, size: 26 },
            { type: "box", x: 60, y: 120, w: 1260, h: 220, color: TIP_COLOR, label: "Same operation, top AND bottom.\n\nMultiply (or divide) the top number and the bottom number\nby the same value - the fraction's amount never changes.", labelSize: 22 },
          ],
        },
        {
          label: "4. ✍️ Try it yourself",
          say: "Your turn. Find a fraction equivalent to three quarters, and a fraction equivalent to two fifths.",
          ops: [
            { type: "text", value: "✍️ Try it yourself", x: 60, y: 50, color: PRACTICE_COLOR, size: 24 },
            { type: "box", x: 60, y: 110, w: 1260, h: 280, color: PRACTICE_COLOR, label: "1. Find a fraction equivalent to 3/4.\n2. Find a fraction equivalent to 2/5.\n3. Is 4/10 equivalent to 2/5?", labelSize: 18 },
          ],
          revealOps: [
            { type: "box", x: 60, y: 410, w: 1260, h: 160, color: "#64748b", label: "1) 6/8 (multiply top and bottom by 2).\n2) 4/10 (multiply top and bottom by 2).\n3) Yes - 4/10 = 2/5, both equal the same amount.", labelSize: 18 },
          ],
        },
      ],
      questions: [
        { id: "6.2-q1", prompt: "Which fraction is equivalent to 1/3?", options: ["2/6", "3/1", "1/6", "2/3"], correctIndex: 0, explanation: "Multiply top and bottom by 2: 1x2/3x2 = 2/6.", visualOps: [
          { type: "barFraction", x: 80, y: 40, w: 740, h: 90, parts: 3, shaded: 1, color: "#1e293b", shadedColor: "#34d399", label: "1/3" },
          { type: "barFraction", x: 80, y: 190, w: 740, h: 90, parts: 6, shaded: 2, color: "#1e293b", shadedColor: "#f472b6", label: "? / 6" },
        ] },
        { id: "6.2-q2", prompt: "To turn 2/5 into an equivalent fraction with 10 on the bottom, what do you do to the top number?", options: ["Multiply it by 2", "Add 2 to it", "Leave it unchanged", "Divide it by 2"], correctIndex: 0, explanation: "5 x 2 = 10, so the top number must also be multiplied by 2: 2 x 2 = 4, giving 4/10.", visualOps: [
          { type: "text", value: "2    2 x 2    ?", x: 150, y: 140, color: "#1e293b", size: 44 },
          { type: "line", x1: 150, y1: 160, x2: 220, y2: 160, color: "#1e293b", width: 3 },
          { type: "text", value: "5    5 x 2    10", x: 150, y: 220, color: "#1e293b", size: 44 },
        ] },
      ],
    },

    {
      topicId: "6.3",
      title: "🥧 Mixed numbers",
      scenes: [
        {
          label: "1. More than one whole",
          say: "A mixed number has a whole-number part and a fraction part together. Here are one whole pie plus three quarters of another pie - one and three quarters.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "🥧 Mixed numbers", x: 60, y: 60, color: "#facc15", size: 28 },
            { type: "pieFraction", cx: 260, cy: 300, r: 130, parts: 1, shaded: 1, color: "#e2e8f0", shadedColor: "#34d399", label: "1 whole" },
            { type: "pieFraction", cx: 620, cy: 300, r: 130, parts: 4, shaded: 3, color: "#e2e8f0", shadedColor: "#f472b6", label: "3/4" },
            { type: "text", value: "1 whole + 3/4 = 1 3/4", x: 850, y: 300, color: "#38bdf8", size: 30 },
          ],
        },
        {
          label: "2. Turning it into one fraction",
          say: "To write one and three quarters as a single fraction: multiply the whole number by the bottom number, add the top number, and keep the same bottom number. One times four plus three equals seven - so it becomes seven quarters.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "1 3/4  =  (1 x 4) + 3  =  7", x: 100, y: 220, color: "#e2e8f0", size: 34 },
            { type: "text", value: "               4              4", x: 100, y: 260, color: "#e2e8f0", size: 34 },
            { type: "text", value: "whole x bottom + top, same bottom number", x: 100, y: 340, color: "#38bdf8", size: 22 },
          ],
        },
        {
          label: "3. 💡 Remember this",
          say: "Trick to remember: whole number times bottom, plus top, stays over the same bottom. 'Whole times bottom, plus top, same bottom' - say that each time.",
          ops: [
            { type: "text", value: "💡 Remember this", x: 60, y: 60, color: TIP_COLOR, size: 26 },
            { type: "box", x: 60, y: 120, w: 1260, h: 220, color: TIP_COLOR, label: "\"Whole times bottom, plus top, same bottom.\"\n\nThat one line converts any mixed number into a single fraction.", labelSize: 22 },
          ],
        },
        {
          label: "4. ✍️ Try it yourself",
          say: "Your turn. Convert two and one third into a single fraction.",
          ops: [
            { type: "text", value: "✍️ Try it yourself", x: 60, y: 50, color: PRACTICE_COLOR, size: 24 },
            { type: "box", x: 60, y: 110, w: 1260, h: 280, color: PRACTICE_COLOR, label: "1. Convert 2 1/3 into a single fraction.\n2. Convert 3 1/2 into a single fraction.", labelSize: 18 },
          ],
          revealOps: [
            { type: "box", x: 60, y: 410, w: 1260, h: 140, color: "#64748b", label: "1) (2 x 3) + 1 = 7, so 2 1/3 = 7/3.\n2) (3 x 2) + 1 = 7, so 3 1/2 = 7/2.", labelSize: 18 },
          ],
        },
      ],
      questions: [
        { id: "6.3-q1", prompt: "What is 2 1/4 written as a single fraction?", options: ["9/4", "8/4", "2/4", "5/4"], correctIndex: 0, explanation: "(2 x 4) + 1 = 9, so 2 1/4 = 9/4.", visualOps: [
          { type: "pieFraction", cx: 220, cy: 170, r: 130, parts: 1, shaded: 1, color: "#1e293b", shadedColor: "#34d399", label: "1 whole" },
          { type: "pieFraction", cx: 560, cy: 170, r: 130, parts: 4, shaded: 1, color: "#1e293b", shadedColor: "#f472b6", label: "1/4" },
          { type: "text", value: "= 2 1/4", x: 760, y: 180, color: "#1e293b", size: 32 },
        ] },
        { id: "6.3-q2", prompt: "What is 11/4 written as a mixed number?", options: ["2 3/4", "3 1/4", "2 1/4", "4 3/4"], correctIndex: 0, explanation: "11 ÷ 4 = 2 remainder 3, so 11/4 = 2 3/4.", visualOps: [
          { type: "barFraction", x: 60, y: 40, w: 760, h: 80, parts: 4, shaded: 4, color: "#1e293b", shadedColor: "#34d399", label: "whole 1" },
          { type: "barFraction", x: 60, y: 160, w: 760, h: 80, parts: 4, shaded: 4, color: "#1e293b", shadedColor: "#34d399", label: "whole 2" },
          { type: "barFraction", x: 60, y: 280, w: 570, h: 50, parts: 4, shaded: 3, color: "#1e293b", shadedColor: "#f472b6" },
        ] },
      ],
    },

    {
      topicId: "6.4",
      title: "🎯 Fractions of a quantity",
      scenes: [
        {
          label: "1. Share, then multiply",
          say: "To find a fraction of a quantity, divide by the bottom number, then multiply by the top number. Three quarters of twelve mangoes: twelve divided by four is three, times three is nine.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "🎯 3/4 of 12 mangoes", x: 60, y: 60, color: "#facc15", size: 28 },
            { type: "barFraction", x: 120, y: 150, w: 700, h: 110, parts: 4, shaded: 3, color: "#e2e8f0", shadedColor: "#fbbf24", label: "3/4" },
            { type: "text", value: "12 ÷ 4 = 3  (each quarter is 3 mangoes)", x: 120, y: 330, color: "#e2e8f0", size: 24 },
            { type: "text", value: "3 x 3 = 9  (3 quarters is 9 mangoes)", x: 120, y: 390, color: "#38bdf8", size: 24 },
          ],
        },
        {
          label: "2. 💡 Remember this",
          say: "Trick to remember: divide by the bottom, multiply by the top. Say it as 'bottom to divide, top to multiply' every time you see 'fraction of'.",
          ops: [
            { type: "text", value: "💡 Remember this", x: 60, y: 60, color: TIP_COLOR, size: 26 },
            { type: "box", x: 60, y: 120, w: 1260, h: 220, color: TIP_COLOR, label: "\"Bottom to divide, top to multiply.\"\n\nFor any 'fraction of' question: divide the quantity by the\nbottom number, then multiply the result by the top number.", labelSize: 22 },
          ],
        },
        {
          label: "3. ✍️ Try it yourself",
          say: "Your turn. Find two thirds of eighteen pencils, and two fifths of thirty students.",
          ops: [
            { type: "text", value: "✍️ Try it yourself", x: 60, y: 50, color: PRACTICE_COLOR, size: 24 },
            { type: "box", x: 60, y: 110, w: 1260, h: 280, color: PRACTICE_COLOR, label: "1. Find 2/3 of 18 pencils.\n2. Find 2/5 of 30 students.", labelSize: 18 },
          ],
          revealOps: [
            { type: "box", x: 60, y: 410, w: 1260, h: 140, color: "#64748b", label: "1) 18 ÷ 3 = 6, 6 x 2 = 12 pencils.\n2) 30 ÷ 5 = 6, 6 x 2 = 12 students.", labelSize: 18 },
          ],
        },
      ],
      questions: [
        { id: "6.4-q1", prompt: "What is 3/5 of 20 apples?", options: ["12", "15", "4", "20"], correctIndex: 0, explanation: "20 ÷ 5 = 4, then 4 x 3 = 12.", visualOps: [
          { type: "barFraction", x: 90, y: 110, w: 720, h: 120, parts: 5, shaded: 3, color: "#1e293b", shadedColor: "#fbbf24", label: "3/5 of 20 apples" },
          { type: "text", value: "20 apples shared into 5 equal groups", x: 90, y: 280, color: "#1e293b", size: 22 },
        ] },
        { id: "6.4-q2", prompt: "What is the first step to find 2/7 of 21?", options: ["Divide 21 by 7", "Multiply 21 by 7", "Add 2 to 21", "Divide 21 by 2"], correctIndex: 0, explanation: "Always divide by the bottom number first: 21 ÷ 7 = 3, then multiply by the top number: 3 x 2 = 6.", visualOps: [
          { type: "barFraction", x: 90, y: 120, w: 720, h: 120, parts: 7, shaded: 2, color: "#1e293b", shadedColor: "#fbbf24", label: "2/7 of 21" },
        ] },
      ],
    },

    {
      topicId: "6.5",
      title: "🔗 Fractions, decimals and percentages",
      scenes: [
        {
          label: "1. Three names, one amount",
          say: "A fraction, a decimal, and a percentage can all name the same amount. One half, zero point five, and fifty percent are exactly the same amount, shown three different ways.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "🔗 Same amount, three names", x: 60, y: 60, color: "#facc15", size: 28 },
            { type: "barFraction", x: 120, y: 150, w: 700, h: 110, parts: 2, shaded: 1, color: "#e2e8f0", shadedColor: "#a78bfa", label: "1/2" },
            { type: "text", value: "1/2   =   0.5   =   50%", x: 120, y: 330, color: "#38bdf8", size: 36 },
            { type: "text", value: "fraction      decimal      percentage", x: 120, y: 400, color: "#e2e8f0", size: 20 },
          ],
        },
        {
          label: "2. Converting between them",
          say: "To turn a fraction into a percentage, make the bottom number one hundred. One quarter times twenty-five over twenty-five is twenty-five hundredths, which is twenty-five percent.",
          background: "chalkboard",
          animated: true,
          ops: [
            { type: "text", value: "1    1 x 25    25", x: 160, y: 220, color: "#e2e8f0", size: 36 },
            { type: "text", value: "4    4 x 25    100   =  25%", x: 160, y: 260, color: "#e2e8f0", size: 36 },
            { type: "text", value: "Make the bottom number 100 - that number IS the percentage", x: 160, y: 340, color: "#38bdf8", size: 20 },
          ],
        },
        {
          label: "3. 💡 Remember this",
          say: "Trick to remember: percent means 'out of one hundred'. If you can make the bottom number one hundred, the top number is your percentage straight away.",
          ops: [
            { type: "text", value: "💡 Remember this", x: 60, y: 60, color: TIP_COLOR, size: 26 },
            { type: "box", x: 60, y: 120, w: 1260, h: 220, color: TIP_COLOR, label: "\"Percent\" = \"out of 100\".\n\nIf you can turn the bottom number into 100, the top number\nof that new fraction IS the percentage - no extra steps.", labelSize: 22 },
          ],
        },
        {
          label: "4. ✍️ Try it yourself",
          say: "Your turn. Change three fifths into a percentage, and change seventy five percent back into a fraction.",
          ops: [
            { type: "text", value: "✍️ Try it yourself", x: 60, y: 50, color: PRACTICE_COLOR, size: 24 },
            { type: "box", x: 60, y: 110, w: 1260, h: 280, color: PRACTICE_COLOR, label: "1. Change 3/5 into a percentage.\n2. Change 75% into a fraction, in its simplest form.", labelSize: 18 },
          ],
          revealOps: [
            { type: "box", x: 60, y: 410, w: 1260, h: 140, color: "#64748b", label: "1) 3/5 = 60/100 = 60%.\n2) 75% = 75/100 = 3/4 (divide top and bottom by 25).", labelSize: 18 },
          ],
        },
      ],
      questions: [
        { id: "6.5-q1", prompt: "What is 1/4 written as a percentage?", options: ["25%", "14%", "40%", "4%"], correctIndex: 0, explanation: "1/4 = 25/100 = 25%.", visualOps: [
          { type: "pieFraction", cx: 220, cy: 170, r: 130, parts: 4, shaded: 1, color: "#1e293b", shadedColor: "#a78bfa", label: "1/4" },
          { type: "text", value: "1/4  =  ?%", x: 480, y: 180, color: "#1e293b", size: 36 },
        ] },
        { id: "6.5-q2", prompt: "What is 0.75 written as a fraction in its simplest form?", options: ["3/4", "75/4", "7/5", "1/4"], correctIndex: 0, explanation: "0.75 = 75/100, which simplifies to 3/4.", visualOps: [
          { type: "barFraction", x: 90, y: 110, w: 720, h: 120, parts: 4, shaded: 3, color: "#1e293b", shadedColor: "#a78bfa" },
          { type: "text", value: "0.75 of the bar is shaded", x: 90, y: 280, color: "#1e293b", size: 22 },
        ] },
      ],
    },
  ],
};
