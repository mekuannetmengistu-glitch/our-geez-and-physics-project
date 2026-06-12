// ==========================================
// 1. መዋቅራዊ መረጃዎች (DATA DEFINITIONS)
// ==========================================
const dictionary = [
    { geez: "ቤት (Bet)", amharic: "ቤት", english: "House / Home" },
    { geez: "ውእቱ (We'etu)", amharic: "እሱ", english: "He / It (masculine)" },
    { geez: "ይእቲ (Ye'eti)", amharic: "እሷ", english: "She / It (feminine)" },
    { geez: "ብእሲ (Be'esi)", amharic: "ሰው (ወንድ)", english: "Man" },
    { geez: "ብእሲት (Be'esit)", amharic: "ሴት", english: "Woman" },
    { geez: "ሕፃን (Hitsan)", amharic: "ልጅ", english: "Child / Baby" },
    { geez: "እክል (Ekil)", amharic: "እህል", english: "Grain / Food" },
    { geez: "ማይ (May)", amharic: "ውሃ", english: "Water" },
    { geez: "እሳት (Esat)", amharic: "እሳት", english: "Fire" },
    { geez: "ሐቅል (Hakl)", amharic: "ሜዳ / በረሃ", english: "Field / Plain" },
    { geez: "ወልድ (Welid)", amharic: "ልጅ (ወንድ)", english: "Son / Child" },
    { geez: "ወለት (Welet)", amharic: "ልጅ (ሴት)", english: "Daughter" },
    { geez: "ነሥአ (Nes'a)", amharic: "ወሰደ / ተቀበለ", english: "He took / He received" },
    { geez: "ወሀበ (Wehabe)", amharic: "ሰጠ", english: "He gave" },
    { geez: "ሖረ (Hore)", amharic: "ሄደ", english: "He went" },
    { geez: "መጽአ (Mets'a)", amharic: "መጣ", english: "He came" },
    { geez: "ረከበ (Rekebe)", amharic: "አገኘ", english: "He found" },
    { geez: "ሀገር (Hager)", amharic: "አገር / ከተማ", english: "Country / City" },
    { geez: "ገብር (Gebr)", amharic: "አገልጋይ / ባሪያ", english: "Servant / Slave" },
    { geez: "ሰማይ (Semay)", amharic: "ሰማይ", english: "Sky / Heaven" },
    { geez: "ጽሕፈት (Tsehfet)", amharic: "ጽሕፈት / ጽሑፍ", english: "Writing" }
];

const quizQuestions = [
    { question: '"ውእቱ" ማለት ምን ማለት ነው?', options: ["እኔ", "እሱ", "እኛ"], correct: 1 },
    { question: '"እኛ" ለሚለው የአማርኛ ቃል ትክክለኛው የግዕዝ ተውላጠ ስም የትኛው ነው?', options: ["አንተ", "ይእቲ", "ንሕነ"], correct: 2 },
    { question: '"አንትን" የሚለው ቃል የሚያገለግለው ለማን ነው?', options: ["ለእነሱ (ለወንዶች)", "ለእናንተ (ለሴቶች ብቻ)", "ለእኔ"], correct: 1 },
    { question: '"ይእቲ" ማለት ምን ማለት ነው?', options: ["እሷ", "እነሱ", "አንቺ"], correct: 0 },
    { question: 'ከሚከተሉት ሕጹጻን (ዲቃላ) ፊደላት ውስጥ የ "ቋ" ድምፅ ያለው የትኛው ነው?', options: ["ኳ", "ቋ", "ጓ"], correct: 1 }
];

