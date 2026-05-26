// Quiz Questions Data
const questions = [
    // Easy Level
    {
        id: 1,
        question: "Which unit performs arithmetic and logical operations in a computer?",
        options: ["Control Unit", "Arithmetic Logic Unit", "Memory Unit", "Input Unit"],
        answer: 1
    },
    {
        id: 2,
        question: "Which unit directs the operation of the processor?",
        options: ["ALU", "Control Unit", "Output Unit", "Cache"],
        answer: 1
    },
    {
        id: 3,
        question: "Which cycle represents the steps used by the CPU to execute instructions?",
        options: ["Memory Cycle", "Program Cycle", "Instruction Cycle", "Data Cycle"],
        answer: 2
    },
    {
        id: 4,
        question: "Which of the following is a logical operation?",
        options: ["Addition", "Subtraction", "AND", "Division"],
        answer: 2
    },
    {
        id: 5,
        question: "Which part of the instruction specifies the operation to be performed?",
        options: ["Operand", "Opcode", "Address", "Register"],
        answer: 1
    },
    {
        id: 6,
        question: "In fixed point representation, the decimal point position is:",
        options: ["Variable", "Fixed", "Floating", "Random"],
        answer: 1
    },
    {
        id: 7,
        question: "A half adder adds:",
        options: ["Two bits", "Three bits", "Four bits", "Five bits"],
        answer: 0
    },
    // Medium Level
    {
        id: 8,
        question: "Operands in an instruction may be located in:",
        options: ["Registers", "Memory", "Immediate value", "All of the above"],
        answer: 3
    },
    {
        id: 9,
        question: "Instruction format defines:",
        options: ["Memory structure", "Layout of bits in instruction", "CPU architecture", "Program size"],
        answer: 1
    },
    {
        id: 10,
        question: "In signed magnitude representation, the MSB represents:",
        options: ["Value", "Carry", "Sign", "Fraction"],
        answer: 2
    },
    {
        id: 11,
        question: "1's complement of a binary number is obtained by:",
        options: ["Adding 1", "Inverting all bits", "Dividing by 2", "Shifting left"],
        answer: 1
    },
    {
        id: 12,
        question: "2's complement is obtained by:",
        options: ["Adding 1 to the original number", "Adding 1 to the 1's complement", "Subtracting 1 from the number", "Dividing the number by 2"],
        answer: 1
    },
    {
        id: 13,
        question: "A full adder has how many inputs?",
        options: ["Two", "Three", "Four", "Five"],
        answer: 1
    },
    {
        id: 14,
        question: "Which architecture is followed by MIPS processors?",
        options: ["CISC", "RISC", "Hybrid", "Pipeline"],
        answer: 1
    },
    // Hard Level
    {
        id: 15,
        question: "Which factor does NOT directly affect CPU performance?",
        options: ["Instruction Count", "CPI", "Clock Cycle Time", "Monitor Resolution"],
        answer: 3
    },
    {
        id: 16,
        question: "In immediate addressing mode:",
        options: ["Operand is in memory", "Operand is inside instruction", "Operand is in register", "Operand is in cache"],
        answer: 1
    },
    {
        id: 17,
        question: "Binary subtraction in computers is commonly performed using:",
        options: ["1's complement method", "2's complement method", "3's complement method", "Signed magnitude method"],
        answer: 1
    },
    {
        id: 18,
        question: "Look-ahead carry adder improves performance by:",
        options: ["Increasing clock cycle", "Reducing carry propagation delay", "Increasing memory size", "Reducing number of registers"],
        answer: 1
    },
    {
        id: 19,
        question: "Booth's algorithm is mainly used for:",
        options: ["Binary division", "Binary multiplication of signed numbers", "Floating point addition", "Logical operations"],
        answer: 1
    },
    {
        id: 20,
        question: "Restoring division algorithm is used for:",
        options: ["Binary multiplication", "Binary subtraction", "Binary division", "Logical operations"],
        answer: 2
    },
    // Very Hard Level
    {
        id: 21,
        question: "Which representation allows two representations of zero?",
        options: ["2's complement", "1's complement", "IEEE floating point", "Excess representation"],
        answer: 1
    },
    {
        id: 22,
        question: "Overflow occurs in binary arithmetic when:",
        options: ["Carry is generated", "Result exceeds representable range", "Result is negative", "Result equals zero"],
        answer: 1
    },
    {
        id: 23,
        question: "Floating point numbers are represented using:",
        options: ["Mantissa and exponent", "Opcode and operand", "Register and memory", "Instruction and data"],
        answer: 0
    },
    {
        id: 24,
        question: "IEEE standard defines representation for:",
        options: ["Integer numbers", "Floating point numbers", "Characters", "Boolean values"],
        answer: 1
    },
    {
        id: 25,
        question: "In Booth's algorithm, multiplication efficiency is improved by:",
        options: ["Reducing addition operations", "Increasing shift operations", "Removing carry", "Using decimal numbers"],
        answer: 0
    }
];

// Quiz Configuration
const QUESTION_TIME_LIMIT = 30; // seconds per question
const TOTAL_TIME = 900; // 15 minutes total

// Quiz State
let currentQuestionIndex = 0;
let userAnswers = new Array(25).fill(null);
let questionStartTime = null;
let questionTimerInterval = null;
let questionTimeTaken = new Array(25).fill(0);
let quizTimer = null;
let timeRemaining = TOTAL_TIME;
let startTime = null;
let shuffledQuestions = [];

// User Registration Data
let userData = {
    name: '',
    department: '',
    year: '',
    section: ''
};

