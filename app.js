const form = document.getElementById('reading-form');
const resultTitle = document.getElementById('result-title');
const badge = document.getElementById('badge');
const sunSign = document.getElementById('sun-sign');
const element = document.getElementById('element');
const keyword = document.getElementById('keyword');
const heroTip = document.getElementById('hero-tip');
const coreAnalysis = document.getElementById('core-analysis');
const careerAnalysis = document.getElementById('career-analysis');
const wealthAnalysis = document.getElementById('wealth-analysis');
const marriageAnalysis = document.getElementById('marriage-analysis');
const healthAnalysis = document.getElementById('health-analysis');
const overallAdvice = document.getElementById('overall-advice');
const chartSectors = document.getElementById('chart-sectors');
const chartPlanets = document.getElementById('chart-planets');

const isResultPage = window.location.pathname.includes('result.html');

const zodiacMap = {
  0: { sign: '摩羯座', element: '土', keyword: '稳扎稳打' },
  1: { sign: '水瓶座', element: '风', keyword: '创新突破' },
  2: { sign: '双鱼座', element: '水', keyword: '情感共鸣' },
  3: { sign: '白羊座', element: '火', keyword: '勇敢出发' },
  4: { sign: '金牛座', element: '土', keyword: '沉稳成长' },
  5: { sign: '双子座', element: '风', keyword: '灵活表达' },
  6: { sign: '巨蟹座', element: '水', keyword: '守护亲缘' },
  7: { sign: '狮子座', element: '火', keyword: '自信闪耀' },
  8: { sign: '处女座', element: '土', keyword: '精益求精' },
  9: { sign: '天秤座', element: '风', keyword: '平衡关系' },
  10: { sign: '天蝎座', element: '水', keyword: '深度连接' },
  11: { sign: '射手座', element: '火', keyword: '自由探索' },
};

