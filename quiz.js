// Quiz page JavaScript - URL decoding version
let quizData = null;
let quizWords = [];
let currentQuestionIndex = 0;
let correctCount = 0;
let wrongCount = 0;

document.addEventListener('DOMContentLoaded', () => {
    loadQuizFromURL();
    
    document.getElementById('checkBtn')?.addEventListener('click', checkAnswer);
    document.getElementById('nextBtn')?.addEventListener('click', nextQuestion);
    document.getElementById('restartBtn')?.addEventListener('click', restartQuiz);
    document.getElementById('answerInput')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const feedbackVisible = document.getElementById('feedbackSection').style.display === 'block';
            if (feedbackVisible) {
                nextQuestion();
            } else {
                checkAnswer();
            }
        }
    });
});

function loadQuizFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const encodedData = urlParams.get('q');
    
    if (!encodedData) {
        showError();
        return;
    }
    
    try {
        // Decode base64 and parse JSON
        const jsonStr = decodeURIComponent(escape(atob(encodedData)));
        quizData = JSON.parse(jsonStr);
        
        initializeQuiz();
    } catch (error) {
        console.error('Error loading quiz:', error);
        showError();
    }
}

function showError() {
    document.getElementById('quizTitle').textContent = '❌ Quiz Not Found';
    document.getElementById('errorMessage').style.display = 'block';
}

function initializeQuiz() {
    if (!quizData || !quizData.w || quizData.w.length === 0) {
        showError();
        return;
    }
    
    // Set title
    const title = quizData.t || 'Language Quiz';
    document.getElementById('quizTitle').textContent = `📖 ${title}`;
    
    // Prepare quiz words
    quizWords = quizData.w.map(([en, sv]) => {
        const word = { en, sv };
        
        // Determine direction for this word
        if (quizData.d === 'both') {
            word.dir = Math.random() > 0.5 ? 'en-sv' : 'sv-en';
        } else {
            word.dir = quizData.d;
        }
        
        return word;
    });
    
    // Shuffle words
    quizWords.sort(() => Math.random() - 0.5);
    
    currentQuestionIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    
    updateScoreDisplay();
    showQuestion();
    document.getElementById('quizContainer').style.display = 'block';
}

function showQuestion() {
    if (currentQuestionIndex >= quizWords.length) {
        showCompletion();
        return;
    }
    
    const word = quizWords[currentQuestionIndex];
    
    // Set question based on direction
    if (word.dir === 'en-sv') {
        document.getElementById('questionLabel').textContent = 'Translate to Swedish:';
        document.getElementById('questionWord').textContent = word.en;
    } else {
        document.getElementById('questionLabel').textContent = 'Translate to English:';
        document.getElementById('questionWord').textContent = word.sv;
    }
    
    // Reset input and feedback
    document.getElementById('answerInput').value = '';
    document.getElementById('answerInput').disabled = false;
    document.getElementById('answerInput').focus();
    document.getElementById('checkBtn').style.display = 'inline-block';
    document.getElementById('feedbackSection').style.display = 'none';
    
    updateScoreDisplay();
}

function normalizeAnswer(text) {
    // Normalize for comparison: lowercase, trim, remove extra spaces
    return text.toLowerCase().trim().replace(/\s+/g, ' ');
}

function checkAnswer() {
    const userAnswer = document.getElementById('answerInput').value.trim();
    
    if (!userAnswer) {
        return;
    }
    
    const word = quizWords[currentQuestionIndex];
    const correctAnswer = word.dir === 'en-sv' ? word.sv : word.en;
    
    const isCorrect = normalizeAnswer(userAnswer) === normalizeAnswer(correctAnswer);
    
    // Update scores
    if (isCorrect) {
        correctCount++;
    } else {
        wrongCount++;
    }
    
    // Show feedback
    const feedbackSection = document.getElementById('feedbackSection');
    const feedbackMessage = document.getElementById('feedbackMessage');
    
    if (isCorrect) {
        feedbackMessage.innerHTML = `
            <div class="feedback-correct">
                <span class="feedback-icon">✓</span>
                <span class="feedback-text">Correct!</span>
            </div>
        `;
    } else {
        feedbackMessage.innerHTML = `
            <div class="feedback-wrong">
                <span class="feedback-icon">✗</span>
                <span class="feedback-text">The correct answer is: <strong>${correctAnswer}</strong></span>
            </div>
        `;
    }
    
    feedbackSection.style.display = 'block';
    document.getElementById('answerInput').disabled = true;
    document.getElementById('checkBtn').style.display = 'none';
    document.getElementById('nextBtn').focus();
    
    updateScoreDisplay();
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

function updateScoreDisplay() {
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('wrongCount').textContent = wrongCount;
    document.getElementById('progressCount').textContent = 
        `${currentQuestionIndex}/${quizWords.length}`;
}

function showCompletion() {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('completionSection').style.display = 'block';
    
    const total = quizWords.length;
    const percentage = Math.round((correctCount / total) * 100);
    
    document.getElementById('finalCorrect').textContent = correctCount;
    document.getElementById('finalTotal').textContent = total;
    document.getElementById('finalPercentage').textContent = `${percentage}%`;
}

function restartQuiz() {
    document.getElementById('completionSection').style.display = 'none';
    initializeQuiz();
}