// ============================================
// STORAGE MANAGER - Dedicated Data Storage System
// ============================================
const StorageManager = {
    // Storage keys
    KEYS: {
        USER_DATA: 'quizUserData',
        LEADERBOARD: 'quizLeaderboard',
        QUIZ_HISTORY: 'quizHistory',
        SETTINGS: 'quizSettings'
    },

    // Save user data
    saveUserData: function(data) {
        userData = { ...data };
        try {
            localStorage.setItem(this.KEYS.USER_DATA, JSON.stringify(data));
            console.log('User data saved successfully');
            return true;
        } catch (error) {
            console.error('Error saving user data:', error);
            return false;
        }
    },

    // Load user data
    loadUserData: function() {
        try {
            const stored = localStorage.getItem(this.KEYS.USER_DATA);
            if (stored) {
                userData = JSON.parse(stored);
                console.log('User data loaded:', userData);
                return userData;
            }
        } catch (error) {
            console.error('Error loading user data:', error);
        }
        return null;
    },

    // Clear user data
    clearUserData: function() {
        localStorage.removeItem(this.KEYS.USER_DATA);
        userData = { name: '', department: '', year: '', section: '' };
    },

    // Save score to leaderboard
    saveScore: function(name, score, percentage, section, classYear, timeTaken) {
        const entry = {
            id: Date.now(),
            name: name.substring(0, 20),
            score: score,
            percentage: percentage,
            section: section,
            class: classYear,
            timeTaken: timeTaken,
            timestamp: Date.now()
        };

        try {
            const leaderboard = this.getLeaderboard();
            leaderboard.push(entry);
            // Sort by score descending
            leaderboard.sort((a, b) => b.score - a.score);
            localStorage.setItem(this.KEYS.LEADERBOARD, JSON.stringify(leaderboard));
            console.log('Score saved to local leaderboard:', entry);
            return entry;
        } catch (error) {
            console.error('Error saving score:', error);
            return null;
        }
    },

    // Get leaderboard
    getLeaderboard: function() {
        try {
            const stored = localStorage.getItem(this.KEYS.LEADERBOARD);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading leaderboard:', error);
            return [];
        }
    },

    // Clear leaderboard
    clearLeaderboard: function() {
        localStorage.removeItem(this.KEYS.LEADERBOARD);
    },

    // Save quiz history
    saveQuizHistory: function(quizData) {
        try {
            const history = this.getQuizHistory();
            history.unshift(quizData);
            // Keep only last 50 entries
            if (history.length > 50) {
                history.splice(50);
            }
            localStorage.setItem(this.KEYS.QUIZ_HISTORY, JSON.stringify(history));
            return true;
        } catch (error) {
            console.error('Error saving quiz history:', error);
            return false;
        }
    },

    // Get quiz history
    getQuizHistory: function() {
        try {
            const stored = localStorage.getItem(this.KEYS.QUIZ_HISTORY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading quiz history:', error);
            return [];
        }
    },

    // Clear quiz history
    clearQuizHistory: function() {
        localStorage.removeItem(this.KEYS.QUIZ_HISTORY);
    },

    // Check if user has data
    hasUserData: function() {
        return userData && userData.name && userData.name.length > 0;
    },

    // Get current user name
    getUserName: function() {
        return userData.name || 'Anonymous';
    }
};

// Make available globally
window.StorageManager = StorageManager;

// Current Quiz Report Data
let currentQuizReport = null;

// DOM Elements
const homePage = document.getElementById('home-page');
const countdownPage = document.getElementById('countdown-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const leaderboardModal = document.getElementById('leaderboard-modal');
const registrationModal = document.getElementById('registration-modal');
const reportModal = document.getElementById('report-modal');
const historyModal = document.getElementById('history-modal');

const countdownNumber = document.getElementById('countdown-number');
const timerDisplay = document.getElementById('timer-display');
const progressFill = document.getElementById('progress-fill');
const questionCounter = document.getElementById('question-counter');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionTimerFill = document.getElementById('question-timer-fill');
const questionTimerText = document.getElementById('question-timer-text');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const continueBtn = document.getElementById('continue-btn');
const submitQuizBtn = document.getElementById('submit-quiz-btn');

const startQuizBtn = document.getElementById('start-quiz-btn');
const viewLeaderboardBtn = document.getElementById('view-leaderboard-btn');
const viewHistoryBtn = document.getElementById('view-history-btn');
const closeModalBtn = document.getElementById('close-modal');
const closeRegistrationBtn = document.getElementById('close-registration');
const closeReportBtn = document.getElementById('close-report');
const closeHistoryBtn = document.getElementById('close-history');
const playAgainBtn = document.getElementById('play-again-btn');
const viewFullLeaderboardBtn = document.getElementById('view-full-leaderboard-btn');
const viewReportBtn = document.getElementById('view-report-btn');

const miniLeaderboard = document.getElementById('mini-leaderboard');
const leaderboardBody = document.getElementById('leaderboard-body');
const sectionFilterSelect = document.getElementById('section-filter-select');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Export buttons
const exportLeaderboardBtn = document.getElementById('export-leaderboard-btn');
const copyLeaderboardBtn = document.getElementById('copy-leaderboard-btn');
const exportPdfBtn = document.getElementById('export-pdf-btn');
const copyReportBtn = document.getElementById('copy-report-btn');
const shareLinkBtn = document.getElementById('share-link-btn');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    initFirebase();
    loadLeaderboard();
    setupEventListeners();
    loadQuizHistory();
    
    // Load user data from StorageManager
    StorageManager.loadUserData();
});

// Event Listeners
function setupEventListeners() {
    startQuizBtn.addEventListener('click', showRegistrationModal);
    viewLeaderboardBtn.addEventListener('click', () => showLeaderboard());
    viewHistoryBtn.addEventListener('click', () => showHistoryModal());
    closeModalBtn.addEventListener('click', hideLeaderboard);
    closeRegistrationBtn.addEventListener('click', hideRegistrationModal);
    closeReportBtn.addEventListener('click', hideReportModal);
    closeHistoryBtn.addEventListener('click', hideHistoryModal);
    prevBtn.addEventListener('click', goToPreviousQuestion);
    nextBtn.addEventListener('click', goToNextQuestion);
    continueBtn.addEventListener('click', goToNextQuestion);
    submitQuizBtn.addEventListener('click', submitQuiz);
    playAgainBtn.addEventListener('click', resetQuiz);
    viewFullLeaderboardBtn.addEventListener('click', () => {
        hideResultPage();
        showLeaderboard();
    });
    viewReportBtn.addEventListener('click', showQuizReport);
    
    // Registration form
    document.getElementById('registration-form').addEventListener('submit', handleRegistration);
    
    // Leaderboard export
    exportLeaderboardBtn.addEventListener('click', exportLeaderboard);
    copyLeaderboardBtn.addEventListener('click', copyLeaderboard);
    
    // Report export
    exportPdfBtn.addEventListener('click', exportReportAsPDF);
    copyReportBtn.addEventListener('click', copyReportToClipboard);
    shareLinkBtn.addEventListener('click', shareReportLink);
    
    // History
    clearHistoryBtn.addEventListener('click', clearQuizHistory);
    sectionFilterSelect.addEventListener('change', filterLeaderboardBySection);
    
    // Close modals on outside click
    [leaderboardModal, registrationModal, reportModal, historyModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
}

// Page Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function showHomePage() {
    showPage('home-page');
    loadLeaderboard();
}

function showResultPage() {
    showPage('result-page');
}

