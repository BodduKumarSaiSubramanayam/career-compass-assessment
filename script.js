const questions = [
    { id: 1, category: "Realistic", text: "I enjoy working with tools, machines, or equipment to build or fix things." },
    { id: 2, category: "Realistic", text: "I prefer hands-on work over working at a desk with paperwork." },
    { id: 3, category: "Realistic", text: "I like understanding the physical mechanics of how things operate." },
    { id: 4, category: "Conscientiousness", text: "I am always prepared and follow strict schedules to complete tasks." },
    { id: 5, category: "Conscientiousness", text: "I pay close attention to even the smallest details in my work." },
    { id: 6, category: "Investigative", text: "I enjoy solving complex logical or mathematical puzzles." },
    { id: 7, category: "Investigative", text: "I like spending time researching new scientific theories or data." },
    { id: 8, category: "Investigative", text: "Analyzing data to find underlying trends sounds like a fun activity to me." },
    { id: 9, category: "Openness", text: "I consider myself highly imaginative and full of new ideas." },
    { id: 10, category: "Openness", text: "I am eager to try entirely new approaches rather than sticking to what I know." },
    { id: 11, category: "Artistic", text: "I enjoy expressing myself through art, music, or writing." },
    { id: 12, category: "Artistic", text: "I prefer working in environments that allow for creative freedom and lack rigid structure." },
    { id: 13, category: "Artistic", text: "Designing visually aesthetic elements is a major source of satisfaction for me." },
    { id: 14, category: "Extraversion", text: "I gain energy from being around large groups of people." },
    { id: 15, category: "Extraversion", text: "I am comfortable taking the spotlight and leading conversations." },
    { id: 16, category: "Social", text: "I find great fulfillment in teaching, mentoring, or helping others develop." },
    { id: 17, category: "Social", text: "I am often the person people come to when they need advice or support." },
    { id: 18, category: "Social", text: "Volunteering or working for a non-profit cause is highly appealing to me." },
    { id: 19, category: "Agreeableness", text: "I strive to make sure everyone in a group feels included and heard." },
    { id: 20, category: "Agreeableness", text: "I prefer to compromise rather than win an argument at the expense of someone's feelings." },
    { id: 21, category: "Enterprising", text: "I enjoy taking calculated risks to start new business ventures or projects." },
    { id: 22, category: "Enterprising", text: "I am good at persuading others to buy into my vision or ideas." },
    { id: 23, category: "Conventional", text: "I like working with clear rules, procedures, and structured hierarchies." },
    { id: 24, category: "Stability", text: "I remain calm and level-headed even under extreme pressure or tight deadlines." },
    { id: 25, category: "Stability", text: "I rarely get overwhelmed by sudden changes to my plans or environment." }
];

const optionValues = [
    { text: "Strongly Disagree", value: 1 },
    { text: "Disagree", value: 2 },
    { text: "Neutral", value: 3 },
    { text: "Agree", value: 4 },
    { text: "Strongly Agree", value: 5 }
];

const careersData = {
    "Realistic": ["Mechanical Engineer", "Electrician", "Architect", "Civil Engineer", "Pilot"],
    "Investigative": ["Data Scientist", "Software Engineer", "Research Scientist", "Financial Analyst", "Surgeon"],
    "Artistic": ["Graphic Designer", "Creative Director", "Writer", "UX/UI Designer", "Musician"],
    "Social": ["Teacher", "Counselor", "Healthcare Professional", "HR Manager", "Social Worker"],
    "Enterprising": ["Entrepreneur", "Sales Director", "Marketing Manager", "Real Estate Broker", "Politician"],
    "Conventional": ["Accountant", "Actuary", "Compliance Officer", "Technical Writer", "Data Entry Specialist"]
};

// Map sub-traits to main RIASEC traits for scoring purposes
const traitMapping = {
    "Realistic": "Realistic", "Conscientiousness": "Realistic",
    "Investigative": "Investigative", "Openness": "Investigative",
    "Artistic": "Artistic", "Extraversion": "Artistic",
    "Social": "Social", "Agreeableness": "Social",
    "Enterprising": "Enterprising",
    "Conventional": "Conventional", "Stability": "Conventional"
};

const traitDescriptions = {
    "Realistic": "You are a 'Doer'. You prefer practical, hands-on activities, working with tools, machines, or plants/animals.",
    "Investigative": "You are a 'Thinker'. You enjoy analytical, intellectual, and scientific pursuits. Resolving complex problems excites you.",
    "Artistic": "You are a 'Creator'. You thrive in unstructured, creative environments where you can express your imagination and originality.",
    "Social": "You are a 'Helper'. You are empathetic, patient, and enjoy teaching, healing, or guiding others.",
    "Enterprising": "You are a 'Persuader'. You are confident, ambitious, and enjoy leading teams, managing projects, or starting businesses.",
    "Conventional": "You are an 'Organizer'. You value structure, order, data management, and clear procedural tasks."
};

