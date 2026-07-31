// --- DATOS DE LA HISTORIA ---
const storyChapters = [
    {
        chapter: "CAPÍTULO I",
        title: "Aventura de un nugget",
        text: "Nos conocimos en febrero... Un mes que parecía normal, pero que terminó marcando el inicio de nuestra historia juntas."
    },
    {
        chapter: "CAPÍTULO II",
        title: "Nuestra Fecha Especial",
        text: "Luego celebramos el 7 de cada mes como nuestra fecha especial para recordar lo bonito que es construir algo los dos juntos."
    },
    {
        chapter: "CAPÍTULO III",
        title: "Comenzando...",
        text: "Una aventura llena de risas, comida rica, momentos divertidos y detalles inolvidables."
    },
    {
        chapter: "CAPÍTULO IV",
        title: "Construyendo Juntos",
        text: "Terminando con todo, quisiera que celebremos esta fecha juntos, ya que simbolizas algo muy significativo para mí."
    }
];

// --- BANCO DE PREGUNTAS (QUIZ) ---
const quizQuestions = [
    {
        question: "¿Cuál es mi comida favorita?",
        options: ["Nugget", "Arroz de mariscos con chaufa", "Pollo a la brasa"],
        correct: 0,
        message: "¡Correcto! Nada le gana a un buen Nugget. 🍗❤️"
    },
    {
        question: "¿Cuándo es mi cumpleaños?",
        options: ["15 de febrero", "7 de febrero", "1 de agosto"],
        correct: 0,
        message: "¡Exacto! El 15 de febrero. 🎂✨"
    },
    {
        question: "¿Cuál es mi género favorito de película?",
        options: ["Terror", "Zombies", "Romance"],
        correct: 0,
        message: "¡Adivinaste! Terror es el favorito. 🎬👻"
    },
    {
        question: "¿Quién fue el que se declaró primero?",
        options: ["Yo", "Tú", "Mi cachorrito"],
        correct: 0,
        message: "¡Así es! Yo me declaré primero. ❤️"
    },
    {
        question: "¿Quién fue obligado a bombas y golpes a hacer una preparación de enamorados?",
        options: ["Yo", "Claro que yo", "Los 2 anteriores"],
        correct: 2,
        message: "¡Exacto! Definitivamente la respuesta es ¡los 2 anteriores! 😂💥"
    }
];

// --- RECUERDOS DEL MINI JUEGO ---
const memories = [
    { icon: "🍗", title: "Comer Nugget", text: "Disfrutar nuestra comida favorita juntos." },
    { icon: "🥱", title: "Bosteza muy rico", text: "Escuchar tus bostezos adorables en cualquier momento." },
    { icon: "🩸", title: "Noche de Sangre", text: "Esas noches inolvidables y llenas de anécdotas." },
    { icon: "💋", title: "Los besos apasionados", text: "La chispa y el amor verdadero en cada abrazo y beso." },
    { icon: "❤️", title: "El amor que me enseñas", text: "Todo lo hermoso que aprendo a tu lado día a día." }
];

// --- 5 RAZONES ---
const motivesList = [
    "Comer Nugget",
    "Bosteza muy rico",
    "Noche de Sangre",
    "Los besos apasionados",
    "El amor que me enseñas"
];

// --- VARIABLES DE ESTADO ---
let currentChapter = 0;
let currentQuizIndex = 0;
let typewriterIndex = 0;
let typewriterTimeout;
let caughtMemories = 0;

// --- ELEMENTOS DOM ---
const screenStart = document.getElementById('screen-start');
const screenStory = document.getElementById('screen-story');
const screenQuiz = document.getElementById('screen-quiz');
const screenGame = document.getElementById('screen-game');
const screenMotives = document.getElementById('screen-motives');
const screenFinal = document.getElementById('screen-final');

const btnStart = document.getElementById('btn-start');
const btnNextStory = document.getElementById('btn-next-story');
const chapterTag = document.getElementById('chapter-tag');
const storyTitle = document.getElementById('story-title');
const storyText = document.getElementById('story-text');

const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');

const gameArea = document.getElementById('game-area');
const memoriesCount = document.getElementById('memories-count');
const memoryModal = document.getElementById('memory-modal');
const modalIcon = document.getElementById('modal-icon');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const btnCloseModal = document.getElementById('btn-close-modal');

const motivesGrid = document.getElementById('motives-list');
const btnToFinal = document.getElementById('btn-to-final');

// --- EVENTOS ---
btnStart.addEventListener('click', () => {
    switchScreen(screenStart, screenStory);
    loadChapter(0);
});

btnNextStory.addEventListener('click', () => {
    currentChapter++;
    if (currentChapter < storyChapters.length) {
        loadChapter(currentChapter);
    } else {
        switchScreen(screenStory, screenQuiz);
        loadQuizQuestion(0);
    }
});

