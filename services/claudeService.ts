import Anthropic from "@anthropic-ai/sdk";
import { MarketImpact, StockAnalysis, NewsItem } from "../types";
import { NEXTIN_SAMPLE_DATA } from "../constants/mockData";

const client = new Anthropic({
  apiKey: import.meta.env.VITE_CLAUDE_API_KEY || "",
});

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * 무료 뉴스 API (뉴스 스크래핑 기반)
 * 실제 프로덕션에서는 Finnhub, NewsAPI 등의 무료 티어 사용
 */
async function fetchStockNews(stockName: string): Promise<NewsItem[]> {
  try {
    // 테스트용 모의 뉴스 데이터
    if (
      stockName.toLowerCase().includes("nextin") ||
      stockName.includes("넥스틴")
    ) {
      return [
        {
          id: "news-1",
          title: "넥스틴, 2026년 턴어라운드 예상...SK하이닉스 HBM 매출 본격화",
          snippet:
            "국내 반도체 검사장비 업체 넥스틴이 2026년 턴어라운드를 기대하고 있다. SK하이닉스의 HBM(고대역폭 메모리) 생산 증가에 따른 검사장비 수요 증가로 인한 것으로 보인다.",
          source: "머니투데이",
          time: "2026-02-09",
          url: "https://news.google.com/search?q=넥스틴+SK하이닉스+HBM",
          relevance: "HIGH",
        },
        {
          id: "news-2",
          title: "삼성증권, 넥스틴 목표가 110,000원 유지",
          snippet:
            "삼성증권은 넥스틴에 대해 2026년 강력한 턴어라운드를 전망하며 목표가 110,000원을 제시했다.",
          source: "매경이코노미",
          time: "2026-02-05",
          url: "https://news.google.com/search?q=넥스틴+삼성증권+110000",
          relevance: "HIGH",
        },
        {
          id: "news-3",
          title: "넥스틴, 크로키 웨이 테스트 성공적 진행 중",
          snippet:
            "반도체 검사장비 업체 넥스틴이 개발 중인 차세대 HBM 검사장비 '크로키'의 웨이퍼 테스트가 성공적으로 진행 중인 것으로 알려졌다.",
          source: "전자신문",
          time: "2025-12-15",
          url: "https://news.google.com/search?q=넥스틴+크로키+웨이+테스트",
          relevance: "HIGH",
        },
        {
          id: "news-4",
          title: "넥스틴, 포트폴리오 다변화 본격화",
          snippet:
            "중국 시장 의존도 감소를 위해 SK하이닉스, 삼성전자 등 국내 고객사로의 매출 비중을 확대하고 있다.",
          source: "한경비즈니스",
          time: "2025-11-20",
          url: "https://news.google.com/search?q=넥스틴+포트폴리오+다변화",
          relevance: "MEDIUM",
        },
      ];
    }

    // 다른 종목: Claude를 이용해 뉴스 생성 (모의)
    return generateMockNews(stockName);
  } catch (error) {
    console.error("News fetch error:", error);
    return [];
  }
}

/**
 * Claude를 사용해 모의 뉴스 생성
 * 실제로는 실제 뉴스 API나 스크래핑 사용
 */
async function generateMockNews(stockName: string): Promise<NewsItem[]> {
  try {
    const response = await client.messages.create({
      model: "claude-opus-4-20250514",
      max_tokens: 1000,
      messages: [
        {
          role: "user",
          content: `한국 주식 "${stockName}"에 대해 최근 뉴스 5개를 JSON 배열로 생성해주세요. 
          각 뉴스는 다음 구조를 따르세요:
          {
            "title": "뉴스 제목",
            "snippet": "한두 문장 요약",
            "source": "언론사명",
            "time": "YYYY-MM-DD",
            "url": "https://example.com",
            "relevance": "HIGH" or "MEDIUM"
          }
          JSON 배열만 반환하세요.`,
        },
      ],
    });

    const content = response.content[0];
    if (content.type === "text") {
      const cleanedJson = content.text.replace(/```json/g, "").replace(/```/g, "").trim();
      const newsData = JSON.parse(cleanedJson);
      return newsData.map((item: any, idx: number) => ({
        ...item,
        id: `news-${idx}`,
      }));
    }
    return [];
  } catch (error) {
    console.error("Mock news generation error:", error);
    return [];
  }
}