const profileMap = {
  摩羯座: {
    core: '你像一位在现实中持续积累的人，做事讲究节奏和结果，越往后越容易显现出稳健的领导力。',
    career: '事业上适合靠长期规划和稳定执行推进，尤其适合管理型、技术型、策略型岗位。建议减少过度自我要求，多与同事建立信任。',
    wealth: '财运偏向“慢热型”，适合稳健投资和长期储蓄，不适合高风险短线操作。',
    marriage: '感情中你重视责任感和可靠性，适合与能一起打磨生活的人相处。',
    health: '要注意肩颈、骨骼与睡眠问题，规律作息和适度放松是关键。',
    tip: '把重点放在稳定和长期布局上，慢一点反而会更稳，运势会更顺。',
    hero: '今日更适合完成长期计划，稳中求进会比急于求成更有效。',
  },
  水瓶座: {
    core: '你拥有清醒的判断力和独立思维，习惯从不同角度看问题，内心更重视自由与意义。',
    career: '事业上适合创新、研究、设计、互联网与需要新思路的领域。建议把想法变成可执行方案，避免只停留在概念。',
    wealth: '财运偏向新机会型，适合通过新项目、分享经济或创意变现获得收益。',
    marriage: '你更欣赏精神契合与相互尊重，关系需要空间和沟通。',
    health: '要关注情绪压力、睡眠质量和久坐问题，适度运动非常重要。',
    tip: '把灵感转化为实干，才能让好运真正落地。',
    hero: '你今天更适合做突破性选择和沟通式协作，新的思路会带来新的机会。',
  },
  双鱼座: {
    core: '你情绪细腻、直觉敏锐，天生有共情能力，也更容易在情感和艺术气质中找到方向。',
    career: '事业上适合创意、服务、教育、设计、心理或艺术相关行业。建议把敏感度转化为专业能力。',
    wealth: '财运容易受情绪影响，适合稳妥收入与长期规划，避免冲动消费。',
    marriage: '感情里你更需要被理解和被照顾，真诚表达会让关系更稳。',
    health: '注意情绪积压、睡眠和饮食节奏，放松和规律是关键。',
    tip: '保持边界感，既要热爱，也要保护自己。',
    hero: '今天适合把注意力放在内心舒适感和关系质量上，细节会决定结果。',
  },
  白羊座: {
    core: '你充满行动力和勇气，喜欢率先出发，面对挑战时更容易展现领导气质。',
    career: '事业上更适合快速推进、开拓新局、执行落地。适合需要冲劲和决断力的岗位。',
    wealth: '财运偏向短期机会，适合抓住当下机会，但需避免冲动决策。',
    marriage: '感情中你热烈直接，更看重对方能否跟上节奏。',
    health: '要注意头部、眼睛和压力状态，适当休息能提升效率。',
    tip: '行动很重要，但控制节奏会让你的优势更持久。',
    hero: '今日适合先行动，再调整方向，出发的第一步最重要。',
  },
  金牛座: {
    core: '你稳定、耐心、对品质有很高要求，擅长把事情做成长期价值。',
    career: '事业适合走细致经营、资源整合、品质保障和长期客户维护路线。',
    wealth: '财运偏稳，适合稳健投资、储蓄和慢慢增值。',
    marriage: '感情更看重稳定与陪伴，信任感是你关系中的核心。',
    health: '注意饮食、脊椎和消化系统，规律生活更有帮助。',
    tip: '把重点放在“做得稳”而不是“做得快”，长期收益会更高。',
    hero: '今天更适合把生活和工作都拉回节奏感，稳定会带来安心。',
  },
  双子座: {
    core: '你聪明、机敏、反应快，擅长沟通与信息整合，适合在变化中灵活前进。',
    career: '事业上适合传播、销售、咨询、内容、跨部门协调等需要快速切换的工作。',
    wealth: '财运更偏“多渠道”，适合多元收入，但要注意分散精力。',
    marriage: '感情中需要轻松交流和精神上的互动，单调会很容易让你烦躁。',
    health: '注意情绪波动、呼吸与神经系统的负担，适当放慢节奏。',
    tip: '善于表达，但也要学会专注，选择一个重点会更容易成功。',
    hero: '今日比较适合沟通、表达和接触新资源，灵活应对会更有收获。',
  },
  巨蟹座: {
    core: '你内心很重视归属感与安全感，做事讲究温度和情绪连接。',
    career: '事业上更适合服务型、团队型、客户关系和需要耐心照顾的方向。',
    wealth: '财运偏向稳中有升，适合把资源用于保障和长期价值。',
    marriage: '感情中你重视亲密与陪伴，稳定的关系会让你更有安全感。',
    health: '要注意情绪压力、胃部和睡眠，情绪调节很关键。',
    tip: '保护自己也要让情感有出口，建立边界才不会被耗尽。',
    hero: '今天适合在熟悉的环境里稳住情绪，关系和安心感会带来好运。',
  },
  狮子座: {
    core: '你有很强的表达欲和自我光芒，适合在舞台上展现自己，也更在意成就感。',
    career: '事业上适合领导、管理、品牌、表演、项目推进等需要展示能力的方向。',
    wealth: '财运偏向“有机会就抓”，适合通过个人影响力和资源整合增加收入。',
    marriage: '感情里你需要被尊重和被欣赏，热情与肯定都很重要。',
    health: '注意心脏、脊椎和过度疲劳，适度休息能提升表现。',
    tip: '把自信转化为行动，能量会更容易变成成果。',
    hero: '今天适合主动展示自己，表达和自我推介会带来好机会。',
  },
  处女座: {
    core: '你细致、理性、追求秩序，往往能在细节中看见别人忽略的点。',
    career: '事业上适合分析、运营、品质管理、精细执行和需要高标准的工作。',
    wealth: '财运偏向精打细算，适合控制成本、优化流程、长期累积。',
    marriage: '感情中你重视细腻照料与实际行动，稳定的付出会更打动人。',
    health: '注意饮食、肠胃和精神压力，规律会比强行冲刺更有效。',
    tip: '把过度追求完美转成实用节奏，会更轻松。',
    hero: '今天适合把事情做得更细、更稳，实用的收获会比花哨更有价值。',
  },
  天秤座: {
    core: '你擅长观察关系、平衡需求，内心渴望和谐与美感。',
    career: '事业上适合协调、谈判、设计、服务、公关和需要审美与沟通能力的方向。',
    wealth: '财运偏向合作型，适合通过关系和合作获得收益，但要避免过度妥协。',
    marriage: '你很重视陪伴、平衡与美感，关系需要尊重与沟通。',
    health: '注意情绪波动、肩颈和睡眠，适当放松很重要。',
    tip: '不要为了和谐牺牲自己的底线。',
    hero: '今天适合通过沟通和协调解决问题，关系与合作会带来更好的结果。',
  },
  天蝎座: {
    core: '你具有强烈的洞察力和直觉，善于看穿表面背后的真实，也更适合深度经营。',
    career: '事业上适合调查、分析、管理、心理、金融、咨询等需要深度判断的行业。',
    wealth: '财运偏向深度布局型，适合长期积累和审慎决策。',
    marriage: '感情中你重视忠诚、深度和边界，情绪表达需要谨慎。',
    health: '注意情绪紧绷、肾脏和压力管理，放松是很重要的。',
    tip: '把强大的直觉转成清晰表达，会让你更容易被理解。',
    hero: '今天适合去处理深层问题，真正的改变会来自内在的突破。',
  },
  射手座: {
    core: '你热爱探索、自由和意义，天生带着对世界的好奇心与求知欲。',
    career: '事业上适合教育、旅行、媒体、市场、咨询和需要远见的领域。',
    wealth: '财运偏向“机会型”，适合通过学习和拓展人脉获得收益。',
    marriage: '感情中你重视自由与相互尊重，过度束缚会让你退缩。',
    health: '注意腰部、肝胆和过度疲劳，适度运动很有帮助。',
    tip: '保持自由的同时，也要给自己设定边界。',
    hero: '今天适合拓展视野、学习新东西和接触新圈层，机会会比较多。',
  },
};

