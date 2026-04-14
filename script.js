const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const optionBtns = document.querySelectorAll('.option-btn');

const questionEl = document.getElementById('question');
const scoreEl = document.getElementById('score');
const currentQuestionEl = document.getElementById('current-question');
const finalScoreEl = document.getElementById('final-score');
const resultMessageEl = document.getElementById('result-message');
const highScoreEl = document.getElementById('high-score');
const feedbackEl = document.getElementById('feedback');

let score = 0;
let currentQuestionIndex = 0;
const totalQuestions = 10;
let currentAnswer = 0;
let highScore = localStorage.getItem('gugudanHighScore') || 0;

// Initialize
highScoreEl.textContent = highScore;

// Event Listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

optionBtns.forEach(btn => {
    btn.addEventListener('click', (e) => checkAnswer(e.target));
});

function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

function startGame() {
    score = 0;
    currentQuestionIndex = 0;
    scoreEl.textContent = score;
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    showScreen(gameScreen);
    generateQuestion();
}

function generateQuestion() {
    // Generate valid numbers for Gugudan (2~9)
    const num1 = Math.floor(Math.random() * 8) + 2; 
    const num2 = Math.floor(Math.random() * 9) + 1;
    currentAnswer = num1 * num2;
    
    questionEl.textContent = `${num1} x ${num2} = ?`;
    
    // Generate options
    const options = [currentAnswer];
    while(options.length < 4) {
        // Generating plausible wrong answers
        let wrongMod = Math.floor(Math.random() * 5) - 2; // -2 to 2
        let wrongAns = currentAnswer + wrongMod * num1; // multiples of num1
        
        if (wrongAns <= 0) wrongAns = currentAnswer + Math.floor(Math.random() * 10) + 1;
        
        if (!options.includes(wrongAns)) {
            options.push(wrongAns);
        }
    }
    
    // Shuffle options
    options.sort(() => Math.random() - 0.5);
    
    // Display options
    optionBtns.forEach((btn, index) => {
        btn.textContent = options[index];
        btn.disabled = false;
        btn.style.backgroundColor = 'white';
        btn.style.color = 'var(--text-color)';
        // Reset border just in case
        btn.style.border = '4px solid var(--secondary-color)';
    });
}

function checkAnswer(clickedBtn) {
    const selectedAnswer = parseInt(clickedBtn.textContent);
    
    optionBtns.forEach(btn => btn.disabled = true);
    
    if (selectedAnswer === currentAnswer) {
        // Correct
        score += 10;
        scoreEl.textContent = score;
        clickedBtn.style.backgroundColor = 'var(--secondary-color)';
        clickedBtn.style.color = 'white';
        showFeedback('⭕');
    } else {
        // Wrong
        clickedBtn.style.backgroundColor = 'var(--primary-color)';
        clickedBtn.style.color = 'white';
        showFeedback('❌');
        gameScreen.classList.add('shake');
        setTimeout(() => gameScreen.classList.remove('shake'), 400);
        
        // Highlight correct answer
        optionBtns.forEach(btn => {
            if (parseInt(btn.textContent) === currentAnswer) {
                btn.style.border = '4px dashed var(--secondary-color)';
                btn.style.backgroundColor = '#e8f8f5';
            }
        });
    }
    
    setTimeout(() => {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < totalQuestions) {
            currentQuestionEl.textContent = currentQuestionIndex + 1;
            generateQuestion();
        } else {
            endGame();
        }
    }, 1000); // 1초 대기 후 다음문제
}

function showFeedback(text) {
    feedbackEl.textContent = text;
    feedbackEl.classList.add('show');
    setTimeout(() => {
        feedbackEl.classList.remove('show');
    }, 800);
}

function endGame() {
    finalScoreEl.textContent = score;
    
    if (score === 100) {
        resultMessageEl.textContent = "백점만점! 구구단 천재네요! 🏆";
    } else if (score >= 80) {
        resultMessageEl.textContent = "참 잘했어요! 정말 멋져요! 🌟";
    } else if (score >= 50) {
        resultMessageEl.textContent = "잘했어요! 조금만 더 연습해볼까요? 💪";
    } else {
        resultMessageEl.textContent = "포기하지 말고 다시 도전해봐요! 화이팅! 🚀";
    }
    
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('gugudanHighScore', highScore);
        highScoreEl.textContent = highScore;
    }
    
    showScreen(resultScreen);
}
