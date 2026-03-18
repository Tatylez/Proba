// Данные опросников (примерные вопросы для демонстрации)
// В реальном исследовании нужно заменить текст вопросов на ваши настоящие шкалы.
const questionnaires = [
    { // Опросник 1 (23 вопроса)
        name: "Опросник 1 (Пищевые привычки)",
        questions: generateQuestions(23, "Я часто ем, даже когда не голоден"),
        scale: "Шкала пищевых привычек"
    },
    { // Опросник 2 (32 вопроса)
        name: "Опросник 2 (Интероцепция)",
        questions: generateQuestions(32, "Я хорошо чувствую свое сердцебиение"),
        scale: "Шкала интероцептивной способности"
    },
    { // Опросник 3 (16 вопросов)
        name: "Опросник 3 (Образ тела)",
        questions: generateQuestions(16, "Я доволен своим телом"),
        scale: "Шкала образа тела"
    },
    { // Опросник 4 (33 вопроса)
        name: "Опросник 4 (Эмоции и еда)",
        questions: generateQuestions(33, "В стрессе я ем больше обычного"),
        scale: "Шкала эмоциогенного питания"
    },
    { // Опросник 5 (51 вопрос)
        name: "Опросник 5 (Общий стиль питания)",
        questions: generateQuestions(51, "Я соблюдаю режим питания"),
        scale: "Шкала общего стиля питания"
    }
];

// Вспомогательная функция для генерации тестовых вопросов
function generateQuestions(count, baseText) {
    let arr = [];
    for (let i = 1; i <= count; i++) {
        arr.push(`${baseText} (вопрос ${i})?`);
    }
    return arr;
}

// Состояние приложения
let currentQuestionnaireIndex = 0;
let answers = []; // Массив ответов: [ [q1_1, q1_2,...], [q2_1,...], ... ]
let scores = []; // Результаты по шкалам

// Элементы DOM
const introSection = document.getElementById('intro-section');
const surveySection = document.getElementById('survey-section');
const resultSection = document.getElementById('result-section');
const questionnaireContainer = document.getElementById('questionnaire-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const progressBar = document.getElementById('progress-bar');
const startBtn = document.getElementById('start-survey');
const downloadBtn = document.getElementById('download-pdf');
const restartBtn = document.getElementById('restart-btn');
const scoresContainer = document.getElementById('scores-container');

// Инициализация массива ответов
function initAnswers() {
    answers = questionnaires.map(q => Array(q.questions.length).fill(null));
}

// Запуск опроса
startBtn.addEventListener('click', () => {
    introSection.style.display = 'none';
    surveySection.style.display = 'block';
    resultSection.style.display = 'none';
    initAnswers();
    currentQuestionnaireIndex = 0;
    renderQuestionnaire(currentQuestionnaireIndex);
    updateNavigationButtons();
    updateProgressBar();
});

// Рендер текущего опросника
function renderQuestionnaire(index) {
    const q = questionnaires[index];
    let html = `<h3>${q.name}</h3>`;
    html += `<p>Всего вопросов: ${q.questions.length}. Пожалуйста, ответьте на каждый вопрос.</p>`;
    
    q.questions.forEach((question, qIndex) => {
        const selectedAnswer = answers[index][qIndex];
        html += `
            <div class="question-item" data-q-index="${qIndex}">
                <div class="question-text">${qIndex + 1}. ${question}</div>
                <div class="options">
                    <label><input type="radio" name="q${index}_${qIndex}" value="0" ${selectedAnswer === 0 ? 'checked' : ''}> Никогда</label>
                    <label><input type="radio" name="q${index}_${qIndex}" value="1" ${selectedAnswer === 1 ? 'checked' : ''}> Редко</label>
                    <label><input type="radio" name="q${index}_${qIndex}" value="2" ${selectedAnswer === 2 ? 'checked' : ''}> Иногда</label>
                    <label><input type="radio" name="q${index}_${qIndex}" value="3" ${selectedAnswer === 3 ? 'checked' : ''}> Часто</label>
                    <label><input type="radio" name="q${index}_${qIndex}" value="4" ${selectedAnswer === 4 ? 'checked' : ''}> Всегда</label>
                </div>
            </div>
        `;
    });
    
    questionnaireContainer.innerHTML = html;
    
    // Добавляем слушатели для сохранения ответов
    document.querySelectorAll('.question-item').forEach(item => {
        const qIndex = item.dataset.qIndex;
        item.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                const value = parseInt(e.target.value);
                answers[currentQuestionnaireIndex][qIndex] = value;
                // Для демо автоматически заполняем пропущенные ответы (в реальности лучше проверять)
            });
        });
    });
}