let currentStep = 1;
const QUESTIONS_PER_STEP = 5;
const TOTAL_STEPS = Math.ceil(questions.length / QUESTIONS_PER_STEP);
let answers = {};
let timerInterval;
let timeLeft = 300; // 5 minutes

// DOM Elements
const homeScreen = document.getElementById('home-screen');
const detailsScreen = document.getElementById('details-screen');
const assessmentScreen = document.getElementById('assessment-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const questionsContainer = document.getElementById('questions-container');
const progressPercent = document.getElementById('progress-percent');
const progressFill = document.getElementById('progress-fill');
const stepCounter = document.getElementById('step-counter');
const errorMsg = document.getElementById('error-message');
const timerDisplay = document.getElementById('timer-display');

let userInfo = {};

// Initialize
function init() {
    // Home -> Details form
    startBtn.addEventListener('click', () => {
        homeScreen.classList.remove('active');
        detailsScreen.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    prevBtn.addEventListener('click', () => changeStep(-1));
    nextBtn.addEventListener('click', () => changeStep(1));
    submitBtn.addEventListener('click', finishAssessment);
    document.getElementById('restart-btn').addEventListener('click', () => location.reload());
}

// Called by form submit
function startAssessment(event) {
    event.preventDefault();
    userInfo = {
        name: document.getElementById('full-name').value.trim(),
        email: document.getElementById('email').value.trim(),
        age: document.getElementById('age').value,
        education: document.getElementById('education').value
    };
    detailsScreen.classList.remove('active');
    assessmentScreen.classList.add('active');
    renderStep();
    startTimer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        timerDisplay.textContent = `${m}:${s}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            finishAssessment();
        }
    }, 1000);
}

function renderStep() {
    questionsContainer.innerHTML = '';
    const startIdx = (currentStep - 1) * QUESTIONS_PER_STEP;
    const endIdx = startIdx + QUESTIONS_PER_STEP;
    const currentQuestions = questions.slice(startIdx, endIdx);

    currentQuestions.forEach((q, idx) => {
        const globalIdx = startIdx + idx + 1;
        const card = document.createElement('div');
        card.className = 'question-card';
        card.style.animation = `fadeIn 0.5s ease-out forwards`;
        card.style.animationDelay = `${idx * 0.1}s`;
        card.style.opacity = '0';

        let optionsHTML = '';
        optionValues.forEach(opt => {
            const isSelected = answers[q.id] === opt.value;
            optionsHTML += `
                <label class="option-label ${isSelected ? 'selected' : ''}" onclick="selectOption(${q.id}, ${opt.value}, this)">
                    <div class="radio-custom"></div>
                    ${opt.text}
                </label>
            `;
        });

        card.innerHTML = `
            <div class="question-text">
                <span class="q-number">${globalIdx}</span>
                <p>${q.text}</p>
            </div>
            <div class="options-stack">
                ${optionsHTML}
            </div>
        `;
        questionsContainer.appendChild(card);
    });

    updateUI();
}

// Global function for onclick
window.selectOption = function (qId, val, labelElement) {
    answers[qId] = val;
    // Remove selected class from siblings
    const parent = labelElement.parentElement;
    Array.from(parent.children).forEach(child => child.classList.remove('selected'));
    // Add selected to clicked
    labelElement.classList.add('selected');

    updateUI();
}

function updateUI() {
    // Progress calculation
    const answeredCount = Object.keys(answers).length;
    const totalQuestions = questions.length;
    const percent = Math.round((answeredCount / totalQuestions) * 100);

    progressPercent.textContent = `${percent}%`;
    progressFill.style.width = `${percent}%`;
    stepCounter.textContent = `Step ${currentStep} of ${TOTAL_STEPS}`;

    // Step completion check
    const startIdx = (currentStep - 1) * QUESTIONS_PER_STEP;
    const currentQuestions = questions.slice(startIdx, startIdx + QUESTIONS_PER_STEP);
    const isStepComplete = currentQuestions.every(q => answers[q.id] !== undefined);

    // Buttons
    prevBtn.disabled = currentStep === 1;

    if (currentStep === TOTAL_STEPS) {
        nextBtn.classList.add('hidden');
        submitBtn.classList.remove('hidden');
        submitBtn.disabled = !isStepComplete;
    } else {
        nextBtn.classList.remove('hidden');
        submitBtn.classList.add('hidden');
        nextBtn.disabled = !isStepComplete;
    }

    if (!isStepComplete) {
        errorMsg.classList.remove('hidden');
    } else {
        errorMsg.classList.add('hidden');
    }
}

function changeStep(delta) {
    currentStep += delta;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderStep();
}

let chartInstance = null;

function finishAssessment() {
    clearInterval(timerInterval);
    assessmentScreen.classList.remove('active');

    // Calculate results
    const scores = { "Realistic": 0, "Investigative": 0, "Artistic": 0, "Social": 0, "Enterprising": 0, "Conventional": 0 };
    // Max possible score per trait (questions mapped to it * 5)
    const maxScores = { "Realistic": 0, "Investigative": 0, "Artistic": 0, "Social": 0, "Enterprising": 0, "Conventional": 0 };

    questions.forEach(q => {
        const mainTrait = traitMapping[q.category] || q.category;
        if (maxScores[mainTrait] !== undefined) {
            maxScores[mainTrait] += 5;
        }
        if (answers[q.id]) {
            if (scores[mainTrait] !== undefined) {
                scores[mainTrait] += answers[q.id];
            }
        }
    });

    // Compute percentage per trait
    const percentages = {};
    for (const trait of Object.keys(scores)) {
        percentages[trait] = maxScores[trait] > 0
            ? Math.round((scores[trait] / maxScores[trait]) * 100)
            : 0;
    }

    // Find dominant trait
    let maxTrait = "Investigative";
    let maxScore = -1;
    for (const [trait, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            maxTrait = trait;
        }
    }

    // Populate Results Screen
    document.getElementById('dominant-trait-name').textContent = maxTrait;
    document.getElementById('dominant-trait-desc').textContent = traitDescriptions[maxTrait];
    // Show personalized heading if name was provided
    const nameEl = document.getElementById('result-username');
    if (nameEl && userInfo.name) {
        nameEl.textContent = `${userInfo.name}'s Results`;
    }

    const careers = careersData[maxTrait];
    const listHtml = careers.map((c, i) => `<li><span class="career-num">${i + 1}</span> ${c}</li>`).join('');
    document.getElementById('careers-list').innerHTML = listHtml;

    resultsScreen.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render Chart
    renderChart(percentages);
}

function renderChart(percentages) {
    const traitColors = {
        "Realistic": "#0ea5e9",
        "Investigative": "#8b5cf6",
        "Artistic": "#ec4899",
        "Social": "#10b981",
        "Enterprising": "#f59e0b",
        "Conventional": "#4f46e5"
    };

    const labels = Object.keys(percentages);
    const data = Object.values(percentages);
    const colors = labels.map(t => traitColors[t]);

    const ctx = document.getElementById('results-chart').getContext('2d');

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                label: 'Score %',
                data: data,
                backgroundColor: colors,
                borderColor: '#ffffff',
                borderWidth: 3,
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            cutout: '55%',
            animation: {
                animateRotate: true,
                animateScale: true,
                duration: 1200,
                easing: 'easeInOutQuart'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function (ctx) {
                            return ` ${ctx.label}: ${ctx.parsed}%`;
                        }
                    },
                    backgroundColor: 'rgba(15,23,42,0.85)',
                    titleFont: { family: 'Outfit', weight: 'bold', size: 14 },
                    bodyFont: { family: 'Outfit', size: 13 },
                    padding: 12,
                    cornerRadius: 10
                }
            }
        },
        plugins: [{
            // Draw percentage labels on slices
            afterDraw(chart) {
                const { ctx, _metasets } = chart;
                ctx.save();
                _metasets.forEach(meta => {
                    meta.data.forEach((arc, i) => {
                        const value = data[i];
                        if (value < 5) return; // skip tiny slices
                        const { x, y } = arc.tooltipPosition();
                        ctx.font = 'bold 11px Outfit';
                        ctx.fillStyle = '#fff';
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillText(`${value}%`, x, y);
                    });
                });
                ctx.restore();
            }
        }]
    });

    // Build legend below chart
    const legendHtml = labels.map((t, i) => `
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.4rem;">
            <span style="width:14px;height:14px;border-radius:50%;background:${colors[i]};flex-shrink:0;"></span>
            <span style="font-size:0.85rem;font-weight:600;color:#475569;">${t}</span>
            <span style="margin-left:auto;font-size:0.85rem;font-weight:700;color:#0f172a;">${data[i]}%</span>
        </div>
    `).join('');

    document.getElementById('chart-legend').innerHTML = legendHtml;
}

init();
