import type { RankingPage } from './data';
import artwork from '../../data/rankings/trend-assets.json';

const CHECKED = '2026.11.26';
const AI_SOURCE = 'https://nwww.newsis.com/view/NISX20261110_0003861516';
const TGA_SOURCE = 'https://thegameawards.com/categories';
const TGA_WINNERS = 'https://store.epicgames.com/news/the-game-awards-2026-winners-nominees-list';
const BOOK_SOURCE = 'https://www.gangneungnews.kr/news/articleView.html?idxno=70408';
const TRAVEL_SOURCE = 'https://digitalchosun.dizzo.com/site/data/html_dir/2026/11/25/2026112580066.html';

export const aiAppUsers = [
  { name: '챗GPT', users: 2551 }, { name: '제미나이', users: 914 }, { name: '클로드', users: 500 },
  { name: '코파일럿', users: 195 }, { name: '퍼플렉시티', users: 134 }, { name: '그록', users: 129 },
  { name: '에이닷', users: 89 }, { name: '제미나이 노트북', users: 73 }, { name: '뤼튼', users: 37 }, { name: '마누스 AI', users: 30 },
];

export const tgaAwards = [
  { name: 'Grand Theft Auto VI', count: 8, note: 'GTA VI · 올해의 게임 포함 8관왕', source: TGA_SOURCE },
  { name: 'Pokémon Pokopia', count: 2, note: '포켓몬 포코피아 · 패밀리·시뮬레이션/전략', source: TGA_WINNERS },
  { name: 'Big Walk', count: 2, note: '게임즈 포 임팩트·멀티플레이', source: TGA_WINNERS },
];

export const bookCharts = [
  { name: '교보문고', period: '2026.11.14~11.20', type: '종합 주간 베스트', titles: ['가호', '트렌드 코리아 2027', '흔한남매 22', '싯다르타', '한국사 이상현상 연구원'] },
  { name: '예스24', period: '2026.11.17~11.23', type: '국내도서 주간 베스트', titles: ['가호', '100일의 거짓말 대본집 세트', '서늘한 대화', '싯다르타', '공부의 종말'] },
  { name: '알라딘', period: '2026.11.16~11.22', type: '국내도서 종합 주간 베스트', titles: ['공부의 종말', '흔한남매 22', '싯다르타', '가호', '서늘한 대화'] },
];

const bookTitles = [...new Set(bookCharts.flatMap(chart => chart.titles))].sort((a, b) => a.localeCompare(b, 'ko'));
const images = artwork as Record<string, { file: string; source: string }>;