// Registration Modal Functions
function showRegistrationModal() {
    registrationModal.classList.remove('hidden');
    document.getElementById('reg-name').focus();
}

function hideRegistrationModal() {
    registrationModal.classList.add('hidden');
    // Clear form
    document.getElementById('registration-form').reset();
    clearValidationErrors();
}

function handleRegistration(e) {
    e.preventDefault();
    
    const nameInput = document.getElementById('reg-name');
    const deptInput = document.getElementById('reg-department');
    const yearInput = document.getElementById('reg-year');
    const sectionInput = document.getElementById('reg-section');
    
    let isValid = true;
    
    // Validate name
    const name = nameInput.value.trim();
    if (name.length < 2) {
        showFieldError('name-error-msg', 'Name must be at least 2 characters');
        isValid = false;
    } else {
        showFieldSuccess('name-error-msg', 'name-success-msg');
    }
    
    // Validate department
    const department = deptInput.value;
    if (!department) {
        showFieldError('dept-error-msg', 'Please select your department');
        isValid = false;
    } else {
        showFieldSuccess('dept-error-msg', 'dept-success-msg');
    }
    
    // Validate year
    const year = yearInput.value;
    if (!year) {
        showFieldError('year-error-msg', 'Please select your year');
        isValid = false;
    } else {
        showFieldSuccess('year-error-msg', 'year-success-msg');
    }
    
    // Validate section
    const section = sectionInput.value.trim().toUpperCase();
    if (section.length < 1) {
        showFieldError('section-error-msg', 'Please enter your section');
        isValid = false;
    } else {
        showFieldSuccess('section-error-msg', 'section-success-msg');
    }
    
    if (isValid) {
        // Store user data
        userData = {
            name: name,
            department: department,
            year: year,
            section: section
        };
        
        // Save to StorageManager
        StorageManager.saveUserData(userData);
        
        hideRegistrationModal();
        startQuiz();
    }
}

function showFieldError(errorId, successId) {
    document.getElementById(errorId).textContent = 'This field is required';
    document.getElementById(errorId).style.display = 'flex';
    document.getElementById(successId).style.display = 'none';
    document.getElementById(errorId).previousElementSibling.querySelector('input, select').classList.remove('valid');
}

function showFieldSuccess(errorId, successId) {
    document.getElementById(errorId).style.display = 'none';
    document.getElementById(successId).textContent = '✓ Looks good!';
    document.getElementById(successId).style.display = 'flex';
    document.getElementById(errorId).previousElementSibling.querySelector('input, select').classList.add('valid');
}

function clearValidationErrors() {
    document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.success-message').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.input-wrapper input, .input-wrapper select').forEach(el => el.classList.remove('valid'));
}

// Quiz Functions
function startQuiz() {
    // Shuffle questions
    shuffledQuestions = shuffleArray([...questions]);
    
    // Reset state
    currentQuestionIndex = 0;
    userAnswers = new Array(25).fill(null);
    questionTimeTaken = new Array(25).fill(0);
    timeRemaining = TOTAL_TIME;
    startTime = Date.now();
    
    // Show countdown
    showPage('countdown-page');
    let count = 3;
    countdownNumber.textContent = count;
    
    const countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            countdownNumber.textContent = count;
        } else {
            clearInterval(countdownInterval);
            showQuizPage();
            startTimer();
            startQuestionTimer();
        }
    }, 1000);
}

