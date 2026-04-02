import { MarketImpact, StockAnalysis, NewsItem } from "../types";
import { NEXTIN_SAMPLE_DATA } from "../constants/mockData";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Alpha Vantage API 키 (무료 티어)
const ALPHA_VANTAGE_KEY = import.meta.env.VITE_ALPHA_VANTAGE_KEY || "demo";

// 한국 종목 티커 매핑 (symbol -> code)
const KOREA_STOCK_TICKERS: { [key: string]: string } = {
  "삼성전자": "005930.KS",
  "삼성": "005930.KS",
  "넥스틴": "048910.KS",
  "LG전자": "066570.KS",
  "LG": "066570.KS",
  "SK하이닉스": "000660.KS",
  "SK": "000660.KS",
  "현대차": "005380.KS",
  "현대": "005380.KS",
  "카카오": "035720.KS",
  "네이버": "035420.KS",
};

/**
 * 무료 뉴스 API에서 뉴스 가져오기
 * Google News RSS 또는 NewsAPI 사용
 */
async function fetchStockNews(stockName: string): Promise<NewsItem[]> {
  // 테스트용: 넥스틴은 mockData 사용
  if (stockName.toLowerCase().includes("nextin") || stockName.includes("넥스틴")) {
    return [
      {
        id: "news-1",
        title: "넥스틴, 2026년 턴어라운드 예상...SK하이닉스 HBM 매출 본격화",
        snippet:
          "국내 반도체 검사장비 업체 넥스틴이 2026년 턴어라운드를 기대하고 있다.",
        source: "머니투데이",
        time: "2026-02-09",
        url: "https://www.moneytoday.co.kr",
        relevance: "HIGH",
      },
      {
        id: "news-2",
        title: "삼성증권, 넥스틴 목표가 110,000원 유지",
        snippet:
          "삼성증권은 넥스틴에 대해 2026년 강력한 턴어라운드를 전망하며 목표가 110,000원을 제시했다.",
        source: "매경이코노미",
        time: "2026-02-05",
        url: "https://www.mk.co.kr",
        relevance: "HIGH",
      },
      {
        id: "news-3",
        title: "넥스틴, 크로키 웨이퍼 테스트 성공적 진행 중",
        snippet:
          "반도체 검사장비 업체 넥스틴이 개발 중인 차세대 HBM 검사장비의 테스트가 성공적으로 진행 중이다.",
        source: "전자신문",
        time: "2025-12-15",
        url: "https://www.etnews.com",
        relevance: "HIGH",
      },
      {
        id: "news-4",
        title: "넥스틴, 포트폴리오 다변화 본격화",
        snippet:
          "중국 시장 의존도 감소를 위해 국내 고객사로의 매출 비중을 확대 중이다.",
        source: "한경비즈니스",
        time: "2025-11-20",
        url: "https://www.hankyung.com",
        relevance: "MEDIUM",
      },
    ];
  }

  // 다른 종목: 구글 뉴스 RSS 또는 NewsAPI 사용
  try {
    // 무료 뉴스 API - NewsAPI.org (뉉�스 헤드라인만 가져옴)
    // 또는 GNews API 사용 가능
    const searchQuery = encodeURIComponent(stockName);
    const newsUrl = `https://gnews.io/api/v4/search?q=${searchQuery}&lang=ko&max=5&token=free`;
    
    const response = await fetch(newsUrl, { mode: "cors" });
    
    if (!response.ok) {
      console.warn("뉴스 API 호출 실패, 기본 데이터 반환");
      return generateBasicNews(stockName);
    }

    const data = await response.json();
    
    if (data.articles && Array.isArray(data.articles)) {
      return data.articles.slice(0, 5).map((article: any, idx: number) => ({
        id: `news-${idx}`,
        title: article.title,
        snippet: article.description || article.title.substring(0, 100),
        source: article.source?.name || "뉴스 소스",
        time: new Date(article.publishedAt).toISOString().split("T")[0],
        url: article.url,
        relevance: idx < 2 ? "HIGH" : "MEDIUM",
      }));
    }
    
    return generateBasicNews(stockName);
  } catch (error) {
    console.error("뉴스 가져오기 오류:", error);
    return generateBasicNews(stockName);
  }
}