export const trendPages: RankingPage[] = [
  {
    slug: 'korea-ai-app-users', title: '한국인이 많이 쓰는 AI 앱 TOP 10', category: 'IT·게임',
    date: '2026년 10월 · 11월 26일 확인', auditDate: CHECKED,
    basis: '와이즈앱·리테일 · 한국 안드로이드·iOS 표본 추정 · 범용 대화형 AI 전용 앱 MAU',
    dataLabel: '2026년 10월 모바일 앱 월간 활성 사용자',
    description: '같은 조사에서 공개한 2026년 10월 범용 대화형 AI 앱의 한국 월간 활성 사용자 상위 10개입니다. 챗GPT가 약 2,551만명으로 1위입니다. 웹 방문자·유료 가입자·전 세계 사용자를 합친 수치가 아니며, 모바일 표본조사로 추정한 값입니다.',
    source: '와이즈앱·리테일 조사 · 2026.11.10 뉴시스 보도', sourceUrl: AI_SOURCE,
    rows: aiAppUsers.map((r, i) => ({ name: r.name, value: `약 ${r.users.toLocaleString('en-US')}만명`, note: '국내 모바일 앱 MAU · 표본 추정', rank: i + 1, sourceUrl: AI_SOURCE })),
    faq: [
      ['한국에서 가장 많이 쓰는 AI 앱은?', '이 조사에서 2026년 10월 챗GPT의 국내 모바일 앱 월간 활성 사용자는 약 2,551만명으로 가장 많았습니다.'],
      ['제미나이와 클로드는 몇 명인가요?', '같은 조사에서 제미나이 약 914만명, 클로드 약 500만명입니다.'],
      ['AI 성능 순위인가요?', '아닙니다. 사용 규모를 비교한 순위로 답변 품질·정확도·유료 이용자 수를 뜻하지 않습니다.'],
      ['다른 조사와 숫자가 다른 이유는?', '표본, 추정 방식, 앱 분류가 다르기 때문입니다. 이 표는 와이즈앱·리테일의 같은 기준월 조사만 사용하며 다른 기관 자료를 섞지 않습니다.'],
      ['제미나이 노트북은 어떤 표기인가요?', '선택한 조사 보도에 사용된 앱 이름을 그대로 표시했습니다. 다른 앱과 임의로 합산하지 않습니다.'],
    ],
  },
  {
    slug: 'the-game-awards-nominations-2026', title: '2026 게임어워드 최다 수상 게임 TOP 3', category: 'IT·게임',
    date: '2026.12.10 시상식 · 12월 14일 확인', auditDate: '2026.12.14',
    basis: 'The Game Awards 2026 · 2개 이상 수상한 게임 · Players’ Voice 포함 · 공동 순위',
    dataLabel: '2026 TGA 수상 횟수',
    description: '2026 게임어워드에서 두 개 이상의 상을 받은 게임을 비교합니다. GTA VI가 올해의 게임과 Players’ Voice를 포함해 8관왕을 차지했고, Pokémon Pokopia와 Big Walk가 각각 2관왕으로 공동 2위입니다. 후보 지명 횟수·판매량 순위가 아닙니다.',
    source: 'The Game Awards 공식 수상 결과 · Epic Games 수상 목록 교차 확인', sourceUrl: TGA_SOURCE,
    sources: [{ name: '전체 수상 목록 교차 확인 · Epic Games', url: TGA_WINNERS }],
    rows: tgaAwards.map(r => ({ name: r.name, value: `${r.count}관왕`, note: r.note, rank: tgaAwards.findIndex(other => other.count === r.count) + 1, sourceUrl: r.source,
      ...(images[r.name] ? { image: `/ranking-images/trends/${images[r.name].file}`, imageSource: images[r.name].source } : {}),
    })),
    faq: [
      ['2026 게임어워드 올해의 게임은?', 'Grand Theft Auto VI가 올해의 게임을 수상했습니다. 전체 수상 횟수도 8개로 가장 많습니다.'],
      ['GTA VI는 어떤 상을 받았나요?', '올해의 게임·게임 디렉션·내러티브·음악·오디오·연기·액션/어드벤처와 팬 투표인 Players’ Voice를 받았습니다.'],
      ['공동 2위 게임은?', 'Pokémon Pokopia와 Big Walk가 각각 두 개의 상을 받아 공동 2위입니다.'],
      ['왜 TOP 3만 보여주나요?', '두 개 이상 수상한 게임이 세 작품뿐이기 때문입니다. 한 개씩 받은 다수의 게임을 임의의 순서로 나누지 않습니다.'],
    ],
  },
  {
    slug: 'year-end-travel-city-searches-2026', title: '연말 해외여행 인기 도시 TOP 3', category: '라이프',
    date: '2026.11.16~12.20 여행 일정 · 11월 26일 확인', auditDate: CHECKED,
    basis: '호텔스컴바인·카약 · 한국인 항공권 검색 · 공개된 도시 상위 3곳',
    dataLabel: '2026.11.25 발표 · 11.16~12.20 출발·여행 일정 검색',
    description: '호텔스컴바인·카약이 2026년 11월 16일~12월 20일 여행 일정을 대상으로 분석한 한국인 항공권 검색 자료입니다. 공개된 도시 순위는 오사카·후쿠오카·도쿄 순입니다. 이 기간의 여행에 대한 사전 검색이며, 실제 출국자나 예약 확정 건수 순위가 아닙니다.',
    source: '호텔스컴바인·카약 분석 · 2026.11.25 보도', sourceUrl: TRAVEL_SOURCE, hideBars: true,
    sources: [{ name: '동일 발표 교차 확인 · 호텔앤레스토랑', url: 'https://www.hotelrestaurant.co.kr/news/articleView.html?idxno=22589' }],
    rows: ['오사카', '후쿠오카', '도쿄'].map((name, i) => ({ name, value: `검색 ${i + 1}위`, note: '일본 · 한국인 항공권 검색량 순위', rank: i + 1, sourceUrl: TRAVEL_SOURCE })),
    faq: [
      ['연말 해외여행 검색 1위 도시는?', '선택한 호텔스컴바인·카약 자료에서 오사카가 1위이며, 후쿠오카와 도쿄가 뒤를 이었습니다.'],
      ['집계 기간이 아직 끝나지 않았는데 어떻게 순위가 있나요?', '11월 16일~12월 20일은 검색한 여행의 일정 범위입니다. 여행 종료 뒤의 실적이 아니라 11월 25일 발표된 사전 검색 분석입니다. 검색 관측 기간 자체는 인용 자료에 별도로 공개되지 않았습니다.'],
      ['검색량이나 가격도 알 수 있나요?', '인용 자료에 도시별 검색 건수와 가격은 공개되지 않아 숫자를 추정하지 않습니다.'],
      ['왜 TOP 3만 보여주나요?', '보도에서 도시별 순서를 확인할 수 있는 범위가 상위 3곳이기 때문입니다. 국가 검색 비중을 도시 순위에 섞지 않습니다.'],
    ],
  },
  {
    slug: 'weekly-bookstore-bestsellers', title: '이번 주 서점별 베스트셀러 비교', category: '미디어',
    date: '2026년 11월 서점별 주간 · 11월 26일 확인', auditDate: CHECKED, unranked: true, hideBars: true,
    basis: '교보문고·예스24·알라딘 각 TOP 5 · 집계 기간·집계 방식 상이 · 통합 순위 없음',
    dataLabel: '2026.11.26 보도에 수록된 서점별 주간 차트',
    description: '세 서점의 공개 주간 TOP 5를 나란히 비교합니다. 교보문고는 11월 14~20일, 예스24는 11월 17~23일, 알라딘은 11월 16~22일 자료입니다. 가호는 교보문고·예스24에서 1위, 공부의 종말은 알라딘에서 1위입니다. 집계 기간과 방식이 달라 순위나 점수를 합산하지 않습니다.',
    source: '강릉뉴스 · 2026.11.26 서점별 주간 차트 표', sourceUrl: BOOK_SOURCE,
    comparison: {
      caption: '서점별 주간 TOP 5 · 각 열은 해당 서점 안에서의 순위입니다.',
      columns: bookCharts.map(c => ({ name: c.name, period: c.period, description: c.type })),
      rows: [0, 1, 2, 3, 4].map(i => ({ rank: i + 1, values: bookCharts.map(c => c.titles[i]) })),
    },
    rows: bookTitles.map(name => ({ name, value: bookCharts.map(c => { const rank = c.titles.indexOf(name); return `${c.name} ${rank < 0 ? 'TOP 5 밖' : `${rank + 1}위`}`; }).join(' · '), note: '서점별 공개 TOP 5 비교 · 가나다순 목록', sourceUrl: BOOK_SOURCE })),
    faq: [
      ['이번 주 세 서점에서 모두 1위인 책이 있나요?', '이 자료에서는 없습니다. 가호가 교보문고·예스24에서 1위이고 공부의 종말이 알라딘에서 1위입니다.'],
      ['서점마다 순위가 다른 이유는?', '집계 기간, 판매 채널, 주문·판매 반영 방식, 구매층이 다릅니다. 같은 기간의 전체 시장 판매량으로 해석할 수 없습니다.'],
      ['종합 1위나 평균 순위를 만들지 않나요?', '만들지 않습니다. 서점별 기준이 다른 상태에서 순위를 더하거나 평균 내면 실제 판매량 순위처럼 오해할 수 있습니다.'],
      ['TOP 5 밖이면 판매되지 않는 책인가요?', '아닙니다. 이 비교표의 공개 상위 5개에 포함되지 않았다는 뜻이며 전체 순위·판매량이 0이라는 뜻이 아닙니다.'],
      ['표는 어느 시점의 자료인가요?', '2026년 11월 26일 보도에 수록된 주간 차트를 보관한 자료입니다. 각 서점의 현재 화면은 이후 갱신될 수 있습니다.'],
    ],
  },
];