function showQuizPage() {
    showPage('quiz-page');
    displayQuestion();
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function displayQuestion() {
    const question = shuffledQuestions[currentQuestionIndex];
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / 25) * 100;
    progressFill.style.width = `${progress}%`;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of 25`;
    questionNumber.textContent = `Q${currentQuestionIndex + 1}`;
    questionText.textContent = question.question;
    
    // Shuffle options
    const optionIndices = [0, 1, 2, 3];
    const shuffledOptions = shuffleArray(optionIndices);
    
    // Display options
    const optionBtns = optionsContainer.querySelectorAll('.option-btn');
    const letters = ['A', 'B', 'C', 'D'];
    
    optionBtns.forEach((btn, index) => {
        const originalIndex = shuffledOptions[index];
        btn.querySelector('.option-letter').textContent = letters[index];
        btn.querySelector('.option-text').textContent = question.options[originalIndex];
        btn.dataset.option = originalIndex;
        
        // Remove previous states
        btn.classList.remove('selected', 'correct', 'incorrect');
        
        // Show selected state
        if (userAnswers[currentQuestionIndex] === originalIndex) {
            btn.classList.add('selected');
        }
        
        // Setup click handler
        btn.onclick = () => selectOption(originalIndex);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Reset button states
    nextBtn.classList.remove('hidden');
    continueBtn.classList.add('hidden');
    
    if (currentQuestionIndex === 24) {
        nextBtn.classList.add('hidden');
        submitQuizBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitQuizBtn.classList.add('hidden');
    }
    
    // Start question timer
    startQuestionTimer();
}

function selectOption(optionIndex) {
    // Record time taken for this question
    const timeTaken = QUESTION_TIME_LIMIT - timeRemaining;
    questionTimeTaken[currentQuestionIndex] = timeTaken;
    
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Update visual selection
    const optionBtns = optionsContainer.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, index) => {
        btn.classList.remove('selected');
        if (parseInt(btn.dataset.option) === optionIndex) {
            btn.classList.add('selected');
        }
    });
    
    // Show Continue button, hide Next button
    nextBtn.classList.add('hidden');
    continueBtn.classList.remove('hidden');
    continueBtn.focus();
}

// Question Timer Functions
function startQuestionTimer() {
    clearInterval(questionTimerInterval);
    questionStartTime = Date.now();
    
    let timeLeft = QUESTION_TIME_LIMIT;
    updateQuestionTimerDisplay(timeLeft);
    
    questionTimerInterval = setInterval(() => {
        timeLeft--;
        updateQuestionTimerDisplay(timeLeft);
        
        if (timeLeft <= 0) {
            clearInterval(questionTimerInterval);
            // Auto-submit answer as null (unanswered)
            questionTimeTaken[currentQuestionIndex] = QUESTION_TIME_LIMIT;
            
            // Move to next question
            if (currentQuestionIndex < 24) {
                goToNextQuestion();
            } else {
                submitQuiz();
            }
        }
    }, 1000);
}

function updateQuestionTimerDisplay(timeLeft) {
    const percentage = (timeLeft / QUESTION_TIME_LIMIT) * 100;
    questionTimerFill.style.width = `${percentage}%`;
    questionTimerText.textContent = `${timeLeft}s`;
    
    // Update classes based on time
    questionTimerFill.classList.remove('warning', 'danger');
    questionTimerText.classList.remove('warning', 'danger');
    
    if (timeLeft <= 5) {
        questionTimerFill.classList.add('danger');
        questionTimerText.classList.add('danger');
    } else if (timeLeft <= 10) {
        questionTimerFill.classList.add('warning');
        questionTimerText.classList.add('warning');
    }
}

function stopQuestionTimer() {
    if (questionTimerInterval) {
        clearInterval(questionTimerInterval);
    }
}

function goToPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        stopQuestionTimer();
        currentQuestionIndex--;
        displayQuestion();
    }
}

function goToNextQuestion() {
    if (currentQuestionIndex < 24) {
        stopQuestionTimer();
        currentQuestionIndex++;
        displayQuestion();
    }
}

// Timer Functions
function startTimer() {
    updateTimerDisplay();
    
    quizTimer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(quizTimer);
            submitQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Update timer styling
    timerDisplay.classList.remove('timer-warning', 'timer-danger');
    
    if (timeRemaining <= 10) {
        timerDisplay.classList.add('timer-danger');
    } else if (timeRemaining <= 30) {
        timerDisplay.classList.add('timer-warning');
    }
}

function stopTimer() {
    if (quizTimer) {
        clearInterval(quizTimer);
        quizTimer = null;
    }
}

// Quiz Submission with Time-Based Scoring
function submitQuiz() {
    stopTimer();
    stopQuestionTimer();
    
    // Calculate score with time bonus
    let score = 0;
    let correctCount = 0;
    
    shuffledQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.answer) {
            correctCount++;
            // Base score for correct answer
            let baseScore = 4;
            // Time bonus: more points for faster answers
            const timeTaken = questionTimeTaken[index];
            const timeBonus = Math.floor((QUESTION_TIME_LIMIT - timeTaken) / QUESTION_TIME_LIMIT * 2);
            score += baseScore + timeBonus;
        }
    });
    
    const totalTimeTaken = Math.floor((Date.now() - startTime) / 1000);
    const minutes = Math.floor(totalTimeTaken / 60);
    const seconds = totalTimeTaken % 60;
    const percentage = Math.round((correctCount / 25) * 100);
    
    // Display results
    displayResults(score, percentage, correctCount, totalTimeTaken, minutes, seconds);
    
    // Save to history
    saveQuizToHistory(score, percentage, correctCount, totalTimeTaken);
    
    // Auto-save score to leaderboard (with small delay to ensure Firebase is ready)
    setTimeout(() => {
        autoSaveScore(score, percentage, totalTimeTaken);
    }, 500);
}

function displayResults(score, percentage, correctCount, timeTaken, minutes, seconds) {
    showResultPage();
    
    // Animate score
    animateValue('score-value', 0, score, 1500);
    document.getElementById('percentage-value').textContent = `${percentage}%`;
    document.getElementById('time-taken').textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('correct-count').textContent = `${correctCount}/25`;
    
    // Performance message
    const performanceMessage = document.getElementById('performance-message');
    if (percentage >= 80) {
        performanceMessage.textContent = "🎉 Excellent! You're a master of Computer Organisation & Architecture!";
        performanceMessage.style.borderColor = "var(--success)";
    } else if (percentage >= 60) {
        performanceMessage.textContent = "👍 Good job! Keep studying to improve!";
        performanceMessage.style.borderColor = "var(--warning)";
    } else if (percentage >= 40) {
        performanceMessage.textContent = "📚 Keep practicing! Review the concepts and try again!";
        performanceMessage.style.borderColor = "var(--accent)";
    } else {
        performanceMessage.textContent = "💪 Don't give up! Study the basics and try again!";
        performanceMessage.style.borderColor = "var(--accent)";
    }
    
    // Store results for saving
    window.currentScore = {
        score,
        percentage,
        correctCount,
        timeTaken,
        userData: { ...userData }
    };
    
    // Generate quiz report
    generateQuizReport(score, percentage, correctCount, timeTaken, minutes, seconds);
}

function generateQuizReport(score, percentage, correctCount, timeTaken, minutes, seconds) {
    const reportData = {
        quizTitle: "Computer Organisation & Architecture",
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        userData: { ...userData },
        score,
        percentage,
        correctCount,
        totalQuestions: 25,
        incorrectCount: 25 - correctCount,
        timeTaken,
        timeTakenFormatted: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
        questions: shuffledQuestions.map((q, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === q.answer;
            return {
                id: q.id,
                question: q.question,
                options: q.options,
                correctAnswer: q.answer,
                userAnswer: userAnswer,
                isCorrect: isCorrect,
                timeTaken: questionTimeTaken[index]
            };
        })
    };
    
    currentQuizReport = reportData;
}

function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    let startTimestamp = null;
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    
    window.requestAnimationFrame(step);
}

// Reset Quiz
function resetQuiz() {
    hideResultPage();
    showHomePage();
}

function hideResultPage() {
    resultPage.classList.remove('active');
}

// Leaderboard Functions
function showLeaderboard() {
    loadLeaderboard();
    leaderboardModal.classList.remove('hidden');
}

function hideLeaderboard() {
    leaderboardModal.classList.add('hidden');
}

function loadLeaderboard() {
    // Use localStorage if Firebase is not configured
    if (!window.useFirebase) {
        const entries = loadLeaderboardFromLocal();
        displayMiniLeaderboard(entries.slice(0, 5));
        displayFullLeaderboard(entries);
        updateSectionFilter(entries);
        return;
    }
    
    const leaderboardRef = window.db.ref('leaderboard');
    leaderboardRef.orderByChild('score').limitToLast(50).once('value', (snapshot) => {
        const entries = [];
        snapshot.forEach((childSnapshot) => {
            entries.push({
                id: childSnapshot.key,
                ...childSnapshot.val()
            });
        });
        
        // Sort descending by score
        entries.sort((a, b) => b.score - a.score);
        
        displayMiniLeaderboard(entries.slice(0, 5));
        displayFullLeaderboard(entries);
        updateSectionFilter(entries);
    });
}

function displayMiniLeaderboard(entries) {
    if (entries.length === 0) {
        miniLeaderboard.innerHTML = '<p class="loading-text">No scores yet. Be the first!</p>';
        return;
    }
    
    miniLeaderboard.innerHTML = entries.map((entry, index) => `
        <div class="leaderboard-entry">
            <span class="rank-badge rank-${index + 1}">${index + 1}</span>
            <span class="leaderboard-name">${escapeHtml(entry.name)}</span>
            <span class="leaderboard-score">${entry.score}</span>
        </div>
    `).join('');
}

function displayFullLeaderboard(entries, filterSection = 'all') {
    let filteredEntries = entries;
    
    if (filterSection && filterSection !== 'all') {
        filteredEntries = entries.filter(entry => entry.section === filterSection);
    }
    
    if (filteredEntries.length === 0) {
        leaderboardBody.innerHTML = '<tr><td colspan="6" class="loading-cell">No scores yet</td></tr>';
        return;
    }
    
    // Group by section
    const groupedEntries = groupBySection(filteredEntries);
    
    let html = '';
    
    if (filterSection === 'all') {
        // Display grouped by section
        for (const [section, sectionEntries] of Object.entries(groupedEntries)) {
            html += `
                <tr class="section-header-row">
                    <td colspan="6" class="leaderboard-section-header">
                        <span class="leaderboard-section-title">📋 Section ${escapeHtml(section)}</span>
                        <span class="leaderboard-section-count">(${sectionEntries.length} participants)</span>
                    </td>
                </tr>
            `;
            
            sectionEntries.forEach((entry, index) => {
                const date = new Date(entry.timestamp);
                const dateStr = date.toLocaleDateString();
                const timeStr = formatTime(entry.timeTaken || 0);
                
                html += `
                    <tr>
                        <td class="rank-cell">
                            <span class="rank-badge rank-${index + 1}">${index + 1}</span>
                        </td>
                        <td>${escapeHtml(entry.name)}</td>
                        <td>${escapeHtml(entry.section)}</td>
                        <td>${entry.score}</td>
                        <td>${timeStr}</td>
                        <td>${dateStr}</td>
                    </tr>
                `;
            });
        }
    } else {
        // Display flat list
        filteredEntries.forEach((entry, index) => {
            const date = new Date(entry.timestamp);
            const dateStr = date.toLocaleDateString();
            const timeStr = formatTime(entry.timeTaken || 0);
            
            html += `
                <tr>
                    <td class="rank-cell">
                        <span class="rank-badge rank-${index + 1}">${index + 1}</span>
                    </td>
                    <td>${escapeHtml(entry.name)}</td>
                    <td>${escapeHtml(entry.section)}</td>
                    <td>${entry.score}</td>
                    <td>${timeStr}</td>
                    <td>${dateStr}</td>
                </tr>
            `;
        });
    }
    
    leaderboardBody.innerHTML = html;
}

function groupBySection(entries) {
    const grouped = {};
    entries.forEach(entry => {
        const section = entry.section || 'Unknown';
        if (!grouped[section]) {
            grouped[section] = [];
        }
        grouped[section].push(entry);
    });
    
    // Sort each section by score
    for (const section in grouped) {
        grouped[section].sort((a, b) => b.score - a.score);
    }
    
    return grouped;
}

function updateSectionFilter(entries) {
    const sections = new Set(entries.map(e => e.section).filter(s => s));
    const currentValue = sectionFilterSelect.value;
    
    sectionFilterSelect.innerHTML = '<option value="all">All Sections</option>';
    
    sections.forEach(section => {
        const option = document.createElement('option');
        option.value = section;
        option.textContent = `Section ${section}`;
        sectionFilterSelect.appendChild(option);
    });
    
    // Restore selection if still valid
    if (currentValue && [...sections].includes(currentValue)) {
        sectionFilterSelect.value = currentValue;
    }
}

function filterLeaderboardBySection() {
    const filterValue = sectionFilterSelect.value;
    
    if (!window.useFirebase) {
        const entries = loadLeaderboardFromLocal();
        displayFullLeaderboard(entries, filterValue);
    } else {
        const leaderboardRef = window.db.ref('leaderboard');
        leaderboardRef.orderByChild('score').limitToLast(50).once('value', (snapshot) => {
            const entries = [];
            snapshot.forEach((childSnapshot) => {
                entries.push({
                    id: childSnapshot.key,
                    ...childSnapshot.val()
                });
            });
            entries.sort((a, b) => b.score - a.score);
            displayFullLeaderboard(entries, filterValue);
        });
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Save Score
function saveScore() {
    const name = playerNameInput.value.trim();
    
    if (!name) {
        nameError.classList.remove('hidden');
        return;
    }
    
    nameError.classList.add('hidden');
    
    const { score, percentage, timeTaken } = window.currentScore;
    
    // Use localStorage if Firebase is not configured
    if (!window.useFirebase) {
        try {
            addScoreToLocal(
                name.substring(0, 20), 
                score, 
                percentage, 
                userData.section,
                userData.class,
                timeTaken
            );
            showToast('Score saved to leaderboard!');
            playerNameInput.value = '';
            loadLeaderboard();
        } catch (error) {
            showToast('Error saving score: ' + error.message, true);
        }
        return;
    }
    
    if (!window.db) {
        showToast('Firebase not configured. Score cannot be saved.', true);
        return;
    }
    
    const leaderboardRef = window.db.ref('leaderboard');
    leaderboardRef.push({
        name: name.substring(0, 20),
        score,
        percentage,
        section: userData.section,
        class: userData.class,
        timeTaken,
        timestamp: Date.now()
    }).then(() => {
        showToast('Score saved to leaderboard!');
        playerNameInput.value = '';
        loadLeaderboard();
    }).catch((error) => {
        showToast('Error saving score: ' + error.message, true);
    });
}

// Auto Save Score (saves automatically without user input)
function autoSaveScore(score, percentage, timeTaken) {
    console.log('Auto-saving score:', { score, percentage, timeTaken, userData });
    
    const name = userData.name;
    
    if (!name) {
        console.log('No user data found, cannot auto-save');
        return; // No user data, cannot save
    }
    
    console.log('Saving with name:', name, 'section:', userData.section, 'year:', userData.year);
    console.log('Firebase status - useFirebase:', window.useFirebase, 'db:', window.db);
    
    // Always save to localStorage using StorageManager
    const savedEntry = StorageManager.saveScore(name, score, percentage, userData.section, userData.year, timeTaken);
    if (savedEntry) {
        console.log('Score saved to localStorage via StorageManager');
        loadLeaderboard();
    }
    
    // Also try to save to Firebase if available
    if (!window.useFirebase || !window.db) {
        console.log('Firebase not available, using localStorage only');
        return;
    }
    
    const leaderboardRef = window.db.ref('leaderboard');
    leaderboardRef.push({
        name: name.substring(0, 20),
        score,
        percentage,
        section: userData.section,
        class: userData.year,
        timeTaken,
        timestamp: Date.now()
    }).then(() => {
        console.log('Score saved to Firebase successfully!');
        loadLeaderboard();
    }).catch((error) => {
        console.log('Error auto-saving score to Firebase:', error.message);
    });
}

// Leaderboard Export Functions
function exportLeaderboard() {
    const entries = window.useFirebase ? [] : loadLeaderboardFromLocal();
    
    if (window.useFirebase) {
        const leaderboardRef = window.db.ref('leaderboard');
        leaderboardRef.orderByChild('score').limitToLast(100).once('value', (snapshot) => {
            snapshot.forEach((childSnapshot) => {
                entries.push(childSnapshot.val());
            });
            entries.sort((a, b) => b.score - a.score);
            downloadLeaderboardAsCSV(entries);
        });
    } else {
        downloadLeaderboardAsCSV(entries);
    }
}

function downloadLeaderboardAsCSV(entries) {
    let csv = 'Rank,Name,Section,Class,Score,Percentage,Time Taken,Date\n';
    
    entries.forEach((entry, index) => {
        const date = new Date(entry.timestamp);
        const dateStr = date.toLocaleDateString();
        const timeStr = formatTime(entry.timeTaken || 0);
        
        csv += `${index + 1},"${entry.name}","${entry.section}","${entry.class || ''}",${entry.score},${entry.percentage}%,${timeStr},${dateStr}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leaderboard_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Leaderboard exported successfully!');
}

