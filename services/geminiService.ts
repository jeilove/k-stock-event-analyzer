import { MarketImpact, StockAnalysis, NewsItem } from "../types";
import { NEXTIN_SAMPLE_DATA } from "../constants/mockData";

const CLAUDE_API_KEY = process.env.VITE_CLAUDE_API_KEY || process.env.CLAUDE_API_KEY;
const CLAUDE_MODEL = "claude-opus-4-20250514";

interface ClaudeMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Claude API를 통해 주식 분석을 수행합니다.
 * 무료 금융 API 데이터와 함께 프롬프트를 구성하여 분석합니다.
 */
async function callClaudeAPI(messages: ClaudeMessage[]): Promise<string> {
  if (!CLAUDE_API_KEY) {
    throw new Error("Claude API 키가 설정되지 않았습니다. VITE_CLAUDE_API_KEY 또는 CLAUDE_API_KEY 환경 변수를 설정하세요.");
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": CLAUDE_API_KEY,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: CLAUDE_MODEL,
      max_tokens: 4000,
      messages: messages
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    const errorMsg = errorData.error?.message || "알 수 없는 오류";
    throw new Error(`Claude API 오류: ${response.status} - ${errorMsg}`);
  }

  const data = await response.json();
  const content = data.content?.[0];
  if (!content || content.type !== "text") {
    throw new Error("Claude API 응답 형식이 올바르지 않습니다.");
  }

  return content.text;
}

/**
 * 뉴스 데이터를 수집합니다.
 * 테스트용 모의 데이터 또는 간단한 스크래핑으로 구성합니다.
 */
export const fetchLatestNews = async (stockName: string): Promise<NewsItem[]> => {
  // 테스트용 모의 뉴스 데이터
  if (stockName.toLowerCase().includes('nextin') || stockName.includes('넥스틴')) {
    return [
      {
        id: "news-1",
        title: "넥스틴, 2026년 턴어라운드 예상...SK하이닉스 HBM 매출 본격화",
        snippet: "국내 반도체 검사장비 업체 넥스틴이 2026년 턴어라운드를 기대하고 있다. SK하이닉스의 HBM(고대역폭 메모리) 생산 증가에 따른 검사장비 수요 증가로 인한 것으로 보인다.",
        source: "머니투데이",
        time: "2026-02-09",
        url: "https://news.naver.com",
        relevance: "HIGH"
      },
      {
        id: "news-2",
        title: "삼성증권, 넥스틴 목표가 110,000원 유지",
        snippet: "삼성증권은 넥스틴에 대해 2026년 강력한 턴어라운드를 전망하며 목표가 110,000원을 제시했다.",
        source: "매경이코노미",
        time: "2026-02-05",
        url: "https://news.naver.com",
        relevance: "HIGH"
      },
      {
        id: "news-3",
        title: "넥스틴, 크로키 웨이 테스트 성공적 진행 중",
        snippet: "반도체 검사장비 업체 넥스틴이 개발 중인 차세대 HBM 검사장비 '크로키'의 웨이퍼 테스트가 성공적으로 진행 중인 것으로 알려졌다.",
        source: "전자신문",
        time: "2025-12-15",
        url: "https://news.naver.com",
        relevance: "HIGH"
      },
      {
        id: "news-4",
        title: "넥스틴, 포트폴리오 다변화 본격화",
        snippet: "중국 시장 의존도 감소를 위해 SK하이닉스, 삼성전자 등 국내 고객사로의 매출 비중을 확대하고 있다.",
        source: "한경비즈니스",
        time: "2025-11-20",
        url: "https://news.naver.com",
        relevance: "MEDIUM"
      },
      {
        id: "news-5",
        title: "중국 반도체 정책 변화, 넥스틴에 긍정 신호",
        snippet: "중국 정부의 반도체 자급률 확대 정책으로 인해 중국 내 DRAM 생산업체들의 설비 투자가 증가할 전망이다.",
        source: "아이뉴스24",
        time: "2025-10-25",
        url: "https://news.naver.com",
        relevance: "MEDIUM"
      }
    ];
  }

  try {
    // 다른 종목의 뉴스는 Claude에 요청
    const messages: ClaudeMessage[] = [
      {
        role: "user",
        content: `한국 주식 "${stockName}"에 대한 최근 핵심 뉴스 5개를 JSON 배열 형식으로 반환해주세요.
        다음 필드를 포함하세요: title, snippet (50자 이내), source, time (YYYY-MM-DD), relevance (HIGH/MEDIUM)
        
        응답은 순수 JSON 배열만 반환하세요. 마크다운이나 설명은 없이.
        [{"title": "...", "snippet": "...", "source": "...", "time": "2026-04-02", "relevance": "HIGH"}, ...]`
      }
    ];

    const response = await callClaudeAPI(messages);
    const cleanedJson = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const newsData = JSON.parse(cleanedJson);
    
    return newsData.map((item: any, idx: number) => ({
      ...item,
      id: `news-${idx}`,
      url: "https://news.naver.com"
    }));
  } catch (error) {
    console.error("News fetch error:", error);
    return []; // 뉴스는 실패해도 전체 흐름 유지
  }
};

