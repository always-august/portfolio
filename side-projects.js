/* Side projects: tools built outside the main job. Same shape as PROJECTS in projects.js,
   plus `info` rows (period, role, links) and a grouped tech `stack`. */
window.SIDE_PROJECTS = [
  {
    id: 'mabu',
    company: { ko: '사이드 프로젝트 · 행사 운영 도구', en: 'Side project · Event tool' },
    title: { ko: '마부 · 발표자 타이머 컨트롤러', en: 'Mabu · A Speaker Timer Controller' },
    summary: { ko: '발표 시간을 지키게 하는 번거로운 일을 링크 하나로 바꾼 발표자 타이머예요. 기획부터 디자인, 개발까지 혼자 만들었어요. 지금은 서버를 잠시 닫고 개편하고 있어요.', en: 'A speaker timer that turns the chore of keeping talks on time into a single link. I planned, designed and built it on my own. The server is temporarily closed while I rework it.' },
    cover: 'assets/work/mabu-viewer.jpg',
    story: [
      {
        h: { ko: '"마무리 부탁드립니다"에서 따온 이름', en: 'A name taken from “please wrap up”' },
        p: { ko: '마부라는 이름은 행사 진행자가 발표자에게 보내는 사인, "마무리 부탁드립니다"에서 따왔어요.<br><br>행사를 운영하다 보면 발표 시간을 지키게 하는 일이 생각보다 번거로워요. 스태프가 종이에 "5분 남았습니다"를 적어 들어 보이거나, 발표자가 노트북 구석의 시계를 곁눈질하는 식이에요. 저는 업무에 필요한 도구가 마땅치 않으면 직접 만드는 편이라, 이 과정을 링크 하나로 바꾸는 도구를 만들었어요.', en: 'The name Mabu comes from the cue event hosts give speakers: “Ma-mu-ri Bu-tak-deu-rimnida,” or “please wrap up.”<br><br>Keeping talks on time is more of a hassle than it looks. Staff hold up paper signs saying “5 minutes left,” or speakers glance at the clock in the corner of their laptop. When the tool I need for work doesn’t exist, I tend to build it, so I made one that turns this whole process into a single link.' },
      },
      {
        h: { ko: '가입 없이 링크 하나로 시작하는 사용 흐름', en: 'A flow that starts with one link, no sign-up' },
        p: { ko: '방을 만들면 가입 없이 바로 고유 링크가 나와요. 운영자는 어드민 화면에서 세션 순서와 시간을 정하고, 진행 중에 시간을 늘리거나 줄이고, 발표자에게 메시지를 띄워요. 발표자는 태블릿이나 무대 모니터에 뷰어 링크를 열어 두기만 하면 돼요. 혼자 발표할 때는 방 없이 한 기기에서 바로 쓰는 솔로 모드를 쓰면 돼요.', en: 'Create a room and you get a unique link right away, no sign-up. Operators set the session order and times in the admin screen, add or cut time mid-session, and send messages to speakers. Speakers just leave the viewer link open on a tablet or stage monitor. For a solo talk, solo mode runs on a single device without a room.' },
      },
      {
        h: { ko: '무대에서 한눈에 읽히는 발표자 화면', en: 'A speaker screen readable at a glance from the stage' },
        p: { ko: '발표자 화면은 무대에서 멀리서도 읽히는 데 집중했어요. 숫자는 화면 크기에 맞춰 커지고, 검정 바탕에 고대비로 보여요. 종료를 안내할 시점이 되면 노란색으로, 0을 지나면 빨간색으로 바뀌고, 초과한 시간은 -01:23처럼 계속 표시해요. 알림음과 안내 배너, 화면 꺼짐 방지를 넣었고, 풀스크린에서는 3초 뒤 버튼이 사라져요. 온라인 중계를 위해 OBS 합성용 크로마키 배경과 요소별 숨김 옵션도 만들었어요.', en: 'The speaker screen is built to be read from across the stage. Numbers scale with the screen in high contrast on black. The display turns yellow at the wrap-up point and red after zero, and keeps showing overtime like -01:23. It has alert sounds, banners and a screen-sleep lock, and in fullscreen the buttons disappear after three seconds. For streams, there’s a chroma-key background for OBS and per-element hide options.' },
        fig: { src: 'assets/work/mabu-viewer.jpg', natural: true, alt: { ko: '마부 뷰어 모드 화면', en: 'Mabu viewer mode' } },
      },
      {
        h: { ko: '진행 중에도 손이 덜 가는 운영자 화면', en: 'An operator screen that needs less hand-holding mid-event' },
        p: { ko: '운영자 화면은 행사 중에 손이 덜 가도록 만들었어요. 세션은 추가하고 편집하고 끌어서 정렬할 수 있고, CSV로 한 번에 등록할 수도 있어요. 시작과 일시정지, 리셋, 30초·1분·5분 단위의 시간 가감은 키보드 단축키로도 돼요. 세션이 끝나면 다음 세션이 자동으로 시작되고, 정해 둔 시각에 예약 시작도 할 수 있어요.<br><br>메시지는 색상과 굵기, 깜빡임을 골라 띄우고, 자주 쓰는 문구는 프리셋으로 저장해요. 청중 질문 폼으로 들어온 질문을 골라 무대 화면에 띄울 수도 있어요. 링크마다 QR 코드를 만들어 주고, 처음 쓰는 사람을 위한 단계별 튜토리얼도 넣었어요. Stream Deck 같은 외부 도구에서 제어할 수 있도록 REST API도 열어 두었어요.', en: 'The operator screen is built to need less attention during an event. Sessions can be added, edited and dragged into order, or bulk-loaded from CSV. Start, pause, reset and time adjustments in 30-second, 1-minute and 5-minute steps all have keyboard shortcuts. The next session starts automatically when one ends, and sessions can be scheduled to start at a set time.<br><br>Messages can be styled with color, bold and blinking, and common phrases saved as presets. Questions from the audience form can be picked and shown on the stage screen. Every link gets a QR code, first-time users get a step-by-step tutorial, and a REST API lets tools like Stream Deck drive it.' },
        fig: { src: 'assets/work/mabu-admin.jpg', natural: true, alt: { ko: '마부 관리자 모드 화면', en: 'Mabu admin mode' } },
      },
      {
        h: { ko: '1초마다 보내지 않는 동기화', en: 'Sync that doesn’t send every second' },
        p: { ko: '서버는 남은 시간을 매초 보내지 않아요. 시작이나 일시정지, 시간 가감처럼 상태가 바뀔 때만 "언제 끝나는지"를 절대 시각으로 보내고, 각 기기가 그 값으로 화면을 직접 계산해요. 그래서 서버 부하가 거의 없고, 네트워크가 잠깐 끊겨도 뷰어의 숫자는 멈추지 않아요.', en: 'The server doesn’t send the remaining time every second. Only when the state changes, like start, pause or a time adjustment, does it send when the session ends as an absolute time, and each device computes its own display from that. Server load is close to zero, and the viewer keeps counting even if the network drops for a moment.' },
      },
      {
        h: { ko: '기기마다 다른 시계를 맞추는 시차 보정', en: 'Correcting clock drift between devices' },
        p: { ko: '기기마다 시계가 1초 넘게 어긋나는 경우가 있어요. 그래서 접속할 때 NTP 방식으로 서버와의 시차를 다섯 번 재고, 왕복 지연이 가장 짧은 값을 써요. 30초마다 다시 재서 여러 기기의 표시 시간을 맞춰요.', en: 'Device clocks can drift by more than a second. So on connect, each device measures its offset from the server five times NTP-style and uses the one with the shortest round trip, then re-measures every 30 seconds to keep every screen in step.' },
      },
      {
        h: { ko: '운영자가 화면을 닫아도 이어지는 자동 진행', en: 'Auto-advance that keeps going after the operator leaves' },
        p: { ko: '다음 세션 자동 시작과 예약 시작은 브라우저가 아니라 서버 스케줄러가 맡아요. 운영자가 화면을 닫아도 진행이 이어지고, 서버가 재시작되면 예약을 다시 걸어요. 뷰어만 켜져 있어도 행사가 흘러가요.', en: 'Auto-starting the next session and scheduled starts run on a server scheduler, not in the browser. The event keeps moving even if the operator closes their screen, and schedules are re-armed when the server restarts. A viewer alone is enough to keep things going.' },
      },
      {
        h: { ko: '현장에서 생기는 문제를 막는 장치', en: 'Guarding against on-site problems' },
        p: { ko: '비밀키와 운영자 메모, 숨긴 메시지는 역할에 따라 걸러서 뷰어에 보내지 않아요. 방 생성과 청중 질문에는 속도 제한을 두고, 들어오는 값은 허용 목록으로 검증해요.<br><br>실제 현장에서 부딪힌 문제도 하나씩 고쳤어요. 사내망에서 QR 코드가 localhost 주소로 나가 다른 기기에서 무한 로딩되던 문제는, 서버가 사내망 주소를 알려 주는 방식으로 해결했어요. iOS Safari에서 입력창이 확대되는 문제, 툴바에 가려지는 화면 높이, 홈 인디케이터와 버튼이 겹치는 문제도 손봤어요.', en: 'Secret keys, operator notes and hidden messages are filtered by role and never sent to viewers. Room creation and audience questions are rate-limited, and incoming values are checked against allowlists.<br><br>I also fixed problems hit on site. On an internal network, QR codes pointed to localhost and other devices loaded forever; the server now hands out the internal network address instead. I also fixed iOS Safari zooming into inputs, screen height hidden behind the toolbar, and buttons overlapping the home indicator.' },
      },
    ],
    info: [
      [{ ko: '상태', en: 'Status' }, { ko: '서버를 잠시 닫고 개편하고 있어요', en: 'Server temporarily closed for a rework' }],
      [{ ko: '기간', en: 'Period' }, { ko: '2026.09 ~ 2026.12', en: '2026.09 – 2026.12' }],
      [{ ko: '역할', en: 'Role' }, { ko: '1인 기획·디자인·개발 (Claude Code와 페어 프로그래밍)', en: 'Solo planning, design and development (pair-programmed with Claude Code)' }],
    ],
    stack: [
      ['Frontend', 'Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Zustand, Framer Motion'],
      ['Backend', { ko: 'Node.js 커스텀 서버, WebSocket (ws), SQLite 스냅샷 (node:sqlite), REST API', en: 'Custom Node.js server, WebSocket (ws), SQLite snapshots (node:sqlite), REST API' }],
      ['Infra', 'Docker, Railway'],
      ['Design', 'Pretendard'],
    ],
    link: { href: 'https://github.com/always-august/present-controller', label: { ko: 'GitHub 저장소 보기', en: 'View on GitHub' } },
  },
  {
    id: 'neatly',
    company: { ko: '사이드 프로젝트 · 바이브코딩 가이드', en: 'Side project · Vibe-coding guide' },
    title: { ko: '예쁘게만들어줘 · 비개발자를 위한 UI 가이드', en: 'Make It Pretty · A UI Guide for Non-Designers' },
    summary: { ko: 'AI로 만든 화면이 어디서 본 듯한 결과물이 되지 않도록, 화면 요소의 이름과 쓰임을 정리한 UI·UX 패턴 가이드예요. Claude 스킬로도 쓸 수 있어요.', en: 'A UI/UX pattern guide that names screen elements and explains when to use them, so AI-built screens don’t end up looking like everything else. It also works as a Claude skill.' },
    cover: 'assets/work/neatly-hero.gif',
    story: [
      {
        h: { ko: '"예쁘게 만들어줘"로는 전달되지 않던 화면', en: 'Screens that “make it pretty” couldn’t describe' },
        p: { ko: '요즘 업무에 필요한 도구를 Claude Code나 Codex로 바이브코딩해서 만들어요. 그런데 디자인을 배운 적이 없다 보니 원하는 화면을 말로 설명하기가 어려웠어요. "예쁘게 만들어줘"라고 하면 AI는 그럴듯한 화면을 내놓지만, 매번 어디서 본 듯한 결과물이 나왔어요.<br><br>원인은 요청에 있었어요. 화면 요소의 이름을 모르니 원하는 걸 정확히 말할 수 없었고, AI는 빈칸을 가장 흔한 모양으로 채웠어요. 기본적인 화면 요소의 이름과 쓰임만 알아도 AI가 한 번에 알아듣는다고 보고, 직접 쓰려고 가이드를 만들기 시작했어요.', en: 'These days I vibe-code the tools I need for work with Claude Code or Codex. But with no design training, I struggled to describe the screen I wanted. Say “make it pretty” and AI gives you something plausible, but it always looks like something you’ve seen before.<br><br>The cause was the request. Without names for screen elements, I couldn’t say exactly what I wanted, so AI filled the gaps with the most common shapes. Figuring that AI would get it in one go if I just knew what basic elements are called and when to use them, I started building a guide for myself.' },
        fig: { src: 'assets/work/neatly-hero.gif', natural: true, alt: { ko: '"예쁘게 만들어줘" 요청이 패턴 이름으로 바뀌는 첫 화면', en: 'The home screen, where “make it pretty” turns into pattern names' } },
      },
      {
        h: { ko: 'UI와 UX로 나눈 300여 개 패턴', en: 'About 300 patterns split into UI and UX' },
        p: { ko: '패턴은 UI와 UX 두 갈래로 나눴어요. UI는 버튼, 카드, 아이콘, 배치처럼 화면을 이루는 재료로, "무엇을 어떤 모양으로 보여줄까"에 답해요. 디자인 스타일과 화면 배치, 카드와 목록, 입력폼과 날짜 선택 같은 컴포넌트, 숫자 그래프와 지도 같은 정보 표시를 담았어요.<br><br>UX는 흐름, 기다림, 피드백, 움직임처럼 쓰는 동안 느끼는 경험으로, "어떻게 느끼고 움직이게 할까"에 답해요. 화면 이동과 로그인 방식, 로딩과 빈 화면 같은 상태, 움직임 곡선과 화면 전환 같은 모션, 사용자를 움직이는 심리 패턴까지 모았어요. 패턴마다 직접 눌러 보며 체험할 수 있게 만들어서, 이름만 외우지 않고 실제로 어떻게 동작하는지 보고 고를 수 있어요.', en: 'Patterns fall into UI and UX. UI is the material a screen is made of, like buttons, cards, icons and layout, answering “what to show, in what shape.” It covers design styles and layout, components like cards, lists, forms and date pickers, and information displays like charts and maps.<br><br>UX is what you feel while using it, like flow, waiting, feedback and motion, answering “how should it feel and move.” It gathers navigation and sign-in methods, states like loading and empty screens, motion like easing curves and transitions, and psychological patterns that nudge users. Every pattern can be tried hands-on, so you pick by seeing how it behaves, not just by memorizing names.' },
      },
      {
        h: { ko: '프롬프트째 복사하는 업무용 샘플', en: 'Work-app samples you copy with the prompt' },
        p: { ko: 'SAMPLE에는 업무용 웹앱에 바로 붙여 쓸 수 있는 작은 UI·UX 조합을 모았어요. 승인 요청 카드, 상태 필터 목록, 일괄 선택 액션 바, 파일 업로드 영역, 저장 안 된 변경 알림, 단계별 신청 폼처럼 사내 도구에서 자주 필요한 화면들이에요. 카드에 마우스를 올려 체험해 보고, 마음에 드는 패턴은 프롬프트를 복사해 AI에게 그대로 건네면 돼요.', en: 'SAMPLE gathers small UI/UX combinations you can drop straight into a work app: approval request cards, filterable lists, bulk action bars, file upload areas, unsaved-changes bars, multi-step forms and other screens internal tools often need. Hover to try a card, and when you like one, copy its prompt and hand it to AI as is.' },
        fig: { src: 'assets/work/neatly-sample.jpg', natural: true, alt: { ko: '업무용 샘플 패턴과 프롬프트 복사 버튼', en: 'Work-app sample patterns with copy-prompt buttons' } },
      },
      {
        h: { ko: '함께 열어두면 좋은 참고 사이트', en: 'Reference sites to keep open' },
        p: { ko: 'REFERENCE에는 바이브코딩할 때 함께 열어두면 좋은 사이트를 언제 보면 좋은지와 함께 정리했어요. 완성도 높은 컴포넌트를 프롬프트째 가져오고 싶을 때, AI가 만드는 화면이 매번 제각각이라 색과 글꼴, 간격 기준을 잡고 싶을 때, 작은 인터랙션으로 완성도를 더하고 싶을 때처럼 상황별로 골라 볼 수 있어요.', en: 'REFERENCE lists sites worth keeping open while vibe-coding, each with a note on when to use it: when you want polished components along with their prompts, when AI’s screens keep coming out inconsistent and you need color, type and spacing rules, or when you want small interactions to finish things off.' },
      },
      {
        h: { ko: 'Claude가 알아서 패턴으로 바꾸는 basic-ui-ux 스킬', en: 'The basic-ui-ux skill that turns requests into patterns' },
        p: { ko: '가이드를 매번 찾아보지 않아도 되도록 Claude 스킬로도 만들었어요. 설치해 두면 "예쁘게 만들어줘" 같은 요청을 Claude가 알아서 패턴 이름과 구현 기준으로 바꿔요. "신청 내역 화면을 로딩 중일 때 예쁘게 보여주고 저장되면 알려줘"라고 하면, 불러오는 동안은 스켈레톤을, 저장되면 토스트를 띄우는 식이에요.<br><br>스킬의 역할은 일부러 좁혔어요. 웹을 처음부터 만들어 주지 않고, 이미 만든 화면을 패턴 기준에 맞게 다듬고 개선하는 일만 해요. 내 컴퓨터, 팀 전체, claude.ai 중 맞는 방법으로 설치할 수 있게 안내도 함께 정리했어요.', en: 'So nobody has to look things up every time, I also packaged it as a Claude skill. Once installed, Claude turns requests like “make it pretty” into pattern names and implementation rules. Ask it to “make the request list look nice while loading and let me know when it saves,” and it shows a skeleton while loading and a toast once saved.<br><br>I deliberately kept its role narrow. It doesn’t build a site from scratch; it only refines screens you’ve already made against the patterns. The guide also explains how to install it on your own machine, for a whole team, or on claude.ai.' },
        fig: { src: 'assets/work/neatly-skill.jpg', natural: true, alt: { ko: 'Skill.md(basic-ui-ux) 안내 화면', en: 'Skill.md (basic-ui-ux) page' } },
      },
    ],
    insight: { ko: '디자인을 몰라도 화면 요소의 이름을 알면 AI와 대화하는 방식이 달라져요. 제가 겪은 불편에서 시작한 가이드라, 업무 도구를 직접 만드는 비개발 구성원이라면 누구나 쓸 수 있게 만들었어요.', en: 'Even without design knowledge, knowing what screen elements are called changes how you talk to AI. It started from my own frustration, so I built it for any non-designer who makes their own work tools.' },
    links: [
      { href: 'https://always-august.github.io/neatly-web/#/', label: { ko: '사이트 보기', en: 'Visit the site' } },
      { href: 'https://github.com/always-august/neatly-web', label: { ko: 'GitHub 저장소 보기', en: 'View on GitHub' } },
    ],
  },
  {
    id: 'revault',
    company: { ko: '사이드 프로젝트 · 행사 럭키드로우', en: 'Side project · Event lucky draw' },
    title: { ko: '리볼트 · 모두가 끝까지 지켜보는 럭키드로우', en: 'Revault · A Lucky Draw Everyone Watches to the End' },
    summary: { ko: '누가 1등이 되는지가 전부인 럭키드로우를, 현장의 모두가 함께 응원하는 자동차 레이스로 바꿨어요. 어릴 적 하던 RC카 레이싱 게임 리볼트에서 이름과 아이디어를 가져왔어요.', en: 'I turned a lucky draw, where all that matters is who wins, into a car race the whole room cheers on together. The name and idea come from Re-Volt, an RC car racing game I played as a kid.' },
    cover: 'assets/work/revault-race.gif',
    story: [
      {
        h: { ko: '이름이 불리는 한 사람만 즐거운 추첨', en: 'A draw that’s fun for only the one called' },
        p: { ko: '행사 마지막의 럭키드로우는 보통 당첨자의 이름이 화면에 뜨는 순간 끝나요. 상을 받는 한 사람에게는 오래 기억에 남지만, 나머지 사람들에게는 금방 지나가는 순간이에요.<br><br>누가 1등이 되는지가 핵심이라는 건 바뀌지 않아요. 다만 결과가 나오기까지의 과정을 현장에 있는 모두가 함께 즐길 수 있으면 좋겠다고 생각했어요. 상을 받는 1등만이 아니라, 지켜보는 사람 모두가 즐거운 추첨을 만들고 싶었어요.', en: 'An event’s closing lucky draw usually ends the moment a winner’s name appears on screen. It stays with the one person who wins, but for everyone else it passes in a flash.<br><br>Who wins is still the point. But I wanted the whole room to enjoy the process of getting to that result, so that the draw is fun not just for the winner but for everyone watching.' },
      },
      {
        h: { ko: '어릴 적 RC카 레이싱 게임에서 가져온 아이디어', en: 'An idea from a childhood RC racing game' },
        p: { ko: '그때 떠오른 게 어릴 적 하던 RC카 레이싱 게임 리볼트였어요. 작은 RC카들이 동네 골목을 달리며 아이템으로 서로를 견제하는 게임이에요. 참가자 한 명 한 명이 차가 되어 달리고, 결승선을 통과하는 순서가 곧 추첨 결과가 되도록 만들었어요. 이름도 그 게임에서 그대로 가져왔어요.', en: 'That’s when Re-Volt came to mind, an RC car racing game from my childhood where tiny RC cars race through a neighborhood and slow each other down with items. I made each participant a car, so the order they cross the finish line becomes the draw result. I borrowed the name straight from the game.' },
        fig: { src: 'assets/work/revault-origin.jpg', natural: true, alt: { ko: '아이디어를 준 RC카 레이싱 게임 리볼트(Re-Volt)', en: 'Re-Volt, the RC racing game that inspired it' } },
      },
      {
        h: { ko: '이름표를 단 차들이 함께 달리는 레이스', en: 'A race of cars wearing name tags' },
        p: { ko: '참가자 명단을 줄바꿈으로 넣으면 최대 200명이 각자 이름표를 단 차가 돼요. 스포츠카와 세단부터 스쿨버스, 소방차, 탱크까지 11종의 차가 섞여 출발선에 서요. 맵은 흙길과 트랙 러닝, 도시 중에 고르고, 거리는 단거리부터 장거리까지 정할 수 있어요.<br><br>레이스가 시작되면 화면 왼쪽에 실시간 순위가 보이고, 결승선에 들어온 순서대로 자리가 채워져요. 1등을 따라가는 카메라와 배속 조절도 넣어서, 큰 화면에 띄워 두고 다 같이 보기 좋게 만들었어요.', en: 'Paste the participant list line by line, and up to 200 people each become a car with a name tag. Eleven kinds of vehicles, from sports cars and sedans to a school bus, a fire truck and a tank, line up at the start. You pick a dirt road, a running track or a city map, and set the distance from short to long.<br><br>Once the race starts, live standings show on the left and fill in as cars cross the line. A camera that follows the leader and a speed control make it easy for everyone to watch on a big screen.' },
        fig: { src: 'assets/work/revault-race.gif', natural: true, alt: { ko: '카운트다운부터 아이템이 오가는 레이스까지', en: 'From the countdown to a race full of items' } },
        pair: [
          { src: 'assets/work/revault-start.jpg', alt: { ko: '출발선에 선 참가자들의 차', en: 'Participants’ cars at the start line' } },
          { src: 'assets/work/revault-race.jpg', alt: { ko: '실시간 순위와 함께 달리는 레이스', en: 'The race with live standings' } },
        ],
      },
      {
        h: { ko: 'Claude Design으로 만든 복셀 도시와 차량', en: 'A voxel city and cars made with Claude Design' },
        p: { ko: '레이스를 보는 재미의 절반은 화면이에요. 그런데 Claude는 그록이나 제미나이처럼 자체 이미지 생성 모델을 갖고 있지 않아요. 그림을 그려 달라고 해서 에셋을 얻을 수는 없었어요.<br><br>그래서 이미지를 생성하는 대신, Claude가 잘하는 방식으로 그릴 수 있는 스타일을 골랐어요. 작은 정육면체를 쌓아 만드는 복셀 아트는 블록의 위치와 색만 정하면 모양이 나와요. Claude Design으로 고층 빌딩과 육교, 신호등 같은 도시 풍경부터 나무와 분수가 있는 공원 소품, 스쿨버스와 소방차, 탱크 같은 차량까지 복셀로 만들었어요. 완성한 모델은 OBJ와 GLB 파일로 내보낼 수 있게 정리했어요.', en: 'Half the fun of watching a race is the visuals. But unlike Grok or Gemini, Claude has no image-generation model of its own, so I couldn’t just ask it to draw the assets.<br><br>Instead of generating images, I picked a style Claude can draw well. Voxel art, built from stacked little cubes, takes shape once you decide each block’s position and color. With Claude Design, I built a city of skyscrapers, footbridges and traffic lights, park props like trees and fountains, and vehicles like a school bus, a fire truck and a tank, all in voxels. The finished models can be exported as OBJ and GLB files.' },
        fig: { src: 'assets/work/revault-voxel.jpg', natural: true, alt: { ko: 'Claude Design으로 만든 복셀 도시 맵과 차량', en: 'Voxel city map and vehicles made with Claude Design' } },
      },
      {
        h: { ko: '1등도 꼴등이 될 수 있는 일곱 가지 아이템', en: 'Seven items that can turn first into last' },
        p: { ko: '출발 순간에 순위가 굳어 버리면 레이스는 금방 지루해져요. 그래서 코스 곳곳에 아이템 상자를 두었어요. 부스트와 폭주로 치고 나가고, 바나나와 폭탄, 물풍선으로 앞 차를 스핀시키고, 자석으로 바로 앞 차에 끌려가요. 텔레포트는 달리는 차 중 아무나와 자리를 맞바꿔서, 1등이 한순간에 꼴등이 될 수도 있어요.<br><br>상자는 먹혀도 3초 뒤 같은 자리에 다시 생기고, 그때마다 종류가 새로 뽑혀요. 마지막 바퀴까지 역전 가능성이 남아 있어서, 앞서가는 사람도 뒤처진 사람도 끝까지 화면에서 눈을 떼기 어려워요.', en: 'If the order is locked in at the start, a race gets boring fast. So I placed item boxes along the course. Boost and Rampage push you ahead; banana, bomb and water balloon spin out the car in front; Magnet pulls you toward the car just ahead. Teleport swaps places with any car on the track, so the leader can drop to last in an instant.<br><br>A taken box respawns in the same spot three seconds later with a newly drawn item. Comebacks stay possible to the very end, so leaders and stragglers alike can hardly look away.' },
        fig: { src: 'assets/work/revault-items.jpg', natural: true, alt: { ko: '레이스 아이템 일곱 가지', en: 'The seven race items' } },
      },
      {
        h: { ko: '꼴찌부터 정하는 순위와 다시 볼 수 있는 시드', en: 'Last-first ranking and replayable seeds' },
        p: { ko: '순위는 1등부터 정할 수도, 꼴찌부터 정할 수도 있어요. 꼴찌부터 정하면 남은 차가 줄어들수록 긴장감이 커지고, 마지막에 남은 한 대가 1등이 돼요.<br><br>시드를 입력하면 같은 레이스를 똑같이 다시 볼 수 있어요. 화면이 잠깐 버벅여도 시뮬레이션 결과는 바뀌지 않도록 만들어서, 추첨 결과를 나중에 다시 확인해야 할 때도 같은 장면을 그대로 보여줄 수 있어요.', en: 'Rankings can be decided from first place or from last. Going from last, tension builds as fewer cars remain, and the final car standing wins.<br><br>Enter a seed and you can replay the exact same race. Even if rendering stutters, the simulation result doesn’t change, so if anyone needs to check a draw later, the same scene plays out again.' },
      },
      {
        h: { ko: '슬롯머신 추첨에서 레이스까지 한 화면에', en: 'From slot-machine draw to race on one screen' },
        p: { ko: '빠르게 뽑아야 할 때는 슬롯머신으로 당첨자를 뽑는 럭키드로우 모드를 써요. 당첨자는 다음 추첨에서 빠지게 할 수 있고, 당첨자를 뺀 나머지 사람들로 곧바로 리볼트 레이스를 이어서 열 수 있어요. 두 모드가 같은 명단을 쓰기 때문에 행사 중에 명단을 다시 입력할 필요가 없어요.<br><br>설치 없이 HTML 파일 하나로 돌아가서, 행사장 노트북에서 바로 띄울 수 있어요.', en: 'When you need to draw fast, the lucky draw mode picks winners with a slot machine. Winners can be excluded from the next draw, and the rest can go straight into a Revault race. Both modes share the same list, so there’s no re-entering names mid-event.<br><br>It runs from a single HTML file with nothing to install, so it opens right away on the venue laptop.' },
      },
    ],
    insight: { ko: '럭키드로우에서 상을 받는 사람은 한 명이지만, 결과를 기다리는 시간은 현장의 모두가 함께 보내요. 그 시간을 다 같이 응원하고 웃는 시간으로 만들고 싶었어요.', en: 'Only one person wins a lucky draw, but everyone in the room spends the wait together. I wanted that time to be spent cheering and laughing together.' },
    links: [
      { href: 'https://always-august.github.io/revault/', label: { ko: '사이트 보기', en: 'Visit the site' } },
      { href: 'https://github.com/always-august/revault', label: { ko: 'GitHub 저장소 보기', en: 'View on GitHub' } },
    ],
  },
  {
    id: 'pokebowl',
    company: { ko: '사이드 프로젝트 · 사내 이벤트', en: 'Side project · Internal event' },
    title: { ko: '포케 보울 · 내 직무로 뽑는 몬스터 카드', en: 'Pokébowl · Monster Cards Drawn from Your Job' },
    summary: { ko: '유행하는 포켓몬 카드를 웹앱으로 만들고, 빼빼로데이 깜짝 사내 이벤트로 열었어요. 슬랙과 구글 정보로 구성원의 직무를 불러와 카드마다 기술을 뽑아주고, 이벤트 동안 2천 장이 넘는 카드가 열렸어요.', en: 'I turned the trending Pokémon card craze into a web app and ran it as a surprise Pepero Day event at work. It pulls each person’s role from Slack and Google to draw job-based skills, and over 2,000 cards were opened during the event.' },
    cover: 'assets/work/pokebowl-home.jpg',
    story: [
      {
        h: { ko: '유행하는 포켓몬 카드를 웹앱으로', en: 'Bringing the Pokémon card craze to a web app' },
        p: { ko: '요즘 포켓몬 카드가 유행이라, 사진 한 장으로 나만의 몬스터 카드를 뽑는 웹앱을 만들었어요. 카드는 하루에 5장까지 열 수 있고, 팩을 밀어서 찢으면 등급에 따라 다른 연출로 카드가 공개돼요. 뽑은 카드 5장을 모으면 새 카드 한 장으로 합성할 수도 있어요.<br><br>뽑는 것만큼 재미있는 건 구경하기예요. 구성원들이 뽑은 카드를 등급과 가격순으로 둘러볼 수 있고, 가장 비싼 카드 세 장은 시상대에 올라가요. 동료의 카드를 구경하고 내 카드와 비교하는 재미가 다음 팩을 열게 만들었어요. 속성부터 홀로그램까지 하나하나 골라 만드는 직접 만들기와, 처음 온 사람을 위한 안내 튜토리얼도 넣었어요.', en: 'Pokémon cards are trending, so I built a web app that turns a single photo into your own monster card. You can open up to five cards a day, and swiping a pack open reveals the card with an effect that depends on its rarity. Collect five cards and you can fuse them into a new one.<br><br>Browsing is as much fun as drawing. Everyone’s cards can be viewed by rarity and price, and the three most valuable cards go up on a podium. Looking at colleagues’ cards and comparing them with your own kept people opening the next pack. There’s also a builder for choosing everything from type to hologram, and an onboarding tutorial for newcomers.' },
        fig: { src: 'assets/work/pokebowl-home.jpg', natural: true, alt: { ko: '첫 화면과 처음 온 사람을 위한 안내', en: 'Home screen and onboarding guide' } },
      },
      {
        h: { ko: '실물 카드처럼 등급이 보이는 홀로그램', en: 'Holograms that show rarity like real cards' },
        p: { ko: '실물 카드는 홀로그램 같은 시각 효과로 카드의 등급을 확실하게 나눠요. 같은 카드라도 반짝이는 방식만 보고 귀한 카드인지 알 수 있어요. 이 차이를 화면에서도 느낄 수 있도록 등급마다 홀로그램과 테두리, 공개 연출을 세밀하게 나눠 구현했어요. 카드를 크게 보고 기울이면 홀로그램이 함께 움직이고, 등급에 따라 예상 거래가도 붙어요.', en: 'Real cards make rarity unmistakable with visual effects like holograms; you can tell a rare card just by how it shines. To bring that difference to the screen, I carefully gave each rarity its own hologram, border and reveal effect. Enlarge a card and tilt it, and the hologram moves with it; each card also gets an estimated trade value by rarity.' },
        pair: [
          { src: 'assets/work/pokebowl-card.gif', alt: { ko: '홀로그램 구현', en: 'Hologram effect' } },
          { src: 'assets/work/pokebowl-make.gif', alt: { ko: '커스텀 모드', en: 'Custom mode' } },
        ],
        pairNatural: true,
      },
      {
        h: { ko: '빼빼로데이에 맞춰 사내 이벤트로', en: 'Turning it into a Pepero Day event' },
        p: { ko: '처음에는 일반적인 포켓몬 기술을 넣어 두었어요. 그러다 마침 빼빼로데이가 다가오고 있었고, 사내 이벤트로 열면 좋겠다는 생각이 들었어요. 그래서 카드를 회사에 맞게 바꾸기 시작했어요.', en: 'At first, the cards had generic Pokémon skills. Then Pepero Day was coming up, and I thought it would make a great internal event. So I started adapting the cards to the company.' },
      },
      {
        h: { ko: '슬랙과 구글로 불러오는 내 직무 기술', en: 'Job skills pulled from Slack and Google' },
        p: { ko: '사내 계정에 연동해 슬랙과 구글 정보를 연결했어요. 로그인하면 구성원의 이름과 직무명을 자동으로 불러와요. 직무명은 먼저 직무 연결표에서, 없으면 직군 키워드에서, 그래도 없으면 공통 묶음에서 찾아 그 직무에 맞는 기술 묶음을 골라요. 첫 번째 기술은 이 묶음에서 랜덤으로 나오는데, 개발자는 "로컬에선 돼요", CX 담당자는 "불편하셨죠" 같은 기술을 받아요. 두 번째 기술은 모두가 같은 소프트 스킬 묶음에서 뽑혀요.<br><br>카드 이름 앞에는 등급에 따라 사내 밈 수식어가 붙어요. 커먼 카드에는 "얼죽아", "슬랙 칼답" 같은 가벼운 밈이, 더블레어부터는 "G.O.A.T.", "인간 클로드" 같은 수식어가 섞여요. 같은 사람이라도 뽑을 때마다 다른 카드가 나와서, 동료의 카드를 구경하는 재미가 더 커졌어요.', en: 'I connected it to company accounts through Slack and Google, so each person’s name and job title load automatically at login. The job title is matched first against a role mapping table, then against job-family keywords, and finally falls back to a common set, which picks the right skill set for that role. The first skill is drawn from that set, so developers get skills like “It works on my machine” and CX staff get “Sorry for the trouble.” The second skill comes from a soft-skill pool everyone shares.<br><br>A company-meme title goes in front of each card name depending on rarity. Common cards get light memes like “Iced Americano Even in Winter” or “Instant Slack Replier,” and from Double Rare up, titles like “G.O.A.T.” and “Human Claude” appear. The same person gets a different card each time, which made browsing colleagues’ cards even more fun.' },
        fig: { src: 'assets/work/pokebowl-flow.jpg', natural: true, alt: { ko: '사진 확인부터 팩 열기, 카드 공개까지', en: 'From checking the photo to opening a pack and revealing the card' } },
      },
      {
        h: { ko: '낮은 확률로 나오는 빼빼로 카드와 대왕 빼빼로', en: 'Rare Pepero cards and a giant Pepero' },
        p: { ko: '이벤트의 핵심은 빼빼로 카드였어요. 카드를 뽑다 보면 낮은 확률로 빼빼로 교환권 카드가 나오고, 이 카드를 사내 카페에 보여 주면 실물 빼빼로로 바꿔 줬어요. 교환권은 종류별로 30장씩만 준비해서, 먼저 뽑는 사람이 가져가는 구조였어요.<br><br>매일 들어올 이유도 만들었어요. 하루 5번에 더해 점심시간 핫타임(11:30~13:00)에는 5번을 더 뽑을 수 있게 했어요. 모든 카드는 구경하기에 공개되고 최고가 카드 세 장이 시상대에 오르는데, 이벤트가 끝나는 날 1위 카드의 주인에게 히든 선물로 대왕 빼빼로를 건넸어요.<br><br>깜짝으로 연 사내 이벤트였지만 반응은 생각보다 뜨거웠어요. 이벤트 동안 열린 카드가 2천 장을 넘었고, 슬랙에는 강아지 사진으로 1,500만 원짜리 카드를 뽑았는데 자기 사진으로는 1,600원이 나왔다는 후기가 올라오기도 했어요.', en: 'The heart of the event was the Pepero card. Every so often a draw turned up a Pepero voucher card, which people could show at the office café for a real box of Pepero. There were only 30 vouchers per flavor, so whoever drew first got them.<br><br>I also gave people a reason to come back every day. On top of five daily draws, a lunchtime hot time (11:30–13:00) added five more. Every card was public in the browse view, and the three most valuable cards stood on a podium; on the final day, the owner of the top card received a hidden gift, a giant Pepero.<br><br>It was a surprise event, but the response was hotter than expected. More than 2,000 cards were opened, and one person posted in Slack that a photo of their dog drew a card worth 15 million won, while their own photo came out at 1,600 won.' },
        fig: { src: 'assets/work/pokebowl-slack.jpg', natural: true, alt: { ko: '빼빼로데이 이벤트 공지와 구성원들의 반응', en: 'The Pepero Day event announcement and reactions' } },
      },
    ],
    insight: { ko: '유행하는 놀이에 직무와 빼빼로라는 회사의 맥락을 얹으니, 구성원들이 서로의 카드를 구경하고 자랑하는 이야깃거리가 생겼어요.', en: 'Adding the company’s own context, people’s roles and Pepero, to a trending game gave colleagues something to browse, compare and show off to each other.' },
    links: [
      { href: 'https://github.com/always-august/pokebowl', label: { ko: 'GitHub 저장소 보기', en: 'View on GitHub' } },
    ],
  },
];
