// 1. 專屬 30 個詞庫（含廣東省《潮州話拼音方案》標準本調與對應音檔路徑）
const words = [
  // --- 1. 日常問候 (1-6) ---
  { category: "日常問候", chinese: "你好（汝好）", pinyin: "le2 ho2", meaning: "打招呼用語 (Hello)", audio: "audio/1.mp3" },
  { category: "日常問候", chinese: "早晨（早起好）", pinyin: "za2 ki2 ho2", meaning: "早上問候 (Good morning)", audio: "audio/2.mp3" },
  { category: "日常問候", chinese: "晚安（暗靜好）", pinyin: "am3 zên6 ho2", meaning: "晚上道別問候 (Good night)", audio: "audio/3.mp3" },
  { category: "日常問候", chinese: "謝謝（多謝）", pinyin: "do1 sia7", meaning: "表達感謝 (Thank you)", audio: "audio/4.mp3" },
  { category: "日常問候", chinese: "再見", pinyin: "zai3 gian3", meaning: "道別用語 (Goodbye)", audio: "audio/5.mp3" },
  { category: "日常問候", chinese: "對不起（唔好意思）", pinyin: "m6 ho2 i3 su3", meaning: "表達歉意 (Sorry)", audio: "audio/6.mp3" },

  // --- 2. 家庭成員 (7-12) ---
  { category: "家庭成員", chinese: "爸爸（阿爸）", pinyin: "a1 ba1", meaning: "父親 (Father)", audio: "audio/7.mp3" },
  { category: "家庭成員", chinese: "媽媽（阿媽 / 阿母）", pinyin: "a1 ma2 / a1 bho2", meaning: "母親 (Mother)", audio: "audio/8.mp3" },
  { category: "家庭成員", chinese: "爺爺（阿公）", pinyin: "a1 gong1", meaning: "祖父 (Grandfather)", audio: "audio/9.mp3" },
  { category: "家庭成員", chinese: "奶奶（阿嬤）", pinyin: "a1 ma2", meaning: "祖母 (Grandmother)", audio: "audio/10.mp3" },
  { category: "家庭成員", chinese: "哥哥（阿兄）", pinyin: "a1 hian1", meaning: "兄長 (Older brother)", audio: "audio/11.mp3" },
  { category: "家庭成員", chinese: "姐姐（阿姐）", pinyin: "a1 zê2", meaning: "姊姊 (Older sister)", audio: "audio/12.mp3" },

  // --- 3. 生活用語 (13-18) ---
  { category: "生活用語", chinese: "吃飯（食飯）", pinyin: "jiah8 bung7", meaning: "用餐 (Eat a meal)", audio: "audio/13.mp3" },
  { category: "生活用語", chinese: "喝水（食水）", pinyin: "jiah8 zui2", meaning: "飲水 (Drink water)", audio: "audio/14.mp3" },
  { category: "生活用語", chinese: "睡覺（睏）", pinyin: "kung3", meaning: "就寢休息 (Sleep)", audio: "audio/15.mp3" },
  { category: "生活用語", chinese: "回家（轉厝）", pinyin: "deng2 cu3", meaning: "回到家裡 (Go home)", audio: "audio/16.mp3" },
  { category: "生活用語", chinese: "上學（上學 / 讀書）", pinyin: "ziang7 hag8 / tag8 ze1", meaning: "去學校 (Go to school)", audio: "audio/17.mp3" },
  { category: "生活用語", chinese: "好吃（好食）", pinyin: "ho2 jiah8", meaning: "稱讚食物美味 (Delicious)", audio: "audio/18.mp3" },

  // --- 4. 數字 (19-24，僅供學習模式瀏覽，不列入趣味測驗) ---
  { category: "數字", chinese: "1（一）", pinyin: "zêg8 / ig4", meaning: "數字 1 (One)", audio: "audio/19.mp3" },
  { category: "數字", chinese: "2（二 / 兩）", pinyin: "no7 / ri7", meaning: "數字 2 (Two)", audio: "audio/20.mp3" },
  { category: "數字", chinese: "3（三）", pinyin: "san1", meaning: "數字 3 (Three)", audio: "audio/21.mp3" },
  { category: "數字", chinese: "4（四）", pinyin: "si3", meaning: "數字 4 (Four)", audio: "audio/22.mp3" },
  { category: "數字", chinese: "5（五）", pinyin: "ngou6", meaning: "數字 5 (Five)", audio: "audio/23.mp3" },
  { category: "數字", chinese: "10（十）", pinyin: "zab8", meaning: "數字 10 (Ten)", audio: "audio/24.mp3" },

  // --- 5. 簡單對話 (25-30) ---
  { category: "簡單對話", chinese: "你叫什麼名字？（汝叫乜個名？）", pinyin: "le2 gio3 mih4 gai5 mian5", meaning: "詢問姓名 (What is your name?)", audio: "audio/25.mp3" },
  { category: "簡單對話", chinese: "你吃飯了嗎？（汝食飯未？）", pinyin: "le2 jiah8 bung7 bue7", meaning: "日常問候 (Have you eaten?)", audio: "audio/26.mp3" },
  { category: "簡單對話", chinese: "你去哪裏？（汝去底塊？）", pinyin: "le2 ke3 di7 go3", meaning: "詢問去向 (Where are you going?)", audio: "audio/27.mp3" },
  { category: "簡單對話", chinese: "我不知道（我唔知）", pinyin: "ua2 m6 zai1", meaning: "表示不知情 (I don't know)", audio: "audio/28.mp3" },
  { category: "簡單對話", chinese: "我聽不懂（我聽唔捌）", pinyin: "ua2 tian1 m6 bag4", meaning: "表示沒聽明白 (I don't understand)", audio: "audio/29.mp3" },
  { category: "簡單對話", chinese: "我愛你（我愛汝）", pinyin: "ua2 ai3 le2", meaning: "表達愛意 (I love you)", audio: "audio/30.mp3" }
];

