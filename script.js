// 测评问题数据
const questions = [
    {
        id: 1,
        text: "当你感到压力时，你通常会怎么做？",
        options: [
            { text: "与朋友或家人交流", value: 5 },
            { text: "进行体育锻炼", value: 4 },
            { text: "独自安静地思考", value: 3 },
            { text: "通过娱乐活动分散注意力", value: 2 },
            { text: "感到不知所措，难以应对", value: 1 }
        ]
    },
    {
        id: 2,
        text: "你对自己的未来有明确的规划吗？",
        options: [
            { text: "有详细的长期和短期规划", value: 5 },
            { text: "有大致的方向和目标", value: 4 },
            { text: "只有短期计划，没有长期规划", value: 3 },
            { text: "偶尔会思考，但没有具体计划", value: 2 },
            { text: "很少思考未来，走一步看一步", value: 1 }
        ]
    },
    {
        id: 3,
        text: "当你遇到挫折时，你会如何应对？",
        options: [
            { text: "分析原因，寻找解决方案", value: 5 },
            { text: "寻求他人的建议和帮助", value: 4 },
            { text: "暂时放下，稍后再处理", value: 3 },
            { text: "感到沮丧，但会尝试继续前进", value: 2 },
            { text: "感到绝望，难以振作", value: 1 }
        ]
    },
    {
        id: 4,
        text: "你与周围人的关系如何？",
        options: [
            { text: "与大多数人都能建立良好的关系", value: 5 },
            { text: "有几个亲密的朋友，关系稳定", value: 4 },
            { text: "人际关系一般，没有特别亲密的朋友", value: 3 },
            { text: "与他人交流较少，关系疏远", value: 2 },
            { text: "难以与他人建立和维持关系", value: 1 }
        ]
    },
    {
        id: 5,
        text: "你对自己的情绪状态如何评价？",
        options: [
            { text: "大多数时候感到快乐和满足", value: 5 },
            { text: "情绪稳定，偶尔有小波动", value: 4 },
            { text: "情绪时有起伏，但能自我调节", value: 3 },
            { text: "经常感到焦虑或抑郁", value: 2 },
            { text: "长期处于负面情绪中，难以自拔", value: 1 }
        ]
    },
    {
        id: 6,
        text: "你如何看待自己的价值和能力？",
        options: [
            { text: "对自己的能力充满信心，认为自己有价值", value: 5 },
            { text: "基本认可自己的能力和价值", value: 4 },
            { text: "对自己的能力和价值有一定的怀疑", value: 3 },
            { text: "经常怀疑自己的能力和价值", value: 2 },
            { text: "完全否定自己的能力和价值", value: 1 }
        ]
    },
    {
        id: 7,
        text: "你是否有良好的生活习惯？",
        options: [
            { text: "有规律的作息和健康的生活方式", value: 5 },
            { text: "基本保持良好的生活习惯", value: 4 },
            { text: "生活习惯一般，时有波动", value: 3 },
            { text: "生活习惯较差，经常熬夜或饮食不规律", value: 2 },
            { text: "生活混乱，没有固定的作息时间", value: 1 }
        ]
    },
    {
        id: 8,
        text: "你是否能够有效地管理时间和任务？",
        options: [
            { text: "能够合理安排时间，高效完成任务", value: 5 },
            { text: "基本能够管理时间和任务", value: 4 },
            { text: "有时会拖延，但最终能完成任务", value: 3 },
            { text: "经常拖延，任务完成质量较差", value: 2 },
            { text: "无法管理时间和任务，经常完不成计划", value: 1 }
        ]
    },
    {
        id: 9,
        text: "你对新事物和新环境的适应能力如何？",
        options: [
            { text: "能够快速适应新环境和新事物", value: 5 },
            { text: "适应能力较好，需要一些时间", value: 4 },
            { text: "适应能力一般，需要较长时间", value: 3 },
            { text: "适应能力较差，对新环境感到不安", value: 2 },
            { text: "无法适应新环境，感到极度焦虑", value: 1 }
        ]
    },
    {
        id: 10,
        text: "你是否有明确的兴趣爱好和放松方式？",
        options: [
            { text: "有多种兴趣爱好，能够有效放松自己", value: 5 },
            { text: "有一些兴趣爱好，能够在业余时间放松", value: 4 },
            { text: "有少量兴趣爱好，偶尔放松", value: 3 },
            { text: "几乎没有兴趣爱好，很少放松", value: 2 },
            { text: "完全没有兴趣爱好，无法放松自己", value: 1 }
        ]
    }
];

