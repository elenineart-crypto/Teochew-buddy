// 1. 專屬 30 個詞庫（嚴格採用廣東省《潮州話拼音方案》標準本調）
const words = [
  // --- 1. 日常問候 (6個) ---
  {
    category: "日常問候",
    chinese: "你好（汝好）",
    pinyin: "le2 ho2",
    meaning: "打招呼用語 (Hello)"
  },
  {
    category: "日常問候",
    chinese: "早晨（早起好）",
    pinyin: "za2 ki2 ho2",
    meaning: "早上問候 (Good morning)"
  },
  {
    category: "日常問候",
    chinese: "晚安（暗靜好）",
    pinyin: "am3 zên6 ho2",
    meaning: "晚上道別問候 (Good night)"
  },
  {
    category: "日常問候",
    chinese: "謝謝（多謝）",
    pinyin: "do1 sia7",
    meaning: "表達感謝 (Thank you)"
  },
  {
    category: "日常問候",
    chinese: "再見",
    pinyin: "zai3 gian3",
    meaning: "道別用語 (Goodbye)"
  },
  {
    category: "日常問候",
    chinese: "對不起（唔好意思）",
    pinyin: "m6 ho2 i3 su3",
    meaning: "表達歉意 (Sorry)"
  },

  // --- 2. 家庭成員 (6個) ---
  {
    category: "家庭成員",
    chinese: "爸爸（阿爸）",
    pinyin: "a1 ba1",
    meaning: "父親 (Father)"
  },
  {
    category: "家庭成員",
    chinese: "媽媽（阿媽 / 阿母）",
    pinyin: "a1 ma2 / a1 bho2",
    meaning: "母親 (Mother)"
  },
  {
    category: "家庭成員",
    chinese: "爺爺（阿公）",
    pinyin: "a1 gong1",
    meaning: "祖父 (Grandfather)"
  },
  {
    category: "家庭成員",
    chinese: "奶奶（阿嬤）",
    pinyin: "a1 ma2",
    meaning: "祖母 (Grandmother)"
  },
  {
    category: "家庭成員",
    chinese: "哥哥（阿兄）",
    pinyin: "a1 hian1",
    meaning: "兄長 (Older brother)"
  },
  {
    category: "家庭成員",
    chinese: "姐姐（阿姐）",
    pinyin: "a1 zê2",
    meaning: "姊姊 (Older sister)"
  },

  // --- 3. 生活用語 (6個) ---
  {
    category: "生活用語",
    chinese: "吃飯（食飯）",
    pinyin: "jiah8 bung7",
    meaning: "用餐 (Eat a meal)"
  },
  {
    category: "生活用語",
    chinese: "喝水（食水）",
    pinyin: "jiah8 zui2",
    meaning: "飲水 (Drink water)"
  },
  {
    category: "生活用語",
    chinese: "睡覺（睏）",
    pinyin: "kung3",
    meaning: "就寢休息 (Sleep)"
  },
  {
    category: "生活用語",
    chinese: "回家（轉厝）",
    pinyin: "deng2 cu3",
    meaning: "回到家裡 (Go home)"
  },
  {
    category: "生活用語",
    chinese: "上學（上學 / 讀書）",
    pinyin: "ziang7 hag8 / tag8 ze1",
    meaning: "去學校 (Go to school)"
  },
  {
    category: "生活用語",
    chinese: "好吃（好食）",
    pinyin: "ho2 jiah8",
    meaning: "稱讚食物美味 (Delicious)"
  },

  // --- 4. 數字 (6個，僅供學習模式瀏覽，不列入趣味測驗) ---
  {
    category: "數字",
    chinese: "1（一）",
    pinyin: "zêg8 / ig4",
    meaning: "數字 1 (One)"
  },
  {
    category: "數字",
    chinese: "2（二 / 兩）",
    pinyin: "no7 / ri7",
    meaning: "數字 2 (Two)"
  },
  {
    category: "數字",
    chinese: "3（三）",
    pinyin: "san1",
    meaning: "數字 3 (Three)"
  },
  {
    category: "數字",
    chinese: "4（四）",
    pinyin: "si3",
    meaning: "數字 4 (Four)"
  },
  {
    category: "數字",
    chinese: "5（五）",
    pinyin: "ngou6",
    meaning: "數字 5 (Five)"
  },
  {
    category: "數字",
    chinese: "10（十）",
    pinyin: "zab8",
    meaning: "數字 10 (Ten)"
  },

  // --- 5. 簡單對話 (6個) ---
  {
    category: "簡單對話",
    chinese: "你叫什麼名字？（汝叫乜個名？）",
    pinyin: "le2 gio3 mih4 gai5 mian5",
    meaning: "詢問姓名 (What is your name?)"
  },
  {
    category: "簡單對話",
    chinese: "你吃飯了嗎？（汝食飯未？）",
    pinyin: "le2 jiah8 bung7 bue7",
    meaning: "日常問候 (Have you eaten?)"
  },
  {
    category: "簡單對話",
    chinese: "你去哪裏？（汝去底塊？）",
    pinyin: "le2 ke3 di7 go3",
    meaning: "詢問去向 (Where are you going?)"
  },
  {
    category: "簡單對話",
    chinese: "我不知道（我唔知）",
    pinyin: "ua2 m6 zai1",
    meaning: "表示不知情 (I don't know)"
  },
  {
    category: "簡單對話",
    chinese: "我聽不懂（我聽唔捌）",
    pinyin: "ua2 tian1 m6 bag4",
    meaning: "表示沒聽明白 (I don't understand)"
  },
  {
    category: "簡單對話",
    chinese: "我愛你（我愛汝）",
    pinyin: "ua2 ai3 le2",
    meaning: "表達愛意 (I love you)"
  }
];