function copyLeaderboard() {
    const entries = window.useFirebase ? [] : loadLeaderboardFromLocal();
    
    if (window.useFirebase) {
        const leaderboardRef = window.db.ref('leaderboard');
        leaderboardRef.orderByChild('score').limitToLast(100).once('value', (snapshot) => {
            snapshot.forEach((childSnapshot) => {
                entries.push(childSnapshot.val());
            });
            entries.sort((a, b) => b.score - a.score);
            copyLeaderboardText(entries);
        });
    } else {
        copyLeaderboardText(entries);
    }
}

function copyLeaderboardText(entries) {
    let text = '🏆 LEADERBOARD - Computer Organisation & Architecture Quiz\n';
    text += '═'.repeat(50) + '\n\n';
    
    const grouped = groupBySection(entries);
    
    for (const [section, sectionEntries] of Object.entries(grouped)) {
        text += `📋 Section ${section}\n`;
        text += '─'.repeat(30) + '\n';
        
        sectionEntries.forEach((entry, index) => {
            const timeStr = formatTime(entry.timeTaken || 0);
            text += `${index + 1}. ${entry.name} - ${entry.score} pts (${timeStr})\n`;
        });
        text += '\n';
    }
    
    navigator.clipboard.writeText(text).then(() => {
        showToast('Leaderboard copied to clipboard!');
    }).catch(() => {
        showToast('Failed to copy to clipboard', true);
    });
}