function getZodiacIndex(dateString) {
  if (!dateString) {
    return 0;
  }

  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return 0;
  }

  const [, month, day] = parts;
  const rules = [
    [12, 22, 1, 19],
    [1, 20, 2, 18],
    [2, 19, 3, 20],
    [3, 21, 4, 19],
    [4, 20, 5, 20],
    [5, 21, 6, 21],
    [6, 22, 7, 22],
    [7, 23, 8, 22],
    [8, 23, 9, 22],
    [9, 23, 10, 23],
    [10, 24, 11, 21],
    [11, 22, 12, 21],
  ];

  for (let index = 0; index < rules.length; index += 1) {
    const [startMonth, startDay, endMonth, endDay] = rules[index];
    if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay)) {
      return index;
    }
  }

  return 0;
}

function buildChart() {
  chartSectors.innerHTML = '';
  chartPlanets.innerHTML = '';

  const sectors = Array.from({ length: 12 }, (_, index) => {
    const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
    const x1 = 160 + Math.cos(angle) * 80;
    const y1 = 160 + Math.sin(angle) * 80;
    const x2 = 160 + Math.cos(angle + Math.PI / 6) * 120;
    const y2 = 160 + Math.sin(angle + Math.PI / 6) * 120;
    return `<path d="M160 160 L${x1} ${y1} A120 120 0 0 1 ${x2} ${y2} Z" class="chart-sector"></path>`;
  }).join('');

  chartSectors.innerHTML = sectors;

  const planets = [
    { x: 210, y: 120, label: '日' },
    { x: 120, y: 220, label: '月' },
    { x: 220, y: 220, label: '土' },
  ];

  planets.forEach((planet) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    node.setAttribute('cx', planet.x);
    node.setAttribute('cy', planet.y);
    node.setAttribute('r', 12);
    node.setAttribute('class', 'planet');
    chartPlanets.appendChild(node);
  });
}

function renderReading(data) {
  const { name, birthDate, birthTime, birthPlace } = data;
  const zodiacIndex = getZodiacIndex(birthDate);
  const zodiac = zodiacMap[zodiacIndex] || zodiacMap[0];
  const profile = profileMap[zodiac.sign] || profileMap['白羊座'];

  if (resultTitle) {
    resultTitle.textContent = `${name} 的深度星盘解析`;
  }
  if (badge) {
    badge.textContent = `${zodiac.sign}气质`;
  }
  if (sunSign) {
    sunSign.textContent = zodiac.sign;
  }
  if (element) {
    element.textContent = zodiac.element;
  }
  if (keyword) {
    keyword.textContent = zodiac.keyword;
  }
  if (heroTip) {
    heroTip.textContent = profile.hero;
  }
  if (coreAnalysis) {
    coreAnalysis.textContent = profile.core;
  }
  if (careerAnalysis) {
    careerAnalysis.textContent = profile.career;
  }
  if (wealthAnalysis) {
    wealthAnalysis.textContent = profile.wealth;
  }
  if (marriageAnalysis) {
    marriageAnalysis.textContent = profile.marriage;
  }
  if (healthAnalysis) {
    healthAnalysis.textContent = profile.health;
  }
  if (overallAdvice) {
    overallAdvice.textContent = profile.tip;
  }

  if (document.getElementById('result-subtitle')) {
    document.getElementById('result-subtitle').textContent = `${name}，${birthPlace}的星象印记`;
  }

  buildChart();
}

function generateReading(event) {
  event.preventDefault();

  const name = document.getElementById('name').value || '旅者';
  const birthDate = document.getElementById('birthDate').value;
  const birthTime = document.getElementById('birthTime').value;
  const birthPlace = document.getElementById('birthPlace').value || '未知星域';

  const payload = { name, birthDate, birthTime, birthPlace };
  sessionStorage.setItem('astrology-report', JSON.stringify(payload));
  window.location.href = 'result.html';
}

if (isResultPage) {
  const saved = sessionStorage.getItem('astrology-report');
  if (saved) {
    const data = JSON.parse(saved);
    renderReading(data);
  }
} else if (form) {
  form.addEventListener('submit', generateReading);
  buildChart();
}

if (!isResultPage && !form) {
  buildChart();
}