btnCloseModal.addEventListener('click', () => {
    memoryModal.classList.add('hidden');
    if (caughtMemories < memories.length) {
        spawnHeart();
    } else {
        switchScreen(screenGame, screenMotives);
        loadMotives();
    }
});

btnToFinal.addEventListener('click', () => {
    switchScreen(screenMotives, screenFinal);
    triggerCreditsSequence();
});

// --- FUNCIONES ---
function switchScreen(from, to) {
    from.classList.remove('active');
    to.classList.add('active');
}

function loadChapter(index) {
    btnNextStory.classList.add('hidden');
    storyText.innerHTML = "";
    chapterTag.innerText = storyChapters[index].chapter;
    storyTitle.innerText = storyChapters[index].title;
    
    let text = storyChapters[index].text;
    typewriterIndex = 0;
    
    function type() {
        if (typewriterIndex < text.length) {
            storyText.innerHTML += text.charAt(typewriterIndex);
            typewriterIndex++;
            typewriterTimeout = setTimeout(type, 35);
        } else {
            btnNextStory.classList.remove('hidden');
        }
    }
    type();
}

// --- LÓGICA DE PREGUNTAS (QUIZ) ---
function loadQuizQuestion(index) {
    quizFeedback.innerText = "";
    quizFeedback.className = "quiz-feedback";
    quizOptions.innerHTML = "";
    
    const q = quizQuestions[index];
    quizQuestion.innerText = q.question;

    q.options.forEach((opt, optIndex) => {
        const btn = document.createElement('button');
        btn.className = 'btn-option';
        btn.innerText = opt;
        btn.addEventListener('click', () => checkAnswer(optIndex, q));
        quizOptions.appendChild(btn);
    });
}

function checkAnswer(selectedIndex, questionData) {
    if (selectedIndex === questionData.correct) {
        quizFeedback.innerText = questionData.message;
        quizFeedback.className = "quiz-feedback correct";
        
        const buttons = quizOptions.querySelectorAll('button');
        buttons.forEach(b => b.disabled = true);

        setTimeout(() => {
            currentQuizIndex++;
            if (currentQuizIndex < quizQuestions.length) {
                loadQuizQuestion(currentQuizIndex);
            } else {
                switchScreen(screenQuiz, screenGame);
                startGame();
            }
        }, 1800);
    } else {
        quizFeedback.innerText = "¡Nop! Intenta otra vez ❤️";
        quizFeedback.className = "quiz-feedback wrong";
    }
}

// --- MINI JUEGO ---
function startGame() {
    caughtMemories = 0;
    memoriesCount.innerText = caughtMemories;
    spawnHeart();
}

function spawnHeart() {
    gameArea.innerHTML = "";
    const heart = document.createElement('div');
    heart.className = 'target-heart';
    heart.innerText = '❤️';
    
    const maxX = gameArea.clientWidth - 50;
    const maxY = gameArea.clientHeight - 50;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    heart.style.left = `${Math.max(10, randomX)}px`;
    heart.style.top = `${Math.max(10, randomY)}px`;
    
    heart.addEventListener('click', () => {
        const memory = memories[caughtMemories];
        modalIcon.innerText = memory.icon;
        modalTitle.innerText = memory.title;
        modalText.innerText = memory.text;
        
        caughtMemories++;
        memoriesCount.innerText = caughtMemories;
        
        memoryModal.classList.remove('hidden');
    });
    
    gameArea.appendChild(heart);
}

// --- MOTIVOS ---
function loadMotives() {
    motivesGrid.innerHTML = "";
    motivesList.forEach((motive, idx) => {
        setTimeout(() => {
            const item = document.createElement('div');
            item.className = 'motive-item';
            item.innerText = `${idx + 1}. ${motive}`;
            motivesGrid.appendChild(item);
            motivesGrid.scrollTop = motivesGrid.scrollHeight;

            if (idx === motivesList.length - 1) {
                btnToFinal.classList.remove('hidden');
            }
        }, idx * 300);
    });
}

// --- SECUENCIA FINAL ---
function triggerCreditsSequence() {
    setTimeout(() => {
        const compilerBox = document.getElementById('compiler-box');
        const progressFill = document.getElementById('progress-fill');
        const progressPercent = document.getElementById('progress-percent');
        const errorBox = document.getElementById('error-box');
        const finalBanner = document.getElementById('final-banner');
        
        compilerBox.classList.remove('hidden');
        
        let progress = 0;
        let interval = setInterval(() => {
            progress += 5;
            progressFill.style.width = `${progress}%`;
            progressPercent.innerText = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    errorBox.classList.remove('hidden');
                    setTimeout(() => {
                        finalBanner.classList.remove('hidden');
                    }, 2500);
                }, 800);
            }
        }, 100);
    }, 15000);
}