// Report Modal Functions
function showQuizReport() {
    if (currentQuizReport) {
        renderQuizReport(currentQuizReport);
        reportModal.classList.remove('hidden');
    }
}

function hideReportModal() {
    reportModal.classList.add('hidden');
}

function renderQuizReport(report) {
    const content = document.getElementById('report-content');
    
    // Calculate average time per question
    const answeredQuestions = report.questions ? report.questions.filter(q => q.userAnswer !== null) : [];
    const avgTimePerQuestion = answeredQuestions.length > 0 
        ? (answeredQuestions.reduce((sum, q) => sum + q.timeTaken, 0) / answeredQuestions.length).toFixed(1)
        : 0;
    
    // Find fastest and slowest
    const fastestTime = answeredQuestions.length > 0 ? Math.min(...answeredQuestions.map(q => q.timeTaken)) : 0;
    const slowestTime = answeredQuestions.length > 0 ? Math.max(...answeredQuestions.map(q => q.timeTaken)) : 0;
    
    // Performance level
    let performanceLevel = 'Needs Improvement';
    if (report.percentage >= 80) performanceLevel = 'Excellent';
    else if (report.percentage >= 60) performanceLevel = 'Good';
    else if (report.percentage >= 40) performanceLevel = 'Average';
    
    // Generate suggestions
    const suggestions = [];
    if (report.percentage < 80) {
        suggestions.push('📖 Review fixed-point and floating-point representations');
    }
    if (report.percentage < 60) {
        suggestions.push('📚 Study instruction formats and addressing modes');
    }
    if (report.percentage < 40) {
        suggestions.push('🔢 Practice binary arithmetic operations');
    }
    suggestions.push('⏱️ Work on answering questions faster for bonus points');
    
    let html = `
        <!-- Quiz Info Header -->
        <div class="report-quiz-info">
            <h3 class="report-quiz-title">${report.quizTitle}</h3>
            <div class="report-meta">
                <div class="report-meta-item">
                    <span class="report-meta-icon">📅</span>
                    <span>${report.date}</span>
                </div>
                <div class="report-meta-item">
                    <span class="report-meta-icon">⏰</span>
                    <span>${report.time}</span>
                </div>
                <div class="report-meta-item">
                    <span class="report-meta-icon">👤</span>
                    <span>${report.userData.name}</span>
                </div>
                <div class="report-meta-item">
                    <span class="report-meta-icon">📋</span>
                    <span>Section ${report.userData.section}</span>
                </div>
            </div>
        </div>
        
        <!-- Score Summary -->
        <div class="report-score-section">
            <div class="report-score-card highlight">
                <div class="report-score-label">Total Score</div>
                <div class="report-score-value">${report.score}</div>
            </div>
            <div class="report-score-card">
                <div class="report-score-label">Percentage</div>
                <div class="report-score-value ${report.percentage >= 60 ? 'success' : 'accent'}">${report.percentage}%</div>
            </div>
            <div class="report-score-card">
                <div class="report-score-label">Time Taken</div>
                <div class="report-score-value">${report.timeTakenFormatted}</div>
            </div>
            <div class="report-score-card">
                <div class="report-score-label">Performance</div>
                <div class="report-score-value">${performanceLevel}</div>
            </div>
        </div>
        
        <!-- Performance Breakdown -->
        <div class="performance-breakdown">
            <div class="breakdown-card correct">
                <h4>✓ Correct Answers</h4>
                <div class="breakdown-count">${report.correctCount}</div>
                <div class="breakdown-bar">
                    <div class="breakdown-fill" style="width: ${(report.correctCount / 25) * 100}%"></div>
                </div>
            </div>
            <div class="breakdown-card incorrect">
                <h4>✗ Incorrect Answers</h4>
                <div class="breakdown-count">${report.incorrectCount}</div>
                <div class="breakdown-bar">
                    <div class="breakdown-fill" style="width: ${(report.incorrectCount / 25) * 100}%"></div>
                </div>
            </div>
        </div>
        
        <!-- Performance Metrics -->
        <div class="report-metrics">
            <h4 class="report-metrics-title">📊 Performance Metrics</h4>
            <div class="metrics-grid">
                <div class="metric-item">
                    <span class="metric-label">Avg. Time per Question</span>
                    <span class="metric-value">${avgTimePerQuestion}s</span>
                </div>
                <div class="metric-item">
                    <span class="metric-label">Fastest Answer</span>
                    <span class="metric-value">${fastestTime}s</span>
                </div>
                <div class="metric-item">
                    <span class="metric-label">Slowest Answer</span>
                    <span class="metric-value">${slowestTime}s</span>
                </div>
                <div class="metric-item">
                    <span class="metric-label">Questions Answered</span>
                    <span class="metric-value">${answeredQuestions.length}/25</span>
                </div>
            </div>
        </div>
    `;
    
    // Add question analysis if available
    if (report.questions && report.questions.length > 0) {
        html += `
            <!-- Question Analysis -->
            <div class="question-analysis">
                <h3>📝 Question Analysis</h3>
                <div class="question-list">
                    ${report.questions.map((q, index) => `
                        <div class="question-item ${q.isCorrect ? 'correct' : 'incorrect'}">
                            <div class="question-item-number">${index + 1}</div>
                            <div class="question-item-content">
                                <div class="question-item-text">${q.question}</div>
                                <div class="question-item-answer">
                                    ${q.isCorrect 
                                        ? `<strong>✓ Correct</strong> - Answered in ${q.timeTaken}s`
                                        : `<strong>✗ Incorrect</strong> - Your answer: ${q.userAnswer !== null ? q.options[q.userAnswer] : 'Not answered'} | Correct: ${q.options[q.correctAnswer]}`
                                    }
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Add suggestions
    html += `
        <!-- Improvement Suggestions -->
        <div class="improvement-section">
            <h3>💡 Improvement Suggestions</h3>
            <ul class="suggestion-list">
                ${suggestions.map(s => `
                    <li>
                        <span class="suggestion-icon">→</span>
                        <span>${s}</span>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
    
    content.innerHTML = html;
}

// Report Export Functions
function exportReportAsPDF() {
    if (!currentQuizReport) return;
    
    // Create a simple text-based report
    let reportText = `
════════════════════════════════════════════════════════════
        QUIZ REPORT - Computer Organisation & Architecture
════════════════════════════════════════════════════════════

Student: ${currentQuizReport.userData.name}
Class: ${currentQuizReport.userData.class}
Section: ${currentQuizReport.userData.section}
Date: ${currentQuizReport.date}
Time: ${currentQuizReport.time}

────────────────────────────────────────────────────────────
                        SCORE SUMMARY
────────────────────────────────────────────────────────────

Total Score:     ${currentQuizReport.score} points
Percentage:      ${currentQuizReport.percentage}%
Correct:         ${currentQuizReport.correctCount}/${currentQuizReport.totalQuestions}
Incorrect:       ${currentQuizReport.incorrectCount}/${currentQuizReport.totalQuestions}
Time Taken:      ${currentQuizReport.timeTakenFormatted}

────────────────────────────────────────────────────────────
                    QUESTION ANALYSIS
────────────────────────────────────────────────────────────
`;
    
    if (currentQuizReport.questions) {
        currentQuizReport.questions.forEach((q, index) => {
            reportText += `
Q${index + 1}. ${q.question.substring(0, 60)}...
   Status: ${q.isCorrect ? '✓ CORRECT' : '✗ INCORRECT'}
   Time: ${q.timeTaken}s
   ${!q.isCorrect ? `Your Answer: ${q.userAnswer !== null ? q.options[q.userAnswer] : 'Not answered'}\n   Correct Answer: ${q.options[q.correctAnswer]}` : ''}
`;
        });
    }
    
    reportText += `
────────────────────────────────────────────────────────────
                    PERFORMANCE METRICS
────────────────────────────────────────────────────────────

✓ Strong Areas: 
   - Quick recall of basic concepts
   - Understanding of logical operations

✗ Areas for Improvement:
   - Fixed-point and floating-point representations
   - Instruction formats and addressing modes
   - Binary arithmetic operations

💡 Tips:
   - Review COA textbook chapters 1-2
   - Practice with more numerical problems
   - Focus on time management during quiz

════════════════════════════════════════════════════════════
                    Generated by COA Quiz App
════════════════════════════════════════════════════════════
`;
    
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz_report_${currentQuizReport.userData.name}_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Report downloaded successfully!');
}

function copyReportToClipboard() {
    if (!currentQuizReport) return;
    
    let text = `📊 QUIZ REPORT - Computer Organisation & Architecture\n\n`;
    text += `👤 ${currentQuizReport.userData.name} | Section ${currentQuizReport.userData.section}\n`;
    text += `📅 ${currentQuizReport.date} | ${currentQuizReport.time}\n\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    text += `🏆 Score: ${currentQuizReport.score} (${currentQuizReport.percentage}%)\n`;
    text += `✓ Correct: ${currentQuizReport.correctCount}/25\n`;
    text += `✗ Incorrect: ${currentQuizReport.incorrectCount}/25\n`;
    text += `⏱️ Time: ${currentQuizReport.timeTakenFormatted}\n\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    if (currentQuizReport.questions) {
        const correctQuestions = currentQuizReport.questions.filter(q => q.isCorrect);
        const incorrectQuestions = currentQuizReport.questions.filter(q => !q.isCorrect);
        
        text += `✅ Correctly Answered (${correctQuestions.length}):\n`;
        correctQuestions.slice(0, 5).forEach(q => {
            text += `  • Q${currentQuizReport.questions.indexOf(q) + 1}: ${q.question.substring(0, 40)}...\n`;
        });
        if (correctQuestions.length > 5) {
            text += `  ... and ${correctQuestions.length - 5} more\n`;
        }
        
        text += `\n❌ Incorrectly Answered (${incorrectQuestions.length}):\n`;
        incorrectQuestions.slice(0, 5).forEach(q => {
            text += `  • Q${currentQuizReport.questions.indexOf(q) + 1}: ${q.question.substring(0, 40)}...\n`;
        });
        if (incorrectQuestions.length > 5) {
            text += `  ... and ${incorrectQuestions.length - 5} more\n`;
        }
    }
    
    text += `\n📱 Generated by COA Quiz App`;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast('Report copied to clipboard!');
    }).catch(() => {
        showToast('Failed to copy to clipboard', true);
    });
}

