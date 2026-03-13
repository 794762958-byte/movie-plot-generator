// 云的故事 - 核心逻辑

// 全局状态
let currentQuestion = 0;
let answers = {};
let selectedDirectors = [];

// 8个问题配置
const questions = [
    {
        id: 'inspiration',
        title: '今天的灵感火花',
        subtitle: '用一个画面、一种心情、或一个场景描述（可多选组合，不填也有惊喜）',
        type: 'text_with_preset',
        placeholder: '点击上方灵感自由组合，或自己发挥...（选填）',
        presets: [
            // ========== 人物 ==========
            // 主角类型
            '刚辞职的程序员', '失意的摄影师', '独居的老人', '单亲妈妈',
            '失业的中年人', '流浪的吉他手', '考研二战的学生', '异地漂泊的打工人',
            '退休的邮递员', '夜班便利店店员', '不婚主义的旅行博主', '刚离婚的老师',
            '照顾患病家人的长子', '追梦失败的演员', '回归小镇的大学生',
            
            // ========== 关系 ==========
            // 亲情
            '多年未见的父亲', '关系疏离的母女', '叛逆期的孩子', '临终的祖母',
            '继父的沉默', '被领养的孩子寻找生母', '重组家庭的尴尬', '代际观念的冲突',
            // 爱情
            '前任的婚礼请柬', '暧昧多年的朋友', '网恋第一次奔现', '久别重逢的初恋',
            '相差十岁的恋人', '一方即将出国', '被反对的恋爱', '分手后的物品清算',
            // 友情
            '渐行渐远的闺蜜', '曾经绝交的朋友', '借钱不还的兄弟', '合伙创业的好友',
            '朋友圈里的点赞之交', '只有一面之缘的知己', '学校里的孤立', '竞争中的惺惺相惜',
            
            // ========== 事件 ==========
            // 意外
            '突然失业的那天', '得知自己患病的瞬间', '家里进了小偷', '捡到一个钱包',
            '目击了一场车祸', '被陌生人帮助', '意外中了小奖', '航班取消滞留机场',
            // 转折
            '收到陌生来信', '老屋即将拆迁', '被迫搬家', '宠物走丢了',
            '突然停电的夜晚', '电梯故障被困', '错过最后一班车', '偶遇多年前的老师',
            // 仪式
            '一个人的年夜饭', '缺席的毕业典礼', '没能参加的婚礼', '迟到的道歉',
            '第一次独自旅行', '整理遗物', '最后一次去老地方', '完成约定的那件事',
            
            // ========== 年代 ==========
            // 怀旧
            '九十年代的老录像厅', '千禧年的网吧', '非典时期的封闭', '汶川地震的记忆',
            '奥运会的夏天', '智能手机前的最后一年', '疫情前的世界', '封控期间的故事',
            // 时空
            '二十年后的重逢', '回到童年的梦境', '平行时空的另一个我', '假如那天做了不同选择',
            '未来发来的讯息', '穿越到父母的年代', '停留在某天的循环', '预知了结局的故事',
            
            // ========== 情绪 ==========
            // 负面
            '凌晨三点的失眠', '突如其来的崩溃', '无法言说的孤独', '压抑已久的愤怒',
            '深入骨髓的疲惫', '无人能懂的委屈', '害怕被抛弃的焦虑', '自我怀疑的漩涡',
            // 正面
            '久别重逢的惊喜', '失而复得的庆幸', '如释重负的轻松', '被理解的瞬间',
            '终于放下的释然', '小确幸的温暖', '被需要的满足', '找到同类的归属感',
            // 复杂
            '爱恨交织的纠缠', '甜蜜又苦涩的回忆', '期待又害怕的矛盾', '依赖又抗拒的纠结',
            '释怀却遗憾的复杂', '熟悉又陌生的违和', '亲近又疏离的距离', '得到却空虚的迷茫',
            
            // ========== 场景（保留精选） ==========
            '雨夜的便利店', '旧书店的气味', '草原上的孤树', '最后一班地铁',
            '24小时洗衣房', '机场到达大厅', '海边废弃的瞭望塔', '阁楼里的旧物箱',
            '地下通道的涂鸦墙', '深夜急诊室', '凌晨的早餐摊', '无人的天台',
            '停电的电梯', '雨中的电话亭', '废弃的游乐园', '冬夜的暖炉旁',
            
            // ========== 物品（保留精选） ==========
            '奶奶的老藤椅', '一把坏掉的伞', '冰箱里的过期牛奶', '未寄出的信', 
            '小时候的秘密基地', '父亲的老相机', '再也打不开的手机', '褪色的老照片',
            '自动贩卖机的灯光', '便利店的关东煮', '地铁口的烤红薯', '冬天里的糖炒栗子'
        ],
        maxSelect: 999
    },
    {
        id: 'mood',
        title: '此刻的心境',
        subtitle: '选择最贴近你现在心情的3个词',
        type: 'tags',
        options: ['温暖', '孤独', '想念', '迷茫', '期待', '平静', '焦虑', '治愈', '兴奋', '失落', '自由', '被困', '希望', '遗憾', '安心'],
        maxSelect: 3
    },
    {
        id: 'journey',
        title: '你想要的情绪旅程',
        subtitle: '看完电影后，你希望带着什么心情离开？',
        type: 'choice',
        options: [
            { value: 'warm', label: '像被拥抱过一样温暖安心' },
            { value: 'release', label: '像跑完步一样酣畅淋漓' },
            { value: 'thoughtful', label: '像听完故事一样若有所思' },
            { value: 'dreamy', label: '像做了个梦一样意犹未尽' }
        ]
    },
    {
        id: 'style',
        title: '你的电影DNA',
        subtitle: '选择你喜欢的导演/电影风格（可多选）',
        type: 'director',
        options: []
    },
    {
        id: 'protagonist',
        title: '主角的共鸣',
        subtitle: '你希望主角像你，还是像你向往成为的样子？',
        type: 'choice',
        options: [
            { value: 'mirror', label: '照镜子 - 主角和我有相似的处境' },
            { value: 'telescope', label: '望远镜 - 主角是我向往但不敢成为的样子' },
            { value: 'parallel', label: '平行线 - 主角和我完全不同，我想理解另一种人生' }
        ]
    },
    {
        id: 'duration',
        title: '时间的质地',
        subtitle: '你希望这个故事发生在什么样的时间里？',
        type: 'choice',
        options: [
            { value: '90', label: '一个午后（80-90分钟，轻盈）' },
            { value: '100', label: '一段季节（100-110分钟，沉浸）' },
            { value: '120', label: '半生浮沉（120+分钟，史诗）' }
        ]
    },
    {
        id: 'scene',
        title: '观看的场景',
        subtitle: '你想象自己在什么场景下看这部电影？',
        type: 'choice',
        options: [
            { value: 'alone', label: '周五晚上，一个人，窝在沙发里' },
            { value: 'together', label: '周日下午，和喜欢的人，阳光斜照' },
            { value: 'insomnia', label: '深夜失眠，耳机里，逃离现实' },
            { value: 'rainy', label: '雨天，窗边，配一杯热饮' }
        ]
    },
    {
        id: 'random',
        title: '随机灵感',
        subtitle: '有任何其他想加入的元素吗？一个词、一句话、一个画面都可以',
        type: 'text',
        placeholder: '例如：那把伞后来坏了...（选填）'
    }
];

// 导演数据
const directors = {
    art: [
        { id: 'wong', name: '王家卫', method: '碎片叙事、时间主题、都市孤独' },
        { id: 'lee', name: '李沧东', method: '社会寓言、日常神性、静默张力' },
        { id: 'hou', name: '侯孝贤', method: '长镜头美学、历史河流、日常神性' },
        { id: 'yang', name: '杨德昌', method: '都市疏离、知识分子、手术刀精准' },
        { id: 'koreeda', name: '是枝裕和', method: '家庭定义、失去与接受、克制留白' },
        { id: 'tarkovsky', name: '塔可夫斯基', method: '诗电影、时间雕刻、自然崇拜' },
        { id: 'wong2', name: '毕赣', method: '迷幻长镜头、记忆迷宫、贵州美学' },
        { id: 'jia', name: '贾樟柯', method: '县城叙事、时代变迁、流行音乐' },
        { id: 'zhang', name: '张律', method: '空间叙事、流动身份、中朝边境' },
        { id: 'hong', name: '洪常秀', method: '重复变奏、酒精对话、两性博弈' }
    ],
    commercial: [
        { id: 'nolan', name: '诺兰', method: '时间结构、概念先行、迷宫叙事' },
        { id: 'bong', name: '奉俊昊', method: '类型融合、阶级批判、精准控制' },
        { id: 'spielberg', name: '斯皮尔伯格', method: '童心视角、奇观建构、情感最大化' },
        { id: 'coen', name: '科恩兄弟', method: '黑色幽默、命运无常、美国神话解构' },
        { id: 'fincher', name: '大卫·芬奇', method: '信息控制、冷峻风格、心理深渊' },
        { id: 'villeneuve', name: '维伦纽瓦', method: '宏大美学、缓慢推进、生态关怀' },
        { id: 'zack', name: '扎克·施奈德', method: '慢动作美学、神话隐喻、视觉符号' },
        { id: 'wes', name: '韦斯·安德森', method: '对称构图、童话色彩、家族叙事' },
        { id: 'guillermo', name: '吉尔莫·德尔·托罗', method: '暗黑童话、怪兽美学、历史寓言' }
    ],
    genre: [
        { id: 'romance', name: '爱情片', method: '情感细腻、相遇离别、记忆重构' },
        { id: 'noir', name: '黑色电影', method: '宿命论、道德模糊、光影对比' },
        { id: 'scifi', name: '科幻', method: '概念先行、未来焦虑、技术异化' },
        { id: 'thriller', name: '悬疑', method: '信息控制、反转结构、心理压迫' },
        { id: 'indie', name: '独立电影', method: '低成本、作者性、边缘叙事' },
        { id: 'doc', name: '纪录风格', method: '真实质感、观察视角、即兴叙事' }
    ]
};

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    console.log('云的故事 - 已加载');
    initTagSelection();
});

// 开始旅程
function startJourney() {
    switchPage('welcome-page', 'question-page');
    renderQuestion(0);
}