let currentWordIndex = 0;
let currentQuizIndex = 0;
let quizList = [];
const QUIZ_COUNT = 10; // 每次測驗隨機抽 10 題

// 取得畫面上的元素
const btnLearn = document.getElementById("btn-learn");
const btnQuiz = document.getElementById("btn-quiz");
const learnSection = document.getElementById("learn-section");
const quizSection = document.getElementById("quiz-section");

const cardProgress = document.getElementById("card-progress");
const wordChinese = document.getElementById("word-chinese");
const wordPinyin = document.getElementById("word-pinyin");
const wordMeaning = document.getElementById("word-meaning");
const prevWordBtn = document.getElementById("prev-word");
const nextWordBtn = document.getElementById("next-word");

const quizProgress = document.getElementById("quiz-progress");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuizBtn = document.getElementById("next-quiz");

// 2. 更新學習卡片內容
function updateLearnCard() {
  const current = words[currentWordIndex];
  cardProgress.textContent = `${current.category} ・ ${currentWordIndex + 1} / ${words.length}`;
  wordChinese.textContent = current.chinese;
  wordPinyin.textContent = current.pinyin;
  wordMeaning.textContent = current.meaning;
}

prevWordBtn.addEventListener("click", () => {
  currentWordIndex = (currentWordIndex - 1 + words.length) % words.length;
  updateLearnCard();
});

nextWordBtn.addEventListener("click", () => {
  currentWordIndex = (currentWordIndex + 1) % words.length;
  updateLearnCard();
});

// 3. 切換「開始學習」與「趣味測驗」模式
btnLearn.addEventListener("click", () => {
  btnLearn.classList.add("active");
  btnQuiz.classList.remove("active");
  learnSection.classList.remove("hidden");
  quizSection.classList.add("hidden");
});

btnQuiz.addEventListener("click", () => {
  btnQuiz.classList.add("active");
  btnLearn.classList.remove("active");
  quizSection.classList.remove("hidden");
  learnSection.classList.add("hidden");

  // 過濾掉「數字」分類，從其餘 24 個詞語中隨機洗牌抽出 10 題
  const nonNumberWords = words.filter((w) => w.category !== "數字");
  quizList = nonNumberWords
    .sort(() => Math.random() - 0.5)
    .slice(0, QUIZ_COUNT);
  currentQuizIndex = 0;
  loadQuiz();
});

// 4. 載入測驗題目
function loadQuiz() {
  const current = quizList[currentQuizIndex];
  quizProgress.textContent = `問題 ${currentQuizIndex + 1} / ${quizList.length}（${current.category}）`;
  quizQuestion.textContent = `「${current.chinese}」(${current.pinyin}) 是什麼意思？`;
  quizFeedback.textContent = "";
  nextQuizBtn.classList.add("hidden");
  quizOptions.innerHTML = "";

  // 準備選項（同樣排除「數字」分類作為干擾選項）
  const otherMeanings = words
    .filter((w) => w.chinese !== current.chinese && w.category !== "數字")
    .map((w) => w.meaning)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  const choices = [current.meaning, ...otherMeanings].sort(
    () => Math.random() - 0.5
  );

  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () =>
      checkAnswer(btn, choice === current.meaning)
    );
    quizOptions.appendChild(btn);
  });
}

// 5. 檢查測驗答案
function checkAnswer(selectedBtn, isCorrect) {
  const allBtns = quizOptions.querySelectorAll(".option-btn");
  allBtns.forEach((b) => (b.disabled = true));

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    quizFeedback.textContent = "答對了！太棒了！🎉";
    quizFeedback.style.color = "#2e7d32";
  } else {
    selectedBtn.classList.add("wrong");
    quizFeedback.textContent = "再接再厲！繼續加油 💪";
    quizFeedback.style.color = "#c62828";
  }
  nextQuizBtn.classList.remove("hidden");
}

nextQuizBtn.addEventListener("click", () => {
  currentQuizIndex++;
  if (currentQuizIndex < quizList.length) {
    loadQuiz();
  } else {
    quizQuestion.textContent = "測驗完成！🎊";
    quizOptions.innerHTML = "";
    quizFeedback.textContent = `你已經完成本輪 ${quizList.length} 題的隨機練習！`;
    nextQuizBtn.classList.add("hidden");
  }
});

// 初始化第一張卡片
updateLearnCard();