function shareReportLink() {
    if (!currentQuizReport) return;
    
    // Create a shareable text
    const shareText = `📊 I just completed the COA Quiz!\n\n👤 Name: ${currentQuizReport.userData.name}\n🏆 Score: ${currentQuizReport.score} (${currentQuizReport.percentage}%)\n✅ Correct: ${currentQuizReport.correctCount}/25\n⏱️ Time: ${currentQuizReport.timeTakenFormatted}\n\nTake the quiz now!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'COA Quiz Result',
            text: shareText
        }).catch(() => {});
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            showToast('Share text copied to clipboard!');
        }).catch(() => {
            showToast('Failed to copy share text', true);
        });
    }
}

// History Functions
function showHistoryModal() {
    loadQuizHistory();
    historyModal.classList.remove('hidden');
}

function hideHistoryModal() {
    historyModal.classList.add('hidden');
}

function loadQuizHistory() {
    const history = getQuizHistory();
    const historyList = document.getElementById('history-list');
    const emptyHistory = document.getElementById('empty-history');
    
    if (history.length === 0) {
        historyList.classList.add('hidden');
        emptyHistory.classList.remove('hidden');
        return;
    }
    
    historyList.classList.remove('hidden');
    emptyHistory.classList.add('hidden');
    
    historyList.innerHTML = history.map((item, index) => {
        const scoreClass = item.percentage >= 60 ? 'high' : item.percentage >= 40 ? 'medium' : 'low';
        const date = new Date(item.timestamp);
        
        return `
            <div class="history-item" data-index="${index}">
                <div class="history-item-header">
                    <span class="history-item-date">${date.toLocaleDateString()} | ${date.toLocaleTimeString()}</span>
                    <span class="history-item-score ${scoreClass}">${item.score} pts</span>
                </div>
                <div class="history-item-details">
                    <div class="history-detail">
                        <span>✓</span>
                        <span>${item.correctCount}/25 correct</span>
                    </div>
                    <div class="history-detail">
                        <span>%</span>
                        <span>${item.percentage}%</span>
                    </div>
                    <div class="history-detail">
                        <span>⏱️</span>
                        <span>${formatTime(item.timeTaken)}</span>
                    </div>
                </div>
                <div class="history-item-actions">
                    <button class="btn btn-view-report" onclick="viewHistoryReport(${index})">View Report</button>
                    <button class="btn btn-delete-history" onclick="deleteHistoryItem(${index})">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function getQuizHistory() {
    const stored = localStorage.getItem('quizHistory');
    return stored ? JSON.parse(stored) : [];
}

function saveQuizToHistory(score, percentage, correctCount, timeTaken) {
    const history = getQuizHistory();
    
    history.unshift({
        userData: { ...userData },
        score,
        percentage,
        correctCount,
        timeTaken,
        timestamp: Date.now()
    });
    
    // Keep only last 20 entries
    if (history.length > 20) {
        history.splice(20);
    }
    
    localStorage.setItem('quizHistory', JSON.stringify(history));
}

function deleteHistoryItem(index) {
    const history = getQuizHistory();
    history.splice(index, 1);
    localStorage.setItem('quizHistory', JSON.stringify(history));
    loadQuizHistory();
    showToast('History item deleted');
}

function clearQuizHistory() {
    // Password protected clear history
    const adminPassword = 'admin123';
    const enteredPassword = prompt('Enter admin password to clear history:');
    
    if (enteredPassword === null) {
        return; // User cancelled
    }
    
    if (enteredPassword !== adminPassword) {
        showToast('Incorrect password!', true);
        return;
    }
    
    if (confirm('Are you sure you want to clear ALL quiz history? This cannot be undone!')) {
        StorageManager.clearQuizHistory();
        localStorage.removeItem('quizHistory');
        loadQuizHistory();
        showToast('History cleared');
    }
}

function viewHistoryReport(index) {
    const history = getQuizHistory();
    const item = history[index];
    
    if (item) {
        // Generate a temporary report for viewing
        const reportData = {
            quizTitle: "Computer Organisation & Architecture",
            date: new Date(item.timestamp).toLocaleDateString(),
            time: new Date(item.timestamp).toLocaleTimeString(),
            userData: item.userData,
            score: item.score,
            percentage: item.percentage,
            correctCount: item.correctCount,
            totalQuestions: 25,
            incorrectCount: 25 - item.correctCount,
            timeTaken: item.timeTaken,
            timeTakenFormatted: formatTime(item.timeTaken),
            questions: [] // Historical reports don't have question details
        };
        
        renderQuizReport(reportData);
        hideHistoryModal();
        reportModal.classList.remove('hidden');
    }
}

// Toast Notification
function showToast(message, isError = false) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden', 'error');
    
    if (isError) {
        toast.classList.add('error');
    }
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Firebase Configuration
function initFirebase() {
    if (typeof firebase !== 'undefined' && window.firebaseConfig) {
        try {
            firebase.initializeApp(window.firebaseConfig);
            window.db = firebase.database();
            window.useFirebase = true;
            console.log('Firebase initialized successfully');
        } catch (error) {
            console.error('Firebase initialization error:', error);
            window.db = null;
            window.useFirebase = false;
        }
    } else {
        console.log('Firebase not configured. Using localStorage for leaderboard.');
        window.db = null;
        window.useFirebase = false;
    }
}

// Local Storage Leaderboard Functions
function loadLeaderboardFromLocal() {
    const stored = localStorage.getItem('quizLeaderboard');
    return stored ? JSON.parse(stored) : [];
}

function saveLeaderboardToLocal(entries) {
    localStorage.setItem('quizLeaderboard', JSON.stringify(entries));
}

function addScoreToLocal(name, score, percentage, section, classVal, timeTaken) {
    const entries = loadLeaderboardFromLocal();
    entries.push({
        name,
        score,
        percentage,
        section,
        class: classVal,
        timeTaken,
        timestamp: Date.now()
    });
    // Sort by score descending
    entries.sort((a, b) => b.score - a.score);
    // Keep only top 50
    entries.splice(50);
    saveLeaderboardToLocal(entries);
    return entries;
}

// Make functions globally available
window.viewHistoryReport = viewHistoryReport;
window.deleteHistoryItem = deleteHistoryItem;