// 渲染问题
function renderQuestion(index) {
    currentQuestion = index;
    const q = questions[index];
    
    // 更新进度条
    const progress = ((index + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    // 更新问题文本
    document.getElementById('question-num').textContent = `问题 ${index + 1}/${questions.length}`;
    document.getElementById('question-title').textContent = q.title;
    document.getElementById('question-subtitle').textContent = q.subtitle;
    
    // 渲染输入控件
    const inputArea = document.getElementById('input-area');
    inputArea.innerHTML = '';
    
    switch(q.type) {
        case 'text':
            inputArea.innerHTML = `
                <textarea class="text-input" id="input-${q.id}" rows="4" 
                    placeholder="${q.placeholder}">${answers[q.id] || ''}</textarea>
            `;
            break;
        case 'tags':
            const tagsHtml = q.options.map(opt => `
                <span class="tag ${(answers[q.id] || []).includes(opt) ? 'selected' : ''}" 
                      onclick="toggleTag('${q.id}', '${opt}', ${q.maxSelect})">${opt}</span>
            `).join('');
            inputArea.innerHTML = `<div class="tag-cloud">${tagsHtml}</div>`;
            break;
        case 'choice':
            const choicesHtml = q.options.map(opt => `
                <div class="choice-item ${answers[q.id] === opt.value ? 'selected' : ''}" 
                     onclick="selectChoice('${q.id}', '${opt.value}')">
                    ${opt.label}
                </div>
            `).join('');
            inputArea.innerHTML = `<div class="choice-list">${choicesHtml}</div>`;
            break;
        case 'director':
            // 导演选择特殊处理，跳到风格选择页
            switchPage('question-page', 'style-page');
            return;
        case 'text_with_preset':
            // 带预设选项的文本输入 - 分类展示
            const categories = {
                '人物': ['刚辞职的程序员', '失意的摄影师', '独居的老人', '单亲妈妈', '失业的中年人', '流浪的吉他手', '考研二战的学生', '异地漂泊的打工人', '退休的邮递员', '夜班便利店店员', '不婚主义的旅行博主', '刚离婚的老师', '照顾患病家人的长子', '追梦失败的演员', '回归小镇的大学生'],
                '关系': ['多年未见的父亲', '关系疏离的母女', '前任的婚礼请柬', '暧昧多年的朋友', '久别重逢的初恋', '渐行渐远的闺蜜', '曾经绝交的朋友', '借钱不还的兄弟', '被领养的孩子寻找生母', '重组家庭的尴尬', '相差十岁的恋人', '一方即将出国', '朋友圈里的点赞之交', '只有一面之缘的知己'],
                '事件': ['突然失业的那天', '得知自己患病的瞬间', '收到陌生来信', '老屋即将拆迁', '一个人的年夜饭', '缺席的毕业典礼', '没能参加的婚礼', '第一次独自旅行', '整理遗物', '捡到一个钱包', '目击了一场车祸', '意外中了小奖', '宠物走丢了', '被迫搬家', '迟到的那句道歉'],
                '年代': ['九十年代的老录像厅', '千禧年的网吧', '非典时期的封闭', '汶川地震的记忆', '奥运会的夏天', '疫情前的世界', '二十年后的重逢', '回到童年的梦境', '平行时空的另一个我', '穿越到父母的年代', '停留在某天的循环'],
                '情绪': ['凌晨三点的失眠', '突如其来的崩溃', '无法言说的孤独', '久别重逢的惊喜', '失而复得的庆幸', '终于放下的释然', '爱恨交织的纠缠', '期待又害怕的矛盾', '释怀却遗憾的复杂', '熟悉又陌生的违和'],
                '场景': ['雨夜的便利店', '旧书店的气味', '草原上的孤树', '最后一班地铁', '24小时洗衣房', '机场到达大厅', '海边废弃的瞭望塔', '阁楼里的旧物箱', '地下通道的涂鸦墙', '深夜急诊室', '凌晨的早餐摊', '无人的天台', '停电的电梯', '雨中的电话亭', '废弃的游乐园'],
                '物品': ['奶奶的老藤椅', '一把坏掉的伞', '冰箱里的过期牛奶', '未寄出的信', '父亲的老相机', '再也打不开的手机', '褪色的老照片', '自动贩卖机的灯光', '便利店的关东煮', '地铁口的烤红薯', '冬天里的糖炒栗子']
            };
            
            let presetsHtml = '';
            for (const [catName, catItems] of Object.entries(categories)) {
                const catTags = catItems.map(p => 
                    `<span class="preset-tag" onclick="fillPreset('${q.id}', '${p}')">${p}</span>`
                ).join('');
                presetsHtml += `
                    <div class="preset-category">
                        <span class="preset-cat-name">${catName}</span>
                        <div class="preset-tags">${catTags}</div>
                    </div>
                `;
            }
            
            inputArea.innerHTML = `
                <div class="preset-cloud">
                    <p class="preset-label">💡 点选灵感（可多选组合）：</p>
                    <div class="preset-categories">${presetsHtml}</div>
                </div>
                <textarea class="text-input" id="input-${q.id}" rows="3" 
                    placeholder="点击上方灵感自由组合，或自己发挥...（选填）">${answers[q.id] || ''}</textarea>
            `;
            break;
    }
    
    // 更新导航按钮
    document.getElementById('btn-prev').style.visibility = index === 0 ? 'hidden' : 'visible';
    document.getElementById('btn-next').textContent = index === questions.length - 1 ? '完成 →' : '下一题 →';
}

// 标签选择
function toggleTag(questionId, tag, maxSelect) {
    if (!answers[questionId]) answers[questionId] = [];
    const idx = answers[questionId].indexOf(tag);
    
    if (idx > -1) {
        answers[questionId].splice(idx, 1);
    } else {
        if (answers[questionId].length < maxSelect) {
            answers[questionId].push(tag);
        } else {
            alert(`最多选择${maxSelect}个`);
            return;
        }
    }
    renderQuestion(currentQuestion);
}

// 单选
function selectChoice(questionId, value) {
    answers[questionId] = value;
    renderQuestion(currentQuestion);
    // 自动下一题
    setTimeout(() => nextQuestion(), 300);
}

// 上一题
function prevQuestion() {
    saveCurrentAnswer();
    if (currentQuestion > 0) {
        renderQuestion(currentQuestion - 1);
    }
}

// 验证当前问题
function validateCurrentQuestion() {
    const q = questions[currentQuestion];
    if (q.type === 'text') {
        const value = answers[q.id];
        // 所有文本问题都改为可选，包括第一个问题
        // 如果没填，会在生成时使用默认内容
    } else if (q.type === 'tags') {
        const value = answers[q.id];
        if (!value || value.length === 0) {
            alert(`请至少选择1个${q.title}`);
            return false;
        }
    } else if (q.type === 'choice') {
        const value = answers[q.id];
        if (!value) {
            alert(`请选择一个选项`);
            return false;
        }
    }
    return true;
}

// 下一题
function nextQuestion() {
    saveCurrentAnswer();
    
    // 验证当前问题
    if (!validateCurrentQuestion()) {
        return;
    }
    
    if (currentQuestion < questions.length - 1) {
        if (questions[currentQuestion + 1].type === 'director') {
            switchPage('question-page', 'style-page');
        } else {
            renderQuestion(currentQuestion + 1);
        }
    } else {
        // 最后一题，去确认页
        showConfirmPage();
    }
}

// 保存当前答案
function saveCurrentAnswer() {
    const q = questions[currentQuestion];
    if (q.type === 'text') {
        const input = document.getElementById(`input-${q.id}`);
        if (input) answers[q.id] = input.value;
    }
}

// 初始化标签选择
function initTagSelection() {
    // 文艺片标签
    const artContainer = document.getElementById('art-tags');
    if (artContainer) {
        artContainer.innerHTML = directors.art.map(d => 
            `<span class="tag" data-director="${d.id}" onclick="toggleDirector('${d.id}')">${d.name}</span>`
        ).join('');
    }
    
    // 商业片标签
    const commercialContainer = document.getElementById('commercial-tags');
    if (commercialContainer) {
        commercialContainer.innerHTML = directors.commercial.map(d => 
            `<span class="tag" data-director="${d.id}" onclick="toggleDirector('${d.id}')">${d.name}</span>`
        ).join('');
    }
    
    // 类型片标签
    const genreContainer = document.getElementById('genre-tags');
    if (genreContainer) {
        genreContainer.innerHTML = directors.genre.map(d => 
            `<span class="tag" data-director="${d.id}" onclick="toggleDirector('${d.id}')">${d.name}</span>`
        ).join('');
    }
}

// 添加自定义导演
let customDirectors = [];
function addCustomDirector() {
    const input = document.getElementById('custom-director');
    const name = input.value.trim();
    
    if (!name) {
        alert('请输入导演或电影名称');
        return;
    }
    
    // 生成唯一ID
    const id = 'custom_' + Date.now();
    customDirectors.push({ id, name, method: '用户自定义风格' });
    
    // 添加到已选择
    selectedDirectors.push(id);
    
    // 创建新标签显示
    const customContainer = document.getElementById('art-tags');
    const newTag = document.createElement('span');
    newTag.className = 'tag selected';
    newTag.dataset.director = id;
    newTag.textContent = name;
    newTag.onclick = () => toggleDirector(id);
    customContainer.appendChild(newTag);
    
    // 清空输入
    input.value = '';
    
    // 更新显示
    updateSelectedDisplay();
}

// 灵感多选状态
let selectedPresets = [];

// 填入预设值（支持多选组合）
function fillPreset(questionId, value) {
    const idx = selectedPresets.indexOf(value);
    
    if (idx > -1) {
        // 取消选择
        selectedPresets.splice(idx, 1);
    } else {
        // 添加选择
        selectedPresets.push(value);
    }
    
    // 更新UI选中状态
    document.querySelectorAll('.preset-tag').forEach(el => {
        el.classList.toggle('selected', selectedPresets.includes(el.textContent));
    });
    
    // 组合成文本
    const combinedText = selectedPresets.join('，');
    answers[questionId] = combinedText;
    
    const input = document.getElementById(`input-${questionId}`);
    if (input) {
        input.value = combinedText;
        // 添加视觉反馈
        input.style.borderColor = 'var(--accent)';
        setTimeout(() => {
            input.style.borderColor = '';
        }, 300);
    }
}

// 显示临时提示
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// 切换导演选择
function toggleDirector(id) {
    const idx = selectedDirectors.indexOf(id);
    if (idx > -1) {
        selectedDirectors.splice(idx, 1);
    } else {
        selectedDirectors.push(id);
    }
    
    // 更新UI
    document.querySelectorAll(`[data-director="${id}"]`).forEach(el => {
        el.classList.toggle('selected', idx === -1);
    });
    
    // 更新已选择显示
    updateSelectedDisplay();
}

// 更新已选择的显示
function updateSelectedDisplay() {
    const allDirectors = [...directors.art, ...directors.commercial, ...directors.genre, ...customDirectors];
    const names = selectedDirectors.map(id => {
        const d = allDirectors.find(x => x.id === id);
        return d ? d.name : id;
    });
    
    const displayEl = document.getElementById('selected-names');
    if (displayEl) {
        displayEl.textContent = names.length > 0 ? names.join('、') : '无';
    }
}

// 确认风格
function confirmStyle() {
    if (selectedDirectors.length === 0) {
        alert('请至少选择一个风格，或点击"智能推荐"');
        return;
    }
    answers['director'] = selectedDirectors;
    showConfirmPage();
}

// 自动推荐 - 基于用户的回答智能推荐
function autoRecommend() {
    // 清空当前选择
    selectedDirectors = [];
    
    // 根据心境推荐
    const mood = answers['mood'] || [];
    const journey = answers['journey'] || '';
    const protagonist = answers['protagonist'] || '';
    const inspiration = answers['inspiration'] || '';
    
    let recommendations = [];
    let reason = '';
    
    // 分析心境
    if (mood.includes('孤独') || mood.includes('迷茫') || mood.includes('遗憾')) {
        recommendations.push('wong'); // 王家卫
        recommendations.push(['lee', 'jia', 'tarkovsky'][Math.floor(Math.random() * 3)]);
        reason = '你的情绪适合碎片叙事和诗意表达';
    } else if (mood.includes('期待') || mood.includes('兴奋') || mood.includes('自由')) {
        recommendations.push(['nolan', 'spielberg', 'villeneuve'][Math.floor(Math.random() * 3)]);
        recommendations.push('scifi');
        reason = '你的状态适合宏大叙事和类型片';
    } else if (mood.includes('温暖') || mood.includes('治愈') || mood.includes('安心')) {
        recommendations.push('koreeda'); // 是枝裕和
        recommendations.push(['hou', 'wes'][Math.floor(Math.random() * 2)]);
        reason = '你想要的是家庭温情和日常生活';
    } else if (mood.includes('焦虑') || mood.includes('被困')) {
        recommendations.push(['bong', 'fincher', 'noir'][Math.floor(Math.random() * 3)]);
        reason = '焦虑感适合类型化的紧张叙事';
    } else {
        // 默认推荐
        recommendations.push(['koreeda', 'wong2', 'hong'][Math.floor(Math.random() * 3)]);
        reason = '为你推荐了独特的作者电影';
    }
    
    // 根据观看场景微调
    if (answers['scene'] === 'alone') {
        recommendations.push(['lee', 'yang'][Math.floor(Math.random() * 2)]);
    } else if (answers['scene'] === 'together') {
        recommendations.push(['wes', 'romance'][Math.floor(Math.random() * 2)]);
    }
    
    // 去重
    selectedDirectors = [...new Set(recommendations)];
    
    // 更新UI
    document.querySelectorAll('.tag').forEach(el => {
        el.classList.remove('selected');
        if (selectedDirectors.includes(el.dataset.director)) {
            el.classList.add('selected');
        }
    });
    
    updateSelectedDisplay();
    
    // 显示推荐理由
    const confirmBtn = document.querySelector('.btn-primary');
    const originalText = confirmBtn.textContent;
    confirmBtn.textContent = `💡 ${reason}`;
    setTimeout(() => {
        confirmBtn.textContent = originalText;
    }, 3000);
}

// 填充默认值
function fillDefaults() {
    if (!answers['inspiration'] || answers['inspiration'].trim() === '') {
        answers['inspiration'] = '草原上的孤树';
    }
    if (!answers['mood'] || answers['mood'].length === 0) {
        answers['mood'] = ['孤独', '期待'];
    }
    if (!answers['journey']) {
        answers['journey'] = 'thoughtful';
    }
    if (!answers['protagonist']) {
        answers['protagonist'] = 'mirror';
    }
    if (!answers['duration']) {
        answers['duration'] = '90';
    }
    if (!answers['scene']) {
        answers['scene'] = 'alone';
    }
}

// 显示确认页
function showConfirmPage() {
    // 填充默认值
    fillDefaults();
    
    // 生成一句话故事雏形
    const logline = generateLoglinePreview();
    document.getElementById('confirm-logline').textContent = logline;
    
    // 提取心理状态
    const psychology = extractPsychology();
    const psychList = document.getElementById('confirm-psychology');
    psychList.innerHTML = psychology.map(p => `<li>• ${p}</li>`).join('');
    
    // 推荐结构
    const structure = selectedDirectors.some(d => ['wong', 'lee', 'hou', 'koreeda'].includes(d)) 
        ? '三层心理空间 · 90分钟' 
        : '三幕式结构 · 100分钟';
    document.getElementById('confirm-structure').textContent = structure;
    
    switchPage('style-page', 'confirm-page');
}

// 生成一句话故事预览
function generateLoglinePreview() {
    const inspiration = answers['inspiration'] || '一位旅人';
    const protagonist = answers['protagonist'] === 'mirror' ? '一个和自己相似的人' : 
                       answers['protagonist'] === 'telescope' ? '一个向往成为的人' : '一个完全不同的人';
    
    // 分析灵感元素
    const elements = inspiration.split('，').filter(e => e.trim());
    
    if (elements.length === 0) {
        return `一位旅人，遇见${protagonist}，在${answers['duration'] || '90'}分钟里面对${answers['mood']?.[0] || '内心'}的真相`;
    }
    
    // 识别元素类型
    const characterElements = elements.filter(e => e.includes('的'));
    const eventElements = elements.filter(e => e.includes('瞬间') || e.includes('的'));
    const placeElements = elements.filter(e => e.includes('网吧') || e.includes('大厅') || e.includes('机场') || e.includes('地方'));
    
    // 构建流畅的故事
    let mainElement = elements[0];
    let event = eventElements.length > 0 ? eventElements[0] : '';
    let place = placeElements.length > 0 ? placeElements[0] : '';
    
    if (event && place) {
        return `一位${mainElement}，在${place}经历了${event}后，遇见${protagonist}，面对${answers['mood']?.[0] || '内心'}的真相`;
    } else if (event) {
        return `一位${mainElement}，经历了${event}后，遇见${protagonist}，面对${answers['mood']?.[0] || '内心'}的真相`;
    } else if (place) {
        return `一位${mainElement}，在${place}遇见${protagonist}，面对${answers['mood']?.[0] || '内心'}的真相`;
    } else {
        return `一位${mainElement}，遇见${protagonist}，面对${answers['mood']?.[0] || '内心'}的真相`;
    }
}

// 提取心理状态
function extractPsychology() {
    const mood = answers['mood'] || [];
    const psychology = [];
    
    if (mood.includes('孤独') || mood.includes('迷茫')) {
        psychology.push('观看代替生活 - 用距离保护自己');
    }
    if (mood.includes('遗憾') || mood.includes('想念')) {
        psychology.push('记忆的可编辑性 - 选择记住或遗忘');
    }
    if (mood.includes('焦虑') || mood.includes('期待')) {
        psychology.push('时间加速感 - 害怕错过的焦虑');
    }
    if (psychology.length === 0) {
        psychology.push('亲密的表演性 - 在关系中扮演角色');
    }
    
    return psychology;
}

// 生成故事
function generateStory() {
    switchPage('confirm-page', 'loading-page');
    
    // 模拟AI生成延迟
    setTimeout(() => {
        try {
            console.log('开始生成故事...', { answers, selectedDirectors });
            const story = generateStoryContent();
            console.log('故事生成成功:', story);
            displayStory(story);
            switchPage('loading-page', 'result-page');
        } catch (error) {
            console.error('生成故事失败:', error);
            alert('生成失败，请刷新页面重试。错误: ' + error.message);
        }
    }, 2000);
}

// 生成故事内容（模拟AI）
function generateStoryContent() {
    let inspiration = answers['inspiration'] || '';
    const mood = answers['mood'] || ['孤独', '期待'];
    const director = selectedDirectors[0] || 'wong';
    const duration = answers['duration'] || '90';
    const protagonist = answers['protagonist'] || 'mirror';
    const random = answers['random'] || '';
    
    // 如果没填第一个问题，给一个随机灵感
    if (!inspiration || inspiration.trim() === '') {
        const randomInspirations = [
            '雨夜的便利店', '奶奶的老藤椅', '想做但不敢做的事',
            '最后一班地铁', '旧书店的气味', '凌晨四点的便利店',
            '一把坏掉的伞', '无人接听的盲音', '冰箱里的过期牛奶'
        ];
        const randomIdx = Math.floor(Math.random() * randomInspirations.length);
        inspiration = randomInspirations[randomIdx];
    }
    
    const mainInspiration = inspiration;
    
    // 处理自定义导演的名称
    const allDirectors = [...directors.art, ...directors.commercial, ...directors.genre, ...customDirectors];
    const directorObj = allDirectors.find(d => d.id === director);
    const directorName = directorObj ? directorObj.name : '王家卫';
    
    // 根据导演选择标题风格（去掉书名号，由CSS添加装饰）
    const titles = {
        'wong': '云的理论',
        'lee': '燃烧的云',
        'hou': '时间之流',
        'yang': '都市之光',
        'koreeda': '如父如子',
        'tarkovsky': '镜中云',
        'nolan': '云的记忆',
        'bong': '雪国列车',
        'spielberg': '云的彼端',
        'coen': '老无所依的云',
        'fincher': '消失的云',
        'wong2': '路边野云',
        'jia': '山河云故人',
        'zhang': '延边的云',
        'hong': '这时对，那时错',
        'villeneuve': '降临云端',
        'zack': '云之守护',
        'wes': '云的布达佩斯',
        'guillermo': '云中之物',
        'romance': '云知道',
        'noir': '黑色云层',
        'scifi': '云端之上',
        'thriller': '云影谜踪',
        'indie': '独立云图',
        'doc': '云的真实',
        'default': '云的故事'
    };
    
    const title = titles[director] || titles['default'];
    
    // 确保 mood 有值
    const safeMood = mood.length > 0 ? mood : ['孤独', '期待'];
    const mood1 = safeMood[0] || '孤独';
    const mood2 = safeMood[1] || mood1;
    
    // 主角类型
    const protagonistType = protagonist === 'mirror' ? '普通人' : 
                           protagonist === 'telescope' ? '向往的人' : '完全不同的人';
    
    // 生成完整故事规划
    const storyPlan = generateCompleteStoryPlan({
        title,
        director,
        directorName,
        inspiration: mainInspiration,
        mood: safeMood,
        duration,
        protagonistType
    });
    
    return storyPlan;
}

// 生成高质量的剧本大纲（按照skill文档流程实现）
function generateCompleteStoryPlan(params) {
    const { title, director, directorName, inspiration, mood, duration, protagonistType } = params;
    const mood1 = mood[0] || '孤独';
    const mood2 = mood[1] || mood1;
    const setting = inspiration || '那个特别的地方';
    
    // 判断文艺/商业
    const artDirectors = ['wong', 'lee', 'hou', 'yang', 'koreeda', 'tarkovsky', 'wong2', 'jia', 'zhang', 'hong', 'indie', 'doc', 'romance'];
    const isArt = artDirectors.includes(director);
    
    // Step 1: 解析核心要素
    const coreElements = analyzeCoreElements(inspiration, mood, director, isArt);
    
    // Step 2: 构建人物网络（6人结构）
    const characterNetwork = buildCharacterNetwork(coreElements, mood, setting);
    
    // Step 3: 选择结构模型
    const structureModel = selectStructureModel(coreElements, isArt, duration);
    
    // Step 4: 注入心理社会性
    const psychology = injectPsychology(mood, setting, characterNetwork.protagonist);
    
    // Step 5: 生成一句话故事（有钩子）
    const logline = generateQualityLogline(characterNetwork, coreElements, setting, psychology);
    
    // Step 6: 生成故事梗概（符合结构模型）
    const synopsis = generateQualitySynopsis(characterNetwork, coreElements, structureModel, setting, psychology, director);
    
    // Step 7: 生成人物小传（6人完整网络）
    const characters = generateQualityCharacters(characterNetwork, psychology, setting);
    
    // Step 8: 生成标签
    const tags = generateQualityTags(director, mood, inspiration, isArt);
    
    return {
        title,
        logline,
        synopsis,
        characters,
        tags
    };
}

// Step 1: 解析核心要素
function analyzeCoreElements(inspiration, mood, director, isArt) {
    // 提取核心主题
    let coreTheme = '';
    if (inspiration.includes('孤独') || inspiration.includes('迷茫')) {
        coreTheme = '存在与虚无';
    } else if (inspiration.includes('回忆') || inspiration.includes('过去')) {
        coreTheme = '身份与记忆';
    } else if (inspiration.includes('关系') || inspiration.includes('爱情') || inspiration.includes('友情')) {
        coreTheme = '亲密与孤独';
    } else if (inspiration.includes('等待') || inspiration.includes('时间')) {
        coreTheme = '时间与等待';
    } else {
        coreTheme = '存在与虚无';
    }
    
    // 提取情绪基调
    const emotionalTone = mood.join('、');
    
    // 提取风格倾向
    const styleApproach = isArt ? '文艺片' : '商业片';
    
    return {
        coreTheme,
        emotionalTone,
        styleApproach,
        inspiration
    };
}

// Step 2: 构建人物网络（6人结构）
function buildCharacterNetwork(coreElements, mood, setting) {
    // 生成主角
    const protagonist = generateQualityProtagonist(mood, setting, coreElements.inspiration);
    
    // 生成镜像人物
    const mirrorCharacter = generateMirrorCharacter(protagonist, mood, setting);
    
    // 生成观察者/catalyst
    const observer = generateObserverCharacter(mood, setting);
    
    // 生成长者/时间化身
    const elder = generateElderCharacter(mood, setting);
    
    // 生成外部关联者
    const external = generateExternalCharacter(protagonist, mood, setting);
    
    // 生成新一代/未来
    const future = generateFutureCharacter(mood, setting);
    
    return {
        protagonist,
        mirrorCharacter,
        observer,
        elder,
        external,
        future
    };
}

// 生成镜像人物
function generateMirrorCharacter(protagonist, mood, setting) {
    const mirrors = [
        {
            name: '林夏',
            age: protagonist.age + (Math.random() > 0.5 ? 3 : -3),
            job: protagonist.job === '便利店夜班店员' ? '调酒师' : '便利店夜班店员',
            relation: '平行世界的另一个自己',
            trait: '做出了与主角相反的选择',
            function: '让主角看到另一种可能性',
            secret: '其实羡慕主角的生活'
        },
        {
            name: '程远',
            age: protagonist.age,
            job: '自由职业者',
            relation: '曾经的同学',
            trait: '活成了主角理想中的样子',
            function: '挑战主角的价值观',
            secret: '也有不为人知的烦恼'
        }
    ];
    return mirrors[Math.floor(Math.random() * mirrors.length)];
}

// 生成观察者/catalyst
function generateObserverCharacter(mood, setting) {
    const observers = [
        {
            name: '小满',
            age: 22,
            job: '咖啡馆店员',
            relation: '旁观者',
            trait: '看似天真，实则通透',
            function: '点破主角的自我欺骗',
            secret: '一直在观察周围的人'
        },
        {
            name: '阿婆',
            age: 70,
            job: '花店老板',
            relation: '街角的老人',
            trait: '历经沧桑，看透人心',
            function: '用故事启发主角',
            secret: '曾经也有类似的经历'
        }
    ];
    return observers[Math.floor(Math.random() * observers.length)];
}

// 生成长者/时间化身
function generateElderCharacter(mood, setting) {
    const elders = [
        {
            name: '老周',
            age: 65,
            job: '守林人/书店老板',
            relation: '时间的见证者',
            trait: '从容淡定，看透生死',
            function: '提供人生智慧',
            secret: '曾是主角父母的朋友'
        },
        {
            name: '奶奶',
            age: 80,
            job: '退休教师',
            relation: '家族长辈',
            trait: '记忆清晰，洞察人心',
            function: '连接过去与现在',
            secret: '藏着家族的秘密'
        }
    ];
    return elders[Math.floor(Math.random() * elders.length)];
}

// 生成外部关联者
function generateExternalCharacter(protagonist, mood, setting) {
    const externals = [
        {
            name: '陈父',
            age: 60,
            job: '退休工人',
            relation: '主角的父亲',
            trait: '传统保守，不善表达',
            function: '代表外部压力',
            secret: '一直为主角骄傲'
        },
        {
            name: '小棠',
            age: 25,
            job: '同事',
            relation: '工作伙伴',
            trait: '热情开朗，积极向上',
            function: '对比主角的状态',
            secret: '也在隐藏自己的烦恼'
        }
    ];
    return externals[Math.floor(Math.random() * externals.length)];
}

// 生成新一代/未来
function generateFutureCharacter(mood, setting) {
    const futures = [
        {
            name: '小宇',
            age: 15,
            job: '学生',
            relation: '邻居的孩子',
            trait: '好奇心强，敢想敢做',
            function: '代表希望与未来',
            secret: '偷偷崇拜主角'
        },
        {
            name: '朵朵',
            age: 8,
            job: '小学生',
            relation: '亲戚的孩子',
            trait: '天真无邪，直言不讳',
            function: '用童言童语点醒主角',
            secret: '比大人看得更清楚'
        }
    ];
    return futures[Math.floor(Math.random() * futures.length)];
}

// Step 3: 选择结构模型
function selectStructureModel(coreElements, isArt, duration) {
    if (isArt) {
        // 文艺片：三层心理空间
        return {
            name: '三层心理空间',
            acts: [
                { name: '第一层', description: '建立日常、观看的舒适区', duration: Math.floor(duration * 0.4) },
                { name: '第二层', description: '被迫参与、真相逼近', duration: Math.floor(duration * 0.3) },
                { name: '第三层', description: '放下防御、选择真实', duration: Math.floor(duration * 0.3) }
            ]
        };
    } else {
        // 商业片：英雄之旅
        return {
            name: '英雄之旅',
            acts: [
                { name: '平凡世界', description: '主角的日常生活', duration: Math.floor(duration * 0.25) },
                { name: '冒险召唤', description: '催化剂事件', duration: Math.floor(duration * 0.15) },
                { name: '考验与磨难', description: '面对挑战', duration: Math.floor(duration * 0.3) },
                { name: '重生与归来', description: '蜕变与回归', duration: Math.floor(duration * 0.3) }
            ]
        };
    }
}

// Step 4: 注入心理社会性
function injectPsychology(mood, setting, protagonist) {
    const psychology = [];
    
    if (mood.includes('孤独') || mood.includes('迷茫')) {
        psychology.push('观看代替生活 - 用距离保护自己，却在孤独中渴望被看见');
    }
    if (mood.includes('想念') || mood.includes('遗憾')) {
        psychology.push('记忆的可编辑性 - 选择记住或遗忘，塑造自己的身份');
    }
    if (mood.includes('焦虑') || mood.includes('期待')) {
        psychology.push('时间加速感 - 害怕错过，陷入选择的焦虑');
    }
    if (mood.includes('自由') || mood.includes('被困')) {
        psychology.push('亲密的表演性 - 在关系中扮演角色，害怕暴露真实自我');
    }
    
    if (psychology.length === 0) {
        psychology.push('存在与虚无 - 在平凡中寻找意义');
    }
    
    return psychology;
}

// Step 5: 生成高质量一句话故事
function generateQualityLogline(characterNetwork, coreElements, setting, psychology) {
    const { protagonist, mirrorCharacter } = characterNetwork;
    const psych = psychology[0] || '存在与虚无';
    
    // 分析灵感元素，智能选择核心要素
    const inspiration = coreElements.inspiration;
    const elements = inspiration.split('，').filter(e => e.trim());
    
    // 智能选择最核心的元素
    let mainCharacter = protagonist.name || '他';
    let mainJob = protagonist.job || '年轻人';
    let keyEvent = '某个重要时刻';
    let keyPlace = '某个特别的地方';
    
    // 优先选择事件类元素（排除与职业重复的元素）
    const eventElements = elements.filter(e => 
        (e.includes('瞬间') || e.includes('崩溃') || e.includes('患病') || e.includes('辞职') || e.includes('离婚')) && 
        !e.includes(mainJob)
    );
    if (eventElements.length > 0) {
        keyEvent = eventElements[0];
    }
    
    // 优先选择地点类元素
    const placeElements = elements.filter(e => e.includes('网吧') || e.includes('大厅') || e.includes('机场') || e.includes('便利店') || e.includes('地方') || e.includes('草原') || e.includes('树'));
    if (placeElements.length > 0) {
        keyPlace = placeElements[0];
    }
    
    // 优先选择人物类元素（如果有的话，排除与职业重复的元素）
    const characterElements = elements.filter(e => 
        (e.includes('程序员') || e.includes('母女') || e.includes('老人') || e.includes('吉他手') || e.includes('老师')) && 
        !e.includes(mainJob)
    );
    if (characterElements.length > 0 && !mainJob.includes('程序员') && !mainJob.includes('店员') && !mainJob.includes('老师')) {
        mainJob = characterElements[0];
    }
    
    // 生成自然流畅的一句话故事
    const loglines = [
        `${mainCharacter}是一位${mainJob}，经历了${keyEvent}后，在${keyPlace}遇见了${mirrorCharacter.name}——一个${mirrorCharacter.trait}的人，这让他/她不得不面对${psych.split(' - ')[0]}的真相。`,
        `在${keyPlace}，${mainJob}${mainCharacter}因为${keyEvent}而陷入${psych.split(' - ')[0]}，直到遇见了${mirrorCharacter.name}，这个${mirrorCharacter.trait}的人让他/她重新审视自己的生活。`,
        `${mainCharacter}原本是一位${mainJob}，直到${keyEvent}的发生，在${keyPlace}遇见了${mirrorCharacter.name}，这成为了他/她面对${psych.split(' - ')[0]}的契机。`
    ];
    
    // 选择一个并确保通顺
    let logline = loglines[Math.floor(Math.random() * loglines.length)];
    
    // 清理重复内容
    logline = logline.replace(new RegExp('(' + mainJob + ')\s+\1', 'g'), '$1');
    
    return logline;
}

// Step 6: 生成高质量故事梗概
function generateQualitySynopsis(characterNetwork, coreElements, structureModel, setting, psychology, director) {
    const { protagonist, mirrorCharacter, observer, elder, external, future } = characterNetwork;
    
    // 分析灵感元素，智能选择核心要素并构建故事流程
    const inspiration = coreElements.inspiration;
    const elements = inspiration.split('，').filter(e => e.trim());
    
    // 智能选择和分类元素
    const eventElements = elements.filter(e => e.includes('瞬间') || e.includes('崩溃') || e.includes('患病') || e.includes('辞职') || e.includes('拆迁') || e.includes('梦境'));
    const placeElements = elements.filter(e => e.includes('网吧') || e.includes('大厅') || e.includes('机场') || e.includes('便利店') || e.includes('草原') || e.includes('游乐园') || e.includes('通道') || e.includes('树'));
    const relationshipElements = elements.filter(e => e.includes('母女') || e.includes('父子') || e.includes('朋友') || e.includes('恋人') || e.includes('知己') || e.includes('老人') || e.includes('博主'));
    const emotionElements = elements.filter(e => e.includes('孤独') || e.includes('迷茫') || e.includes('崩溃') || e.includes('遗憾'));
    const objectElements = elements.filter(e => e.includes('信') || e.includes('手机') || e.includes('糖炒栗子') || e.includes('照片'));
    
    // 选择核心元素
    const keyEvent = eventElements[0] || '某个重要的转折点';
    const keyPlace = placeElements[0] || '24小时便利店';
    const keyRelationship = relationshipElements[0] || '曾经绝交的朋友';
    const keyEmotion = emotionElements[0] || '内心的迷茫';
    const keyObject = objectElements[0] || '一件特别的物品';
    
    // 生成多个不同的场景地点，增加场景变化
    const scenes = {
        main: keyPlace,
        secondary: placeElements.length > 1 ? placeElements[1] : '街角的公园',
        intimate: '深夜的咖啡馆',
        final: '飘着雪花的街头'
    };
    
    // 确保地点描述正确，避免使用职业作为地点
    function fixLocation(location) {
        if (location.includes('店员') || location.includes('程序员') || location.includes('老师')) {
            return '24小时便利店';
        }
        return location;
    }
    
    // 修复所有场景地点
    for (const key in scenes) {
        scenes[key] = fixLocation(scenes[key]);
    }
    
    // 根据导演风格调整叙事方式
    let styleElements = '';
    
    switch(director) {
        case 'wong': // 王家卫
            styleElements = '镜头在霓虹灯下缓慢移动，${protagonist.name}的脸在光影中忽明忽暗，像王家卫电影里的经典画面。';
            break;
        case 'nolan': // 诺兰
            styleElements = '画面切换到${keyEvent}的那一刻，时间仿佛折叠，过去与现在交织在一起。';
            break;
        case 'koreeda': // 是枝裕和
            styleElements = '日常细节被温柔地捕捉，${keyObject}的特写镜头充满生活质感。';
            break;
        case 'bong': // 奉俊昊
            styleElements = '空间对比强烈，上层与下层的阶级差异在画面中清晰可见。';
            break;
        default:
            styleElements = '镜头捕捉着${protagonist.name}的细微表情，真实而自然。';
    }
    
    // 生成具体的场景和细节
    const specificScenes = {
        opening: `${protagonist.name}每天在${scenes.main}工作，用${protagonist.flaw}的方式保护自己，仿佛在观看别人的生活，而不是自己的。${styleElements.replace('${protagonist.name}', protagonist.name).replace('${keyEvent}', keyEvent).replace('${keyObject}', keyObject)}`,
        catalyst: `那天，${protagonist.name}在${scenes.main}整理货架时，发现了${keyObject}，这个物品像一把钥匙，打开了${keyEvent}的记忆。`,
        meeting: `就在这时，${mirrorCharacter.name}走进了便利店——一个${mirrorCharacter.trait}的人，似乎能看穿${protagonist.name}所有的伪装。`,
        conflict: `两人在${scenes.secondary}的长椅上交谈，对话像一把利剑，刺穿了${protagonist.name}精心构建的防御，让他/她不得不面对${protagonist.secret}的真相。`,
        insight: `几天后，${observer.name}在${scenes.intimate}对${protagonist.name}说了一句话："你不是在生活，而是在表演生活。"这句话像一道闪电，照亮了内心的黑暗。`,
        wisdom: `周末，${protagonist.name}去拜访${elder.name}，老人的智慧让他/她明白，真正的勇敢不是逃避，而是面对真实的自己。`,
        decision: `在一个飘着雪花的夜晚，${protagonist.name}站在${scenes.final}，握着${keyObject}，做出了改变一生的决定。`,
        resolution: `故事的最后，${protagonist.name}再次来到${scenes.main}，但这次不再是旁观者，而是生活的参与者。`
    };
    
    // 构建有深度的故事梗概
    const synopsis = `
${specificScenes.opening}

${specificScenes.catalyst}${specificScenes.meeting}

${specificScenes.conflict}${mirrorCharacter.name}的存在像一面镜子，让${protagonist.name}看到了自己的伪装和恐惧。

${specificScenes.insight}这句话让${protagonist.name}开始重新审视自己的人生——这么多年的坚持，究竟是为了梦想，还是为了别人的期待？

${specificScenes.wisdom}他/她开始反思：${protagonist.want}真的是自己想要的吗？还是只是一种逃避${keyEmotion}的方式？

${specificScenes.decision}不再${protagonist.want}，而是接受${protagonist.need}。这个决定不是放弃，而是重生。

${specificScenes.resolution}${keyRelationship ? `与${keyRelationship}的关系也有了新的开始，` : ''}生活依然充满挑战，但${protagonist.name}已经学会了不表演地活着。

三年后，${protagonist.name}在${scenes.main}附近开了一家小店，店名叫"真实"。墙上挂着一张空相框，标签上写着："这是我最珍贵的东西——真实的自己"。`;
    
    return synopsis;
}

// Step 7: 生成高质量人物小传（6人完整网络）
function generateQualityCharacters(characterNetwork, psychology, setting) {
    const { protagonist, mirrorCharacter, observer, elder, external, future } = characterNetwork;
    
    return `【${protagonist.name}】${protagonist.age}岁，${protagonist.job}
表面：${psychology[0].split(' - ')[0]}但平静，用${protagonist.flaw}来保护自己
秘密：${protagonist.secret}
渴望：${protagonist.want}
需要：${protagonist.need}
弧光：从逃避到面对，找到真实的自己

【${mirrorCharacter.name}】${mirrorCharacter.age}岁，${mirrorCharacter.job}
关系：${mirrorCharacter.relation}
特质：${mirrorCharacter.trait}
作用：${mirrorCharacter.function}
秘密：${mirrorCharacter.secret}

【${observer.name}】${observer.age}岁，${observer.job}
关系：${observer.relation}
特质：${observer.trait}
作用：${observer.function}
秘密：${observer.secret}

【${elder.name}】${elder.age}岁，${elder.job}
关系：${elder.relation}
特质：${elder.trait}
作用：${elder.function}
秘密：${elder.secret}

【${external.name}】${external.age}岁，${external.job}
关系：${external.relation}
特质：${external.trait}
作用：${external.function}
秘密：${external.secret}

【${future.name}】${future.age}岁，${future.job}
关系：${future.relation}
特质：${future.trait}
作用：${future.function}
秘密：${future.secret}`;
}



// 生成高质量主角（有具体缺陷和欲望）
function generateQualityProtagonist(mood, setting, inspiration) {
    const mood1 = mood[0] || '孤独';
    
    // 具体有缺陷的人物（不是标签化的）
    const protagonists = [
        {
            name: '陈默',
            age: 32,
            job: '便利店夜班店员',
            secret: '曾是知名摄影师，因一次失败放弃了梦想',
            flaw: '用"平凡可贵"来掩饰自己的懦弱，害怕再次失败',
            want: '证明自己的选择是对的',
            need: '承认自己后悔了，重新拿起相机'
        },
        {
            name: '林深',
            age: 29,
            job: '代驾司机',
            secret: '能背出这座城市的每一条街道，但找不到回家的路',
            flaw: '习惯观察别人的生活，从不敢直视自己的内心',
            want: '找到一个可以停留的地方',
            need: '停止用忙碌逃避，面对与父亲的心结'
        },
        {
            name: '方醒',
            age: 35,
            job: '失婚的中学老师',
            secret: '丈夫离开后，她一直在假装没事',
            flaw: '过度付出，以为只要对别人好就会被留下',
            want: '挽回婚姻，回到过去',
            need: '承认自己也有错，学会先爱自己'
        },
        {
            name: '苏离',
            age: 27,
            job: '考研三战的学生',
            secret: '早就不是为了梦想，只是为了不向父母认输',
            flaw: '把人生当成考试，以为有标准答案',
            want: '考上研证明给父母看',
            need: '放下执念，承认自己不适合这条路'
        },
        {
            name: '周行',
            age: 41,
            job: '即将被优化的程序员',
            secret: '女儿生病需要钱，他不敢告诉妻子自己失业了',
            flaw: '习惯了做家里的顶梁柱，不敢示弱',
            want: '找到新工作撑过这一关',
            need: '学会向家人求助，接受自己也会脆弱'
        }
    ];
    
    return protagonists[Math.floor(Math.random() * protagonists.length)];
}

// 生成对手/镜像人物（不是反派，是催化剂）
function generateAntagonist(protagonist, mood, setting) {
    const mood1 = mood[0] || '孤独';
    
    const antagonists = [
        {
            name: '小满',
            relation: '突然出现的陌生人',
            trait: '看似洒脱，其实比主角更懂规则',
            function: '点破主角的伪装，逼他/她面对真相',
            secret: '也有自己的故事，但从不主动说'
        },
        {
            name: '程雨',
            relation: '多年未见的老同学',
            trait: '活成了主角曾经想成为的样子',
            function: '让主角看到自己放弃的选择',
            secret: '其实羡慕主角的"稳定"'
        },
        {
            name: '阿福',
            relation: '偶遇的孩子/老人',
            trait: '天真或通透，能看到本质',
            function: '用一句话让主角恍然大悟',
            secret: '纯粹，没有隐藏的动机'
        },
        {
            name: '白夜',
            relation: '前任/失去联系的人',
            trait: '带着过去的记忆出现',
            function: '让主角面对未解决的遗憾',
            secret: '也不是来复合的，只是来告别的'
        }
    ];
    
    return antagonists[Math.floor(Math.random() * antagonists.length)];
}



// 生成高质量标签
function generateQualityTags(director, mood, inspiration, isArt) {
    const tags = [];
    
    // 风格
    tags.push(isArt ? '文艺' : '商业');
    
    // 类型（根据灵感智能判断）
    if (inspiration.includes('前任') || inspiration.includes('恋人') || inspiration.includes('暧昧')) {
        tags.push('爱情');
    } else if (inspiration.includes('父亲') || inspiration.includes('母亲') || inspiration.includes('家人')) {
        tags.push('家庭');
    } else if (inspiration.includes('辞职') || inspiration.includes('失业') || inspiration.includes('工作')) {
        tags.push('职场');
    } else if (inspiration.includes('死亡') || inspiration.includes('失去')) {
        tags.push('生死');
    } else {
        tags.push(isArt ? '剧情' : '类型片');
    }
    
    // 情绪基调
    const moodTags = {
        '孤独': '治愈', '迷茫': '成长', '想念': '回忆', '遗憾': '放下',
        '焦虑': '解压', '温暖': '暖心', '期待': '希望', '自由': '追寻'
    };
    mood.forEach(m => {
        if (moodTags[m]) tags.push(moodTags[m]);
    });
    
    // 反套路标签
    tags.push('反套路');
    
    // 导演风格
    const directorStyle = {
        'wong': '王家卫式', 'lee': '李沧东式', 'nolan': '诺兰式',
        'koreeda': '是枝裕和式', 'bong': '奉俊昊式'
    };
    if (directorStyle[director]) tags.push(directorStyle[director]);
    
    return [...new Set(tags)].slice(0, 5);
}

// 生成标签
function generateTags(director, mood, inspiration) {
    const tags = [];
    
    // 风格标签
    const artDirectors = ['wong', 'lee', 'hou', 'yang', 'koreeda', 'tarkovsky', 'wong2', 'jia', 'zhang', 'hong', 'indie', 'doc', 'romance'];
    if (artDirectors.includes(director)) {
        tags.push('文艺');
    } else {
        tags.push('商业');
    }
    
    // 类型标签
    if (['romance', 'wong', 'hong', 'koreeda'].includes(director)) tags.push('爱情');
    if (['noir', 'fincher', 'coen'].includes(director)) tags.push('悬疑');
    if (['scifi', 'nolan', 'villeneuve'].includes(director)) tags.push('科幻');
    if (['bong', 'lee', 'jia', 'zhang'].includes(director)) tags.push('社会');
    if (['indie', 'doc', 'wong2'].includes(director)) tags.push('独立');
    
    // 导演风格标签
    const directorNames = {
        'wong': '王家卫式', 'lee': '李沧东式', 'nolan': '诺兰式', 'koreeda': '是枝裕和式',
        'bong': '奉俊昊式', 'wes': '韦斯·安德森式', 'tarkovsky': '塔可夫斯基式'
    };
    if (directorNames[director]) tags.push(directorNames[director]);
    
    // 情感标签
    const moodMap = {
        '孤独': '治愈', '迷茫': '成长', '想念': '回忆', '遗憾': '放下',
        '焦虑': '解压', '温暖': '暖心', '期待': '希望', '自由': '追寻'
    };
    mood.forEach(m => {
        if (moodMap[m]) tags.push(moodMap[m]);
    });
    
    // 如果没有类型，默认加剧情
    if (!tags.includes('爱情') && !tags.includes('悬疑') && !tags.includes('科幻')) {
        tags.push('剧情');
    }
    
    // 去重并限制数量
    return [...new Set(tags)].slice(0, 6);
}

// 6个人物角色设定
const characterRoles = [
    {
        role: '主角',
        type: '故事的中心',
        desc: '一个普通人，有着和大家一样的烦恼'
    },
    {
        role: '遇见的人',
        type: '改变一切的人',
        desc: '偶然闯入主角生活的人，带着秘密或故事'
    },
    {
        role: '老朋友',
        type: '知根知底的人',
        desc: '认识主角很久，比主角自己还了解他'
    },
    {
        role: '反对者',
        type: '说真话的人',
        desc: '不认同主角的选择，但出发点是好的'
    },
    {
        role: '旁观者',
        type: '看透一切的人',
        desc: '不插手，但什么都看在眼里'
    },
    {
        role: '过去的影子',
        type: '回忆里的人',
        desc: '代表主角放不下的人或事'
    }
];

// 生成6个人物
function generateCharacters(mood, inspiration) {
    const safeMood = mood.length > 0 ? mood : ['孤独', '期待'];
    const mood1 = safeMood[0] || '孤独';
    const mood2 = safeMood[1] || mood1;
    
    const names = ['林深', '苏离', '小满', '方醒', '程雨', '阿福', '周行', '宋真', '四喜', '唐念', '吴声', '白夜'];
    const shuffledNames = names.sort(() => 0.5 - Math.random()).slice(0, 6);
    
    const occupations = [
        '便利店夜班店员', '失意的摄影师', '流浪的吉他手', '退休的邮递员', 
        '失婚的糕点师', '迷茫的程序员', '独居的花艺师', '失业的编剧'
    ];
    const shuffledJobs = occupations.sort(() => 0.5 - Math.random()).slice(0, 6);
    
    const ages = [26, 29, 32, 35, 41, 58];
    
    // 根据心情生成人物描述
    const moodStories = {
        '孤独': ['总是一个人吃饭', '习惯对着猫说话', '手机里只有工作群', '周末从不出门'],
        '迷茫': ['最近刚辞职', '不知道自己想要什么', '每天都在刷招聘网站', '存款快见底了'],
        '想念': ['刚和前任分手', '老家有回不去的牵挂', '相册翻到了底', '常常梦见过去'],
        '期待': ['即将去新城市', '明天要去面试', '等一个重要的电话', '准备开始新生活'],
        '焦虑': ['失眠越来越严重', '总担心被裁员', '体检报告不敢看', '房租又要涨了'],
        '平静': ['养了三盆植物', '每天按时下班', '喜欢去同一家店', '生活简单规律'],
        '温暖': ['会给流浪猫喂食', '记得所有人的生日', '包里常备糖果', '陌生人也会微笑'],
        '遗憾': ['有些话没说出口', '曾经有机会却没抓住', '和最好的朋友断了联系', '错过了那场演出'],
        '自由': ['刚结束一段感情', '辞掉了稳定工作', '一个人去了很多地方', '不想被任何人束缚'],
        '被困': ['照顾生病的家人', '房贷压在身上', '工作不能辞职', '想走却走不了'],
        '希望': ['相信会变好的', '还在坚持写作', '准备重新开始', '遇到了转机'],
        '失落': ['项目失败了', '被信任的人背叛', '努力没有结果', '觉得自己很没用'],
        '安心': ['有一份稳定工作', '家人都很健康', '没有什么大愿望', '觉得这样就挺好']
    };
    
    const characters = [];
    
    for (let i = 0; i < 6; i++) {
        const roleInfo = characterRoles[i];
        const name = shuffledNames[i];
        const job = shuffledJobs[i];
        const age = ages[i];
        const moodDesc = moodStories[mood1] ? moodStories[mood1][i % 4] : '过着普通的生活';
        
        // 生成这个人物的小传
        let story = '';
        if (i === 0) {
            story = `${name}今年${age}岁，在${inspiration.slice(0, 10)}附近工作。${moodDesc}，这是他的故事。`;
        } else if (i === 1) {
            story = `${name}是${job}，和主角在${inspiration.slice(0, 8)}相遇。TA的出现打破了主角的平静。`;
        } else if (i === 2) {
            story = `${name}是主角认识最久的朋友，${age}岁。知道主角所有的过去，也是最直接指出问题的人。`;
        } else if (i === 3) {
            story = `${name}，${age}岁，${job}。TA不认同主角的选择，两个人经常争执，但其实最关心主角。`;
        } else if (i === 4) {
            story = `${name}是${job}，${age}岁。总是在一旁看着，什么都懂但什么都不说，偶尔一句话点到要害。`;
        } else {
            story = `${name}代表主角的过去，${age}岁。可能是前任、家人，或者某个再也见不到的人。`;
        }
        
        characters.push({
            name,
            age,
            job,
            role: roleInfo.role,
            type: roleInfo.type,
            desc: roleInfo.desc,
            story
        });
    }
    
    return characters;
}

// 生成一句话故事 - 使用故事内部时间，不是电影时长
function generateLogline(inspiration, mood, protagonistType) {
    const safeMood = mood.length > 0 ? mood : ['孤独', '期待'];
    const moodStr = safeMood.join('、');
    const mood1 = safeMood[0] || '孤独';
    const mood2 = safeMood[1] || mood1;
    
    const settings = {
        '草原': '在辽阔的草原上',
        '便利店': '在雨夜的便利店里',
        '树': '在一棵孤独的树下',
        '雨': '在连绵的雨季中',
        '云': '在云流动的地方',
        '地铁': '在最后一班地铁上',
        '书店': '在旧书店的角落',
        '伞': '在一把坏掉的伞下',
        '冰箱': '在冰箱 light 亮起的瞬间',
        '藤椅': '在奶奶的老藤椅旁',
        '凌晨': '在那个凌晨',
        '旧书': '在旧书店的霉味里',
        '地铁': '在末班地铁的车厢里',
        '藤椅': '在摇摇晃晃的老藤椅上'
    };
    
    // 提取关键词
    let setting = inspiration.slice(0, 12);
    for (let key in settings) {
        if (inspiration.includes(key)) {
            setting = settings[key];
        }
    }
    
    // 故事内部时间（不是电影时长）
    const storyTimes = [
        '那个夏天', '一个雨夜', '七天', '一夜', '一个季节', 
        '那段日子', '一瞬间', '一年', '那个冬天', '三月'
    ];
    const storyTime = storyTimes[Math.floor(Math.random() * storyTimes.length)];
    
    const occupations = ['守林人', '摄影师', '图书管理员', '夜班店员', '退役乐手', '代驾司机', '民宿老板', '失业者', '自由职业者'];
    const occupation = occupations[Math.floor(Math.random() * occupations.length)];
    
    // 根据 skill 示例格式：主角+目标+阻碍/转折
    const loglines = [
        // 格式：主角（状态）+ 事件 + 转折/目标
        `${setting}，一位${mood1}的${occupation}遇见了改变一切的人，在${storyTime}里，他/她必须决定：继续${mood1}，还是走向未知。`,
        
        // 格式：事件 + 主角反应 + 核心冲突
        `当"${setting}"成为相遇的理由，一个${protagonistType}的人开始在${moodStr}中挣扎，直到发现真正的对手是自己。`,
        
        // 格式：意外事件 + 主角任务 + 情感内核
        `${setting}的偶然相遇，让一位${occupation}被迫面对自己的${mood1}，${storyTime}的陪伴，比${mood2}更难以承受。`,
        
        // 格式：主角缺陷 + 触发事件 + 改变契机
        `习惯了${mood1}的${occupation}，在${setting}遇见了一个能看穿自己的人，${storyTime}的故事关于如何放下防备。`,
        
        // 格式：对比 + 相遇 + 选择
        `一个活在${mood1}里的人，和一个活在${mood2}里的人，在${setting}相遇，${storyTime}后，谁都没能全身而退。`,
        
        // 格式：秘密/谜团 + 主角探寻 + 情感发现
        `${setting}里的陌生人，带着${mood1}的过去和${mood2}的期待，一位${occupation}用${storyTime}，学会了一件最重要的事。`
    ];
    
    return loglines[Math.floor(Math.random() * loglines.length)];
}

// 生成大纲 - 真正的故事内容
function generateOutline(director, duration, inspiration, mood) {
    const safeMood = mood.length > 0 ? mood : ['孤独', '期待'];
    const mood1 = safeMood[0] || '孤独';
    const mood2 = safeMood[1] || mood1;
    const setting = inspiration.slice(0, 12) || '那个特别的地方';
    
    // 文艺片导演 + 新增导演 + 类型片中的文艺类型
    const artDirectors = ['wong', 'lee', 'hou', 'yang', 'koreeda', 'tarkovsky', 'wong2', 'jia', 'zhang', 'hong', 'indie', 'doc', 'romance'];
    const isArt = artDirectors.includes(director);
    
    // 故事场景库
    const scenes = {
        meet: [
            `主角在${setting}遇见了一个陌生人。对方似乎也在逃避什么，两人之间有一种奇怪的默契——都不问彼此的来历。`,
            `${setting}里，主角注意到一个常客。今天对方 unusually 地主动搭话，问了一个让主角无法回答的问题。`,
            `一个意外让主角和陌生人被困在${setting}。起初的沉默逐渐被打破，他们发现彼此都在寻找某种东西。`,
            `主角在${setting}发现了一件遗留的物品。寻找失主的过程中，遇到了一个改变一切的人。`
        ],
        conflict: [
            `两人开始分享彼此的故事。主角发现自己${mood1}的根源，而对方展现了另一种可能的生活。${mood2}开始取代${mood1}。`,
            `一段对话让主角意识到，自己一直在用${mood1}作为借口。对方的出现像一面镜子，照出主角不愿面对的部分。`,
            `主角试图保持距离，但${setting}里的偶遇变得频繁。每一次相遇都剥开一层伪装，直到主角无法再逃避。`,
            `某个深夜，两人在${setting}长谈。主角第一次说出真实的想法，发现承认自己的${mood1}并没有想象中可怕。`
        ],
        ending: [
            `分别的时刻到来。主角没有挽留，只是目送对方离开。${setting}恢复了平静，但主角知道有些东西已经改变——${mood1}不再是全部的自己。`,
            `主角做了一个选择：不再回到以前的生活。${setting}成为了转折点，从此主角学会与自己的${mood1}共处，而不是被它定义。`,
            `故事没有明确的结局。主角和对方约定在${setting}再见，但谁也不知道是否会兑现。重要的是，主角已经开始改变。`,
            `主角独自回到${setting}，回忆起这段相遇。虽然没有结果，但${mood1}已经转化成了某种力量，推动主角走向未知。`
        ]
    };
    
    const scene1 = scenes.meet[Math.floor(Math.random() * scenes.meet.length)];
    const scene2 = scenes.conflict[Math.floor(Math.random() * scenes.conflict.length)];
    const scene3 = scenes.ending[Math.floor(Math.random() * scenes.ending.length)];
    
    if (isArt) {
        // 文艺片：三个章节，每个都有具体故事
        return `【第一章：相遇】（0-${Math.floor(duration * 0.4)}分钟）

${scene1}

主角习惯性地保持距离，用旁观者的姿态观察世界。但这一次，有些不同。

─────────────────

【第二章：靠近】（${Math.floor(duration * 0.4)}-${Math.floor(duration * 0.7)}分钟）

${scene2}

平静被打破，主角不得不从安全区走出来，真正参与其中。

─────────────────

【第三章：告别或停留】（${Math.floor(duration * 0.7)}-${duration}分钟）

${scene3}

这不是一个大团圆的结局，而是一个真实的开始。`;
    } else {
        // 商业片：起承转合
        const act1 = Math.floor(duration * 0.25);
        const act2 = Math.floor(duration * 0.5);
        const act3 = duration - act1 - act2;
        
        return `【第一幕：日常被打破】（0-${act1}分钟）

${scene1}

主角的生活在${mood1}中运转，直到这个意外的相遇。

─────────────────

【第二幕：改变发生】（${act1}-${act1 + act2}分钟）

${scene2}

中点：主角遭遇重大挫折，${mood2}达到顶峰，不得不做出选择。

低谷：主角一度想要放弃，回到${mood1}的安全壳中。

─────────────────

【第三幕：新的开始】（${act1 + act2}-${duration}分钟）

${scene3}

主角完成了蜕变，与开场形成鲜明对比。`;
    }
}

// 显示故事
function displayStory(story) {
    const titleEl = document.getElementById('result-title');
    titleEl.textContent = story.title;
    
    // 显示标签
    const tagsContainer = document.getElementById('result-tags');
    if (tagsContainer && story.tags) {
        tagsContainer.innerHTML = story.tags.map(tag => 
            `<span class="story-tag">${tag}</span>`
        ).join('');
    }
    
    // 一句话故事
    document.getElementById('result-logline').textContent = story.logline;
    
    // 故事梗概
    if (story.synopsis) {
        document.getElementById('result-synopsis').innerHTML = story.synopsis
            .replace(/\n\n/g, '<br><br>')
            .replace(/\n/g, '<br>');
    }
    
    // 人物小传
    if (story.characters) {
        document.getElementById('result-characters').innerHTML = story.characters
            .replace(/\n/g, '<br>');
    }
}

// 切换章节展开
function toggleSection(header) {
    const section = header.parentElement;
    section.classList.toggle('open');
    header.textContent = section.classList.contains('open') ? 
        '▼ ' + header.textContent.replace(/[▼▶] /, '') : 
        '▶ ' + header.textContent.replace(/[▼▶] /, '');
}

// 保存故事
function saveStory() {
    alert('保存功能需要后端支持\n当前为演示版本');
}

// 导出故事
function exportStory() {
    const content = document.getElementById('result-outline').textContent;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '剧本大纲.txt';
    a.click();
}

// 新故事
function newStory() {
    currentQuestion = 0;
    answers = {};
    selectedDirectors = [];
    selectedPresets = [];
    customDirectors = [];
    document.querySelectorAll('.tag').forEach(el => el.classList.remove('selected'));
    switchPage('result-page', 'welcome-page');
}

// 页面切换
function switchPage(fromId, toId) {
    document.getElementById(fromId).classList.remove('active');
    document.getElementById(toId).classList.add('active');
    window.scrollTo(0, 0);
}

// 添加一些CSS样式（用于动态生成的元素）
const style = document.createElement('style');
style.textContent = `
    .choice-item {
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 12px;
        padding: 16px 20px;
        margin-bottom: 12px;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    .choice-item:hover {
        background: rgba(255,255,255,0.08);
        border-color: var(--accent);
    }
    .choice-item.selected {
        background: rgba(233, 69, 96, 0.1);
        border-color: var(--accent);
        color: var(--accent);
    }
`;
document.head.appendChild(style);

// ========== 完整故事规划生成函数 ==========

// 获取导演方法论
function getDirectorMethod(director) {
    const methods = {
        'wong': '碎片叙事、时间主题、都市孤独、暧昧关系、抽帧慢门',
        'lee': '社会寓言、日常神性、静默张力、阶级议题、留白',
        'hou': '长镜头美学、历史河流、日常神性、固定机位',
        'yang': '都市疏离、知识分子、手术刀精准、冷静观察',
        'koreeda': '家庭定义、失去与接受、克制留白、温情脉脉',
        'tarkovsky': '诗电影、时间雕刻、自然崇拜、梦境逻辑',
        'nolan': '时间结构、概念先行、迷宫叙事、信息控制',
        'bong': '类型融合、阶级批判、精准控制、黑色幽默',
        'spielberg': '童心视角、奇观建构、情感最大化、类型片',
        'coen': '黑色幽默、命运无常、美国神话解构、荒诞',
        'fincher': '信息控制、冷峻风格、心理深渊、社会批判',
        'wong2': '迷幻长镜头、记忆迷宫、贵州美学、时间感',
        'jia': '县城叙事、时代变迁、流行音乐、记录风格',
        'zhang': '空间叙事、流动身份、中朝边境、诗意',
        'hong': '重复变奏、酒精对话、两性博弈、日常神性',
        'villeneuve': '宏大美学、缓慢推进、生态关怀、视觉诗',
        'zack': '慢动作美学、神话隐喻、视觉符号、史诗感',
        'wes': '对称构图、童话色彩、家族叙事、暖色调',
        'guillermo': '暗黑童话、怪兽美学、历史寓言、奇幻',
        'romance': '情感细腻、相遇离别、记忆重构、细腻',
        'noir': '宿命论、道德模糊、光影对比、悲观',
        'scifi': '概念先行、未来焦虑、技术异化、哲思',
        'thriller': '信息控制、反转结构、心理压迫、紧张',
        'indie': '低成本、作者性、边缘叙事、真实',
        'doc': '真实质感、观察视角、即兴叙事、记录'
    };
    return methods[director] || '独特叙事风格、情感共鸣、作者性表达';
}

// 获取当代议题
function getContemporaryTheme(director, mood) {
    const themes = [
        '数字时代的孤独：算法推荐让人困在信息茧房',
        '躺平与内卷：年轻人的生存焦虑和价值迷茫',
        '独居经济：一人食、一人住、一人旅行的时代',
        '代际冲突：传统家庭观念与现代个人主义的碰撞',
        '身份焦虑：社交媒体上的表演性人格与真实自我',
        '城市漂流：从县城到大都市的身份转换与文化冲击',
        'AI与情感：人工智能能否理解人类的孤独与渴望',
        '气候焦虑：环境危机下的人与自然关系重构',
        '职业危机：中年失业、行业消失、技能过时',
        '情感价值：情绪劳动、情感消费、虚拟陪伴'
    ];
    return themes[Math.floor(Math.random() * themes.length)];
}

// 生成主角（详细版）
function generateProtagonist(mood, setting) {
    const names = ['林深', '陈默', '周行', '方醒', '徐行', '白夜', '苏离', '宋真'];
    const name = names[Math.floor(Math.random() * names.length)];
    const age = 28 + Math.floor(Math.random() * 15);
    
    const jobs = {
        '孤独': '夜班便利店店员',
        '迷茫': '刚辞职的程序员',
        '想念': '异地恋的摄影师',
        '期待': '准备创业的实习生',
        '焦虑': '即将失业的中年人',
        '平静': '小镇图书馆管理员',
        '温暖': '独自抚养孩子的单亲妈妈',
        '遗憾': '错过梦想的前运动员',
        '自由': '不婚主义的旅行博主',
        '被困': '照顾患病家人的长子'
    };
    
    const mood1 = mood[0] || '孤独';
    const job = jobs[mood1] || '普通上班族';
    
    const wants = {
        '孤独': '找到能真正倾诉的人，不再独自面对一切',
        '迷茫': '找到一个确定的方向，不再原地打转',
        '想念': '再次见到想念的人，或者彻底放下',
        '期待': '实现自己的计划，证明选择是对的',
        '焦虑': '控制住生活中的一切不确定性',
        '平静': '维持现状，不被任何事情打扰',
        '温暖': '把温暖传递给更多人，找到存在的价值',
        '遗憾': '弥补过去的遗憾，或者与遗憾和解',
        '自由': '去任何地方，做任何想做的事',
        '被困': '突破当前的困境，重获自由'
    };
    
    const needs = {
        '孤独': '学会独处，接纳孤独是生命的常态',
        '迷茫': '允许自己暂时没有答案，相信过程',
        '想念': '把回忆变成力量，而不是枷锁',
        '期待': '享受当下，而不是只盯着结果',
        '焦虑': '与不完美共处，放下控制欲',
        '平静': '承认变化是生活的常态',
        '温暖': '先温暖自己，才能温暖他人',
        '遗憾': '与过去和解，向前看',
        '自由': '建立真正的归属，而不失去自我',
        '被困': '在限制中发现依然有的选择'
    };
    
    const flaws = {
        '孤独': '习惯用距离保护自己，害怕受伤所以拒绝靠近',
        '迷茫': '逃避选择，用"还没想好"拖延所有决定',
        '想念': '活在过去，把回忆美化成无法企及的理想',
        '期待': '过度乐观，忽视现实的困难和阻碍',
        '焦虑': '过度控制，试图掌握生活中的一切细节',
        '平静': '回避冲突，用"算了"压抑真实的情绪',
        '温暖': '过度付出，忽视自己的需求和感受',
        '遗憾': '自我惩罚，把过去的选择当成错误',
        '自由': '害怕承诺，用"自由"逃避亲密关系',
        '被困': '受害者心态，觉得自己别无选择'
    };
    
    const arcs = {
        '孤独': '从拒绝连接到接纳独处，学会在孤独中找到力量',
        '迷茫': '从逃避选择到拥抱不确定，相信没有标准答案',
        '想念': '从困在回忆到与过去和解，把想念变成祝福',
        '期待': '从只盯结果到享受过程，明白期待本身就是意义',
        '焦虑': '从控制一切到学会放手，与不完美和平共处',
        '平静': '从回避变化到接纳流动，在变化中找到安宁',
        '温暖': '从只暖他人到先暖自己，学会自我关怀',
        '遗憾': '从自我惩罚到接纳选择，每个选择都有代价',
        '自由': '从逃避亲密到建立归属，自由不是孤独的借口',
        '被困': '从受害者到主动选择，发现限制中的可能性'
    };
    
    return {
        name,
        age,
        job,
        want: wants[mood1] || '改变现状',
        need: needs[mood1] || '接纳自己',
        flaw: flaws[mood1] || '过于自我封闭',
        arc: arcs[mood1] || '从逃避到面对',
        external: '外表普通，但眼神里有故事',
        internal: `内心被${mood1}占据，用忙碌或沉默来掩盖`
    };
}

// 生成配角
function generateSupportingChars(mood, setting, protagonistName) {
    const names = ['苏离', '小满', '程雨', '阿福', '四喜', '唐念', '吴声', '沈默'];
    const shuffled = names.sort(() => 0.5 - Math.random()).slice(0, 3);
    const mood1 = mood[0] || '孤独';
    
    return [
        {
            name: shuffled[0],
            role: '镜像人物',
            age: 28 + Math.floor(Math.random() * 10),
            job: '自由职业者',
            function: `主角的"另一种可能"——如果当初做了不同选择，可能会成为的样子。两人的相遇让${protagonistName}看到自己逃避的部分。`,
            relation: '与主角形成对照，代表未被选择的人生'
        },
        {
            name: shuffled[1],
            role: '催化剂',
            age: 35 + Math.floor(Math.random() * 15),
            job: '过来人',
            function: '点破真相的人，用一句话或一个行动让主角不得不面对问题。',            
            relation: '不完全卷入主角的困境，但能一眼看穿本质'
        },
        {
            name: shuffled[2],
            role: '见证者',
            age: 45 + Math.floor(Math.random() * 20),
            job: '观察者',
            function: '见证主角的改变，在关键时刻给予支持或提醒。',
            relation: '保持距离但关心主角，代表旁观者的视角'
        }
    ];
}

// 生成丰富的一句话故事
function generateRichLogline(inspiration, mood, protagonist, setting) {
    const mood1 = mood[0] || '孤独';
    const storyTimes = ['那个夏天', '一个雨夜', '七天', '一夜', '一个季节', '那段日子'];
    const time = storyTimes[Math.floor(Math.random() * storyTimes.length)];
    
    const templates = [
        `${setting}，${protagonist.job}${protagonist.name}遇见了改变一切的人，在${time}里，他/她必须决定：继续${mood1}，还是走向未知。`,
        `习惯了${mood1}的${protagonist.name}，在${setting}被迫面对自己的过去，${time}的陪伴，比想象中更难以承受。`,
        `当"${setting}"成为相遇的契机，${protagonist.name}开始在${mood1}中挣扎，直到发现真正的对手是自己。`,
        `${setting}的偶然相遇，让一位${protagonist.job}被迫放下防备，${time}的故事关于如何从${mood1}走向真实。`,
        `一个活在${mood1}里的人，在${setting}遇见了一个能看穿自己的人，${time}后，谁都没能全身而退。`
    ];
    
    return templates[Math.floor(Math.random() * templates.length)];
}

// 生成故事梗概（300-500字）
function generateSynopsis(protagonist, supportingChars, mood, setting, inspiration) {
    const mood1 = mood[0] || '孤独';
    const mood2 = mood[1] || mood1;
    const catalyst = supportingChars[1];
    const mirror = supportingChars[0];
    
    return `${protagonist.name}是一位${protagonist.age}岁的${protagonist.job}，长期被${mood1}困扰。他/她的日常生活简单而重复，用忙碌或沉默来逃避内心的空洞。在${setting}，${protagonist.name}遇见了${mirror.name}——一个仿佛来自平行世界的人，代表着${protagonist.name}曾经放弃的选择。

两人的相遇起初只是偶然，但随着交集增多，${protagonist.name}发现自己开始质疑一直以来的生活方式。${catalyst.name}的出现更是打破了表面的平静，用一句点破真相的话让${protagonist.name}不得不面对自己${protagonist.flaw}的事实。

在一次深夜的长谈中，${protagonist.name}第一次坦诚自己的${protagonist.want}。然而，真正的改变并非来自外部的拯救，而是来自内心的觉醒。当${mood2}的情绪涌上心头，${protagonist.name}终于明白，${protagonist.need}。

故事没有大团圆的结局，但${protagonist.name}完成了从${(protagonist.arc || '').split('到')[0] || '逃避'}到${(protagonist.arc || '').split('到')[1] || '面对'}的蜕变。${setting}成为了转折点，见证了一个普通人如何在${mood1}中找到属于自己的答案。`;
}

// 生成15节拍结构
function generate15Beats(protagonist, supportingChars, mood, setting, duration, isArt) {
    const mood1 = mood[0] || '孤独';
    const mood2 = mood[1] || mood1;
    const catalyst = supportingChars[1];
    const mirror = supportingChars[0];
    
    const act1End = Math.floor(duration * 0.25);
    const midpoint = Math.floor(duration * 0.5);
    const act2End = Math.floor(duration * 0.75);
    
    return {
        act1: {
            opening: `${protagonist.name}的${mood1}日常生活：${setting}的场景，他/她习惯独处，用工作填满时间。`,
            theme: '表面上的平静掩盖不了内心的空洞，主角用逃避来维持现状。',
            catalyst: `在${setting}偶遇${mirror.name}，这个相遇打破了主角的规律生活。`,
            debate: '主角犹豫是否要接近这个人，内心的防御机制开始运作。',
            breakInto2: `${catalyst.name}的一句话点破真相，主角决定不再逃避，进入新的世界。`
        },
        act2: {
            bStory: `与${mirror.name}的关系发展，两人开始分享各自的故事和秘密。`,
            funAndGames: '主角尝试新的生活方式，暂时忘记了${mood1}，体验到久违的轻松。',
            midpoint: `${mood2}达到顶峰，一次冲突或误会让主角意识到改变并非易事。`,
            badGuysClose: '外部的压力和内心的怀疑同时袭来，主角开始退缩。',
            allIsLost: '主角失去了最重要的东西（或人），${mood1}比以前更强烈。',
            darkNight: `在${setting}独自面对自己，主角第一次完全坦诚地面对${protagonist.flaw}。`,
            breakInto3: '主角找到了内在的力量，决定用新的方式面对问题。'
        },
        act3: {
            finale: `主角与${mirror.name}进行最终对话，不是解决问题，而是和解与接纳。`,
            finalImage: `${setting}的场景重现，但主角已经不同。从${(protagonist.arc || '').split('到')[0] || '逃避'}到${(protagonist.arc || '').split('到')[1] || '面对'}。`
        }
    };
}

// 生成场景序列
function generateScenes(protagonist, supportingChars, mood, setting, isArt) {
    const mood1 = mood[0] || '孤独';
    const mirror = supportingChars[0];
    const catalyst = supportingChars[1];
    
    const sceneTypes = isArt ? [
        {
            title: '长镜头开场',
            function: '建立氛围，让观众进入主角的${mood1}世界',
            plot: `${protagonist.name}独自在${setting}，动作缓慢，时间仿佛静止。`,
            change: '展示主角的日常状态',
            emotion: '平静中带着压抑，${mood1}如同背景音乐',
            beat: '开场画面'
        },
        {
            title: '相遇的场景',
            function: '打破平衡，引入变化',
            plot: `${mirror.name}的出现打破了规律，两人第一次对话充满试探。`,
            change: '主角从封闭到微微敞开',
            emotion: '紧张、好奇、防备',
            beat: '催化剂'
        },
        {
            title: '深夜长谈',
            function: '情感高潮，真相揭露',
            plot: `${setting}的深夜，${protagonist.name}第一次说出真实的想法。`,
            change: '主角面对自己的${protagonist.flaw}',
            emotion: '${mood2}达到顶峰，然后是释然',
            beat: '灵魂黑夜'
        },
        {
            title: '告别或停留',
            function: '提供情感出口，但不强行解决',
            plot: `${mirror.name}即将离开，${protagonist.name}选择不说挽留的话。`,
            change: `主角学会了${(protagonist.arc || '').split('到')[1] || '成长'}',`,
            emotion: ' bittersweet，遗憾但温暖',
            beat: '结尾画面'
        }
    ] : [
        {
            title: '建置场景',
            function: '介绍主角和目标',
            plot: `${protagonist.name}的${mood1}日常，他/她想要${protagonist.want}。`,
            change: '建立主角的起点',
            emotion: '${mood1}但有希望',
            beat: '开场画面'
        },
        {
            title: '冲突升级',
            function: '增加障碍，提高赌注',
            plot: `${catalyst.name}带来坏消息，主角的计划受阻。`,
            change: '主角被迫调整策略',
            emotion: '焦虑、紧张',
            beat: '坏蛋逼近'
        },
        {
            title: '高潮对决',
            function: '主角用新方式解决问题',
            plot: `${protagonist.name}在${setting}做出关键选择，面对最大的恐惧。`,
            change: '完成${protagonist.arc}',
            emotion: '高潮、释放、成长',
            beat: '最终对决'
        },
        {
            title: '新的开始',
            function: '展示主角的改变',
            plot: `${protagonist.name}回到日常，但一切都不同了。`,
            change: '主角已经蜕变',
            emotion: '满足、希望',
            beat: '结尾画面'
        }
    ];
    
    return sceneTypes;
}

// 生成反套路说明
function generateAntiTrope(director, mood, isArt) {
    const avoidedTropes = isArt ? [
        '避免：爱情片里的"相遇-误会-和好-大团圆"套路',
        '避免：成长片里的"失败-顿悟-成功"逆袭模式',
        '避免：用外部事件强行解决内心问题',
        '避免：主角被爱情拯救的俗套'
    ] : [
        '避免：过度依赖巧合推动剧情',
        '避免：反派脸谱化',
        '避免：解决问题过于简单'
    ];
    
    const uniqueAspects = [
        `独特之处：不追求大团圆，而是真实的${mood[0] || '孤独'}与和解`,
        `独特之处：用${isArt ? '氛围和留白' : '情节密度'}传递情感，而不是说教`,
        '独特之处：人物不完美的真实，没有绝对的善恶',
        '独特之处：开放式结局，给观众思考空间'
    ];
    
    return {
        avoided: avoidedTropes.slice(0, 2),
        unique: uniqueAspects.slice(0, 2)
    };
}

// 生成主题整合
function generateTheme(mood, setting, inspiration) {
    const mood1 = mood[0] || '孤独';
    
    const statements = {
        '孤独': '孤独不是需要治愈的病，而是需要接纳的生命状态',
        '迷茫': '迷茫不是停滞，而是重新选择的开始',
        '想念': '想念不是软弱，是曾经深爱的证明',
        '期待': '期待的意义不在于实现，而在于支撑我们前行',
        '焦虑': '焦虑源于对生活的在意，学会与之共处而非消灭',
        '平静': '平静不是无波，而是内心的定力',
        '温暖': '温暖需要传递，但也需要自我滋养',
        '遗憾': '遗憾是选择的影子，每个选择都有代价',
        '自由': '自由不是逃避，而是选择后的承担',
        '被困': '被困的感觉来自内心，而非外界'
    };
    
    const symbols = [
        `${setting}：象征主角的内心世界，从封闭到开放的空间转变`,
        `${mood1}：贯穿全片的情绪基调，从压抑到释放的情感曲线`,
        '重复出现的日常物品：代表主角试图抓住的安全感',
        '光影变化：象征主角内心从黑暗到微明的转变'
    ];
    
    const echoes = [
        `开场：主角独自在${setting}，${mood1}吞噬一切`,
        `结尾：主角回到${setting}，但${mood1}已经不同`,
        '对比展示：从逃避到面对，从封闭到敞开'
    ];
    
    return {
        statement: statements[mood1] || '每个人都值得被理解，包括自己',
        symbols: symbols,
        echoes: echoes
    };
}

// 生成写作建议
function generateWritingTips(director, isArt) {
    if (isArt) {
        return {
            style: '长镜头、固定机位、自然光、环境音、留白、克制',
            avoid: '过度剪辑、煽情音乐、直白对白、强行解释',
            pursue: '氛围先于情节、情绪先于逻辑、留白先于填满、真实先于完美'
        };
    } else {
        return {
            style: '紧凑剪辑、情节密度、视觉奇观、类型片节奏',
            avoid: '节奏拖沓、情节漏洞、人物脸谱、强行反转',
            pursue: '情节推动人物、类型创新、情感最大化、观众满足感'
        };
    }
}

// 生成情感曲线描述
function generateEmotionCurve(mood) {
    const mood1 = mood[0] || '孤独';
    const mood2 = mood[1] || mood1;
    
    return `情绪曲线设计：

开场：${mood1}的基调，平静但压抑
↓
相遇：好奇与防备交织，情绪开始波动
↓
发展：${mood2}逐渐增强，冲突与温暖并存
↓
中点：情绪达到高潮，可能是冲突或顿悟
↓
低谷：${mood1}再次袭来，但已不同
↓
转变：从对抗到接纳，情绪趋于平和
↓
结尾： bittersweet 的满足感，余韵悠长`;
}