// 应用状态
let currentQuestionIndex = 0;
let answers = [];
let score = 0;

// DOM元素
const startSection = document.getElementById('start-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.querySelector('.progress-bar');
const progressText = document.getElementById('progress-text');
const resultContent = document.getElementById('result-content');

// 初始化应用
function init() {
    // 绑定事件监听器
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    prevBtn.addEventListener('click', prevQuestion);
    restartBtn.addEventListener('click', restartQuiz);
}

// 开始测评
function startQuiz() {
    startSection.style.display = 'none';
    quizSection.style.display = 'block';
    showQuestion(currentQuestionIndex);
    updateProgress();
}

// 显示问题
function showQuestion(index) {
    const question = questions[index];
    questionText.textContent = question.text;
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, i) => {
        const optionElement = document.createElement('button');
        optionElement.className = 'option';
        optionElement.textContent = option.text;
        
        // 检查是否已经回答过这个问题
        if (answers[index]) {
            if (answers[index].value === option.value) {
                optionElement.classList.add('selected');
            }
        }
        
        optionElement.addEventListener('click', () => {
            selectOption(optionElement, option);
        });
        
        optionsContainer.appendChild(optionElement);
    });
    
    // 更新导航按钮状态
    updateNavigationButtons();
}

// 选择选项
function selectOption(optionElement, option) {
    // 移除其他选项的选中状态
    const options = optionsContainer.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    
    // 添加当前选项的选中状态
    optionElement.classList.add('selected');
    
    // 保存答案
    answers[currentQuestionIndex] = option;
}

// 下一题
function nextQuestion() {
    // 检查是否已经回答了当前问题
    if (!answers[currentQuestionIndex]) {
        alert('请选择一个选项');
        return;
    }
    
    // 检查是否是最后一题
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion(currentQuestionIndex);
        updateProgress();
    } else {
        // 完成测评，计算结果
        calculateResult();
    }
}

// 上一题
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion(currentQuestionIndex);
        updateProgress();
    }
}

// 更新导航按钮状态
function updateNavigationButtons() {
    if (currentQuestionIndex === 0) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
    }
    
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = '提交';
    } else {
        nextBtn.textContent = '下一题';
    }
}

// 更新进度条
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${currentQuestionIndex + 1}/${questions.length}`;
}

// 计算结果
function calculateResult() {
    // 计算总分
    score = answers.reduce((total, answer) => total + answer.value, 0);
    
    // 显示结果页面
    quizSection.style.display = 'none';
    resultSection.style.display = 'block';
    
    // 根据分数生成结果
    let result = '';
    if (score >= 45) {
        result = `
            <h3>心理状态良好</h3>
            <p>你的心理状态非常健康，具有良好的情绪管理能力和适应能力。你对自己有清晰的认识，能够积极面对生活中的挑战。</p>
            <p>建议：继续保持良好的生活习惯和积极的心态，定期进行自我反思和成长。</p>
        `;
    } else if (score >= 30) {
        result = `
            <h3>心理状态一般</h3>
            <p>你的心理状态基本健康，但在某些方面可能需要关注和改善。你有一定的情绪管理能力，但在面对压力和挫折时可能会感到有些吃力。</p>
            <p>建议：尝试学习一些情绪管理技巧，培养更多的兴趣爱好，增加社交活动，保持积极的生活态度。</p>
        `;
    } else {
        result = `
            <h3>心理状态需要关注</h3>
            <p>你的心理状态可能存在一些问题，需要引起重视。你可能经常感到压力、焦虑或抑郁，对生活缺乏信心和动力。</p>
            <p>建议：考虑寻求专业心理咨询师的帮助，学习情绪管理技巧，建立支持系统，逐步改善心理状态。</p>
        `;
    }
    
    resultContent.innerHTML = `
        <p><strong>你的得分：</strong>${score}/${questions.length * 5}</p>
        ${result}
        <p><strong>测评建议：</strong>心理测评结果仅供参考，如有需要，请咨询专业心理医生或心理咨询师。</p>
    `;
}

// 重新测评
function restartQuiz() {
    // 重置状态
    currentQuestionIndex = 0;
    answers = [];
    score = 0;
    
    // 重置UI
    progressBar.style.width = '10%';
    progressText.textContent = '1/10';
    nextBtn.textContent = '下一题';
    
    // 回到开始页面
    resultSection.style.display = 'none';
    startSection.style.display = 'block';
}

// 启动应用
init();