document.addEventListener('DOMContentLoaded', initQuiz);

const QUESTION_COUNT = 10;
const QUESTION_TIME = 20;
const QUESTIONS = [
    {
        question: 'Who has hosted the longest out of all contestant hosts?',
        answer: 'TV',
        options: [
            'TV',
            'Speaker Box',
            'Four',
            'Two'
        ]
    },
    {
        question: 'In TPOT episode "The Game Has Changed Two" Pencil has gotten the most votes, with a humongous number! How much?',
        answer: '43,197 votes',
        options: [
            '40,896 votes',
            '“43,197 votes',
            '“42,345 votes',
            '41,012 votes'
        ]
    },
    {
        question: 'Before Adobe Animate became more widely used, what software animated the original season?',
        answer: 'Macromedia Flash',
        options: [
            'Toon Boom Harmony',
            'Macromedia Flash',
            'Adobe After Effects',
            'Autodesk Maya'
        ]
    },
    {
        question: 'The Algebraliens began as an animation made for what reason?',
        answer: 'A school homework assignment',
        options: [
            'A school homework assignment',
            'A jacknjellify channel intro',
            'A Scholastic book pitch',
            'A BFDI episode challenge'
        ]
    },
    {
        question: 'What was the earliest known form of BFDI characters, from the early 2000s?',
        answer: 'Pencil drawings in a comic',
        options: [
            'Pencil drawings in a comic',
            'A set of digital trading cards',
            'A student-made Flash game',
            'A storyboard for the first episode'
        ]
    },
    {
        question: 'Which publisher released an official BFDI Character Guide?',
        answer: 'Scholastic',
        options: [
            'Scholastic',
            'Penguin Random House',
            'HarperCollins',
            'Simon & Schuster'
        ]
    },
    {
        question: 'Why did Pin sing "PointyPointyPointy" in BFDIA 14?',
        answer: 'As a lullaby',
        options: [
            'As a joke',
            'As a lullaby',
            'As karaoke',
            'For no reason'
        ]
    },
    {
        question: 'In what month and day did the very first BFDI episode premiere?',
        answer: 'January 1',
        options: [
            'January 1',
            'January 15',
            'December 31',
            'February 1'
        ]
    },
    {
        question: 'Which university did the Huang twins attend, while also working as programmers?',
        answer: 'Stanford University',
        options: [
            'Stanford University',
            'Massachusetts Institute of Technology',
            'University of Southern California',
            'Carnegie Mellon University'
        ]
    },
    {
        question: 'The BFDIA hiatus before its continuation lasted approximately how long?',
        answer: 'About a decade',
        options: [
            'About three years',
            'About five years',
            'About a decade',
            'About fourteen years'
        ]
    },
    {
        question: 'What is the unofficial sister show of BFDI, as both series are closely related?',
        answer: 'Inanimate Insanity',
        options: [
            'hfjONE',
            'The Nightly Manor',
            'Its Time for The',
            'Inanimate Insanity'
        ]
    },
    {
        question: 'What kind of publication was the 2009 Number Playground Chronicle?',
        answer: 'A hand-drawn newspaper about the Algebraliens',
        options: [
            'A hand-drawn newspaper about the Algebraliens',
            'An official guide to the BFDI contestants',
            'A comic about the first BFDI challenge',
            'A fan-made episode script'
        ]
    },
    {
        question: 'What unusual early look did Marker have during the recommended-character era?',
        answer: 'A gangster look with a tattoo',
        options: [
            'A gangster look with a tattoo',
            'A superhero cape and mask',
            'A top hat and monocle',
            'A cowboy hat and boots'
        ]
    },
    {
        question: 'How long did BFDIE run?',
        answer: 'January 1st-March 20th 2026',
        options: [
            'January 1st-March 20th 2026',
            'January 5th-March 14th 2026',
            'January 20th-March 6th 2026',
            'January 8th-March 27th 2026'
        ]
    },
    {
        question: 'Which contestant was the first to be voted for elimination right after debuting?',
        answer: 'David',
        options: [
            'David',
            'Dora',
            'Roboty',
            'Profily'
        ]
    },
    {
        question: 'What surprising comparison is made about views on the very first BFDI episode?',
        answer: 'It got more views than South Korea’s population',
        options: [
            'It got more views than South Korea’s population',
            'It was watched by more people than live in Canada',
            'It passed the population of Australia in a week',
            'It reached the population of Japan on premiere day'
        ]
    },
    {
        question: 'What language is associated with Dora’s long stretches of speech?',
        answer: 'Insulavoric',
        options: [
            'Insulavoric',
            'Yoyleese',
            'Algebralian',
            'Davidish'
        ]
    },
    {
        category: 'CONTESTANT DETAIL',
        question: 'Firey and this coin have been rivals since day one. Who is it?',
        answer: 'Coiny',
        options: ['Coiny', 'Pin', 'Nickel', 'Leafy']
    },
    {
        category: 'CONTESTANT DETAIL',
        question: 'One contestant REALLY doesn’t want to be called “Needy.” Who?',
        answer: 'Needle',
        options: ['Needle', 'Naily', 'Pencil', 'Bracelety']
    },
    {
        category: 'CONTESTANT DETAIL',
        question: '“Grassy likes sitting on people!” Which contestant talks about themself like that?',
        answer: 'Grassy',
        options: ['Grassy', 'David', 'Rocky', 'Balloony']
    },
    {
        category: 'CONTESTANT DETAIL',
        question: 'Who keeps making empty promises—and somehow ends up with a mountain of debt?',
        answer: 'Pen',
        options: ['Pen', 'Eraser', 'Pencil', 'Donut']
    },
    {
        category: 'CONTESTANT DETAIL',
        question: 'Which contestant collects trinkets, favorite numbers, and friends?',
        answer: 'Cloudy',
        options: ['Cloudy', 'Puffball', 'Balloony', 'Rocky']
    },
    {
        category: 'CONTESTANT DETAIL',
        question: 'Four and X unofficially adopted this contestant. Who joined their family?',
        answer: 'Clock',
        options: ['Clock', 'TV', 'Remote', 'Basketball']
    }
];

