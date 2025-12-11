
export const GAME_DATA = {
  intro: {
    title: "ארץ השברים",
    story: `ברוך/ה הבא/ה לארץ השברים!
האיזון בארבע הממלכות אבד, ורק פותר/ת שברים אמיץ/ה יכול/ה להשיב אותו.
בכל ממלכה תיתקל/י באתגרים, מפלצות-שבר, שליטים משונים ומשימות קסומות.
הכוח שלך הוא: חשיבה מתמטית!`
  },
  kingdoms: [
    {
      id: 'addition',
      name: "ממלכת החיבור – גשרי השלם",
      color: "#3b82f6", // Blue
      bgGradient: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
      story: "הגעת לממלכת החיבור! הגשרים כאן שבורים וצריך לחבר חלקים כדי לעבור את התהום.",
      levels: [
        { id: 1, type: 'basic', n1: 1, d1: 4, n2: 2, d2: 4, op: '+', answer: { n: 3, d: 4 } },
        { id: 2, type: 'basic', n1: 2, d1: 3, n2: 1, d2: 6, op: '+', answer: { n: 5, d: 6 } }, // 4/6+1/6=5/6
        { id: 3, type: 'basic', n1: 3, d1: 10, n2: 1, d2: 5, op: '+', answer: { n: 5, d: 10 } }, // 3/10+2/10=5/10. Accepts 1/2
        { id: 4, type: 'basic', n1: 5, d1: 12, n2: 1, d2: 4, op: '+', answer: { n: 8, d: 12 } }, // 5/12+3/12=8/12. Accepts 2/3
      ],
      bonus: {
        title: "אתגר בונוס – בנה שלם!",
        description: "מצא/י שני שברים שונים (לא אותו מכנה) שסכומם 1.",
        type: 'build_sum_1'
      },
      reward: "מטבע שברים",
      rewardImage: "🪙"
    },
    {
      id: 'subtraction',
      name: "ממלכת החיסור – מבוך השברים האבודים",
      color: "#ef4444", // Red
      bgGradient: "linear-gradient(135deg, #7f1d1d 0%, #ef4444 100%)",
      story: "נכנסת לממלכת החיסור. שברים הולכים לאיבוד במבוך הזה, ורק אם תחסר נכון תמצא את הדרך החוצה!",
      levels: [
        { id: 1, type: 'basic', n1: 5, d1: 6, n2: 1, d2: 6, op: '-', answer: { n: 4, d: 6 } }, // 2/3
        { id: 2, type: 'basic', n1: 7, d1: 8, n2: 1, d2: 4, op: '-', answer: { n: 5, d: 8 } }, // 7-2 = 5
        { id: 3, type: 'basic', n1: 3, d1: 5, n2: 1, d2: 10, op: '-', answer: { n: 5, d: 10 } }, // 6/10-1/10=5/10
        { id: 4, type: 'basic', n1: 11, d1: 12, n2: 1, d2: 3, op: '-', answer: { n: 7, d: 12 } }, // 11/12 - 4/12 = 7/12
      ],
      bonus: {
        title: "אתגר בונוס – שבר מסתורי",
        description: "מצא/י שבר שאם נחסר ממנו 1/3, נקבל בדיוק 1/6.",
        type: 'find_missing_minuend', // x - 1/3 = 1/6 => x = 1/2
        target: { n: 1, d: 3 }, // The subtrahend
        result: { n: 1, d: 6 }  // The difference
      },
      reward: "מפתח הזהב",
      rewardImage: "🗝️"
    },
    {
      id: 'multiplication',
      name: "ממלכת הכפל – יער השברים המתרבים",
      color: "#22c55e", // Green
      bgGradient: "linear-gradient(135deg, #14532d 0%, #22c55e 100%)",
      story: "היער הזה מכשף! השברים כאן מכפילים את עצמם ומשתנים. עליך לפתור את הכפל כדי לפלס דרך בסבך.",
      levels: [
        { id: 1, type: 'basic', n1: 1, d1: 2, n2: 3, d2: 4, op: '×', answer: { n: 3, d: 8 } },
        { id: 2, type: 'basic', n1: 2, d1: 3, n2: 3, d2: 5, op: '×', answer: { n: 6, d: 15 } }, // 2/5
        { id: 3, type: 'basic', n1: 4, d1: 7, n2: 1, d2: 2, op: '×', answer: { n: 4, d: 14 } }, // 2/7
        { id: 4, type: 'basic', n1: 5, d1: 6, n2: 2, d2: 9, op: '×', answer: { n: 10, d: 54 } }, // 5/27
      ],
      bonus: {
        title: "אתגר בונוס – כוח הכפל",
        description: "מצא/י שבר שאם נכפיל אותו ב־1/4 נקבל 1/8.",
        type: 'find_missing_factor', // x * 1/4 = 1/8 => x = 1/2
        target: { n: 1, d: 4 },
        result: { n: 1, d: 8 }
      },
      reward: "כוכב חישוב",
      rewardImage: "⭐"
    },
    {
      id: 'division',
      name: "ממלכת החילוק – נהר ההיפוכים הקסום",
      color: "#eab308", // Yellow
      bgGradient: "linear-gradient(135deg, #713f12 0%, #eab308 100%)",
      story: "הגעת לנהר ההיפוכים! כאן הכל מתהפך. כדי לחלק שברים, עליך להשתמש בכוח ההיפוך (כפל בהופכי).",
      levels: [
        { id: 1, type: 'basic', n1: 1, d1: 2, n2: 1, d2: 4, op: '÷', answer: { n: 2, d: 1 } }, // 2
        { id: 2, type: 'basic', n1: 3, d1: 5, n2: 1, d2: 5, op: '÷', answer: { n: 3, d: 1 } }, // 3
        { id: 3, type: 'basic', n1: 4, d1: 9, n2: 2, d2: 3, op: '÷', answer: { n: 12, d: 18 } }, // 2/3
        { id: 4, type: 'basic', n1: 7, d1: 8, n2: 1, d2: 2, op: '÷', answer: { n: 14, d: 8 } }, // 7/4
      ],
      bonus: {
        title: "אתגר בונוס – המספר הנסתר",
        description: "מצא/י תרגיל חילוק של שברים שערכו בדיוק 2.",
        type: 'create_division_2'
      },
      reward: "גביע הניצחון",
      rewardImage: "🏆"
    }
  ]
};
