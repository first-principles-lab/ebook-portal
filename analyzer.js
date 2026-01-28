/**
 * 생기부 역설계 논리 밀도 분석 엔진 (Logic Density Analyzer)
 * 순수 자바스크립트 구현 - 백엔드 의존 없음
 */

const LOW_DENSITY_VERBS = [
  "배웠다", "배우게 되었다", "알게 되었다", "깨달았다", "느꼈다",
  "생각했다", "생각하게 되었다", "관심이 생겼다", "흥미로워했다",
  "참여했다", "도움이 되었다", "의미 있었다", "뜻깊었다"
];

const HIGH_DENSITY_VERBS = [
  "해체", "분류", "정량화", "모델링", "시뮬레이션",
  "설계", "구현", "최적화", "역설계", "프로토타이핑",
  "도출", "규명", "입증", "재해석", "수렴",
  "극복", "개선", "재구성", "시스템화", "검증",
  "분석", "추론", "연결", "통합", "확장",
  "측정", "계산", "비교", "평가", "개발"
];

const ADJECTIVES = [
  "열심히", "성실히", "적극적으로", "흥미롭게", "깊이 있게",
  "탁월한", "뛰어난", "주도적으로", "능숙하게", "훌륭하게",
  "우수한", "뛰어나게", "성공적으로", "효과적으로", "적절하게",
  "열정적으로", "진지하게", "신중하게", "창의적으로", "혁신적으로"
];

const ACADEMIC_CONCEPTS = {
  physics: ["뉴턴", "에너지", "운동량", "열역학", "파동", "전자기", "상대성", "양자"],
  biology: ["효소", "대사", "유전자", "세포", "진화", "생태", "면역", "신경"],
  chemistry: ["화학식", "반응", "산화", "환원", "분자", "원자", "결합", "촉매"],
  math: ["함수", "미적분", "확률", "통계", "벡터", "행렬", "방정식", "기하"],
  social: ["사회", "경제", "정치", "문화", "역사", "철학", "윤리", "법"]
};

const SOCIAL_IMPACT_KEYWORDS = [
  "정책", "제안", "개선", "해결", "기여", "영향", "변화", "혁신",
  "지속", "환경", "공동체", "협력", "연대", "포용", "평등", "정의"
];

function calculateDensity(text) {
  const sentences = text.split(/[.!?。]/g).filter(s => s.trim());
  if (sentences.length === 0) return 0;

  let lowDensityCount = 0;
  let highDensityCount = 0;
  let adjectiveCount = 0;

  sentences.forEach(sentence => {
    LOW_DENSITY_VERBS.forEach(verb => {
      if (sentence.includes(verb)) lowDensityCount++;
    });

    HIGH_DENSITY_VERBS.forEach(verb => {
      if (sentence.includes(verb)) highDensityCount++;
    });

    ADJECTIVES.forEach(adj => {
      if (sentence.includes(adj)) adjectiveCount++;
    });
  });

  const highDensityRatio = highDensityCount / sentences.length;
  const lowDensityRatio = lowDensityCount / sentences.length;
  const adjectiveRatio = adjectiveCount / sentences.length;

  let score = 10;
  score -= lowDensityRatio * 8;
  score -= adjectiveRatio * 5;
  score += highDensityRatio * 4;

  return Math.max(0, Math.min(10, score));
}

function calculateDepth(text) {
  let level = 0;

  let conceptCount = 0;
  Object.values(ACADEMIC_CONCEPTS).forEach(concepts => {
    concepts.forEach(concept => {
      if (text.includes(concept)) conceptCount++;
    });
  });

  if (conceptCount > 0) level = 1;

  const deepeningKeywords = ["가설", "실험", "검증", "분석", "비교", "탐구", "연구", "심화"];
  const deepeningCount = deepeningKeywords.filter(kw => text.includes(kw)).length;
  if (deepeningCount >= 2) level = 2;

  const modelKeywords = ["모델", "설계", "개발", "구현", "시스템"];
  const modelCount = modelKeywords.filter(kw => text.includes(kw)).length;
  const socialCount = SOCIAL_IMPACT_KEYWORDS.filter(kw => text.includes(kw)).length;
  if (modelCount > 0 && socialCount > 0) level = 3;

  return level === 1 ? 3 : level === 2 ? 6 : level === 3 ? 10 : 0;
}

function calculateSelfInquiry(text) {
  const passiveKeywords = ["배웠다", "배우게 되었다", "알게 되었다", "교육", "수업", "배움"];
  const passiveCount = passiveKeywords.filter(kw => text.includes(kw)).length;

  const activeKeywords = ["왜", "어떻게", "문제", "의문", "질문", "탐구", "궁금", "생각", "고민"];
  const activeCount = activeKeywords.filter(kw => text.includes(kw)).length;

  const actionKeywords = ["실험", "측정", "계산", "설계", "구현", "제안", "개선"];
  const actionCount = actionKeywords.filter(kw => text.includes(kw)).length;

  const totalKeywords = passiveCount + activeCount + actionCount;
  if (totalKeywords === 0) return 0;

  const activeRatio = activeCount / totalKeywords;
  const actionRatio = actionCount / totalKeywords;

  return Math.min(10, (activeRatio * 6 + actionRatio * 4));
}

