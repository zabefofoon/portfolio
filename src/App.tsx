import { ChevronDown } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import ScrollGears from './ScrollGears'
import SectionNav from './SectionNav'
import SmoothScroll from './SmoothScroll'

const GearBackground = lazy(() => import('./GearBackground'))
const TechnologyChart = lazy(() => import('./TechnologyChart'))

type Project = {
  name: string
  url: string
  thumbnail?: string
  thumbnail_width?: string
  pointColor?: string
  summary: string
  period: string
  features: string[]
  featureGroups?: { title: string; items: { label: string; description: string }[] }[]
  technologies: string[]
}

function App() {
  const [expandedCompanies, setExpandedCompanies] = useState<string[]>([])
  const education = [
    {
      period: '2011.02 ~ 2014.02',
      title: `서울 인문계 광양고등학교 졸업`,
      items: [],
    },
    {
      period: '2014.02 ~ 2020.02',
      title: `4년제 국립 한경대 시각디자인과 졸업`,
      items: [],
    },
    {
      period: '2015.08 ~ 2017.05',
      title: `육군 수도방위사령부 공병 복무`,
      items: [],
    },
  ]

  const timelines = [
    {
      period: '2019.12 ~ 2023.11',
      title: `이커머스 전문 IT기업 <b class="text-blue-500">UZEN</b> 입사`,
      items: [
        '온라인 쇼핑몰 <b>ZEROGRAM</b> 구축부터 운영',
        '사내 라이브러리 <b>@g1cloud </b>제작 참여',
        '로우코드 에디터 <b>페이지빌더</b> 구축',
        '온라인 쇼핑몰 <b>바이린</b> 구축부터 운영',
      ],
    },
    {
      period: '2023.11 ~ 2024.07',
      title: `SK계열 미디어렙사 대기업 <b class="text-blue-500">인크로스</b> 입사`,
      items: [
        '쇼핑몰 <b>T deal</b> 개발',
        '이커머스 플랫폼 <b>B Deal</b> 개발',
        '광고주 리포트 <b>Nboard</b> 개발',
        'SK그룹 광고 집행 관리 PoC 개발',
      ],
    },
    {
      period: '2024.08 ~ 재직중',
      title: `스타트업 <b class="text-blue-500">크리에이블</b> 입사`,
      items: [
        '수익창출 플랫폼 <b>짤스튜디오</b> 유지보수',
        'TTS 서비스 <b>AI Studio</b> 구축',
        '광고플랫폼 <b>Connect Studio</b> 구축',
        '<b>MCN 전용 짤스튜디오</b> 구축',
        '앱테크 서비스 <b>고고고</b> 구축',
        '음원유통서비스 <b>SoundArchive</b> 구축',
        '커뮤니티 서비스 <b>Asked</b> 리빌딩',
      ],
    },
  ]

  const aboutContent = `<b>서비스 구축부터 운영까지, 문제를 해결하는 프론트엔드 개발자</b>
Vue와 Nuxt를 중심으로 이커머스, 크리에이터 플랫폼, 리워드와 커뮤니티 서비스를 개발하고 운영해 왔습니다. 프론트엔드 배포 환경을 Cloudflare Pages로 이전해 운영비를 90% 절감하고, 라이브러리 교체로 첫 로딩 시 흰 화면 노출을 3초 이상에서 1초 이내로 줄였습니다.

Nuxt 2 서비스를 Nuxt 4로 재구축하며 트래픽을 점진적으로 전환했고, 웹뷰 브리지를 통한 앱 연동과 API 개발도 경험했습니다.

<b>먼저 제안하고 소통하며 찾는 더 나은 방향</b>
기획이나 디자인에서 개선할 부분을 발견하면, 필요에 따라 Figma로 시안을 그리거나 화면을 직접 만들어 공유하고 먼저 제안합니다. 서로 다른 관점을 이해하고 의견을 나누며, 더 나은 방향을 함께 찾아가는 과정을 중요하게 생각합니다.

<b>AI를 활용한 학습과 개발 영역의 확장</b>
개인에게 주어진 업무를 완수하는 데서 나아가, 팀이 더 원활하게 일할 수 있는 방법도 함께 고민합니다. Claude와 Codex를 활용해 새로운 기술을 익히고, 프론트엔드를 중심으로 백엔드와 앱 등 필요한 영역까지 경험을 넓혀가고 있습니다.`

  const technologyColors: Record<string, string> = {
    Vue: 'bg-green-100 text-green-700',
    Nuxt: 'bg-green-100 text-green-700',
    Vue2: 'bg-green-100 text-green-700',
    Vue3: 'bg-green-100 text-green-700',
    Nuxt3: 'bg-green-100 text-green-700',
    Nuxt4: 'bg-green-100 text-green-700',
    'Nuxt3/4': 'bg-green-100 text-green-700',
    'Spring Boot': 'bg-green-100 text-green-700',
    Android: 'bg-green-100 text-green-700',
    Scss: 'bg-pink-100 text-pink-700',
    Tailwindcss: 'bg-blue-100 text-blue-700',
    Go: 'bg-blue-100 text-blue-700',
    Flutter: 'bg-blue-100 text-blue-700',
    Swift: 'bg-blue-100 text-blue-700',
    SvelteKit: 'bg-red-100 text-red-700',
    Phaser: 'bg-gray-100 text-gray-700',
  }

  const companies: { company: string; period: string; projects: Project[] }[] =
    [
      {
        company: '크리에이블',
        period: '2024.08 ~',
        projects: [
          {
            name: 'Asked',
            url: 'https://asked.kr/',
            thumbnail: '/resources/images/asked_logo.webp',
            thumbnail_width: '80px',
            period: '2026.05 ~',
            summary: '익명 소통 커뮤니티',
            features: [],
            featureGroups: [
              {
                title: '서비스 전환과 운영',
                items: [
                  { label: '프론트엔드 마이그레이션 및 점진적 전환', description: 'Nuxt 2 서비스를 Nuxt 4로 재구축하고 Cloudflare 로드 밸런서로 트래픽을 10%·50%·100% 단계로 전환하며 안정성 모니터링' },
                  { label: '모니터링 및 운영비 절감', description: 'Google Analytics·Microsoft Clarity·서버 로그로 서비스 상태를 확인하고, 프론트엔드를 EC2 4대에서 Cloudflare Pages로 이전해 운영비 90% 절감' },
                ],
              },
              {
                title: '게시글 활성화 및 노출 집계',
                items: [
                  { label: '조회수 기반 푸시 알림', description: '일정 조회수 달성 시 작성자에게 알림을 보내는 기능을 먼저 제안하고 AI를 활용해 Rust(Axum) 집계 서버 구현 · 배포 전주 대비 푸시 알림 클릭 수 30% 증가' },
                  { label: '노출 집계 서버 운영', description: '일부 데이터 누락을 허용하는 조건에서 노출 데이터를 메모리에 모아 1분마다 Aurora MySQL에 일괄 반영 · DAU 11만~15만 명 규모 서비스의 집계 서버를 단일 EC2에서 월 약 $7로 운영' },
                  { label: '반응률 기반 추천 API', description: 'AI를 활용해 노출 대비 반응률 기반 추천 API를 개발하고, 사진이나 긴 글에 반응이 좋은 경향을 관찰해 신규 게시글 추천 기준 제안' },
                ],
              },
              {
                title: '개발 자동화 및 사용자 경험 개선',
                items: [
                  { label: '환경별 배포 자동화', description: 'GitHub Actions로 개발 환경은 사내 자체 호스팅 러너에서 빌드·배포하고, 운영 환경은 GitHub 러너에서 빌드 후 S3·SSM을 거쳐 EC2에 배포' },
                  { label: '모바일 화면 개선 및 앱 연동', description: '가상 스크롤로 모바일 화면 처리와 발열을 개선하고, 웹소켓 채팅을 웹뷰 브리지로 앱에 연동' },
                ],
              },
            ],
            technologies: ['Nuxt4', 'Tailwindcss', 'Go', 'Rust', 'MySQL'],
          },
          {
            name: '짤스튜디오',
            url: 'https://zzal.studio/',
            thumbnail: '/resources/images/zzal_logo.webp',
            period: '2024.08 ~',
            summary: '수익창출 플랫폼',
            features: [
              'Nuxt 3에서 Nuxt 4로 업데이트한 뒤 프론트엔드를 Cloudflare Pages로 이전하고, 기존 t4g.large EC2 4대를 종료해 프론트엔드 월 운영 비용 약 $270에서 $0으로 절감',
              '페이지별 Open Graph 정보가 동적으로 표시돼야 하는데 서비스 공통 정보만 노출되는 문제를 확인하고, 웹뷰 설정을 위한 NuxtPage의 v-if를 앱에서만 적용해 페이지별 제목·이미지 미리보기 복구',
              '음성 생성·순차 재생·타임라인·오류 등 상태가 복잡한 TTS 편집 화면에서 스크립트 처리 로직을 composable로 분리해 UI 코드의 가독성 개선',
              '주니어 개발자의 반복적인 코드리뷰 지적을 줄이기 위해 ESLint와 Conventional Commits 도입을 제안하고 직접 설정·적용해 반복 리뷰 지적 감소',
              'YouTube·다음 실적 대시보드의 복잡한 차트·테이블 코드를 컴포넌트로 분리하도록 제안하고, 직접 작업하며 주니어 개발자에게 분리 방법 가이드',
              '카카오 숏폼 크리에이터 인증·신청, 광고 캠페인 참여 기능 및 프로모션 랜딩 페이지 개발',
            ],
            technologies: ['Nuxt3', 'Nuxt4'],
          },
          {
            name: 'MCN 전용 짤스튜디오',
            url: 'https://zzal.studio/',
            thumbnail: '/resources/images/zzal_logo.webp',
            period: '2024.08 ~ 2025.10',
            summary: 'MCN 전용 크리에이터 관리 서비스',
            features: [
              '기존 짤스튜디오의 멤버 관리 기능을 분리한 MCN 전용 서비스의 프론트엔드 구축부터 운영 배포까지 주도',
              '누락된 멤버 관리 설정 흐름과 빈 상태 화면을 발견하고 직접 화면을 만들어 기획·디자인·백엔드 담당자에게 제안해 서비스에 반영',
              '스켈레톤 UI와 API 오류 처리를 적용해 데이터 로딩·실패 상황에 대응',
              '짤스튜디오 API를 연동해 로그인·정산·채널 인증 및 채널·멤버 관리 기능 개발',
              '디자인 토큰을 적용해 화면 스타일 구성',
            ],
            technologies: ['Nuxt3', 'Tailwindcss'],
          },
          {
            name: '사운드아카이브',
            url: 'https://sound-archive.cloud/',
            thumbnail: '/resources/images/sound_archive.webp',
            thumbnail_width: '80px',
            period: '2026.05 ~ 2026.08',
            summary: '크리에이터를 위한 BGM 다운로드 구독 서비스',
            features: [
              '프론트엔드 초기 구축부터 배포까지 주도하고, 동료 개발자에게 작업을 배분하며 기획·디자인·백엔드 담당자와 협업',
              '짤스튜디오 이벤트 구독권 지급 과정에서 양쪽 서비스의 토큰 유효성을 확인하고, 기획에 없던 로그인·기존 로그인 사용자 흐름을 제안해 반영',
              '이벤트마다 부트페이에 상품을 등록해야 하는 부담을 예상해, API에서 구독권 유형으로 처리하는 방안을 백엔드 개발자에게 제안해 반영',
              '음원 재생 UI, 채널 인증·구독 결제 기능과 Google OAuth 로그인 개발',
              'GitHub Actions를 활용한 자동 버전 관리와 사용자 행동 이벤트 로깅 구성',
              'i18n을 적용하고 Google 스프레드시트와 메시지 키를 동기화해 다국어 지원',
            ],
            technologies: ['Nuxt4', 'Tailwindcss'],
          },
          {
            name: '고고고',
            url: 'http://getstar.kr/',
            thumbnail: '/resources/images/gogogo_logo.webp',
            thumbnail_width: '80px',
            period: '2025.06 ~ 2026.09',
            summary: '쿠팡 구매에 따른 스티커 적립·기프티콘 교환 서비스',
            features: [
              '기획 문서 없이 임원에게 들은 화면별 기능·스티커 적립 규칙·기프티콘 교환 흐름을 정리해 팀원들과 공유',
              '프론트엔드 초기 설정과 Cloudflare Pages 배포를 맡고, 주니어 개발자에게 작업을 배분하며 함께 기능 개발',
              'Flutter 웹뷰 브리지로 딥링크·외부 링크·공유받은 상품 URL을 처리하고 웹과 앱 간 이동 연동',
              '앱 강제 종료 후 로그인이 풀리는 문제를 테스트로 발견하고, 앱 개발자에게 쿠키 저장·복원 브리지를 제안해 재실행 시 로그인 상태 유지',
              '무한 스크롤 상품 목록에 가상 스크롤을 적용하고, 상세 화면에서 돌아올 때 목록 데이터와 스크롤 위치를 복원해 탐색 흐름 유지',
              'GitHub Actions로 자동 버전 관리와 사용자 행동 이벤트 로깅 구성',
            ],
            technologies: ['Nuxt4', 'SCSS'],
          },
        ],
      },
      {
        company: '인크로스',
        period: '2023.11 ~ 2024.07',
        projects: [
          {
            name: 'T Deal 커머스',
            url: 'https://tdeal.kr/',
            thumbnail: '/resources/images/tdeal_logo.webp',
            thumbnail_width: '80px',
            period: '2023.11 ~ 2024.07',
            summary: '이커머스',
            features: [
              '운영 중인 이커머스 서비스에서 숙박 상품의 날짜·인원 선택부터 객실 조회와 예약까지 화면 및 API 연동 개발',
              'v-calendar 스타일을 서비스 디자인에 맞게 수정하고, 기획서에 없던 체크인·체크아웃 재선택 동작을 정해 기간 선택 흐름 구현',
              '결제수단 UI와 휴대폰 결제·환불계좌 검증 기능을 개발하고, 상품 옵션의 구매 제한·품절 등 예외 상황 처리',
              'Hackle 설정에 따라 버튼 위치와 화면 디자인을 다르게 표시하는 A/B 테스트 화면 구현',
              '래플 이벤트·프로모션 및 관리자 화면을 개발하고, Google Analytics 이벤트 태깅과 Sentry 오류 수집 적용',
            ],
            technologies: ['Vue2', 'Scss'],
          },
          {
            name: 'B Deal',
            url: '',
            thumbnail: '/resources/images/incross_logo.webp',
            period: '2023.11 ~ 2024.07',
            summary: 'TV 홈쇼핑 QR 연계 이커머스 플랫폼 · 미출시',
            features: [
              '컴포넌트에서 로직을 선언적으로 사용해 가독성을 높이기 위해 DDD를 차용하고, API·비즈니스 로직·유즈케이스·UI 로직을 레이어별로 분리',
              '인턴 개발자들과 함께 프로토타입을 개발하며 작업 방법 안내',
              '기존 T Deal API를 재사용해 홈·주문·결제 화면의 프로토타입 개발',
            ],
            technologies: ['Nuxt3', 'Tailwindcss'],
          },
          {
            name: 'SK그룹 광고 집행 관리 PoC',
            url: '',
            thumbnail: '/resources/images/incross_logo.webp',
            period: '2024.06 ~ 2024.06',
            summary: '광고주 어드민',
            features: [
              '광고 집행 정보의 목록·상세·등록·수정·삭제 화면을 개발하고 API 연동',
              '광고주, 매체, 게재면, 광고비, 게재일 입력 폼에 필수값 검증과 광고 소재 파일 업로드 적용',
            ],
            technologies: ['Vue3', 'Scss'],
          },
          {
            name: 'Nboard 광고 리포트 관리',
            url: '',
            thumbnail: '/resources/images/incross_logo.webp',
            period: '2023.11 ~ 2024.07',
            summary: '광고주 어드민',
            features: [
              'Apache Superset 대시보드와 게스트 토큰 발급 API를 연동해 UA 캠페인 데이터 조회 화면 구현',
              '리포트 검증에 사용하는 매체 목록을 API 기반으로 전환해 화면에서 관리할 수 있도록 개선',
              'UA 캠페인 XLSX 파일 업로드와 유형별 파일 확장자 검증 기능 개발',
              '브랜딩 캠페인 매체의 검색·등록·삭제 및 중복 확인 기능 구현',
            ],
            technologies: ['Vue2', 'Scss', 'Apache Superset', 'MySQL'],
          },
        ],
      },
      {
        company: '유젠',
        period: '2019.12 ~ 2023.11',
        projects: [
          {
            name: 'ByLynn',
            url: 'http://bylynn.shop/',
            thumbnail: '/resources/images/bylynn_logo.webp',
            period: '2023.01 ~ 2023.11',
            summary: '이커머스',
            features: [
              '프로젝트 리더로서 팀원에게 작업을 분배하고, 기획팀·백엔드팀과 협업 업무 조율',
              '홈 화면 배너의 SwiperJS를 Embla Carousel로 교체해 첫 로딩 시 흰 화면 노출을 3초 이상에서 1초 이내로 단축',
              '스켈레톤 UI를 적용해 콘텐츠 로딩 중 레이아웃 이동을 줄이고 CLS 0.001 달성',
              'Spring Boot의 URL별 HTML 응답 방식을 단일 HTML을 제공하는 SPA 방식으로 전환',
              'PurgeCSS로 사용하지 않는 CSS를 제거해 스타일 파일 크기 최적화',
              'Spring Boot로 프론트 서버를 구성하고 Redis로 API 응답 캐싱',
              '홈페이지·상품 목록·상세·검색·기획전·룩북·어바웃·관심상품·재입고 알림 등 주요 화면 개발',
              'Vitest를 활용한 컴포넌트 단위 테스트 작성',
            ],
            technologies: ['Vue3', 'Spring Boot', 'Scss'],
          },
          {
            name: 'ZEROGRAM',
            url: 'https://www.zerogram.co.kr/',
            thumbnail: '/resources/images/zerogram_logo.webp',
            thumbnail_width: '80px',
            period: '2021.04 ~ 2023.11',
            summary: '이커머스',
            features: [
              '홈페이지·상품 상세·검색·기획전·룩북·AS 안내·브랜드 스토리 등 주요 쇼핑몰 화면 개발',
              '마이페이지의 적립금·예치금·관심상품·재입고 알림·배송지 목록 조회 기능 개발',
              'i18n을 적용해 다국어를 지원하고 Google 스프레드시트와 언어 데이터 동기화',
              'Spring Boot로 프론트 서버를 구성하고 Redis로 API 응답 캐싱',
            ],
            technologies: ['Vue2', 'Spring Boot', 'Scss'],
          },
          {
            name: '페이지 빌더',
            url: 'https://www.youtube.com/watch?v=KrTqciPRges',
            thumbnail: '/resources/images/g1_logo.webp',
            pointColor: '#2C3787',
            period: '2021.11 ~ 2023.11',
            summary: '로우코드 웹 에디터',
            features: [
              '이벤트 페이지 제작을 위한 로우코드 웹 에디터를 처음부터 끝까지 개발',
              '페이지 구성 데이터를 프레임워크와 분리해 모델링하고 JSON 형태로 DB에 저장하도록 구현',
              '페이지 빌더 콘텐츠를 표시하는 @g1cloud/page-builder-viewer 제작',
              '저장된 JSON을 해석해 Vue 환경에 맞게 렌더링하는 @g1cloud/page-builder-vue-renderer 제작',
            ],
            technologies: ['Vue2', 'Spring Boot', 'Scss'],
          },
          {
            name: 'G1 Front',
            url: '',
            thumbnail: '/resources/images/g1_logo.webp',
            pointColor: '#2C3787',
            summary: '보일러 플레이트',
            period: '2019.12 ~ 2023.11',
            features: [
              '이커머스 프로젝트의 코드 베이스이자 솔루션 샘플 페이지로 활용되는 G1 Front 개발',
              '홈페이지·상품 상세·검색·기획전·룩북·마이페이지 등 공통 쇼핑몰 화면 및 기능 개발',
              '사내 공통 UI 라이브러리 @g1cloud/vue-ui 개발 참여',
              'i18n을 적용해 다국어를 지원하고 Google 스프레드시트와 언어 데이터 동기화',
              'Spring Boot로 프론트 서버를 구성하고 Redis로 API 응답 캐싱',
              'Jest를 활용한 컴포넌트 단위 테스트 작성',
            ],
            technologies: ['Vue2', 'Vue3', 'Spring Boot', 'Scss'],
          },
        ],
      },
    ]
  const projects = companies.flatMap((company) => company.projects)

  const sideProjects = [
    {
      name: '다꾸다꾸',
      url: 'https://dakkudakku.com/ko',
      thumbnail: '/resources/images/dakkudakku_logo.webp',
      pointColor: '#fdfcf8',
      summary: '커뮤니티',
      features: [
        '이미지 편집기능',
        '소켓을 사용한 채팅기능',
        '플레이스토어 출시',
        '앱스토어 출시',
      ],
      technologies: [
        'SvelteKit',
        'Tailwindcss',
        'Supabase',
        'Android',
        'Swift',
      ],
    },
    {
      name: 'Urlala',
      url: 'https://urlala.dev/ko',
      thumbnail: '/resources/images/urlala_logo.webp',
      summary: '북마크 관리',
      pointColor: '#CFEAFC',
      features: [
        '크롬 확장프로그램 연동',
        '플레이스토어 출시',
        '앱스토어 출시',
      ],
      technologies: [
        'SvelteKit',
        'Tailwindcss',
        'Supabase',
        'Flutter',
        'NestJS',
      ],
    },
    {
      name: 'Just Pixel Studio',
      url: 'https://justpixelstudio.com/',
      thumbnail: '/resources/images/justpixelstudio_logo.webp',
      summary: '도트 그림판',
      features: ['이미지 편집 기능', '연속된 이미지 재생 기능'],
      technologies: ['Nuxt4', 'Tailwindcss', 'Supabase', 'Flutter'],
    },
    {
      name: 'Alarmoku',
      url: 'https://alarmoku.com/landing',
      thumbnail: '/resources/images/alarmoku_logo.webp',
      pointColor: '#3091D2',
      summary: '알람 앱',
      features: [
        'PWA 오프라인 모드',
        '지역별 오늘의 날씨 기능',
        '플레이스토어 출시',
      ],
      technologies: ['SvelteKit', 'Tailwindcss', 'NestJS', 'Flutter'],
    },
    {
      name: 'Markup Manager',
      url: 'https://zabefofoon.github.io/mm-embedded/',
      thumbnail: '/resources/images/mm_logo.webp',
      pointColor: '#000000',
      summary: '로우코드 웹 툴',
      features: ['iframe 으로 사용되도록 message 내장'],
      technologies: ['Vue3', 'Tailwindcss'],
    },
    {
      name: 'Memoku',
      url: 'http://memoku-next.vercel.app/',
      thumbnail: '/resources/images/memoku_logo.webp',
      pointColor: '#0D182A',
      summary: '할일관리 앱',
      features: ['구글 스프레드 시트에 데이터 저장'],
      technologies: ['NextJS', 'Tailwindcss', 'Google API'],
    },
    {
      name: '비트조인 랜덤 디펜스',
      url: 'https://play.google.com/store/apps/details?id=com.bitejoin.defense&pcampaignid=web_share',
      thumbnail: '/resources/images/bitejoin_logo.webp',
      pointColor: 'var(--color-orange-500)',
      summary: '게임',
      features: [
        'PWA 오프라인 모드',
        'PhaserJS 2D 엔진 사용',
        '플레이스토어 출시',
      ],
      technologies: ['Nuxt3', 'Phaser', 'Tailwindcss', 'Flutter'],
    },
  ]

  const technologyCounts = new Map<
    string,
    { name: string; company: number; personal: number }
  >()
  for (const [group, projectList] of [
    ['company', projects],
    ['personal', sideProjects],
  ] as const) {
    for (const project of projectList) {
      const projectTechnologies = new Map<string, string>()
      for (const item of project.technologies) {
        const key = item.toLowerCase()
        if (
          [
            'apache superset',
            'phaser',
            'android',
            'swift',
            'google api',
          ].includes(key)
        )
          continue
        const name = /^vue[23]$/.test(key)
          ? 'Vue'
          : /^nuxt[34](\/4)?$/.test(key)
            ? 'Nuxt'
            : item
        projectTechnologies.set(name.toLowerCase(), name)
      }
      for (const [key, name] of projectTechnologies) {
        const existing = technologyCounts.get(key) ?? {
          name,
          company: 0,
          personal: 0,
        }
        existing[group] += 1
        technologyCounts.set(key, existing)
      }
    }
  }
  const technologies = [...technologyCounts.values()].sort(
    (a, b) =>
      b.company + b.personal - (a.company + a.personal) ||
      a.name.localeCompare(b.name),
  )

  return (
    <>
      <SmoothScroll />
      <main id="top" className="overflow-x-clip bg-blue-200 text-gray-900">
        {/* 상단 영역 */}
        <section
          id="about"
          className="scroll-opacity relative flex w-full flex-col items-center justify-center overflow-hidden bg-linear-to-b from-blue-50 to-blue-200 px-5 pb-10"
        >
          <Suspense fallback={null}>
            <GearBackground />
          </Suspense>
          <div className="relative z-10 grid w-full max-w-200 grid-cols-[auto_1fr] items-start gap-x-5 gap-y-5 py-20 sm:py-40 lg:py-44">
            <figure className="flex flex-col items-center gap-2 sm:row-span-2">
              <img
                className="border-border aspect-square size-20 rounded-full border border-gray-200 sm:size-32"
                src="/resources/images/profile.webp"
                alt="내 프로필"
              />
              <figcaption className="text-xs text-gray-600 sm:text-sm">
                1995.05.03, INFJ
              </figcaption>
            </figure>
            <div className="self-center sm:self-start">
              <h1 className="text-3xl leading-[140%] font-bold tracking-tight whitespace-pre-wrap sm:text-4xl">
                {`정상우`}
              </h1>
              <p className="mt-1 text-xs leading-[140%] font-semibold whitespace-pre-wrap text-blue-500 sm:text-sm">
                #프론트엔드 #Vue #Nuxt
              </p>
            </div>
            <div className="col-span-2 w-full sm:col-span-1 sm:col-start-2">
              <div
                className="max-w-[65ch] text-left text-[15px] leading-[1.8] text-pretty break-keep whitespace-pre-wrap text-slate-800"
                dangerouslySetInnerHTML={{ __html: aboutContent }}
              ></div>
            </div>
          </div>
        </section>
        {/* 상단 영역 */}

        {/* 흰 컨텐츠 */}
        <div className="relative z-1 mx-auto flex w-[calc(100%-32px)] flex-col items-center rounded-3xl bg-blue-50 p-4 shadow-2xl sm:w-[calc(100%-80px)] sm:p-6 lg:w-[calc(100%-240px)] lg:rounded-4xl lg:p-10">
          <ScrollGears />
          {/* 타임라인 */}
          <section id="experience" className="relative w-full py-12 sm:py-20">
            <h2 className="mx-auto mb-8 max-w-240 text-2xl font-bold tracking-tight">
              이력
            </h2>
            <div className="flex flex-col items-start justify-center sm:flex-row">
              <div className="flex items-center justify-center">
                <div className="relative m-2 flex flex-col gap-8 sm:m-5">
                  <div className="absolute left-0.75 h-full border-l-2 border-dotted border-gray-500"></div>
                  <ol className="flex list-none flex-col gap-8 p-0">
                    {education.map((timeline, index) => (
                      <li
                        key={index}
                        className="relative flex items-start gap-2"
                      >
                        {index === 0 && (
                          <div className="absolute left-0.5 h-3 w-1 bg-blue-50 dark:bg-black"></div>
                        )}
                        <div className="relative size-2 translate-y-2 rounded-full bg-blue-500"></div>
                        <div>
                          <p className="mb-1 text-[15px] font-bold">
                            <span className="text-[13px] font-light text-gray-500">
                              {timeline.period}
                            </span>
                          </p>
                          <div className="flex flex-col gap-1">
                            <h3
                              className="text-[16px] font-bold"
                              dangerouslySetInnerHTML={{
                                __html: timeline.title,
                              }}
                            ></h3>
                            {timeline.items.map((item, index) => (
                              <p key={index} className="text-[15px]">
                                ·{' '}
                                <span
                                  dangerouslySetInnerHTML={{ __html: item }}
                                ></span>
                              </p>
                            ))}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative m-2 flex flex-col gap-8 sm:m-5">
                  <div className="absolute left-0.75 h-full border-l-2 border-dotted border-gray-500"></div>
                  <ol className="flex list-none flex-col gap-8 p-0">
                    {timelines.map((timeline, index) => (
                      <li
                        key={index}
                        className="relative flex items-start gap-2"
                      >
                        {index === 0 && (
                          <div className="absolute left-0.5 h-3 w-1 bg-blue-50 dark:bg-black"></div>
                        )}
                        <div className="relative size-2 translate-y-2 rounded-full bg-blue-500"></div>
                        <div>
                          <p className="mb-1 text-[15px] font-bold">
                            <span className="text-[13px] font-light text-gray-500">
                              {timeline.period}
                            </span>
                          </p>
                          <div className="flex flex-col gap-1">
                            <h3
                              className="text-[16px] font-bold"
                              dangerouslySetInnerHTML={{
                                __html: timeline.title,
                              }}
                            ></h3>
                            {timeline.items.map((item, index) => (
                              <p key={index} className="text-[15px]">
                                ·{' '}
                                <span
                                  dangerouslySetInnerHTML={{ __html: item }}
                                ></span>
                              </p>
                            ))}
                          </div>
                        </div>
                        {index === timelines.length - 1 && (
                          <img
                            src="/resources/images/running.gif"
                            alt=""
                            className="absolute -bottom-2 -left-4.5 size-9 mix-blend-multiply"
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </section>
          {/* 타임라인 */}

          {/* 프로젝트 */}
          <section
            id="work-projects"
            className="relative w-full border-t border-dashed border-gray-200 py-12 sm:py-20"
          >
            <div className="mx-auto flex max-w-240 flex-col gap-4">
              <h2 className="mb-4 text-2xl font-bold tracking-tight">
                회사 프로젝트
              </h2>
              <Suspense fallback={null}>
                <TechnologyChart technologies={technologies} />
              </Suspense>
              {companies.map(({ company, period, projects }) => (
                <section
                  key={company}
                  className="mt-5 flex flex-col gap-4 first:mt-0"
                >
                  <h3 className="mt-6 text-xl font-bold first:mt-0">
                    {company}{' '}
                    <span className="text-sm font-normal text-gray-500">
                      {period}
                    </span>
                  </h3>
                  {projects
                    .slice(
                      0,
                      expandedCompanies.includes(company) ? undefined : 2,
                    )
                    .map((project, index) => (
                      <div
                        key={project.name}
                        className={
                          index === 1 && !expandedCompanies.includes(company)
                            ? 'relative h-36 overflow-hidden rounded-2xl'
                            : undefined
                        }
                      >
                        <article
                          aria-hidden={
                            index === 1 && !expandedCompanies.includes(company)
                              ? true
                              : undefined
                          }
                          inert={
                            index === 1 && !expandedCompanies.includes(company)
                              ? true
                              : undefined
                          }
                          className="relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 sm:flex-row"
                        >
                          <div
                            className="flex w-full items-center justify-center px-5 py-5 sm:max-w-50 sm:py-0"
                            style={{
                              background:
                                project.pointColor || 'var(--color-blue-50)',
                            }}
                          >
                            {project.thumbnail && (
                              <img
                                src={project.thumbnail}
                                alt={project.name}
                                className="h-auto max-h-16 max-w-40 object-contain sm:max-h-none"
                                style={{
                                  width: project.thumbnail_width ?? '100%',
                                }}
                              />
                            )}
                          </div>
                          <div className="border-t border-gray-200 px-4 py-2 sm:border-t-0 sm:border-l">
                            <div className="mt-1 text-xs text-gray-500 sm:text-[11px]">
                              <span className="text-xs text-gray-500">
                                {project.summary}
                              </span>
                              ·<span>{project.period}</span>
                            </div>
                            <h4 className="font-semibold text-lg">
                              {project.name}
                            </h4>

                            {project.featureGroups?.map(({ title, items }) => (
                              <div key={title} className="mt-3">
                                <h5 className="text-sm font-semibold">{title}</h5>
                                <ul className="mt-1 list-none space-y-1 p-0 text-sm text-pretty break-keep text-gray-800">
                                  {items.map(({ label, description }) => (
                                    <li key={label} className="flex gap-1 before:content-['·']">
                                      <span><strong>{label}:</strong> {description}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                            <ul className="mt-2 list-none space-y-1 p-0 text-sm text-pretty break-keep text-gray-800">
                              {project.features.map((feature) => (
                                <li
                                  key={feature}
                                  className="flex gap-1 before:content-['·']"
                                >
                                  {feature}
                                </li>
                              ))}
                            </ul>
                            <ul className="mt-4 flex list-none flex-wrap gap-1.5 p-0 text-xs">
                              {project.technologies.map((technology) => (
                                <li
                                  key={technology}
                                  className={`technology-badge rounded-full px-1.5 py-0.5 ${technologyColors[technology] ?? 'bg-gray-100 text-gray-700'}`}
                                >
                                  {technology}
                                </li>
                              ))}
                            </ul>
                            {project.url && (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.name} 상세 보기 (새 창)`}
                                className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
                              >
                                상세 보기 →
                              </a>
                            )}
                          </div>
                        </article>
                        {index === 1 &&
                          !expandedCompanies.includes(company) && (
                            <div className="absolute inset-0 flex items-end justify-center bg-linear-to-b from-transparent via-blue-50/75 to-blue-50 pb-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedCompanies((current) => [
                                    ...current,
                                    company,
                                  ])
                                }
                                aria-label={`${company} 프로젝트 모두 펼치기`}
                                className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm transition-colors hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                              >
                                프로젝트 더 보기{' '}
                                <ChevronDown size={16} aria-hidden="true" />
                              </button>
                            </div>
                          )}
                      </div>
                    ))}
                </section>
              ))}
            </div>
          </section>
          {/* 프로젝트 */}

          {/* 개인 프로젝트 */}
          <section
            id="side-projects"
            className="relative w-full border-t border-dashed border-gray-200 py-12 sm:py-20"
          >
            <h2 className="mx-auto mb-8 max-w-240 text-2xl font-bold tracking-tight">
              개인 프로젝트
            </h2>
            <div className="mx-auto flex max-w-240 snap-x snap-mandatory gap-3 overflow-x-auto pb-3 sm:grid sm:snap-none sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] sm:overflow-visible sm:pb-0 md:gap-4">
              {sideProjects.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} 상세 보기 (새 창)`}
                  className="relative flex w-[min(65vw,280px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-gray-200 sm:w-auto"
                >
                  <div
                    className="flex h-[104px] w-full items-center justify-center px-5 py-5 sm:aspect-square sm:h-auto sm:p-10"
                    style={{
                      background: project.pointColor || 'var(--color-gray-100)',
                    }}
                  >
                    <img
                      src={project.thumbnail}
                      alt=""
                      className="max-h-16 w-full max-w-40 object-contain sm:max-h-none sm:max-w-none"
                    />
                  </div>
                  <div className="px-4 py-2">
                    <div className="mt-1 text-xs text-gray-500 sm:text-[11px]">
                      <span className="text-xs text-gray-500">
                        {project.summary}
                      </span>
                    </div>
                    <h3 className="font-semibold sm:font-normal">
                      {project.name}
                    </h3>

                    <ul className="mt-2 list-none space-y-1 p-0 text-sm text-pretty break-keep text-gray-800">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-1 before:content-['·']"
                        >
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-4 flex list-none flex-wrap gap-1.5 p-0 text-xs">
                      {project.technologies.map((technology) => (
                        <li
                          key={technology}
                          className={`technology-badge rounded-full px-1.5 py-0.5 ${technologyColors[technology] ?? 'bg-gray-100 text-gray-700'}`}
                        >
                          {technology}
                        </li>
                      ))}
                    </ul>
                    {project.url && (
                      <span
                        aria-label={`${project.name} 상세 보기 (새 창)`}
                        className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
                      >
                        상세 보기 →
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </section>
          {/* 개인 프로젝트 */}
        </div>
        {/* 흰 컨텐츠 */}

        {/* 연락 */}
        <section
          id="contact"
          className="contact-reveal relative bg-linear-to-t from-blue-50 to-blue-200 px-5 py-28 text-gray-900 sm:py-50"
        >
          <Suspense fallback={null}>
            <GearBackground variant="contact" />
          </Suspense>
          <div className="relative z-10 mx-auto flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold">함께 이야기 나눠요.</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              프로젝트나 협업에 대해 편하게 연락해 주세요.
            </p>
            <address className="mt-5 not-italic">
              <a
                href="mailto:zabefofoon@gmail.com"
                className="inline-flex items-center gap-2 text-blue-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >
                zabefofoon@gmail.com <span aria-hidden="true">↗</span>
              </a>
            </address>
          </div>
        </section>
        {/* 연락 */}
      </main>
      <SectionNav />
    </>
  )
}

export default App
