// ??????????????????????????????
const GameData = {
    programTypes: [
        { id: 'music', name: '🎵 音乐节目', effects: { morale: 5, noise: 3, fatigue: -2 }, power: 5, desc: '播放轻松音乐' },
        { id: 'news', name: '📰 新闻播报', effects: { morale: 3, rumor: -5, trust: 5 }, power: 8, desc: '播报真实新闻' },
        { id: 'story', name: '📖 故事时间', effects: { morale: 8, fatigue: -5 }, power: 4, desc: '讲述精彩故事' },
        { id: 'education', name: '📚 知识讲座', effects: { morale: 4, trust: 8 }, power: 6, desc: '科普生存知识' },
        { id: 'interview', name: '🎙️ 幸存者访谈', effects: { morale: 6, trust: 10, rumor: -8 }, power: 10, desc: '采访幸存者' },
        { id: 'weather', name: '🌤️ 天气预报', effects: { morale: 2, trust: 3 }, power: 3, desc: '播报天气情况' },
        { id: 'silent', name: '🔇 静默时段', effects: { fatigue: -10, noise: -10 }, power: 1, desc: '关闭广播休息' },
        { id: 'emergency', name: '🚨 紧急广播', effects: { morale: -5, rumor: -15, trust: 15 }, power: 15, desc: '发布紧急通知' }
    ],

    questionBank: [
        {
            question: '听众问："外面的辐射情况怎么样了？我想出去寻找物资。"',
            options: [
                { text: '目前辐射较高，建议等待几日再行动', correct: true, effects: { trust: 5, morale: -2 } },
                { text: '辐射已经很安全了，随时可以出去', correct: false, effects: { trust: -10, rumor: 10 } },
                { text: '不清楚，你们自己看着办吧', correct: false, effects: { trust: -5, morale: -3 } }
            ]
        },
        {
            question: '听众问："听说东边的避难所有充足的食物，这是真的吗？"',
            options: [
                { text: '我们正在核实，请勿轻信谣言', correct: true, effects: { trust: 5, rumor: -5 } },
                { text: '没错，大家赶紧往东边去！', correct: false, effects: { trust: -15, rumor: 15, morale: -10 } },
                { text: '那边是陷阱，千万别去！', correct: false, effects: { trust: -8, rumor: 5 } }
            ]
        },
        {
            question: '听众问："饮用水应该怎么处理才安全？"',
            options: [
                { text: '建议煮沸后再饮用，或使用净水片', correct: true, effects: { trust: 8, morale: 3 } },
                { text: '看起来干净的水可以直接喝', correct: false, effects: { trust: -10, morale: -5 } },
                { text: '我不是专家，不知道', correct: false, effects: { trust: -3 } }
            ]
        },
        {
            question: '听众问："我的家人还在外面，我应该去找他们吗？"',
            options: [
                { text: '请先保持冷静，我们可以帮你广播寻人', correct: true, effects: { morale: 5, trust: 10 } },
                { text: '别去找了，他们肯定已经...', correct: false, effects: { morale: -15, trust: -10 } },
                { text: '赶紧去，晚了就来不及了！', correct: false, effects: { morale: -5, rumor: 5 } }
            ]
        },
        {
            question: '听众问："晚上总是听到奇怪的声音，是怪物吗？"',
            options: [
                { text: '可能是风声或建筑晃动，保持警惕但不必恐慌', correct: true, effects: { morale: 3, rumor: -8 } },
                { text: '是的！很危险，大家要小心！', correct: false, effects: { rumor: 15, morale: -10 } },
                { text: '我也听到了，太可怕了...', correct: false, effects: { rumor: 10, morale: -8 } }
            ]
        },
        {
            question: '听众问："什么时候才能恢复正常生活？"',
            options: [
                { text: '我们正在努力，保持希望，互相帮助', correct: true, effects: { morale: 10, trust: 5 } },
                { text: '永远不可能了，接受现实吧', correct: false, effects: { morale: -20, trust: -15 } },
                { text: '再过一个月就好了，我保证', correct: false, effects: { trust: -10, rumor: 5 } }
            ]
        },
        {
            question: '听众问："电池快用完了，有什么省电的方法吗？"',
            options: [
                { text: '关闭不必要的设备，改用手动照明', correct: true, effects: { trust: 8, morale: 2 } },
                { text: '尽情用吧，没电了再说', correct: false, effects: { trust: -5 } },
                { text: '可以用人力发电机，锻炼身体', correct: true, effects: { trust: 6, morale: 3 } }
            ]
        },
        {
            question: '听众问："有人说政府已经抛弃我们了，是真的吗？"',
            options: [
                { text: '目前没有官方消息，请不要传播未经证实的信息', correct: true, effects: { rumor: -10, trust: 8 } },
                { text: '是的，我们只能靠自己了', correct: false, effects: { rumor: 10, morale: -15 } },
                { text: '政府很快会来救我们的，耐心等待', correct: false, effects: { trust: -8, rumor: 5 } }
            ]
        },
        {
            question: '听众问："孩子一直哭，我该怎么安抚他？"',
            options: [
                { text: '抱着他轻声说话，给他讲故事', correct: true, effects: { morale: 8, trust: 5 } },
                { text: '让他哭，哭累了就好了', correct: false, effects: { morale: -5, trust: -3 } },
                { text: '给他点吃的，转移注意力', correct: true, effects: { morale: 5, trust: 3 } }
            ]
        },
        {
            question: '听众问："我发烧了，是不是被感染了？"',
            options: [
                { text: '先隔离观察，多喝水，如有其他症状及时告知', correct: true, effects: { trust: 10, rumor: -5 } },
                { text: '完了，你肯定被感染了！', correct: false, effects: { rumor: 15, morale: -10 } },
                { text: '别担心，只是普通感冒', correct: false, effects: { trust: -5, rumor: 8 } }
            ]
        }
    ],

    broadcastMessages: [
        { id: 'safe_zone', title: '📍 安全区通知', content: '城西区已确认安全，幸存者可前往临时避难所。', effects: { morale: 8, trust: 10, rumor: -5 }, power: 10 },
        { id: 'food_depot', title: '🍞 物资发放', content: '今日下午三点在中心广场发放应急物资，请携带身份证明。', effects: { morale: 12, trust: 8 }, power: 8 },
        { id: 'danger_warning', title: '⚠️ 危险警告', content: '工业区发现不明泄漏，请所有居民远离该区域。', effects: { morale: -3, trust: 15, rumor: -10 }, power: 12 },
        { id: 'rescue_team', title: '🚑 救援队消息', content: '搜救队已救出12名被困幸存者，正在送往医疗点。', effects: { morale: 15, trust: 12 }, power: 8 },
        { id: 'water_supply', title: '💧 供水恢复', content: '城东片区供水已恢复，请节约用水。', effects: { morale: 10, trust: 8 }, power: 6 },
        { id: 'curfew', title: '🌙 宵禁通知', content: '今晚十点至明日六点实行宵禁，请勿外出。', effects: { morale: -5, trust: 5, rumor: 5 }, power: 5 },
        { id: 'missing_person', title: '🔍 寻人启事', content: '寻找5岁女童小雨，穿红色外套，知情者请联系广播站。', effects: { morale: 3, trust: 10 }, power: 7 },
        { id: 'weather_alert', title: '🌪️ 天气预警', content: '预计明日有强暴雨，请做好防护准备。', effects: { morale: -2, trust: 12 }, power: 6 },
        { id: 'medical_help', title: '🏥 医疗援助', content: '临时医疗点24小时开放，有需要的居民可前往就诊。', effects: { morale: 8, trust: 10 }, power: 7 },
        { id: 'power_restore', title: '⚡ 电力恢复', content: '城南片区今晚八点恢复供电。', effects: { morale: 12, trust: 10 }, power: 5 }
    ],

    equipmentList: [
        { id: 'transmitter', name: '📡 主发射器', condition: 85, maxCondition: 100, repairCost: 3, repairTime: 2, effect: '广播范围' },
        { id: 'antenna', name: '📶 信号天线', condition: 70, maxCondition: 100, repairCost: 2, repairTime: 1, effect: '信号强度' },
        { id: 'generator', name: '🔋 备用发电机', condition: 90, maxCondition: 100, repairCost: 4, repairTime: 2, effect: '电力供应' },
        { id: 'mixer', name: '🎚️ 音频控制台', condition: 75, maxCondition: 100, repairCost: 2, repairTime: 1, effect: '音质效果' },
        { id: 'ups', name: '🔌 UPS电源', condition: 65, maxCondition: 100, repairCost: 3, repairTime: 1, effect: '电力稳定' }
    ],

    districts: [
        { id: 'east', name: '城东', trust: 60 },
        { id: 'west', name: '城西', trust: 50 },
        { id: 'south', name: '城南', trust: 55 },
        { id: 'north', name: '城北', trust: 45 },
        { id: 'center', name: '市中心', trust: 70 }
    ],

    survivorNames: ['李明', '王芳', '张伟', '刘洋', '陈静', '杨帆', '赵磊', '周婷', '吴强', '郑雪'],
    survivorSkills: ['维修', '医疗', '电力', '通讯', '搜索'],

    enemyBroadcastTemplates: [
        {
            title: '虚假投降通告',
            content: '抵抗毫无意义，现在投降的人将获得特赦。继续抵抗者，后果自负。',
            type: 'psychological',
            baseSeverity: 15
        },
        {
            title: '物资短缺谎言',
            content: '据悉抵抗组织的食物储备已耗尽，三日内将全面断粮，勿再轻信他们的承诺。',
            type: 'rumor',
            baseSeverity: 18
        },
        {
            title: '内部分裂谣言',
            content: '抵抗组织高层发生内讧，两派武装在北郊交火，领导人已秘密逃离。',
            type: 'psychological',
            baseSeverity: 20
        },
        {
            title: '生化武器威胁',
            content: '我方已在东区部署新型生化武器，空气中弥漫的无色气体将在72小时内起效。',
            type: 'terror',
            baseSeverity: 25
        },
        {
            title: '叛徒悬赏令',
            content: '凡提供抵抗组织情报者，奖励食物三个月配给及安全通行证，名额有限。',
            type: 'temptation',
            baseSeverity: 16
        },
        {
            title: '亲友人质消息',
            content: '你们的家人已被我方安全转移，只有放下武器才能与他们团聚。',
            type: 'psychological',
            baseSeverity: 22
        },
        {
            title: '虚假救援信息',
            content: '城南发现我方救援车队，手无寸铁前往者可获得医疗救治和热食。',
            type: 'trap',
            baseSeverity: 19
        },
        {
            title: '辐射泄漏谣言',
            content: '西部核电站遭到抵抗组织破坏，辐射尘正向市中心扩散，尽快前往我方控制区。',
            type: 'terror',
            baseSeverity: 24
        },
        {
            title: '领导人死亡消息',
            content: '抵抗军总司令昨晚在空袭中身亡，目前群龙无首，投降是唯一出路。',
            type: 'psychological',
            baseSeverity: 21
        },
        {
            title: '水源投毒指控',
            content: '抵抗组织在公共水源中投毒，已有百人中毒，饮用我方提供的瓶装水才安全。',
            type: 'rumor',
            baseSeverity: 20
        }
    ],

    interferenceLevels: [
        { id: 'weak', name: '微弱干扰', multiplier: 0.7, desc: '信号飘忽不定，只有少数听众能接收到' },
        { id: 'normal', name: '常规干扰', multiplier: 1.0, desc: '信号稳定，覆盖大部分城区' },
        { id: 'strong', name: '强力干扰', multiplier: 1.4, desc: '信号极强，甚至串入公共频道' },
        { id: 'overwhelm', name: '压制干扰', multiplier: 1.8, desc: '对方使用大功率设备，我方信号受到严重干扰' }
    ],

    spreadTendencies: [
        { id: 'fear', name: '煽动恐惧', primaryTarget: 'morale', bonusEffect: { rumor: 5 } },
        { id: 'sow_doubt', name: '挑唆离间', primaryTarget: 'trust', bonusEffect: { rumor: 3 } },
        { id: 'lure', name: '威逼利诱', primaryTarget: 'morale', bonusEffect: { trust: -3 } },
        { id: 'terrorize', name: '恐怖威慑', primaryTarget: 'morale', bonusEffect: { noise: 5 } }
    ],

    enemyActions: {
        monitor: {
            name: '📡 监听分析',
            desc: '仔细监听敌台内容，分析其意图和弱点。风险最低，但对抗效果有限。',
            power: 3,
            effects: { fatigue: 5, noise: 2 },
            suppressFactor: 0.15,
            bonus: '可获得敌台详细情报，下次针对同一城区行动效率+10%'
        },
        rebut: {
            name: '🎤 逐条反驳',
            desc: '针对敌台言论逐条批驳，用事实和逻辑动摇其公信力。',
            power: 10,
            effects: { fatigue: 15, noise: 5 },
            suppressFactor: 0.4,
            bonus: '成功反驳可提升各城区信任度'
        },
        suppress: {
            name: '📶 信号压制',
            desc: '使用强功率信号覆盖敌台频段，直接阻止其传播。',
            power: 18,
            effects: { fatigue: 10, noise: 15 },
            suppressFactor: 0.65,
            bonus: '强力压制，但设备负荷较大，可能需要维修',
            equipmentDamage: { chance: 0.3, damage: 8 }
        },
        switchFreq: {
            name: '🔀 换频回避',
            desc: '将我方广播切换至备用频段，暂时避开干扰。',
            power: 5,
            effects: { fatigue: 3 },
            suppressFactor: 0.25,
            bonus: '低代价方案，但敌台仍在原频段传播'
        },
        avoid: {
            name: '⏸️ 暂时停播',
            desc: '暂时关闭广播，等待敌台攻势减弱。不消耗电力，但放弃宣传窗口。',
            power: 0,
            effects: { fatigue: -5 },
            suppressFactor: 0.05,
            bonus: '人员获得休息，但民心和信任会有所下降',
            penalty: { morale: -5, trust: -3 }
        }
    }
};
