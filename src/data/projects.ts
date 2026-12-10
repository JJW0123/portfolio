import type { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    slug: "stock-simulation",
    title: "가상 주식 시뮬레이션",
    badge: "월간 활성 이용자 52,470명",
    period: "2026.04.25 — 2026.07.01",
    team: "개인 프로젝트",
    role: "설계·개발·배포·운영",
    roleDetail: "거래·시세·배당 백엔드를 설계하고 구현했습니다. 인프라 구성부터 배포, 운영 중 장애 대응까지 직접 맡았습니다.",
    highlight: "스트리머 채널을 주식처럼 거래하는 시즌제 모의 투자 서비스입니다.",
    summary:
      "스트리머 채널을 주식처럼 사고팔고 배당을 받는 모의 투자 서비스입니다. 시즌마다 이용자의 보유 자산을 기준으로 순위를 매깁니다.",
    hoverPreview: {
      src: "/projects/stock-simulation/hover-preview.png",
      alt: "스트리머 모의투자 서비스의 종목 목록과 매수 주문 화면",
    },
    mediaNote: "서비스 운영은 종료됐습니다. 서비스 화면에는 시연용 데이터를 사용했습니다.",
    // TODO: 시연 영상 추가
    media: [
      {
        src: "/projects/stock-simulation/market-overview.png",
        alt: "스트리머 채널별 현재가와 등락률이 표시된 종목 목록",
        caption: "종목 목록 · 현재가와 등락률",
      },
      {
        src: "/projects/stock-simulation/trade-overview.png",
        alt: "종목 차트와 매수 주문 창",
        caption: "종목 상세 · 매수 주문 창",
      },
      {
        src: "/projects/stock-simulation/ranking-overview.png",
        alt: "시즌 자산 순위표와 내 순위",
        caption: "시즌 자산 순위표",
      },
    ],
    metrics: [{ label: "월간 활성 이용자", value: "52,470명" }],
    metricNote: "2026.05.18–06.18 (31일간 집계)",
    stack: ["Java 17", "Spring Boot", "MySQL", "Redis", "Nginx", "Prometheus", "Grafana"],
    stackNote: "시세와 순위는 조회 요청이 잦아 Redis에서 가져오도록 했습니다. 매수·매도 시에는 MySQL의 한 트랜잭션에서 거래 내역을 기록하고 잔고를 갱신했습니다.",
    architecture: {
      src: "/projects/stock-simulation/architecture.png",
      alt: "Cloudflare를 거쳐 OCI의 Spring Boot로 요청을 전달하고 MySQL·Redis와 연결하는 운영 구성도",
      caption: "가상 주식 시뮬레이션 운영 아키텍처",
      originalSize: true,
    },
    steps: [
      {
        title: "배당 지급을 건별로 분리",
        lead: "초기에는 하루치 배당을 하나의 트랜잭션으로 처리해도 1초 안에 끝났지만, 이용자가 급증하자 지급 시간이 길어졌습니다. 그 사이 매매와 배당이 같은 이용자의 잔고를 동시에 갱신하다 충돌했고, 한 건의 실패로 하루치 배당 전체가 롤백됐습니다.\n\n",
        strong: "이용자·종목별 배당을 별도 트랜잭션으로 처리해 한 건이 실패해도 나머지 배당은 지급할 수 있게 했습니다.",
        tail: " 잔고에 배당금을 원자적으로 더하고, 배당일·이용자·종목에 유일 제약을 두어 중복 지급을 막았습니다.",
      },
      {
        title: "날짜별 배당 배치 관리",
        lead: "건별 지급으로 바꾼 뒤에는 일부 지급이 실패해도 성공한 건의 이력이 남았습니다. 그날 배당이 모두 끝났는지, 재처리가 필요한지 확인할 기준이 필요했습니다.\n\n",
        strong: "배당 배치의 실행 상태와 성공·실패 건수를 날짜별로 MySQL에 별도 기록했습니다.",
        tail: " 진행 중이거나 완료된 배당은 중복으로 시작하지 않도록 제어하고, 실패가 남은 날짜는 재처리했습니다. 전체 지급에는 수십 분이 걸렸기 때문에, 종목별 기준가는 실행 시작 시 메모리에 고정해 지급 대상과 금액을 계산했습니다.",
      },
      {
        title: "방송 상태 분할 조회",
        lead: "종목이 늘면서 외부 API로 전체 종목의 방송 상태를 확인하는 데 10분 이상 걸렸습니다.\n\n",
        strong: "운영 중에는 한 주기에 전체 종목의 약 10%를 조회하고, 다음 주기에는 그다음 종목부터 이어서 조회했습니다.",
        tail: " Redis 락이 유효한 동안에는 조회 작업이 겹쳐 시작되지 않도록 했습니다. 조회에 걸린 시간과 성공·실패 건수도 기록했습니다.",
      },
    ],
    ps: "운영 초반에는 Grafana에서 서비스 전체의 응답 시간과 오류 건수를 봤습니다. 응답이 빠른 시세 조회에 요청이 몰리면 느린 API가 전체 지표에 묻혔습니다. 서버 오류(5xx)가 어느 API에서 발생했는지도 바로 알기 어려웠습니다. 이후 요청량과 응답 시간은 API별로, 오류 건수는 요청 경로와 응답 코드별로 나눠 확인했습니다. 운영 지표는 이상이 생겼을 때 점검 대상을 좁힐 수 있도록 구성해야 한다는 점을 배울 수 있었습니다.",
    retroMedia: {
      src: "/projects/stock-simulation/grafana-api-request-rate.png",
      alt: "시간에 따른 초당 API 요청 수의 변화를 보여주는 그래프",
      caption: "API별 초당 요청 수 · Grafana",
      originalSize: true,
    },
    links: [{ label: "GitHub", href: "https://github.com/JJW0123/stock-simulation" }],
    note: "운영 당시 주소 virtual-stock.xyz · 2026년 7월 서비스 종료",
  },
  {
    slug: "forklift",
    title: "무인 지게차 물류 자동화",
    badge: "SSAFY 공통 프로젝트 우수상",
    period: "2026.07.14 — 2026.08.12",
    team: "6인 팀",
    role: "AI·백엔드 개발",
    roleDetail:
      "카메라 보정, 화물 치수 계산, 오차 검증을 맡았습니다. AI 담당 팀원과 화물·파렛트 이미지를 라벨링하고 검출 모델을 학습시켰습니다. 서버 담당 팀원과는 측정 요청 처리, 작업 상태 관리, 적재 위치 추천을 구현했습니다.",
    highlight: "화물의 크기를 재고 선반 자리를 정해, 무인 지게차가 옮기도록 만든 시스템입니다.",
    summary:
      "지게차에 달린 카메라로 입고된 화물을 촬영합니다. 카메라 영상과 거리 측정값으로 화물의 높이와 너비를 계산하고, 화물이 파렛트(화물 받침대) 위에서 한쪽으로 치우쳤는지도 확인합니다. 서버가 화물 크기에 맞는 빈 선반을 고르면 지게차가 그곳으로 화물을 옮깁니다. 운반과 적재는 실물의 1/10 크기로 만든 모형에서 검증했습니다.",
    hoverPreview: {
      src: "/projects/forklift/hover-preview.png",
      alt: "지게차 모형과 상자 측정 결과(너비 26.5cm, 높이 15.5cm)를 나란히 보여주는 미리보기",
    },
    media: [
      {
        src: "/projects/forklift/gallery-monitoring.webp",
        alt: "Isaac Sim 창고와 화물 측정 영상, 시뮬레이션 차량 위치가 함께 표시된 관제 화면",
        caption: "Isaac Sim 관제 화면 · 팀 시연 영상 캡처",
      },
      {
        src: "/projects/forklift/gallery-measurement.webp",
        alt: "상자 검출 화면과 측정 거리 65.1cm, 너비 26.5cm, 높이 15.5cm",
        caption: "화물 치수 측정 · 실험 화면",
      },
      {
        src: "/projects/forklift/gallery-model.webp",
        alt: "모형 선반 앞에 놓인 무인 지게차와 흰색 파렛트",
        caption: "무인 지게차와 파렛트 · 축소 모형",
      },
      {
        src: "/projects/forklift/gallery-front.webp",
        alt: "지게차 전면에 달린 카메라와 포크, 그 앞에 놓인 파렛트",
        caption: "지게차 전면 · 카메라와 포크",
      },
    ],
    metrics: [
      { label: "화물·파렛트 검출 성능", value: "98.98%" },
      { label: "화물 치수 최대 오차", value: "2.30mm" },
    ],
    metricNote: "두 수치는 고정된 실험 환경에서 실물 화물로 검증한 결과입니다. 검출 성능은 독립 평가셋의 mAP@0.5이며, 치수 오차는 1/10 모형 기준으로 환산했습니다.",
    stack: [
      "Python",
      "PyTorch",
      "RTMDet / MMDetection",
      "ONNX Runtime",
      "OpenCV",
      "Java 21",
      "Spring Boot",
      "MySQL",
    ],
    architecture: {
      src: "/projects/forklift/architecture.png",
      alt: "무인 지게차와 시뮬레이터, 화물 치수 측정 장비, AWS 관제 서버의 연결 구성도",
      caption: "무인 지게차 물류 자동화 시스템 아키텍처",
      originalSize: true,
    },
    steps: [
      {
        title: "플라스틱 파렛트 검출 개선",
        lead: "기존 모델은 실험 이미지 12장 모두에서 플라스틱 파렛트를 검출하지 못했습니다. 공개 학습 데이터는 목재 파렛트 위주였습니다. AI 담당 팀원과 자체 촬영 이미지 289장에 화물과 파렛트의 바운딩 박스를 라벨링했습니다.\n\n",
        strong: "자체 데이터로 기존 모델을 추가 학습하고, 저조도 이미지와 합성 데이터를 보강했습니다.",
        tail: " 학습 이미지 중 같은 12장으로 비교한 결과, 추가 학습 후에는 11장에서, 데이터 보강 후에는 12장 모두에서 파렛트를 검출했습니다.",
      },
      {
        title: "적재 형태를 반영한 독립 평가셋 구축",
        lead: "플라스틱 파렛트 검출을 개선한 뒤, 적재 형태가 달라져도 화물과 파렛트를 안정적으로 검출하는지 확인해야 했습니다. 모델이 놓친 객체까지 평가에 반영할 수 있도록 예측과 독립된 라벨을 만들었습니다.\n\n",
        strong: "별도로 촬영한 이미지에서 상자 수가 다른 30장을 골라 화물과 파렛트의 바운딩 박스와 클래스를 직접 라벨링했습니다.",
        tail: " 이 평가셋을 기준으로 최종 모델의 mAP@0.5를 산출했습니다.",
      },
      {
        title: "실물 상자로 치수 오차 검증",
        lead: "측정한 치수는 화물이 들어갈 선반을 고르는 데 쓰였습니다. 오차가 허용 범위에 드는지 확인해야 했지만, 축소 모형에서는 몇 mm 차이를 자로 구분하기 어려웠습니다.\n\n실물 상자 3종을 거리와 방향을 바꿔 촬영했습니다. ",
        strong: "카메라와 거리 센서로 계산한 치수를 실측값과 비교해 오차를 1/10 모형 기준으로 환산했습니다.",
        result: "53장 모두 허용 오차 4mm 이내 · 평균 오차 0.66mm (1/10 모형 기준)",
      },
      {
        title: "동시 측정 요청의 세션 충돌 방지",
        lead: "서버는 화물의 측정 결과를 받아 선반 자리를 정합니다. 측정 요청이 동시에 들어와도 한 번에 하나의 측정 세션만 열도록 제어해야 했습니다.\n\n",
        strong: "활성 측정 세션이 있는지 확인하는 조건과 새 세션 ID를 기록하는 동작을 하나의 MySQL UPDATE 문에 담았습니다.",
        tail: " 갱신에 성공한 작업만 측정할 수 있도록 했습니다. 서버는 활성 세션 ID와 일치하는 결과만 저장했습니다. 제한 시간(기본 60초) 안에 결과가 오지 않으면 해당 작업을 실패로 처리하고 다음 작업이 측정을 시작할 수 있게 했습니다.",
      },
    ],
    ps: "선반을 추천하려면 화물과 파렛트의 높이에 포크를 올릴 때 필요한 여유 높이까지 합산해야 했습니다. 측정값에 파렛트 높이를 포함하면 서버가 같은 높이를 한 번 더 더해 실제로 적재할 수 있는 선반도 후보에서 빠질 수 있었습니다. 서버 담당 팀원과 측정 API의 cargoHeight를 화물 자체의 높이(m)로 정의하고, 파렛트 높이와 여유 높이는 서버가 적재 가능 여부를 판단할 때 합산하도록 정했습니다. 파렛트 규격이나 적재 여유 기준이 바뀌어도 같은 실측값을 바탕으로 서버 설정에서 적재 기준을 조정할 수 있습니다.",
    links: [{ label: "팀 GitHub", href: "https://github.com/bjs0306b/fast-autonomous-forklift" }],
  },
  {
    slug: "hangguet",
    title: "한끗",
    period: "2026.10 — 2026.11",
    team: "5인 팀",
    role: "백엔드·AI 개발",
    roleDetail:
      "지원자의 답변에 실시간으로 반응하는 가상 면접관을 제안하고 구현했습니다. LiveKit 면접방 전환과 음성 인식·합성 연동을 맡았고, Jev의 웹캠 분석 결과를 다시보기 피드백에 연결했습니다.",
    highlight: "AI 면접관이 답변에 실시간으로 반응하고, 피드백을 누르면 해당 장면을 다시 볼 수 있는 화상 모의면접입니다.",
    summary:
      "자기소개서와 지원 직무를 입력하면 AI 면접관이 그 내용을 바탕으로 질문합니다. 화상 면접에서는 답변에 맞춰 면접관이 실시간으로 반응합니다. 면접을 마치면 답변별 피드백을 확인하고, 다시보기에서 보완할 장면으로 바로 이동할 수 있습니다.",
    hoverPreview: {
      src: "/projects/hangguet/hover-preview.png",
      alt: "한끗 화상 면접과 다시보기 타임라인",
    },
    media: [
      {
        src: "/projects/hangguet/gallery-interview.webp",
        alt: "개발자 커피챗 면접관, 답변 자막과 실시간 인상 점수가 표시된 화상 면접",
        caption: "화상 면접 · 실시간 리액션과 인상 점수",
      },
      {
        src: "/projects/hangguet/gallery-replay.webp",
        alt: "타임라인의 피드백 지점을 선택해 해당 답변 장면으로 이동하는 화면",
        caption: "면접 다시보기 · 타임라인 피드백",
      },
      {
        src: "/projects/hangguet/gallery-interviewer.webp",
        alt: "악마, 개발자 커피챗, 오리 면접관 중 하나를 선택하는 화면",
        caption: "면접관 선택 · 개발자 커피챗",
      },
    ],
    metrics: [{ label: "면접 에이전트 CPU 사용률", value: "10.8% → 3.2%" }],
    metricNote:
      "로컬 LiveKit 방에서 지원자의 답변을 수신할 때 측정한 에이전트 프로세스의 CPU 사용률입니다. 오디오 프레임 길이를 10ms에서 100ms로 바꾼 뒤, 측정 범위가 8.5–10.8%에서 3.2–3.4%로 낮아졌습니다.",
    stack: ["Java 21", "Spring Boot", "Python", "FastAPI", "WebRTC", "LiveKit", "Jev", "Soniox", "ElevenLabs"],
    architecture: {
      src: "/projects/hangguet/architecture.png",
      alt: "한끗 모의면접의 브라우저, LiveKit, 면접 에이전트, 외부 AI API와 저장소의 연결 구성도",
      caption: "한끗 AI 모의면접 시스템 아키텍처",
      originalSize: true,
    },
    steps: [
      {
        title: "실시간 리액션을 위한 모델 선정",
        lead: "가상 면접관이 답변 도중 실시간으로 반응하려면 면접 한 번에 모델을 여러 차례 호출해야 했습니다.\n\n",
        strong: "응답 지연과 반복 호출 비용을 고려해 문장 생성 없이 선택지별 확률을 한 번에 반환하는 System One 모델 Jev를 채택했습니다.",
        tail: "\n\n판단에 사용할 답변도 정확히 받아 적어야 했습니다. Whisper, Google STT, RTZR을 시험하면서 한국어 문장에 섞인 기술 용어가 잘못 인식되는 경우를 확인했습니다. 용어 사전을 미리 전달할 수 있는 Soniox를 발화 테스트로 검증하고, 사전의 용어와 표기를 보완한 뒤 인식 결과를 Jev에 연결했습니다.",
      },
      {
        title: "실시간 음성 처리와 녹화를 LiveKit으로 통합",
        lead: "초기 설계에서는 브라우저가 STT와 TTS 서비스에 각각 연결하고, 녹화 파일은 S3에 직접 업로드하는 방식이었습니다. 하지만 실시간 음성 분석과 다시보기를 함께 제공하려면 AI 에이전트와 녹화 서비스가 같은 면접의 미디어 트랙을 사용할 수 있어야 했습니다.\n\n",
        strong: "같은 LiveKit 면접방에서 지원자의 마이크 트랙을 음성 인식과 다시보기 녹화에 함께 사용했습니다.",
        tail: " 백엔드는 입장 토큰을 발급하고 에이전트를 브라우저와 같은 방에 배정했습니다. 에이전트는 마이크 트랙을 구독해 Soniox로 보내고, 질문 음성은 오디오 트랙으로, Jev의 리액션은 LiveKit RPC로 전달했습니다.\n\nEgress는 같은 방에서 지원자의 영상·음성과 면접관 음성을 녹화했습니다.",
      },
      {
        title: "웹캠 분석 추가와 다시보기 시점 동기화",
        lead: "Jev의 이미지 입력을 활용해 면접 중 웹캠 프레임을 분석하고 인상 점수를 표시했습니다. 이미지 분석을 추가하면서도 실시간 리액션을 독립적으로 처리할 수 있도록 두 요청을 별도의 HTTP 세션으로 분리했습니다.\n\n",
        strong: "웹캠 분석 결과에 남긴 촬영 시점을 녹화 영상의 재생 위치로 변환했습니다.",
        tail: " 피드백을 누르면 해당 장면으로 바로 이동하도록 연결했습니다.",
      },
      {
        title: "오디오 프레임 처리 빈도 조정",
        lead: "오디오 처리 단계별로 CPU 사용률을 측정해 LiveKit에서 PCM 프레임을 수신하는 구간에 부하가 집중된 것을 확인했습니다.\n\n",
        strong: "마이크 수신과 TTS 송출의 프레임 길이를 10ms에서 100ms로 늘렸습니다.",
        tail: " 두 경로 모두 SDK와 에이전트 사이의 프레임 전달 횟수가 초당 100회에서 10회로 줄었습니다.",
      },
    ],
    links: [],
  },
  // 노출하지 않는 프로젝트입니다. 다시 보여주려면 hidden을 지우면 됩니다.
  {
    slug: "komit",
    hidden: true,
    title: "코밋(Komit)",
    period: "2026.08.24 — 2026.09.28",
    team: "5인 팀",
    highlight: "바이브 코딩으로 만든 서비스를 개발자와 함께 완성하는 외주·컨설팅 플랫폼입니다.",
    summary:
      "바이브 코딩으로 만든 서비스를 개발자와 함께 완성하는 외주·컨설팅 플랫폼입니다.",
    // TODO: 코밋 서비스 화면과 시연 영상 추가
    media: [
      { src: "/mock/komit-1.svg", alt: "서비스 메인", caption: "서비스 메인" },
      { src: "/mock/komit-2.svg", alt: "프로젝트 매칭", caption: "프로젝트 매칭" },
      { src: "/mock/komit-3.svg", alt: "화상 컨설팅", caption: "화상 컨설팅" },
    ],
    metrics: [],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "FastAPI", "WebRTC"],
    // 담당 역할과 문제 해결 과정은 정리되면 role과 steps에 채웁니다. 비어 있으면 화면에서 해당 부분을 숨깁니다.
    steps: [],
    links: [],
  },
  {
    slug: "vision-ai",
    hidden: true,
    title: "비전 AI 파인튜닝 챌린지",
    badge: "193팀 중 22위",
    period: "2026.04.01 — 2026.04.30",
    team: "5인 팀",
    role: "환경 구축·EDA·학습·프롬프트 튜닝",
    summary:
      "팀원마다 실험 조건이 달라 결과를 비교할 수 없었습니다. 시드와 하이퍼파라미터를 고정하고 데이터 로드부터 추론까지 하나의 파이프라인으로 묶은 뒤, 같은 조건에서 30회 실험을 비교했습니다.",
    // TODO: 실험 비교 화면 추가
    metrics: [
      { label: "정확도", value: "0.91683 → 0.93299" },
      { label: "동일 조건 실험", value: "30회 비교" },
    ],
    stack: ["Python", "PyTorch", "Hugging Face", "Qwen"],
    steps: [
      {
        lead: "팀원마다 난수 시드와 하이퍼파라미터가 달라, 점수가 올라도 무엇 때문인지 알 수 없었습니다. ",
        strong: "성능을 올리기 전에 조건을 고정해 비교 기준을 먼저 만들었습니다.",
      },
      {
        lead: "데이터 로드부터 추론까지 하나의 파이프라인으로 묶어, ",
        strong: "실험 간 차이가 바꾼 변수 하나에서만 나오게",
        tail: " 했습니다.",
      },
      {
        lead: "정답이 특정 보기에 치우쳐 검증 점수가 실제 성능을 반영하지 못했습니다. ",
        strong: "계층화 분할로 학습·검증 세트의 정답 비율을 맞췄습니다.",
      },
      {
        lead: "모델이 보기 외에 설명을 덧붙이면 채점에서 오답이 됩니다. ",
        strong: "프롬프트로 응답을 a/b/c/d 한 글자로 제한",
        tail: "했습니다.",
      },
      { lead: "같은 조건 30회 비교로 정확도를 0.91683에서 0.93299까지 올렸고, 193팀 중 22위로 마쳤습니다." },
    ],
    links: [],
  },
  {
    slug: "sharehouse",
    hidden: true,
    title: "쉐어하우스 매칭 플랫폼",
    period: "2024.10.26 — 2024.12.03",
    team: "개인 프로젝트",
    role: "기획·DB·백엔드·프론트엔드",
    summary:
      "쉐어하우스를 등록하고 조건에 맞는 방을 찾아 예약하는 서비스입니다. 사진은 S3에, 데이터는 데이터베이스에 나눠 저장하고, 서버가 화면을 그리던 초기 구조를 REST API와 JWT 인증으로 다시 만들었습니다.",
    // TODO: 하우스 목록·상세와 예약 화면 추가
    metrics: [],
    stack: ["Java", "Spring Boot", "AWS S3", "Swagger"],
    steps: [
      {
        lead: "하우스 사진 용량이 커서 데이터베이스에 함께 저장하면 트랜잭션이 길어졌습니다. ",
        strong: "이미지는 S3에 올리고 데이터베이스에는 URL만 남겨",
        tail: " 미디어 처리와 트랜잭션을 분리했습니다.",
      },
      {
        lead: "서버가 화면을 그리고 세션으로 로그인을 유지하는 구조에서는 다른 클라이언트를 붙이기 어려웠습니다. ",
        strong: "REST API와 JWT 기반 무상태 인증으로 리팩터링해 서버가 세션을 들고 있지 않게",
        tail: " 했습니다.",
      },
      {
        lead: "회원·하우스·사진·예약 네 개 엔티티로 도메인을 나누고, ",
        strong: "인증과 예외 응답 규칙을 Swagger 문서에 함께 정리해",
        tail: " 화면 작업과 기준을 맞췄습니다.",
      },
      { lead: "지역 필터 검색과 예약 기능을 구현했습니다." },
    ],
    links: [{ label: "GitHub", href: "https://github.com/JJW0123/ShareHouse" }],
  },
  {
    slug: "idle-game",
    hidden: true,
    title: "모바일 방치형 게임",
    badge: "캡스톤 동상",
    period: "2023.04.03 — 2023.11.17",
    team: "4인 팀",
    role: "기여도 30% · 핵심 게임 로직·데이터 구조",
    summary:
      "건물을 세워 재화를 모으고 타워디펜스로 방어하는 방치형 게임입니다. 재화가 바뀔 때마다 서버에 저장하던 구조를 메모리 상태 관리와 일괄 저장으로 바꿨습니다.",
    // TODO: 게임 플레이 화면 추가
    metrics: [],
    stack: ["C#", "Unity", "Firebase"],
    steps: [
      {
        lead: "재화가 바뀔 때마다 Firebase에 쓰는 구조여서 조작 한 번에 네트워크 요청이 따라붙었습니다. ",
        strong: "방치형 게임은 재화 변동이 잦으니 저장 시점을 줄이는 편이 맞다고 보고",
        tail: ", 상태는 메모리에서 관리하고 1분 주기·게임 종료·재화 소모 시점에만 일괄 저장하게 바꿨습니다.",
      },
      {
        lead: "생산·레벨·업그레이드 로직이 건물마다 흩어져 같은 수치가 서로 달라졌습니다. ",
        strong: "중앙 관리 구조로 통합해 한 곳에서만 수치를 바꾸게",
        tail: " 했습니다.",
      },
      { lead: "2D Collider 이동·충돌과 타워디펜스 사거리·배치 비용·랜덤 덱 로직을 구현했습니다." },
      {
        lead: "팀원과 ",
        strong: "기능 인터페이스와 데이터 책임 범위를 먼저 합의해",
        tail: " 같은 기능을 두 번 만드는 일을 줄였습니다.",
      },
    ],
    links: [],
  },
];