const advQuizQuestions = [
    { geez: "ወልድ ይረድእ አባሁ፡፡", hint: "ፍንጭ: ወልድ = ልጅ፣ ይረድእ = ይረዳል፣ አባሁ = አባቱን", acceptableAnswers: ["ልጅ አባቱን ይረዳል", "ልጅ አባቱን ይረዳል፤", "ልጅ አባቱን ይረዳል፡፡", "ልጁ አባቱን ይረዳል"] },
    { geez: "ይእቲ ሖረት ኀበ ሀገር፡፡", hint: "ፍንጭ: ይእቲ = እሷ፣ ሖረት = ሄደች፣ ኀበ ሀገር = ወደ ሀገር/ከተማ", acceptableAnswers: ["እሷ ወደ ሀገር ሄደች", "እሷ ወደ ሀገር ሄደች፡፡", "እሷ ወደ ከተማ ሄደች", "እስዋ ወደ ሀገር ሄደች"] },
    { geez: "ንሕነ ንቅትል ከይሴ፡፡", hint: "ፍንጭ: ንሕነ = እኛ፣ ንቅትል = እንገድላለን፣ ከይሴ = እባብ", acceptableAnswers: ["እኛ እባብ እንገድላለን", "እኛ እባቡን እንገድላለን", "እኛ እባብ እንገድላለን፡፡"] },
    { geez: "ውእቶሙ ገብሩ ሠናየ፡፡", hint: "ፍንጭ: ውእቶሙ = እነሱ(ወ)፣ ገብሩ = አደረጉ/ሠሩ፣ ሠናየ = መልካም ነገር", acceptableAnswers: ["እነሱ መልካም ሠሩ", "እነሱ መልካም አደረጉ", "እነሱ መልካም ነገር አደረጉ", "እነሱ መልካም ነገር ሠሩ"] },
    { geez: "አንተ ክህለ ሰሚዐ ቃለ፡፡", hint: "ፍንጭ: አንተ = አንተ፣ ክህለ = ቻለ፣ ሰሚዐ = መስማት፣ ቃለ = ቃሉን", acceptableAnswers: ["አንተ ቃሉን መስማት ቻልህ", "አንተ ቃሉን መስማት ቻልክ", "አንተ ቃ የተባለውን መስማት ቻልክ"] }
];

const correctOrder = ["ውእቱ", "ሖረ", "ኀበ", "ቤት"];
const defaultScrambledWords = ["ኀበ", "ውእቱ", "ቤት", "ሖረ"];
let scrambledWords = [...defaultScrambledWords];
let userAnswers = [], currentQuestionIndex = 0, score = 0, currentAdvIndex = 0, advScore = 0;

// DOM አሰሳን ለማሳጠር (Shorthand Helper)
const el = (id) => document.getElementById(id);

// ==========================================
// 2. ጨዋታዎችን የማስነሻ ተግባራት (INITIALIZATION)
// ==========================================
window.onload = function() {
    if (el("wordPool")) initScrambleGame();
    if (el("vocabList")) displayVocab(dictionary);
    if (el("game-card")) startGame();
    if (el("adv-game-card")) startAdvGame();
};

// ==========================================
// 3. የጀማሪ ደረጃ ተግባራት (BEGINNER & BASIC QUIZ)
// ==========================================
function checkBeginnerAnswer(isCorrect) {
    const res = el("quiz-result");
    if (!res) return;
    res.innerText = isCorrect ? "ትክክል ነህ! ጎበዝ!" : "የተሳሳተ መልስ ነው፣ እንደገና ይሞክሩ።";
    res.style.color = isCorrect ? "green" : "red";
}

function startGame() {
    currentQuestionIndex = score = 0;
    el("score-board").style.display = "none";
    el("game-card").style.display = "block";
    showQuestion();
}

// «ድጋሚ ጀምር» ለጀማሪ ጨዋታ
function restartBasicGame() {
    startGame();
}

function showQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    el("question-number").innerText = `ጥያቄ ${currentQuestionIndex + 1} ከ ${quizQuestions.length}`;
    el("game-question").innerText = q.question;
    
    const container = el("game-options");
    container.innerHTML = "";
    el("next-btn").style.display = "none";
    
    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.style = "padding:10px; font-size:1em; cursor:pointer; border:1px solid #ccc; border-radius:5px; background-color:#fff; transition:0.2s; margin:5px;";
        btn.onclick = () => {
            document.querySelectorAll("#game-options button").forEach(b => b.disabled = true);
            if (idx === q.correct) {
                btn.style.backgroundColor = "#4CAF50"; btn.style.color = "white"; score++;
            } else {
                btn.style.backgroundColor = "#f44336"; btn.style.color = "white";
                container.children[q.correct].style.backgroundColor = "#4CAF50";
                container.children[q.correct].style.color = "white";
            }
            el("next-btn").style.display = "inline-block";
        };
        container.appendChild(btn);
    });
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        el("game-card").style.display = "none";
        el("score-board").style.display = "block";
        el("final-score").innerText = `ያገኙት ውጤት፡ ${score} ከ ${quizQuestions.length}`;
    }
}