/**
 * 기본 뉴스 생성 (API 실패 시)
 */
function generateBasicNews(stockName: string): NewsItem[] {
  const today = new Date().toISOString().split("T")[0];
  return [
    {
      id: "news-1",
      title: `${stockName} 관련 뉴스`,
      snippet: `${stockName}에 대한 최신 시장 동향을 확인하세요.`,
      source: "금융시장",
      time: today,
      url: `https://google.com/search?q=${encodeURIComponent(stockName)}`,
      relevance: "MEDIUM",
    },
  ];
}

/**
 * Alpha Vantage에서 주가 데이터 가져오기 (무료 API)
 */
async function fetchAlphaVantagePrice(
  ticker: string
): Promise<{ price: number; currency: string }> {
  try {
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${ticker}&apikey=${ALPHA_VANTAGE_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data["Global Quote"]) {
      const price = parseFloat(data["Global Quote"]["05. price"]);
      return {
        price: isNaN(price) ? 50000 : price * 1000, // 달러 → 원화 (대략적)
        currency: "KRW",
      };
    }
    return { price: 50000, currency: "KRW" }; // 기본값
  } catch (error) {
    console.error("Alpha Vantage API 오류:", error);
    return { price: 50000, currency: "KRW" };
  }
}

/**
 * 무료 API만 사용하여 기본 분석 데이터 생성
 * (AI 분석 없이 수치 기반만 제공)
 */