function initQuiz() {
    const startScreen = document.getElementById('quizStart');
    const gameScreen = document.getElementById('quizGame');
    const resultsScreen = document.getElementById('quizResults');
    const startButton = document.getElementById('startQuiz');
    const playAgainButton = document.getElementById('playAgain');
    const questionText = document.getElementById('questionText');
    const questionCategory = document.getElementById('questionCategory');
    const questionCounter = document.getElementById('questionCounter');
    const scoreCounter = document.getElementById('scoreCounter');
    const progressTrack = document.getElementById('progressTrack');
    const progressBar = document.getElementById('progressBar');
    const timer = document.getElementById('timer');
    const timerValue = document.getElementById('timerValue');
    const answerOptions = document.getElementById('answerOptions');
    const feedback = document.getElementById('quizFeedback');
    const nextButton = document.getElementById('nextQuestion');
    const resultTitle = document.getElementById('resultTitle');
    const resultSummary = document.getElementById('resultSummary');
    const finalScore = document.getElementById('finalScore');

    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let correctCount = 0;
    let secondsRemaining = QUESTION_TIME;
    let timerId;
    let answered = false;

    function renderQuestion() {
        clearInterval(timerId);
        answered = false;
        secondsRemaining = QUESTION_TIME;
        const question = questions[currentIndex];

        startScreen.hidden = true;
        resultsScreen.hidden = true;
        gameScreen.hidden = false;
        questionCounter.textContent = `QUESTION ${currentIndex + 1} / ${QUESTION_COUNT}`;
        scoreCounter.textContent = `${score.toLocaleString()} PTS`;
        questionCategory.textContent = question.category;
        questionText.textContent = question.question;
        progressTrack.setAttribute('aria-valuenow', String(currentIndex));
        progressBar.style.width = `${(currentIndex / QUESTION_COUNT) * 100}%`;
        feedback.hidden = true;
        feedback.className = 'quiz-feedback';
        nextButton.hidden = true;
        updateTimer();

        answerOptions.replaceChildren(...question.options.map((option, index) => {
            const button = document.createElement('button');
            button.className = 'quiz-answer';
            button.type = 'button';
            button.dataset.answer = option;
            const shape = document.createElement('span');
            shape.className = 'quiz-answer-shape';
            shape.setAttribute('aria-hidden', 'true');
            shape.textContent = String(index + 1);
            const label = document.createElement('span');
            label.textContent = option;
            button.append(shape, label);
            button.addEventListener('click', () => chooseAnswer(option));
            return button;
        }));

        timerId = window.setInterval(() => {
            secondsRemaining -= 1;
            updateTimer();
            if (secondsRemaining <= 0) {
                chooseAnswer(null);
            }
        }, 1000);
    }

    function updateTimer() {
        timerValue.textContent = String(secondsRemaining);
        timer.setAttribute('aria-label', `${secondsRemaining} seconds remaining`);
        timer.classList.toggle('is-low', secondsRemaining <= 5);
    }

    function chooseAnswer(selectedAnswer) {
        if (answered) return;
        answered = true;
        clearInterval(timerId);

        const question = questions[currentIndex];
        const correct = selectedAnswer === question.answer;
        const answerButtons = answerOptions.querySelectorAll('.quiz-answer');

        answerButtons.forEach((button) => {
            button.disabled = true;
            if (button.dataset.answer === question.answer) button.classList.add('is-correct');
            if (button.dataset.answer === selectedAnswer && !correct) button.classList.add('is-wrong');
        });

        if (correct) {
            correctCount += 1;
            score += 1000 + (secondsRemaining * 25);
            feedback.textContent = `Correct! +${(1000 + (secondsRemaining * 25)).toLocaleString()} points`;
            feedback.classList.add('is-correct');
        } else if (selectedAnswer === null) {
            feedback.textContent = `Time's up! The answer was ${question.answer}.`;
            feedback.classList.add('is-wrong');
        } else {
            feedback.textContent = `Not quite! The answer was ${question.answer}.`;
            feedback.classList.add('is-wrong');
        }

        scoreCounter.textContent = `${score.toLocaleString()} PTS`;
        progressTrack.setAttribute('aria-valuenow', String(currentIndex + 1));
        progressBar.style.width = `${((currentIndex + 1) / QUESTION_COUNT) * 100}%`;
        feedback.hidden = false;
        nextButton.textContent = currentIndex === QUESTION_COUNT - 1 ? 'See my score' : 'Next question';
        nextButton.hidden = false;
        nextButton.focus();
    }

    function showResults() {
        clearInterval(timerId);
        gameScreen.hidden = true;
        resultsScreen.hidden = false;
        finalScore.textContent = score.toLocaleString();
        resultTitle.textContent = correctCount === QUESTION_COUNT
            ? 'BFDI encyclopedia!'
            : correctCount >= 7
                ? 'Deep-cut expert!'
                : correctCount >= 4
                    ? 'Great playing!'
                    : 'Nice playing!';
        resultSummary.textContent = `You got ${correctCount} out of ${QUESTION_COUNT} right. Want to give it another go?`;
        playAgainButton.focus();
    }

    function startGame() {
        currentIndex = 0;
        score = 0;
        correctCount = 0;
        createQuestionSet();
        renderQuestion();
    }

    function createQuestionSet() {
        questions = shuffle(QUESTIONS)
            .slice(0, QUESTION_COUNT)
            .map((question) => ({
                ...question,
                category: question.category ?? 'SHOW DEEP CUT',
                options: shuffle(question.options)
            }));
    }

    startButton.addEventListener('click', startGame);
    playAgainButton.addEventListener('click', startGame);
    nextButton.addEventListener('click', () => {
        currentIndex += 1;
        if (currentIndex >= QUESTION_COUNT) {
            showResults();
        } else {
            renderQuestion();
        }
    });

    createQuestionSet();
}

function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
}