/**
 * 주식 분석을 수행합니다.
 * Claude Opus API를 사용하여 심층 분석 데이터를 생성합니다.
 */
export const analyzeStockEvents = async (stockName: string): Promise<StockAnalysis> => {
  // 테스트용 모의 데이터: "넥스틴" 검색 시 PDF 기반 데이터 반환
  if (stockName.toLowerCase().includes('nextin') || stockName.includes('넥스틴')) {
    return NEXTIN_SAMPLE_DATA as StockAnalysis;
  }

  const analysisPrompt = `
당신은 한국 주식 분석 전문가입니다.

"${stockName}" 주식에 대해 다음 정보를 포함한 심층 분석을 수행하세요.
모든 데이터는 최신 시장 상황을 반영해야 하며, 필드는 반드시 숫자로 채워져야 합니다.

1. 주가 이벤트: 최근 4년간 주요 이벤트 최소 15개
   - 각 이벤트는 shortTermMovement, midTermMovement, aiAnalysis 필드 포함
   
2. 재무 데이터: 2022-2024 실적, 2025-2027 전망
   - revenue와 profit은 억원 단위 정수로 표기
   
3. 밸류에이션 밴드 (월별 시계열):
   - perBands, pbrBands: high > avg > low 관계 준수
   - 각 항목: date, price, high, avg, low, isForecast 필드
   
4. 컨센서스: 최근 3개월 증권사 목표가 및 의견

응답 형식 (순수 JSON, 마크다운 없음):
{
  "stockName": "종목명",
  "ticker": "티커",
  "summary": "100자 이상 분석 요약",
  "financials": [{"year": "2022", "revenue": 1000, "profit": 500, "isForecast": false}, ...],
  "valuation": {
    "currentPER": 15.5,
    "currentPBR": 1.2,
    "forwardPER": 12.0,
    "forwardPBR": 1.0,
    "perBands": [{"date": "2022-01", "price": 50000, "high": 20, "avg": 15, "low": 10, "isForecast": false}, ...],
    "pbrBands": [{"date": "2022-01", "price": 50000, "high": 2.5, "avg": 1.8, "low": 1.0, "isForecast": false}, ...]
  },
  "events": [{"id": "1", "date": "2022-01-15", "title": "...", "description": "...", "impactType": "POSITIVE", "shortTermMovement": "상승", "midTermMovement": "강세", "aiAnalysis": "...", "sources": ["출처1"]}],
  "historicalPrices": [{"date": "2022-01-01", "price": 50000}, ...],
  "analystConsensus": {
    "rating": "BUY",
    "targetPrice": "60000",
    "consensusScore": 4.2,
    "keyOpinions": ["의견1", "의견2"],
    "recentReports": [{"date": "2026-02-01", "institution": "증권사", "analyst": "분석가", "title": "...", "summary": "...", "targetPrice": "60000"}]
  }
}
`;

  try {
    const messages: ClaudeMessage[] = [
      {
        role: "user",
        content: analysisPrompt
      }
    ];

    const response = await callClaudeAPI(messages);
    const cleanedJson = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const analysis = JSON.parse(cleanedJson) as StockAnalysis;
    
    return analysis;
  } catch (error: any) {
    console.error("Stock analysis error:", error);
    const errorMsg = error.message || "알 수 없는 오류";
    throw new Error(`분석 실패: ${errorMsg}`);
  }
};
