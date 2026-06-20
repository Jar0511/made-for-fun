# made-for-fun

개인 웹 실험 아카이브를 위한 Next.js 초기 골격입니다.

이 프로젝트는 일반 블로그보다 "Internet Playground / Web Experiment Archive"에 가깝게 설계되어 있습니다. 메인 페이지와 목록 페이지는 아카이브 역할을 하고, 각 실험 상세 페이지는 서로 완전히 다른 비주얼과 인터랙션을 가질 수 있도록 구성했습니다.

## 핵심 방향

- 메인/목록은 정돈된 아카이브 UI
- 상세는 실험마다 독립적인 화면 구성
- DB 없이 정적 메타데이터 기반 시작
- 새 실험을 계속 추가하기 쉬운 구조
- 과한 기능보다 단순하고 유지보수 쉬운 골격 우선

## 기술 스택

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- 정적 메타데이터 레지스트리

## 현재 포함된 페이지

- `/` 메인 아카이브 랜딩
- `/experiments` 전체 실험 목록
- `/experiments/[slug]` 실험 상세
- 샘플 실험 2개
  - `retro-typing-room`
  - `css-poster-study-001`

## 추천 디렉토리 구조

```text
app/
  page.tsx
  experiments/
    page.tsx
    [slug]/
      page.tsx
components/
  experiment-card.tsx
  site-header.tsx
  site-footer.tsx
experiments/
  retro-typing-room/
    index.tsx
    retro-typing-room-client.tsx
  css-poster-study-001/
    index.tsx
lib/
  site.ts
  experiments/
    types.ts
    registry.ts
```

구조 의도는 단순합니다.

- `app/` 는 라우트
- `components/` 는 아카이브 공통 UI
- `experiments/` 는 각 실험의 실제 화면과 정의
- `lib/experiments/registry.ts` 는 정적 메타데이터 목록

즉, 아카이브 레이어와 실험 레이어를 분리해 두었습니다.

## 시작 방법

Node.js 20.9 이상이 필요합니다. `next@16.2.9` 기준입니다.

### Yarn 권장

전역에 Yarn 1.x가 설치되어 있어도, 이 레포는 `packageManager: "yarn@4.17.0"`으로 고정되어 있습니다.

처음 한 번만 Corepack을 켜고 사용하면 됩니다.

```bash
corepack enable
yarn install
yarn dev
```

이렇게 하면 전역 Yarn classic과 별개로, 이 프로젝트에서는 Yarn 4가 사용됩니다.

### npm 대안

```bash
npm install
npm run dev
```

개발 서버 실행 후:

- http://localhost:3000

빌드 확인:

```bash
npm run build
npm run start
```

정적 타입 체크와 린트:

```bash
npm run typecheck
npm run lint
```

Yarn으로 실행할 때:

```bash
yarn typecheck
yarn lint
yarn build
yarn start
```

## 새 실험 추가 방법

1. `experiments/새-slug/` 폴더를 만듭니다.
2. 그 안에 `index.tsx`를 만들고 `ExperimentDefinition`을 export 합니다.
3. 필요하면 `use client` 컴포넌트를 같은 폴더에 분리합니다.
4. `lib/experiments/registry.ts`에 해당 실험을 등록합니다.

기본 형태 예시:

```tsx
import type { ExperimentDefinition } from "@/lib/experiments/types";

function MyExperiment() {
  return <main>...</main>;
}

const myExperiment: ExperimentDefinition = {
  meta: {
    title: "My Experiment",
    slug: "my-experiment",
    description: "Short summary",
    date: "2026-06-20",
    tags: ["demo"],
    status: "published",
    type: "playground",
  },
  Component: MyExperiment,
};

export default myExperiment;
```

이 방식이면 상세 페이지가 공통 article 레이아웃에 묶이지 않고, 실험마다 화면 전체를 자유롭게 설계할 수 있습니다.

## 구현 메모

- 루트 레이아웃은 최소한만 유지하고, 공통 헤더/푸터는 아카이브 페이지에서만 사용합니다.
- 그래서 `/experiments/[slug]` 상세는 필요하면 완전히 다른 화면처럼 동작할 수 있습니다.
- Tailwind CSS 4 구성으로 시작해서 설정 파일을 최대한 단순하게 유지했습니다.
- `.yarnrc.yml`에서 `nodeLinker: node-modules`를 사용해 Next.js 프로젝트에서 익숙한 방식으로 동작하게 했습니다.

## 샘플 실험 설명

### retro-typing-room

- CRT/터미널 무드의 타이핑 연습 샘플
- 입력 진행률, 정확도, WPM 계산
- "실험 상세 페이지는 독립 인터랙션을 가질 수 있다"는 예시

### css-poster-study-001

- CSS 도형과 타이포그래피로 구성한 포스터 연습 샘플
- 공통 블로그 본문 레이아웃 없이 페이지 전체를 하나의 포스터처럼 사용
- "실험마다 전혀 다른 비주얼 시스템" 예시
