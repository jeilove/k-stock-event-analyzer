# K-Stock Event Analyzer

**Claude Opus AI를 활용한 한국 주식 심층 분석 및 인텔리전스 보고서 생성 도구**

## 기능

- 🤖 **Claude Opus를 이용한 AI 분석**: 심층적인 주식 분석 및 예측
- 📊 **멀티-매트릭 밸류에이션**: PER/PBR 밴드 분석
- 📈 **재무 예측**: 2027년까지의 매출/영업이익 전망
- 📰 **실시간 마켓 인텔리전스**: 주식 관련 최신 뉴스
- 📅 **이벤트 타임라인**: 주요 공시 및 이벤트 분석
- 📄 **PDF 보고서 생성**: 전문가급 분석 리포트 자동 생성

## 기술 스택

- **Frontend**: React 19 + TypeScript + Tailwind CSS
- **AI**: Claude Opus 4 API (`@anthropic-ai/sdk`)
- **차트**: Recharts
- **PDF 내보내기**: jsPDF + html2canvas

## 설치 및 실행

### Prerequisites
- Node.js 18+

### 설치

```bash
npm install
```

### 환경 설정

`.env.local` 파일에 Claude API 키를 설정하세요:

```
VITE_CLAUDE_API_KEY=your_claude_api_key_here
```

Claude API 키는 [https://console.anthropic.com](https://console.anthropic.com)에서 발급받을 수 있습니다.

### 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

## 사용 방법

1. 검색창에 한국 주식 종목명 또는 코드 입력 (예: "삼성전자", "SAMSUNG", "005930")
2. Claude Opus AI가 실시간으로 분석 진행
3. 완료 후 다음 섹션 확인:
   - 📌 **컨센서스 및 리포트**: 증권사 투자의견
   - 💰 **밸류에이션 밴드**: 역사적 가치 평가
   - 📊 **중장기 실적 전망**: 2027년까지 시뮬레이션
   - 📻 **실시간 마켓 인텔리전스**: 최신 뉴스
   - 📈 **주가 및 이벤트 타임라인**: 주요 사건 분석
4. **PDF 리포트** 다운로드 (분석 내용 전체 포함)

## 프로젝트 구조

```
src/
├── App.tsx                    # 메인 컴포넌트
├── services/
│   └── claudeService.ts       # Claude API + 데이터 수집
├── components/
│   ├── StockChart.tsx         # 주가 차트
│   ├── EventCard.tsx          # 이벤트 카드
│   ├── ConsensusSection.tsx   # 컨센서스
│   ├── ValuationSection.tsx   # 밸류에이션
│   ├── FinancialForecast.tsx  # 재무 예측
│   └── NewsFeed.tsx           # 뉴스 피드
├── constants/
│   ├── mockData.ts            # 샘플 데이터 (PDF 기반)
│   └── popularStocks.ts       # 인기 종목 목록
└── types.ts                   # TypeScript 타입 정의
```

## API 및 데이터 출처

- **주식 분석**: Claude Opus 4 API
- **뉴스**: 공개 웹 스크래핑 + 모의 생성
- **재무 데이터**: 무료 금융 API + Claude 생성

## 주요 변경 사항 (Gemini → Claude)

| 항목 | Gemini | Claude |
|------|--------|--------|
| 모델 | Gemini 3 Flash | Opus 4 |
| API | GoogleGenAI | @anthropic-ai/sdk |
| 비용 | 무료 (제한적) | 유료 (더 강력) |
| 응답 품질 | 빠름 | 정확함 |

## 주의사항

- Claude API는 유료 서비스입니다. [API 가격](https://www.anthropic.com/pricing/claude)을 확인하세요.
- 분석 결과는 AI 생성 데이터이며, 실제 투자 결정의 유일한 근거로 사용하지 마세요.
- 개인정보는 저장하지 않습니다.

## License

MIT

