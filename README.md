# Lookset Lunchthon Prototype

Lookset / 룩셋

Your Look, Set, Go

아침에 아무것도 하지 않아도, 오늘 입을 옷이 결정되어 도착합니다.

## What this is

런치톤 제출용 static prototype.

`index.html` is the standalone MVP that judges and participants can try.

`demo.html` preserves the presentation-oriented reverse demo flow.

`presentation.html` is the browser-based presentation deck.

## MVP flow

1. Home
2. Profile
3. Scan
4. Wardrobe
5. Schedule
6. Ready
7. AI look decision

## Presentation demo flow

Use `demo.html` for the reveal-first presentation flow:

1. 아침 푸시 연출
2. 오늘의 룩
3. 홈
4. 옷장 스캔
5. AI 분류 결과
6. 캘린더 연결
7. 차별점

## Run locally

```bash
python3 -m http.server 4176
```

Then open:

```text
http://localhost:4176
```

Presentation demo:

```text
http://localhost:4176/demo.html
```

Presentation:

```text
http://localhost:4176/presentation.html
```

## Deploy to Vercel

This is a static web app. Deploy the `lookset-lunchthon` folder as the project root.

No build command is required.

Recommended Vercel settings:

```text
Framework Preset: Other
Build Command: empty
Output Directory: .
Install Command: empty
```

Available routes after deployment:

```text
MVP: /
Presentation demo: /demo or /demo.html
Presentation deck: /presentation or /presentation.html
```

## MVP scope

Implemented:

- browser-based presentation deck
- 7-screen standalone MVP prototype
- AI wardrobe scan demo with garment labels and confidence
- wardrobe item cards
- primary item toggles
- calendar mock connection
- morning push to AI look decision demo flow

Mocked:

- real Google Calendar OAuth
- real push notifications
- live weather API
- real wardrobe object detection
- auth and database

## Submission copy

Project name:

```text
Lookset / 룩셋
```

One-line description:

```text
아침에 아무것도 하지 않아도, 오늘 입을 옷이 도착합니다.
```

Short description:

```text
Lookset은 30대 남성 직장인의 출근 전 반복 결정을 줄이는 AI Morning Decision OS입니다. 사용자가 옷장을 스캔하면 AI가 보유 아이템을 분류하고, 자주 입는 주력템을 AI Closet Memory로 기억합니다. 이후 위치 기반 날씨와 캘린더 일정을 바탕으로 매일 아침 오늘 입을 룩을 먼저 결정해 보냅니다.
```

Differentiation:

```text
기존 디지털 옷장/코디 앱이 사용자가 앱을 열고 코디를 탐색하게 만든다면, Lookset은 아침에 사용자가 아무것도 하지 않아도 오늘 입을 옷을 먼저 결정합니다. 핵심은 패션 추천이 아니라 출근 전 반복 의사결정 자동화입니다. AI가 본 것, 기억한 것, 제외한 것, 결정한 것을 화면에서 추적할 수 있게 만든 점이 차별점입니다.
```

Gallery teaser:

```text
아침에 아무것도 하지 않아도, 오늘 입을 옷이 결정되어 도착합니다.
```

Recommended thumbnail:

```text
옷장 스캔 화면. 실제 옷장 이미지 위에 AI 인식 라벨과 confidence 값이 표시된 장면.
```

AI usage:

```text
AI wardrobe scan, item categorization, AI Closet Memory, preference learning from primary items, weather/schedule-aware outfit reasoning, final look decision trace.
```

Demo links:

```text
MVP: /
Presentation demo: /demo
Presentation deck: /presentation
```