function calculateConnectivity(text) {
  let conceptCategories = new Set();

  Object.entries(ACADEMIC_CONCEPTS).forEach(([category, concepts]) => {
    if (concepts.some(concept => text.includes(concept))) {
      conceptCategories.add(category);
    }
  });

  const hasSocialImpact = SOCIAL_IMPACT_KEYWORDS.some(kw => text.includes(kw));

  const categoryCount = conceptCategories.size;
  let score = 0;

  if (categoryCount === 0) score = 0;
  else if (categoryCount === 1) score = 2;
  else if (categoryCount === 2) score = 5;
  else score = 8;

  if (hasSocialImpact) score += 2;

  return Math.min(10, score);
}

function getVerbReplacements(text) {
  const replacements = [];

  const replacementMap = {
    "배웠다": "도출했다",
    "배우게 되었다": "규명했다",
    "알게 되었다": "입증했다",
    "깨달았다": "재해석했다",
    "느꼈다": "분석했다",
    "생각했다": "설계했다",
    "참여했다": "구현했다",
    "도움이 되었다": "개선했다",
    "의미 있었다": "검증했다"
  };

  Object.entries(replacementMap).forEach(([lowDensity, highDensity]) => {
    if (text.includes(lowDensity)) {
      replacements.push({ from: lowDensity, to: highDensity });
    }
  });

  return replacements;
}

function getToolsToAdd(text) {
  const tools = [];

  if (Object.values(ACADEMIC_CONCEPTS.physics).some(c => text.includes(c))) {
    tools.push("물리 공식 (에너지, 운동량 등)");
  }

  if (Object.values(ACADEMIC_CONCEPTS.biology).some(c => text.includes(c))) {
    tools.push("생화학 분석 도구 (효소 활성도, 대사 경로)");
  }

  if (!text.includes("통계") && !text.includes("데이터")) {
    tools.push("통계적 검증 (사전/사후 데이터 비교)");
  }

  if (!text.includes("모델") && !text.includes("설계")) {
    tools.push("수학적 모델링 또는 시스템 설계");
  }

  return tools;
}

function generateRevisedSentence(originalSentence, verbReplacements, toolsToAdd) {
  let revised = originalSentence;

  verbReplacements.forEach(({ from, to }) => {
    revised = revised.replace(from, to);
  });

  ADJECTIVES.forEach(adj => {
    revised = revised.replace(adj, "");
  });

  if (toolsToAdd.length > 0) {
    const toolsText = toolsToAdd.slice(0, 2).join(", ");
    revised += ` [${toolsText}를 활용하여 정량적으로 입증함]`;
  }

  return revised.trim();
}

function analyzeBioText(text) {
  const density = calculateDensity(text);
  const depth = calculateDepth(text);
  const selfInquiry = calculateSelfInquiry(text);
  const connectivity = calculateConnectivity(text);

  const overallScore = (density * 0.35 + depth * 0.25 + selfInquiry * 0.25 + connectivity * 0.15);

  let diagnosis = "";
  let severity = "low";
  let criticalWeakness = "";

  if (overallScore < 4) {
    diagnosis = "위험 (나열형)";
    severity = "high";
    criticalWeakness = "이 문장은 지적 자생력이 0에 가깝습니다. '배웠다'는 수동적 표현이 논리를 가리고 있습니다.";
  } else if (overallScore < 7) {
    diagnosis = "주의 (과도기)";
    severity = "medium";
    criticalWeakness = "구체적인 성과를 제시하는 문장과 감상적인 문장이 혼재되어 있습니다.";
  } else {
    diagnosis = "합격 시그널 (엔진형)";
    severity = "low";
    criticalWeakness = "";
  }

  const verbReplacements = getVerbReplacements(text);
  const toolsToAdd = getToolsToAdd(text);

  const sentences = text.split(/[.!?。]/g).filter(s => s.trim());
  const revisedSentence = sentences.length > 0
    ? generateRevisedSentence(sentences[0], verbReplacements, toolsToAdd)
    : "";

  const recommendations = [];
  if (density < 5) recommendations.push("저밀도 동사를 고밀도 동사로 교체하세요.");
  if (depth < 5) recommendations.push("교과 개념을 심화 탐구 또는 모델 설계로 확장하세요.");
  if (selfInquiry < 5) recommendations.push("수동적 표현을 능동적 질문과 행동으로 변경하세요.");
  if (connectivity < 5) recommendations.push("이질적인 학문을 하나의 해결책으로 연결하세요.");

  return {
    density: Math.round(density * 10) / 10,
    depth: Math.round(depth * 10) / 10,
    selfInquiry: Math.round(selfInquiry * 10) / 10,
    connectivity: Math.round(connectivity * 10) / 10,
    overallScore: Math.round(overallScore * 10) / 10,
    diagnosis,
    severity,
    criticalWeakness,
    densityPrescription: {
      toolsToAdd,
      verbsToReplace: verbReplacements
    },
    revisedSentence,
    recommendations
  };
}