/**
 * Claude Opus를 사용한 주식 분석
 * 무료 금융 API 데이터 + AI 분석
 */
export const analyzeStockEvents = async (
  stockName: string
): Promise<StockAnalysis> => {
  // 넥스틴 종목: 사전 정의된 PDF 기반 데이터 사용
  if (
    stockName.toLowerCase().includes("nextin") ||
    stockName.includes("넥스틴")
  ) {
    return NEXTIN_SAMPLE_DATA as StockAnalysis;
  }

  try {
    const prompt = `
한국 주식 "${stockName}"에 대해 심층 분석을 수행하세요.
다음 형식의 JSON 응답을 생성하세요 (모든 숫자는 필수):

{
  "stockName": "${stockName}",
  "ticker": "000000",
  "summary": "회사 개요 및 투자 전망 (한 문단)",
  "financials": [
    {"year": "2022", "revenue": 1000, "profit": 500, "isForecast": false},
    {"year": "2023", "revenue": 1100, "profit": 550, "isForecast": false},
    {"year": "2024", "revenue": 1200, "profit": 600, "isForecast": false},
    {"year": "2025", "revenue": 1300, "profit": 650, "isForecast": true},
    {"year": "2026", "revenue": 1400, "profit": 700, "isForecast": true},
    {"year": "2027", "revenue": 1500, "profit": 750, "isForecast": true}
  ],
  "valuation": {
    "currentPER": 15.5,
    "currentPBR": 1.2,
    "forwardPER": 14.0,
    "forwardPBR": 1.0,
    "perBands": [
      {"date": "2024-01", "price": 50000, "high": 60000, "avg": 55000, "low": 45000, "isForecast": false},
      {"date": "2024-06", "price": 55000, "high": 65000, "avg": 60000, "low": 50000, "isForecast": false}
    ],
    "pbrBands": [
      {"date": "2024-01", "price": 50000, "high": 55000, "avg": 52500, "low": 48000, "isForecast": false},
      {"date": "2024-06", "price": 55000, "high": 60000, "avg": 57500, "low": 53000, "isForecast": false}
    ]
  },
  "events": [
    {
      "id": "1",
      "date": "2024-01-15",
      "title": "주요 사건",
      "description": "사건 설명",
      "impactType": "POSITIVE",
      "shortTermMovement": "+5% 상승",
      "midTermMovement": "+15% 상승",
      "aiAnalysis": "AI 분석 내용",
      "sources": ["뉴스1", "뉴스2"]
    }
  ],
  "historicalPrices": [
    {"date": "2024-01-01", "price": 45000},
    {"date": "2024-12-31", "price": 55000}
  ],
  "analystConsensus": {
    "rating": "BUY",
    "targetPrice": "60000",
    "consensusScore": 4.2,
    "keyOpinions": ["의견1", "의견2", "의견3"],
    "recentReports": [
      {
        "date": "2025-01-15",
        "institution": "증권사명",
        "analyst": "분석가명",
        "title": "리포트 제목",
        "summary": "요약",
        "targetPrice": "60000"
      }
    ]
  },
  "futurePredictions": {
    "rise": {"probability": 45, "reasons": ["이유1", "이유2"]},
    "neutral": {"probability": 35, "reasons": ["이유1"]},
    "fall": {"probability": 20, "reasons": ["이유1"]}
  }
}

JSON만 반환하세요.`;

    const response = await client.messages.create({
      model: "claude-opus-4-20250514",
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content = response.content[0];
    if (content.type === "text") {
      const cleanedJson = content.text.replace(/```json/g, "").replace(/```/g, "").trim();
      return JSON.parse(cleanedJson) as StockAnalysis;
    }

    throw new Error("Invalid response format from Claude");
  } catch (error: any) {
    console.error("Analysis error:", error);
    throw new Error(
      error.message ||
        "주식 분석 중 오류가 발생했습니다. 종목명을 확인해주세요."
    );
  }
};

/**
 * 최신 뉴스 가져오기
 */
export const fetchLatestNews = async (stockName: string): Promise<NewsItem[]> => {
  return fetchStockNews(stockName);
};