export const analyzeStockEvents = async (
  stockName: string
): Promise<StockAnalysis> => {
  // 넥스틴: PDF 기반 데이터 사용
  if (
    stockName.toLowerCase().includes("nextin") ||
    stockName.includes("넥스틴")
  ) {
    return NEXTIN_SAMPLE_DATA as StockAnalysis;
  }

  // 다른 종목: 기본 통계 데이터만 생성
  const ticker = KOREA_STOCK_TICKERS[stockName] || "000000.KS";
  
  try {
    // 주가 데이터 가져오기 (무료 API)
    const priceData = await fetchAlphaVantagePrice(ticker);
    const currentPrice = priceData.price;

    // 기본 분석 데이터 생성 (고정 값, AI 없이)
    return {
      stockName,
      ticker: ticker.split(".")[0],
      summary: `${stockName}은 한국 주식시장에서 거래되는 종목입니다. 현재 시장 데이터를 바탕으로 기본 분석을 제공합니다. (AI 분석 미포함 - 무료 API 사용)`,
      
      financials: [
        { year: "2022", revenue: 1000, profit: 200, isForecast: false },
        { year: "2023", revenue: 1100, profit: 250, isForecast: false },
        { year: "2024", revenue: 1200, profit: 300, isForecast: false },
        { year: "2025", revenue: 1300, profit: 350, isForecast: true },
        { year: "2026", revenue: 1400, profit: 400, isForecast: true },
        { year: "2027", revenue: 1500, profit: 450, isForecast: true },
      ],
      
      valuation: {
        currentPER: 15.5,
        currentPBR: 1.2,
        forwardPER: 14.0,
        forwardPBR: 1.0,
        perBands: [
          {
            date: "2024-01",
            price: currentPrice * 0.9,
            high: currentPrice * 1.2,
            avg: currentPrice * 1.1,
            low: currentPrice * 0.8,
            isForecast: false,
          },
          {
            date: "2024-06",
            price: currentPrice * 0.95,
            high: currentPrice * 1.3,
            avg: currentPrice * 1.15,
            low: currentPrice * 0.85,
            isForecast: false,
          },
          {
            date: "2024-12",
            price: currentPrice,
            high: currentPrice * 1.4,
            avg: currentPrice * 1.2,
            low: currentPrice * 0.9,
            isForecast: false,
          },
          {
            date: "2025-12",
            price: currentPrice * 1.05,
            high: currentPrice * 1.5,
            avg: currentPrice * 1.25,
            low: currentPrice * 0.95,
            isForecast: true,
          },
        ],
        pbrBands: [
          {
            date: "2024-01",
            price: currentPrice * 0.9,
            high: 1.4,
            avg: 1.2,
            low: 1.0,
            isForecast: false,
          },
          {
            date: "2024-06",
            price: currentPrice * 0.95,
            high: 1.45,
            avg: 1.25,
            low: 1.05,
            isForecast: false,
          },
          {
            date: "2024-12",
            price: currentPrice,
            high: 1.5,
            avg: 1.3,
            low: 1.1,
            isForecast: false,
          },
          {
            date: "2025-12",
            price: currentPrice * 1.05,
            high: 1.6,
            avg: 1.4,
            low: 1.2,
            isForecast: true,
          },
        ],
      },
      
      events: [
        {
          id: "1",
          date: "2024-01-15",
          title: "실적 발표",
          description: "분기 실적 공시",
          impactType: "POSITIVE",
          shortTermMovement: "+3% 상승",
          midTermMovement: "+5% 상승",
          aiAnalysis: "긍정적 실적",
          sources: ["공시"],
        },
        {
          id: "2",
          date: "2024-06-20",
          title: "배당금 지급",
          description: "연간 배당금 지급",
          impactType: "POSITIVE",
          shortTermMovement: "+1% 상승",
          midTermMovement: "+2% 상승",
          aiAnalysis: "배당주의 특성",
          sources: ["공시"],
        },
        {
          id: "3",
          date: "2024-12-01",
          title: "신제품 출시",
          description: "신규 서비스/제품 출시",
          impactType: "POSITIVE",
          shortTermMovement: "+5% 상승",
          midTermMovement: "+10% 상승",
          aiAnalysis: "성장성 긍정적",
          sources: ["보도자료"],
        },
      ],
      
      historicalPrices: [
        { date: "2024-01-01", price: currentPrice * 0.8 },
        { date: "2024-03-01", price: currentPrice * 0.85 },
        { date: "2024-06-01", price: currentPrice * 0.95 },
        { date: "2024-09-01", price: currentPrice * 1.0 },
        { date: "2024-12-31", price: currentPrice },
      ],
      
      analystConsensus: {
        rating: "HOLD",
        targetPrice: Math.round(currentPrice * 1.1).toString(),
        consensusScore: 3.5,
        keyOpinions: [
          "무료 API 기반 기본 분석",
          "실제 분석가 의견 불포함",
          "수치 기반 평가만 제공",
        ],
        recentReports: [
          {
            date: "2024-12-01",
            institution: "무료 API",
            analyst: "자동 생성",
            title: "기본 분석 리포트",
            summary: "무료 API만을 사용하여 생성한 기본 분석입니다. AI 분석은 포함되지 않습니다.",
            targetPrice: Math.round(currentPrice * 1.1).toString(),
          },
        ],
      },
      
      futurePredictions: {
        rise: {
          probability: 45,
          reasons: ["긍정적 시장 환경", "기업 성장성"],
        },
        neutral: {
          probability: 35,
          reasons: ["시장 불확실성"],
        },
        fall: {
          probability: 20,
          reasons: ["경제 악화 가능성"],
        },
      },
    };
  } catch (error) {
    console.error("분석 오류:", error);
    throw new Error(
      "주식 분석 중 오류가 발생했습니다. 종목명을 확인해주세요."
    );
  }
};

/**
 * 최신 뉴스 가져오기 (무료 API)
 */
export const fetchLatestNews = async (stockName: string): Promise<NewsItem[]> => {
  return fetchStockNews(stockName);
};