let currentWordIndex = 0;
let currentQuizIndex = 0;
let quizList = [];
let currentAudio = null; // 追蹤目前正在播放的聲音
const QUIZ_COUNT = 10;

const btnLearn = document.getElementById("btn-learn");
const btnQuiz = document.getElementById("btn-quiz");
const learnSection = document.getElementById("learn-section");
const quizSection = document.getElementById("quiz-section");

const cardProgress = document.getElementById("card-progress");
const wordChinese = document.getElementById("word-chinese");
const wordPinyin = document.getElementById("word-pinyin");
const playAudioBtn = document.getElementById("play-audio-btn");
const wordMeaning = document.getElementById("word-meaning");
const prevWordBtn = document.getElementById("prev-word");
const nextWordBtn = document.getElementById("next-word");

const quizProgress = document.getElementById("quiz-progress");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const nextQuizBtn = document.getElementById("next-quiz");

function updateLearnCard() {
  const current = words[currentWordIndex];
  cardProgress.textContent = `${current.category} ・ ${currentWordIndex + 1} / ${words.length}`;
  wordChinese.textContent = current.chinese;
  wordPinyin.textContent = current.pinyin;
  wordMeaning.textContent = current.meaning;
  playAudioBtn.textContent = "🔊 聽真人發音";
}

// 點擊播放真人發音
playAudioBtn.addEventListener("click", () => {
  const current = words[currentWordIndex];
  
  // 如果上一段還在播，先停止
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  currentAudio = new Audio(current.audio);
  playAudioBtn.textContent = "🎶 播放中...";

  currentAudio.play()
    .then(() => {
      currentAudio.onended = () => {
        playAudioBtn.textContent = "🔊 聽真人發音";
      };
    })
    .catch(() => {
      // 如果該編號的 mp3 尚未上傳，顯示友善提示
      playAudioBtn.textContent = "⏳ 錄音準備中";
      setTimeout(() => {
        playAudioBtn.textContent = "🔊 聽真人發音";
      }, 1500);
    });
});

prevWordBtn.addEventListener("click", () => {
  currentWordIndex = (currentWordIndex - 1 + words.length) % words.length;
  updateLearnCard();
});

nextWordBtn.addEventListener("click", () => {
  currentWordIndex = (currentWordIndex + 1) % words.length;
  updateLearnCard();
});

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
  
  const nonNumberWords = words.filter(w => w.category !== "數字");
  quizList = nonNumberWords.sort(() => Math.random() - 0.5).slice(0, QUIZ_COUNT);
  currentQuizIndex = 0;
  loadQuiz();
});

function loadQuiz() {
  const current = quizList[currentQuizIndex];
  quizProgress.textContent = `問題 ${currentQuizIndex + 1} / ${quizList.length}（${current.category}）`;
  quizQuestion.textContent = `「${current.chinese}」(${current.pinyin}) 是什麼意思？`;
  quizFeedback.textContent = "";
  nextQuizBtn.classList.add("hidden");
  quizOptions.innerHTML = "";

  const otherMeanings = words
    .filter(w => w.chinese !== current.chinese && w.category !== "數字")
    .map(w => w.meaning)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);

  const choices = [current.meaning, ...otherMeanings].sort(() => Math.random() - 0.5);

  choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => checkAnswer(btn, choice === current.meaning));
    quizOptions.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, isCorrect) {
  const allBtns = quizOptions.querySelectorAll(".option-btn");
  allBtns.forEach(b => (b.disabled = true));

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

updateLearnCard();