// ==========================================
// 4. የመካከለኛ ደረጃ ተግባራት (INTERMEDIATE / SCRAMBLE)
// ==========================================
function initScrambleGame() {
    const pool = el("wordPool"), zone = el("answerZone"), res = el("game-result");
    if (!pool || !zone) return;
    pool.innerHTML = ""; zone.innerHTML = '<span style="color: #aaa;">ቃላቱን ሲጫን እዚህ ይደረደራሉ...</span>';
    userAnswers = []; if (res) res.innerText = "";

    scrambledWords.forEach(word => {
        const card = document.createElement("div");
        card.className = "word-card"; card.innerText = word;
        card.onclick = () => {
            if (userAnswers.length === 0) zone.innerHTML = "";
            userAnswers.push(word);
            const ansCard = document.createElement("div");
            ansCard.className = "word-card"; ansCard.innerText = word;
            zone.appendChild(ansCard);
            card.style.display = "none";
        };
        pool.appendChild(card);
    });
}

// «ድጋሚ ጀምር» ለመካከለኛ ደረጃ (Scramble) ጨዋታ
function restartScrambleGame() {
    scrambledWords = [...defaultScrambledWords];
    initScrambleGame();
}

function checkSentence() {
    const res = el("game-result");
    if (!res) return;
    if (userAnswers.length < correctOrder.length) {
        res.innerText = "ባክህ ሁሉንም ቃላት ተጠቀም!"; res.style.color = "orange"; return;
    }
    const isCorrect = userAnswers.every((val, idx) => val === correctOrder[idx]);
    res.innerText = isCorrect ? " አረፍተ ነገሩ በትክክል ተሰርቷል!" : "የተሳሳተ ቅደም ተከተል ነው። እንደገና ይሞክሩ።";
    res.style.color = isCorrect ? "green" : "red";
}

// ==========================================
// 5. የከፍተኛ ደረጃ ተግባራት (ADVANCED / TRANSLATION)
// ==========================================
function startAdvGame() {
    currentAdvIndex = advScore = 0;
    el("adv-score-board").style.display = "none";
    el("adv-game-card").style.display = "block";
    loadAdvQuestion();
}

// «ድጋሚ ጀምር» ለከፍተኛ ደረጃ ጨዋታ
function restartAdvGame() {
    startAdvGame();
}

function loadAdvQuestion() {
    const q = advQuizQuestions[currentAdvIndex];
    el("adv-question-number").innerText = `ጥያቄ ${currentAdvIndex + 1} ከ ${advQuizQuestions.length}`;
    el("adv-geez-quote").innerText = q.geez;
    el("adv-hint").innerText = q.hint;
    
    const input = el("advUserTranslation");
    input.value = ""; input.disabled = false;
    el("adv-result-text").innerText = "";
    el("adv-submit-btn").disabled = false;
    el("adv-next-btn").style.display = "none";
}

function checkAdvTranslation() {
    const input = el("advUserTranslation"), res = el("adv-result-text"), q = advQuizQuestions[currentAdvIndex];
    const val = input.value.trim();
    if (!val) { res.innerText = " እባክህ መጀመሪያ ትርጉምህን በሳጥኑ ውስጥ ጻፍ!"; res.style.color = "orange"; return; }
    
    const isCorrect = q.acceptableAnswers.includes(val);
    input.disabled = el("adv-submit-btn").disabled = true;
    
    if (isCorrect) {
        res.innerText = "ትርጉም ትክክል ነው።"; res.style.color = "green"; advScore++;
    } else {
        res.innerText = `❌ `; res.style.color = "#f44336";
    }
    el("adv-next-btn").style.display = "inline-block";
}

function nextAdvQuestion() {
    currentAdvIndex++;
    if (currentAdvIndex < advQuizQuestions.length) {
        loadAdvQuestion();
    } else {
        el("adv-game-card").style.display = "none";
        el("adv-score-board").style.display = "block";
        el("adv-final-score").innerText = `ያገኙት ጠቅላላ ውጤት፡ ${advScore} ከ ${advQuizQuestions.length}`;
    }
}

// ==========================================
// 6. የቃላት መዝገብ ተግባራት (VOCABULARY)
// ==========================================
function displayVocab(data) {
    const list = el("vocabList");
    if (!list) return;
    list.innerHTML = data.length === 0 ? "<p style='color:gray;'>ምንም የተገኘ ቃል የለም::</p>" : "";
    data.forEach(item => {
        const li = document.createElement("li");
        li.className = "vocab-item";
        li.innerHTML = `<span class="vocab-geez">${item.geez}</span> <span>➡️</span> <span>${item.amharic}</span>`;
        list.appendChild(li);
    });
}

function searchVocab() {
    const val = el("vocabSearch").value.toLowerCase();
    displayVocab(dictionary.filter(item => item.geez.toLowerCase().includes(val) || item.amharic.toLowerCase().includes(val)));
}