// Обновление кнопок навигации
function updateNavigationButtons() {
    if (currentQuestionnaireIndex === 0) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'inline-block';
    }
    
    if (currentQuestionnaireIndex === questionnaires.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

// Обновление прогресс-бара
function updateProgressBar() {
    const progress = ((currentQuestionnaireIndex + 1) / questionnaires.length) * 100;
    progressBar.style.width = progress + '%';
}

// Переход к следующему опроснику
nextBtn.addEventListener('click', () => {
    if (checkCurrentQuestionnaireFilled()) {
        if (currentQuestionnaireIndex < questionnaires.length - 1) {
            currentQuestionnaireIndex++;
            renderQuestionnaire(currentQuestionnaireIndex);
            updateNavigationButtons();
            updateProgressBar();
        }
    } else {
        alert('Пожалуйста, ответьте на все вопросы перед переходом дальше.');
    }
});

// Переход к предыдущему опроснику
prevBtn.addEventListener('click', () => {
    if (currentQuestionnaireIndex > 0) {
        currentQuestionnaireIndex--;
        renderQuestionnaire(currentQuestionnaireIndex);
        updateNavigationButtons();
        updateProgressBar();
    }
});

// Проверка, заполнен ли текущий опросник
function checkCurrentQuestionnaireFilled() {
    return answers[currentQuestionnaireIndex].every(a => a !== null);
}

// Подсчет результатов (сумма баллов по каждому опроснику)
function calculateScores() {
    scores = answers.map((qAnswers, idx) => {
        const sum = qAnswers.reduce((acc, val) => acc + val, 0);
        return {
            scaleName: questionnaires[idx].scale,
            score: sum,
            maxPossible: qAnswers.length * 4 // т.к. макс 4 балла за вопрос
        };
    });
}

// Отображение результатов
function showResults() {
    calculateScores();
    
    let html = '';
    scores.forEach(s => {
        html += `
            <div class="score-item">
                <span class="score-label">${s.scaleName}:</span>
                <span class="score-value">${s.score} из ${s.maxPossible}</span>
            </div>
        `;
    });
    
    // Добавим общий комментарий (пример обратной связи)
    html += `<p style="margin-top: 20px; font-style: italic; color: #555;">
        * Чем выше балл, тем более выражена склонность по данной шкале. 
        Для точной интерпретации обратитесь к автору исследования.
    </p>`;
    
    scoresContainer.innerHTML = html;
    
    introSection.style.display = 'none';
    surveySection.style.display = 'none';
    resultSection.style.display = 'block';
}

// Завершение и показ результатов
submitBtn.addEventListener('click', () => {
    if (checkCurrentQuestionnaireFilled()) {
        showResults();
    } else {
        alert('Пожалуйста, ответьте на все вопросы последнего опросника.');
    }
});

// Генерация PDF с результатами
downloadBtn.addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Заголовок
    doc.setFontSize(18);
    doc.text('Результаты исследования', 20, 20);
    
    // Дата
    doc.setFontSize(12);
    const today = new Date().toLocaleDateString('ru-RU');
    doc.text(`Дата: ${today}`, 20, 30);
    
    // Данные участника
    doc.setFontSize(14);
    doc.text('Пищевые привычки (сводка):', 20, 45);
    
    let yPos = 55;
    doc.setFontSize(12);
    scores.forEach((s, i) => {
        doc.text(`${s.scaleName}: ${s.score} из ${s.maxPossible}`, 25, yPos);
        yPos += 10;
    });
    
    // Фраза об интерпретации
    doc.setFontSize(10);
    doc.text('Данные являются предварительными. Для интерпретации обратитесь к исследователю.', 20, yPos + 10);
    
    // Сохраняем PDF
    doc.save('результаты_исследования_пищевые_привычки.pdf');
});

// Кнопка "Пройти заново"
restartBtn.addEventListener('click', () => {
    introSection.style.display = 'block';
    surveySection.style.display = 'none';
    resultSection.style.display = 'none';
    initAnswers();
    currentQuestionnaireIndex = 0;
    progressBar.style.width = '0%';
});

// Вспомогательная функция для автоматического заполнения демо-данных (для тестирования)
function fillDemoAnswers() {
    answers = answers.map(qAnswers => 
        qAnswers.map(() => Math.floor(Math.random() * 5))
    );
}

// Для удобства тестирования раскомментируйте строку ниже, чтобы ответы заполнялись случайно
// window.fillDemo = fillDemoAnswers;