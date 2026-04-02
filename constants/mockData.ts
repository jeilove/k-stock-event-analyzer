// PDF의 넥스틴 Intelligence Report 기반 샘플 데이터
// 실제 데이터로 테스트할 때 사용

export const NEXTIN_SAMPLE_DATA = {
  stockName: "넥스틴",
  ticker: "048910",
  summary: "국내 유일의 반도체 전공정 관찰 패턴 결합 검사장비 기업으로, 다크필드(Dark-field) 검사장비 'AEGIS'를 주력으로 함. 중국 반도체 자금화의 최대 수혜주였으나, 최근 드로키(HBM 검사), '레스큐(EUV 장선기 제거)' 등 신규 장비를 통해 SK하이닉스 및 삼성전자 향 매출을 비중을 확대하며 포트폴리오 다변화와 2026년 턴어라운드를 피하고 있다.",
  
  consensus: {
    rating: "BUY",
    targetPrice: "90500",
    consensusScore: 4.2,
    keyOpinions: [
      "2025년 실적 제한 요과, 2026년 강력한 턴이",
      "SK하이닉스 향 HBM 장비(크로키) 매출 본격",
      "중국 반도체 최초 및 고객 대체화(삼성전자, 인텔 등) 기대"
    ],
    recentReports: [
      {
        date: "2026-02-09",
        institution: "삼성증권",
        analyst: "윤준희",
        title: "4Q25 Review: 던기 순의 보다는 신규 기회에 집중",
        summary: "단기 실적 부진은 신금 기회에 대한 신규 기회에 집중",
        targetPrice: "110000"
      },
      {
        date: "2025-11-17",
        institution: "한국투자증권",
        analyst: "조수현",
        title: "3Q25 Review: 예견된 부진",
        summary: "중국 장 수주 위축로 단기 부진 우려하나, 중국 자국의 정책 및 연구개발 증기로 2025년 실적 추정. 2026년 코로기 매출 기대.",
        targetPrice: "57000"
      },
      {
        date: "2025-08-28",
        institution: "신한투자증권",
        analyst: "남장현",
        title: "2분기 실적 컨센서스 하향 정망",
        summary: "중국 자국의 정책 및 연구개발 증기로 2025년 실적 추정. 2026년 코로기 매출 기대.",
        targetPrice: "57000"
      }
    ]
  },

  financials: [
    { year: "2022", revenue: 1157, profit: 566, isForecast: false },
    { year: "2023", revenue: 879, profit: 362, isForecast: false },
    { year: "2024", revenue: 1159, profit: 546, isForecast: false },
    { year: "2025", revenue: 893, profit: 191, isForecast: true },
    { year: "2026", revenue: 1537, profit: 550, isForecast: true },
    { year: "2027", revenue: 1900, profit: 720, isForecast: true }
  ],

  valuation: {
    currentPER: 21.39,
    currentPBR: 13.5,
    forwardPER: 5.17,
    forwardPBR: 3.8,
    perBands: [
      { date: "2022-01", price: 55000, high: 12.5, avg: 10.0, low: 7.5, isForecast: false },
      { date: "2022-04", price: 60000, high: 12.8, avg: 10.2, low: 7.6, isForecast: false },
      { date: "2022-07", price: 50000, high: 12.3, avg: 9.8, low: 7.3, isForecast: false },
      { date: "2022-10", price: 45000, high: 12.0, avg: 9.6, low: 7.2, isForecast: false },
      { date: "2023-01", price: 55000, high: 11.8, avg: 9.4, low: 7.0, isForecast: false },
      { date: "2023-04", price: 60000, high: 12.0, avg: 9.6, low: 7.2, isForecast: false },
      { date: "2023-07", price: 52000, high: 11.5, avg: 9.2, low: 6.9, isForecast: false },
      { date: "2023-10", price: 58000, high: 11.9, avg: 9.5, low: 7.1, isForecast: false },
      { date: "2024-01", price: 61000, high: 12.2, avg: 9.7, low: 7.2, isForecast: false },
      { date: "2024-04", price: 70000, high: 12.5, avg: 10.0, low: 7.5, isForecast: false },
      { date: "2024-07", price: 68000, high: 12.3, avg: 9.8, low: 7.3, isForecast: false },
      { date: "2024-10", price: 65000, high: 12.1, avg: 9.6, low: 7.1, isForecast: false },
      { date: "2025-01", price: 62000, high: 12.0, avg: 9.5, low: 7.0, isForecast: true },
      { date: "2025-04", price: 65000, high: 12.2, avg: 9.7, low: 7.2, isForecast: true },
      { date: "2025-07", price: 70000, high: 12.5, avg: 10.0, low: 7.5, isForecast: true },
      { date: "2025-10", price: 75000, high: 12.8, avg: 10.2, low: 7.6, isForecast: true },
      { date: "2026-01", price: 85000, high: 13.2, avg: 10.5, low: 7.8, isForecast: true },
      { date: "2026-02", price: 90500, high: 13.5, avg: 10.7, low: 8.0, isForecast: true }
    ],
    pbrBands: [
      { date: "2022-01", price: 55000, high: 10.5, avg: 8.0, low: 5.5, isForecast: false },
      { date: "2022-04", price: 60000, high: 10.8, avg: 8.2, low: 5.6, isForecast: false },
      { date: "2022-07", price: 50000, high: 10.3, avg: 7.8, low: 5.3, isForecast: false },
      { date: "2022-10", price: 45000, high: 10.0, avg: 7.6, low: 5.2, isForecast: false },
      { date: "2023-01", price: 55000, high: 9.8, avg: 7.4, low: 5.0, isForecast: false },
      { date: "2023-04", price: 60000, high: 10.0, avg: 7.6, low: 5.2, isForecast: false },
      { date: "2023-07", price: 52000, high: 9.5, avg: 7.2, low: 4.9, isForecast: false },
      { date: "2023-10", price: 58000, high: 9.9, avg: 7.5, low: 5.1, isForecast: false },
      { date: "2024-01", price: 61000, high: 10.2, avg: 7.7, low: 5.2, isForecast: false },
      { date: "2024-04", price: 70000, high: 10.5, avg: 8.0, low: 5.5, isForecast: false },
      { date: "2024-07", price: 68000, high: 10.3, avg: 7.8, low: 5.3, isForecast: false },
      { date: "2024-10", price: 65000, high: 10.1, avg: 7.6, low: 5.1, isForecast: false },
      { date: "2025-01", price: 62000, high: 10.0, avg: 7.5, low: 5.0, isForecast: true },
      { date: "2025-04", price: 65000, high: 10.2, avg: 7.7, low: 5.2, isForecast: true },
      { date: "2025-07", price: 70000, high: 10.5, avg: 8.0, low: 5.5, isForecast: true },
      { date: "2025-10", price: 75000, high: 10.8, avg: 8.2, low: 5.6, isForecast: true },
      { date: "2026-01", price: 85000, high: 11.2, avg: 8.5, low: 5.8, isForecast: true },
      { date: "2026-02", price: 90500, high: 13.5, avg: 10.0, low: 6.5, isForecast: true }
    ]
  },

  events: [
    {
      id: "1",
      date: "2022-02-14",
      title: "2021년 사상 최대 실적 달성",
      description: "중국 향 반도체 관찰 수급 증가로 메출 및 영업이익 사상 최대 기록",
      impactType: "POSITIVE" as const,
      shortTermMovement: "강한",
      midTermMovement: "강한",
      aiAnalysis: "동중 반도체 개발 호황기에 혜택을 본 대표 수혜주였으나, 이후 중국 반도체 산업 위축에 따라 시장에서 외면",
      sources: ["증권사 리포트"]
    },
    {
      id: "2",
      date: "2022-10-07",
      title: "미국 대중국 반도체 정책 강화 발표",
      description: "KLA 등 미국 장비사의 중국 수출 제한으로 넥스틴 반도체 반점 발표",
      impactType: "NEUTRAL" as const,
      shortTermMovement: "약함",
      midTermMovement: "강함",
      aiAnalysis: "중국 반도체 관찰 수급 위축의 신호",
      sources: ["뉴스"]
    },
    {
      id: "3",
      date: "2023-01-20",
      title: "SK하이닉스 금급 계약 체결",
      description: "국내 주요 고객인 SK하이닉스 와이터 관심 공시",
      impactType: "POSITIVE" as const,
      shortTermMovement: "강함",
      midTermMovement: "강함",
      aiAnalysis: "이대 예전된 실적 부진이나, 2024년 회로 매출 기대",
      sources: ["증권사 리포트"]
    },
    {
      id: "4",
      date: "2023-08-01",
      title: "3Q25 실적 부진",
      description: "예견된 부진",
      impactType: "NEGATIVE" as const,
      shortTermMovement: "약함",
      midTermMovement: "약함",
      aiAnalysis: "중국 장 수주 위축로 단기 부진 우려하나, 중국 자국의 정책 및 연구개발 증기로 2025년 실적 추정. 2026년 코로기 매출 기대.",
      sources: ["한국투자증권"]
    },
    {
      id: "5",
      date: "2024-06-20",
      title: "크로키(Kroky) 웨이 테스트 진행 소식",
      description: "HBM 공정 검사 장비의 검사 진행",
      impactType: "POSITIVE" as const,
      shortTermMovement: "강함",
      midTermMovement: "강함",
      aiAnalysis: "HBM 수요 이슈 결정적으로 여성으로 기대",
      sources: ["증권사 리포트"]
    },
    {
      id: "6",
      date: "2024-09-02",
      title: "중국 칩신메모리(CXMT) 대규모 수주",
      description: "중국 장비메모리 수급 증가로 메출 및 영업이익 시뮬레이션",
      impactType: "POSITIVE" as const,
      shortTermMovement: "강함",
      midTermMovement: "중간",
      aiAnalysis: "중국 광 메출을 아벤직 기재가 되나, 시장 비중 국내 외 유장",
      sources: ["뉴스"]
    },
    {
      id: "7",
      date: "2024-11-14",
      title: "3Q24 실적 호조 (중국 호과)",
      description: "단기 실적 부진은 신금 기회에 대한 신규 기회에 집중",
      impactType: "POSITIVE" as const,
      shortTermMovement: "강함",
      midTermMovement: "약함",
      aiAnalysis: "단기 실적 부진은 신금 기회에 대한 신규 기회에 집중",
      sources: ["삼성증권"]
    },
    {
      id: "8",
      date: "2025-02-10",
      title: "삼성증권 목표가 하향 (77,000원)",
      description: "실적 공격 인정에 대한 공청",
      impactType: "NEGATIVE" as const,
      shortTermMovement: "약함",
      midTermMovement: "약함",
      aiAnalysis: "실적 공격 인정에 대한 공청",
      sources: ["삼성증권"]
    },
    {
      id: "9",
      date: "2025-05-01",
      title: "비전 2030 발표 (매출 3배 목표)",
      description: "2030년 매출 3000억 달성 목표 수주한 전망",
      impactType: "POSITIVE" as const,
      shortTermMovement: "약함",
      midTermMovement: "강함",
      aiAnalysis: "장기 비전 공개는 시장에 긍정적 신호를 제공할 수 있음",
      sources: ["회사 공시"]
    },
    {
      id: "10",
      date: "2025-08-28",
      title: "신한투자증권 목표가 하향 (57,000원)",
      description: "실적 공격 인정에 대한 공청",
      impactType: "NEGATIVE" as const,
      shortTermMovement: "약함",
      midTermMovement: "약함",
      aiAnalysis: "단기 실적 부진은 신금 기회에 대한 신규 기회에 집중",
      sources: ["신한투자증권"]
    }
  ],

  historicalPrices: [
    { date: "2022-01-31", price: 52000 },
    { date: "2022-04-29", price: 60000 },
    { date: "2022-07-29", price: 50000 },
    { date: "2022-10-31", price: 45000 },
    { date: "2023-01-31", price: 55000 },
    { date: "2023-04-28", price: 60000 },
    { date: "2023-07-31", price: 52000 },
    { date: "2023-10-31", price: 58000 },
    { date: "2024-01-31", price: 61000 },
    { date: "2024-04-30", price: 70000 },
    { date: "2024-07-31", price: 68000 },
    { date: "2024-10-31", price: 65000 },
    { date: "2025-01-31", price: 62000 },
    { date: "2025-04-30", price: 65000 },
    { date: "2025-07-31", price: 70000 },
    { date: "2025-10-31", price: 75000 },
    { date: "2026-01-31", price: 85000 },
    { date: "2026-02-09", price: 90500 }
  ],

  futurePredictions: {
    rise: {
      probability: 65,
      reasons: [
        "SK하이닉스 및 삼성전자 향 HBM 매출 본격화",
        "신규 장비 포트폴리오 다변화 성공",
        "2026년부터 강한 턴어라운드 전망"
      ]
    },
    neutral: {
      probability: 25,
      reasons: [
        "글로벌 반도체 산업 불확실성",
        "고객 다변화 진행 중"
      ]
    },
    fall: {
      probability: 10,
      reasons: [
        "추가 글로벌 규제 위험",
        "고객 기술력 변화"
      ]
    }
  }
};
