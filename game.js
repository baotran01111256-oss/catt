"use strict";

const CATS = [
  {
    id: "bo",
    name: "Bơ",
    image: "assets/cats/bo.webp",
    description: "Mềm mại, mí mắt lim dim, lúc nào cũng bình tĩnh.",
    detail: "Tạp dề sage · Khăn san hô"
  },
  {
    id: "miso",
    name: "Miso",
    image: "assets/cats/miso.webp",
    description: "Hơi xù, hơi cool, nhưng chăm khách rất khéo.",
    detail: "Tạp dề nâu đất · Khăn sage"
  },
  {
    id: "mun",
    name: "Mun",
    image: "assets/cats/mun.webp",
    description: "Gọn gàng, tỉnh táo, có một chiếc nơ rất nhỏ.",
    detail: "Tạp dề hồng đất · Nơ sage"
  }
];

const ACCENTS = [
  { id: "sage", name: "Xanh sage", value: "#7f9b83" },
  { id: "rose", name: "Hồng đất", value: "#b97868" },
  { id: "honey", name: "Vàng nắng", value: "#c5933e" }
];

const ACCESSORIES = [
  { id: "leaf", name: "Lá non", icon: "🍃" },
  { id: "sparkle", name: "Lấp lánh", icon: "✦" },
  { id: "none", name: "Gọn gàng", icon: "·" }
];

const QUESTIONS = {
  1: {
    label: "Hiểu mục tiêu",
    title: "Dấu hiệu nào cho thấy cách làm sạch đang đi đúng hướng?",
    intro: "Không cần làm da thật the hay thật khô. Hãy nghĩ đến cảm giác dễ chịu sau khi rửa mặt.",
    options: [
      {
        icon: "☁️",
        title: "Da sạch, mềm và không căng rát khó chịu",
        detail: "Sạch nhưng vẫn giữ cảm giác dễ chịu."
      },
      {
        icon: "🌶️",
        title: "Da the, nóng hoặc căng rát thật rõ",
        detail: "Cảm giác mạnh không đồng nghĩa với sạch hơn."
      },
      {
        icon: "✨",
        title: "Da phải thật khô và không còn chút dầu nào",
        detail: "Mất hết dầu tự nhiên không phải mục tiêu của bước này."
      }
    ],
    correct: 0,
    good: "Chính là cảm giác dễ chịu đó. Làm sạch cơ bản không cần tạo cảm giác the rát hay khô căng.",
    soft: "Cảm giác mạnh chưa chắc đã tốt hơn. Với bài nhập môn này, mình chọn mục tiêu da sạch nhưng vẫn mềm và dễ chịu.",
    hint: "Hãy tìm lựa chọn nói về cảm giác sạch nhưng không khó chịu.",
    why: "Mục tiêu của làm sạch cơ bản là loại bỏ bụi bẩn, dầu thừa và phần sản phẩm còn lại. Da không cần mất hết dầu tự nhiên; căng rát khó chịu là dấu hiệu nên dừng và xem lại cách làm."
  },
  2: {
    label: "Chọn đồ",
    title: "Linh nên chọn món nào cho bước làm sạch này?",
    intro: "Chọn một món đồ đơn giản, phù hợp với thao tác nhẹ nhàng.",
    options: [
      {
        icon: "🫧",
        title: "Sữa hoặc gel rửa mặt dịu nhẹ",
        detail: "Tạo bọt mềm, dùng với nước ấm vừa."
      },
      {
        icon: "🧼",
        title: "Xà phòng có hạt chà thật mạnh",
        detail: "Hạt chà và thao tác mạnh không cần cho bước nhập môn."
      },
      {
        icon: "🧽",
        title: "Miếng bọt biển khô, chà thật kỹ",
        detail: "Chà mạnh không phải cách để da sạch hơn."
      }
    ],
    correct: 0,
    good: "Một lựa chọn gọn và dịu nhẹ. Không cần thêm nhiều món hay dùng hạt chà cho bước cơ bản này.",
    soft: "Món này dễ khiến thao tác trở nên mạnh hơn mức cần thiết. Mình chọn sữa hoặc gel rửa mặt dịu nhẹ và giữ động tác thật nhẹ.",
    hint: "Tìm món có kết cấu mềm, tạo bọt và không có hạt chà.",
    why: "Với bài nhập môn, một sản phẩm rửa mặt dịu nhẹ là đủ để thực hành. Không có một món đồ phù hợp với mọi người; da đang nhạy cảm hoặc có vấn đề cụ thể cần được cân nhắc riêng."
  }
};

const REVIEWS = {
  moisture: {
    title: "Dưỡng ẩm cơ bản",
    short: "Vì sao da cần cảm giác đủ ẩm?",
    reason: "Bạn đã đi qua phần làm sạch; đây là bước nối tiếp tự nhiên.",
    points: [
      "Dưỡng ẩm giúp hỗ trợ hàng rào bảo vệ da và giảm cảm giác khô sau làm sạch.",
      "Kết cấu nhẹ hay đặc đều có thể phù hợp với những nhu cầu khác nhau; không nhất thiết càng đặc càng tốt.",
      "Chỉ cần một lượng vừa đủ và thao tác nhẹ, không phải chà thật lâu."
    ],
    question: "Mục tiêu chính của bước dưỡng ẩm là gì?",
    answers: ["Hỗ trợ da mềm, đủ ẩm và dễ chịu", "Làm da the để thấy sản phẩm đang hoạt động"],
    correct: 0,
    explanation: "Dưỡng ẩm không cần tạo cảm giác the. Cảm giác dễ chịu và phù hợp với làn da quan trọng hơn."
  },
  sunscreen: {
    title: "Chống nắng ban ngày",
    short: "Nối tiếp routine buổi sáng.",
    reason: "Bạn làm khá độc lập; thử nối phần làm sạch với routine buổi sáng nhé.",
    points: [
      "Chống nắng giúp bảo vệ da trước tác động của tia UV.",
      "Cần dùng đủ và bôi lại khi cần, nhất là khi ra ngoài lâu hoặc đổ nhiều mồ hôi.",
      "Không cần đợi đến khi nắng thật gắt mới nghĩ đến bước bảo vệ này."
    ],
    question: "Khi nào cần nghĩ đến chống nắng?",
    answers: ["Trong sinh hoạt hằng ngày, đặc biệt khi ra ngoài", "Chỉ khi đi biển hoặc trời thật gắt"],
    correct: 0,
    explanation: "Chống nắng là một phần của routine ban ngày, không chỉ dành cho những ngày đi biển."
  },
  overview: {
    title: "Bức tranh tổng quan",
    short: "Nối các bước thành một routine gọn.",
    reason: "Một vòng ôn ngắn sẽ giúp những ý chính dễ nối với nhau hơn.",
    points: [
      "Một routine cơ bản có thể bắt đầu gọn: làm sạch, dưỡng ẩm và chống nắng ban ngày.",
      "Thêm thật nhiều sản phẩm không đồng nghĩa với hiệu quả hơn.",
      "Thay đổi từ từ và quan sát cảm giác da giúp người mới dễ theo dõi hơn."
    ],
    question: "Cách bắt đầu nào nhẹ nhàng và dễ theo dõi hơn?",
    answers: ["Gọn, đều đặn và quan sát cảm giác da", "Dùng thật nhiều món mới cùng một lúc"],
    correct: 0,
    explanation: "Một routine gọn giúp người mới dễ duy trì và dễ nhận ra điều gì phù hợp với mình."
  }
};

const initialState = {
  screen: "welcome",
  selectedCat: "bo",
  catName: "Bơ",
  nameTouched: false,
  accent: "sage",
  accessory: "leaf",
  mode: "together",
  step: 0,
  answers: {},
  feedback: null,
  showWhy: false,
  zones: [],
  hintsUsed: 0,
  retries: 0,
  hintedSteps: [],
  mistakeSteps: [],
  activeReview: null,
  reviewAnswer: null
};

function loadSavedState() {
  try {
    const saved = JSON.parse(localStorage.getItem("soft-paw-cat") || "null");
    if (!saved || typeof saved !== "object") return {};
    const validCat = CATS.some((cat) => cat.id === saved.selectedCat);
    const validAccent = ACCENTS.some((accent) => accent.id === saved.accent);
    const validAccessory = ACCESSORIES.some((item) => item.id === saved.accessory);
    return {
      selectedCat: validCat ? saved.selectedCat : "bo",
      catName: typeof saved.catName === "string" ? saved.catName.slice(0, 18) : "Bơ",
      nameTouched: Boolean(saved.nameTouched),
      accent: validAccent ? saved.accent : "sage",
      accessory: validAccessory ? saved.accessory : "leaf"
    };
  } catch {
    return {};
  }
}

const state = { ...initialState, ...loadSavedState() };
const app = document.getElementById("app");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function currentCat() {
  return CATS.find((cat) => cat.id === state.selectedCat) || CATS[0];
}

function currentAccent() {
  return ACCENTS.find((accent) => accent.id === state.accent) || ACCENTS[0];
}

function currentAccessory() {
  return ACCESSORIES.find((item) => item.id === state.accessory) || ACCESSORIES[0];
}

function displayName() {
  return escapeHTML(state.catName.trim() || currentCat().name);
}

function saveCat() {
  try {
    localStorage.setItem("soft-paw-cat", JSON.stringify({
      selectedCat: state.selectedCat,
      catName: state.catName,
      nameTouched: state.nameTouched,
      accent: state.accent,
      accessory: state.accessory
    }));
  } catch {
    // Game vẫn chơi được nếu trình duyệt chặn localStorage.
  }
}

function resetLesson() {
  Object.assign(state, {
    mode: "together",
    step: 0,
    answers: {},
    feedback: null,
    showWhy: false,
    zones: [],
    hintsUsed: 0,
    retries: 0,
    hintedSteps: [],
    mistakeSteps: [],
    activeReview: null,
    reviewAnswer: null
  });
}

function renderWelcome() {
  return `
    <section class="hero">
      <div class="hero__content">
        <span class="eyebrow">Một tiệm nhỏ · Một bài học dịu dàng</span>
        <h1>Học chăm sóc da,<br><em>theo cách của mèo.</em></h1>
        <p class="lead">Chọn một người bạn đồng hành, mở tiệm và giúp vị khách đầu tiên bắt đầu skincare mà không cần học thuộc lòng.</p>
        <div class="hero__actions">
          <button class="button button--primary" data-action="start-customize">
            Ghé tiệm <span class="button__arrow" aria-hidden="true">→</span>
          </button>
          <span class="topbar__tag">5–10 phút · Không cần kinh nghiệm</span>
        </div>
        <div class="hero__meta">
          <span>Không chấm điểm</span>
          <span>Không giới hạn thời gian</span>
          <span>Có thể nhờ mèo bất cứ lúc nào</span>
        </div>
      </div>
      <div class="hero__art" aria-label="Ba chú mèo chủ tiệm">
        <div class="hero__blob" aria-hidden="true"></div>
        <img class="hero__main-cat" src="assets/cats/bo.webp" alt="Bơ, chú mèo kem tròn trịa trong chiếc tạp dề xanh sage">
        <div class="floating-note floating-note--top">Không vội, không chà mạnh.<span>Chỉ cần hiểu điều mình đang làm.</span></div>
        <div class="floating-note floating-note--bottom">Khách không chỉ đến làm đẹp.<span>Họ còn đến để học cách tự chăm sóc mình.</span></div>
        <div class="mini-cats" aria-hidden="true">
          <img src="assets/cats/bo.webp" alt="">
          <img src="assets/cats/miso.webp" alt="">
          <img src="assets/cats/mun.webp" alt="">
        </div>
      </div>
    </section>`;
}

function renderCustomize() {
  const selected = currentCat();
  const accent = currentAccent();
  return `
    <section class="customize">
      <div class="screen-heading">
        <span class="eyebrow">Người bạn đồng hành</span>
        <h2>Chọn chú mèo của riêng bạn</h2>
        <p class="lead">Mỗi người một tạo hình và một cái tên. Cả ba đều có cùng sự kiên nhẫn và một chiếc cọ gỗ rất nhỏ.</p>
      </div>

      <div class="cat-grid" role="list" aria-label="Các tạo hình mèo">
        ${CATS.map((cat) => `
          <button class="cat-card ${cat.id === state.selectedCat ? "is-selected" : ""}" data-action="select-cat" data-id="${cat.id}" role="listitem" aria-pressed="${cat.id === state.selectedCat}">
            <span class="cat-card__image-wrap">
              <img class="cat-card__image" src="${cat.image}" alt="${cat.name}">
              <span class="cat-card__check" aria-hidden="true">✓</span>
            </span>
            <span class="cat-card__body">
              <strong>${cat.name}</strong>
              <span>${cat.description}</span>
            </span>
          </button>`).join("")}
      </div>

      <div class="customize-panel" style="--accent: ${accent.value}">
        <div class="field">
          <label for="cat-name">Tên mèo của bạn</label>
          <input id="cat-name" class="text-input" type="text" maxlength="18" value="${escapeHTML(state.catName)}" placeholder="Ví dụ: ${selected.name}" autocomplete="off">
        </div>

        <div class="field">
          <span class="field-label">Màu điểm nhấn</span>
          <div class="swatches">
            ${ACCENTS.map((item) => `
              <button class="swatch ${item.id === state.accent ? "is-selected" : ""}" style="--swatch: ${item.value}" data-action="select-accent" data-id="${item.id}" aria-label="${item.name}" aria-pressed="${item.id === state.accent}" title="${item.name}"></button>`).join("")}
          </div>
        </div>

        <div class="field">
          <span class="field-label">Phụ kiện nhỏ</span>
          <div class="chip-row">
            ${ACCESSORIES.map((item) => `
              <button class="chip ${item.id === state.accessory ? "is-selected" : ""}" data-action="select-accessory" data-id="${item.id}" aria-pressed="${item.id === state.accessory}">${item.icon} ${item.name}</button>`).join("")}
          </div>
        </div>

        <div class="field">
          <span class="field-label">Tạo hình đang chọn</span>
          <p class="lesson-intro" style="margin: 0">${selected.detail}. Tên và màu nhấn sẽ đi cùng bạn vào tiệm.</p>
        </div>

        <div class="customize-panel__footer">
          <button class="text-button" data-action="back-welcome">← Quay lại</button>
          <p>Bạn có thể đổi tạo hình sau buổi học đầu tiên.</p>
          <button class="button button--primary" data-action="open-shop">Mở tiệm <span class="button__arrow" aria-hidden="true">→</span></button>
        </div>
      </div>
    </section>`;
}

function progressStep() {
  if (state.step === 0) return 0;
  if (state.step <= 2) return 1;
  if (state.step === 3) return 2;
  return 3;
}

function renderProgress() {
  const active = progressStep();
  const labels = ["Trò chuyện", "Chọn & hiểu", "Thực hành", "Tổng kết"];
  const short = ["Chuyện", "Hiểu", "Làm", "Nhớ"];
  return `
    <div class="lesson-progress" aria-label="Tiến trình bài học">
      ${labels.map((label, index) => `
        <div class="progress-step ${index === active ? "is-active" : ""} ${index < active ? "is-done" : ""}" data-short="${short[index]}">
          ${label}
        </div>`).join("")}
    </div>`;
}

function catLine() {
  if (state.step === 0) {
    return "Linh muốn bắt đầu chăm sóc da nhưng hơi ngại. Mình không cần làm hết mọi thứ hôm nay đâu.";
  }
  if (state.step === 1 || state.step === 2) {
    if (state.feedback?.type === "good") return "Đúng rồi. Mình giữ cảm giác nhẹ nhàng này nhé.";
    if (state.feedback?.type === "soft") return "Không sao, mình cùng nghĩ lại một chút. Không có gì phải vội.";
    if (state.feedback?.type === "hint") return "Mình gợi một chút thôi, bạn vẫn là người quyết định nhé.";
    if (state.mode === "demo") return QUESTIONS[state.step].hint;
    if (state.mode === "solo") return "Bạn cứ thử theo cách bạn nghĩ. Cần thì gọi mình nhé.";
    return "Mình cùng nghĩ nhé. Chọn điều bạn thấy hợp lý nhất.";
  }
  if (state.step === 3) {
    return "Chỉ cần những chạm nhẹ. Không cần chà mạnh, cũng không cần làm thật lâu.";
  }
  return "Linh đã tự nói được điều mình cần nhớ. Vậy là đủ cho hôm nay.";
}

function renderModeStep() {
  const modes = [
    { id: "demo", icon: "🐾", title: "Bạn làm mẫu trước", detail: "Mỗi bước có một gợi ý nhỏ để mình dễ bắt đầu." },
    { id: "together", icon: "🤝", title: "Hai đứa cùng làm", detail: "Mình trò chuyện và gợi ý khi cần." },
    { id: "solo", icon: "🌱", title: "Để mình thử trước", detail: "Mình tự chọn trước, chỉ gọi mèo khi muốn." }
  ];
  return `
    <div class="lesson-card__top">
      <span class="lesson-label">Buổi đầu tại tiệm</span>
      <span class="lesson-count">Bước 1 / 4</span>
    </div>
    <h2>Bạn muốn bắt đầu theo cách nào?</h2>
    <p class="lesson-intro">Đây chỉ là cách mình đi cùng nhau, không phải bài xếp loại. Bạn có thể đổi cách học ở những lần sau.</p>
    <div class="mode-list">
      ${modes.map((mode) => `
        <button class="mode-button" data-action="select-mode" data-id="${mode.id}">
          <span class="mode-button__icon" aria-hidden="true">${mode.icon}</span>
          <span><strong>${mode.title}</strong><small>${mode.detail}</small></span>
          <span class="mode-button__arrow" aria-hidden="true">→</span>
        </button>`).join("")}
    </div>`;
}

function renderQuestionStep() {
  const question = QUESTIONS[state.step];
  const selected = state.answers[state.step];
  const hasAnswer = Number.isInteger(selected);
  return `
    <div class="lesson-card__top">
      <span class="lesson-label">${question.label}</span>
      <span class="lesson-count">Bước ${state.step + 1} / 4</span>
    </div>
    <h2>${question.title}</h2>
    <p class="lesson-intro">${question.intro}</p>
    <div class="option-list">
      ${question.options.map((option, index) => {
        const isSelected = selected === index;
        const isCorrect = index === question.correct;
        const className = isSelected ? (isCorrect ? "is-selected" : "is-soft-selected") : "";
        return `
          <button class="option-button ${className}" data-action="answer" data-index="${index}" aria-pressed="${isSelected}">
            <span class="option-button__icon" aria-hidden="true">${option.icon}</span>
            <span><strong>${option.title}</strong><small>${option.detail}</small></span>
            <span class="option-button__arrow" aria-hidden="true">${isSelected ? (isCorrect ? "✓" : "↺") : "○"}</span>
          </button>`;
      }).join("")}
    </div>
    ${renderFeedback()}
    ${state.showWhy ? `<div class="why-card"><strong>Vì sao?</strong><p>${question.why}</p></div>` : ""}
    <div class="lesson-actions">
      <button class="button button--ghost button--small" data-action="toggle-why">${state.showWhy ? "Ẩn giải thích" : "Vì sao?"}</button>
      <button class="button button--ghost button--small" data-action="hint">Mèo giúp</button>
      <span class="lesson-actions__spacer"></span>
      ${hasAnswer ? `<button class="button button--primary button--small" data-action="next-step">${selected === question.correct ? "Đi tiếp" : "Mình đã hiểu, đi tiếp"} <span aria-hidden="true">→</span></button>` : ""}
    </div>`;
}

function renderFeedback() {
  if (!state.feedback) return "";
  return `<div class="feedback feedback--${state.feedback.type}" role="status"><p>${state.feedback.text}</p></div>`;
}

function faceSVG() {
  return `
    <svg viewBox="0 0 260 260" role="img" aria-label="Gương mặt minh họa của Linh">
      <path d="M48 125C38 54 83 22 132 22c57 0 96 39 83 117l-15 52H55l-7-66Z" fill="#544338"/>
      <ellipse cx="130" cy="137" rx="80" ry="99" fill="#e8b58f"/>
      <path d="M65 98c16-34 47-50 84-49 16 1 31 6 43 15-27-3-49 5-63 22-17 2-38 5-64 12Z" fill="#544338"/>
      <path d="M87 137c7-6 14-6 21 0M153 137c7-6 14-6 21 0" fill="none" stroke="#544338" stroke-width="4" stroke-linecap="round"/>
      <path d="M128 146l-5 23h14" fill="none" stroke="#c78d70" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M109 191c12 10 29 10 41 0" fill="none" stroke="#a9645c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="86" cy="169" r="11" fill="#e7a18c" opacity=".35"/>
      <circle cx="175" cy="169" r="11" fill="#e7a18c" opacity=".35"/>
    </svg>`;
}

function renderPracticeStep() {
  const zones = [
    { id: "forehead", className: "face-zone--forehead", label: "Vùng trán" },
    { id: "left", className: "face-zone--left", label: "Má trái" },
    { id: "right", className: "face-zone--right", label: "Má phải" }
  ];
  return `
    <div class="lesson-card__top">
      <span class="lesson-label">Thực hành nhẹ</span>
      <span class="lesson-count">Bước 3 / 4</span>
    </div>
    <h2>Ba chạm nhẹ, không cần chà mạnh</h2>
    <div class="practice">
      <div class="face-space">
        ${faceSVG()}
        ${zones.map((zone) => `
          <button class="face-zone ${zone.className} ${state.zones.includes(zone.id) ? "is-done" : ""}" data-action="touch-zone" data-id="${zone.id}" aria-label="${zone.label}${state.zones.includes(zone.id) ? ", đã chạm" : ""}">${state.zones.includes(zone.id) ? "✓" : "+"}</button>`).join("")}
      </div>
      <div class="practice-copy">
        <h3>Chạm để thoa bọt</h3>
        <p>Chạm vào trán và hai bên má, sau đó rửa lại bằng nước ấm vừa. Bạn có thể đi tiếp bất cứ lúc nào.</p>
        <div class="practice-status" aria-label="Đã thực hành ${state.zones.length} trên 3 vùng">
          ${zones.map((zone) => `<span class="${state.zones.includes(zone.id) ? "is-done" : ""}"></span>`).join("")}
        </div>
        <button class="button button--primary button--small" data-action="rinse">Rửa lại & xem kết quả <span aria-hidden="true">→</span></button>
      </div>
    </div>
    <div class="lesson-actions">
      <button class="button button--ghost button--small" data-action="toggle-why">${state.showWhy ? "Ẩn giải thích" : "Vì sao?"}</button>
      <button class="button button--ghost button--small" data-action="hint">Mèo giúp</button>
    </div>
    ${state.feedback ? renderFeedback() : ""}
    ${state.showWhy ? `<div class="why-card"><strong>Vì sao không cần chà?</strong><p>Thao tác nhẹ nhàng đã đủ cho phần thực hành này. Nước quá nóng hoặc chà xát mạnh có thể làm da khó chịu hơn; không cần kéo dài thời gian rửa.</p></div>` : ""}`;
}

function suggestedReview() {
  if (state.retries >= 2 || state.hintsUsed >= 2) return "overview";
  if (state.retries === 1 || state.hintsUsed === 1) return "moisture";
  return "sunscreen";
}

function renderReviewPanel(reviewId) {
  const review = REVIEWS[reviewId];
  const answered = Number.isInteger(state.reviewAnswer);
  const correct = state.reviewAnswer === review.correct;
  return `
    <div class="review-panel" id="review-panel">
      <div class="review-panel__top">
        <div>
          <span class="lesson-label">Ôn nhanh · Không tính điểm</span>
          <h3>${review.title}</h3>
        </div>
        <button class="button button--ghost button--small" data-action="close-review" aria-label="Đóng phần ôn">✕</button>
      </div>
      <ul>${review.points.map((point) => `<li>${point}</li>`).join("")}</ul>
      <div class="review-question">
        <p>${review.question}</p>
        <div class="review-answers">
          ${review.answers.map((answer, index) => `
            <button class="review-answer" data-action="review-answer" data-index="${index}">${answer}</button>`).join("")}
        </div>
        ${answered ? `<div class="feedback ${correct ? "feedback--good" : "feedback--soft"}" role="status"><p>${correct ? review.explanation : `Không sao. ${review.explanation}`}</p></div>` : ""}
      </div>
    </div>`;
}

function renderSummaryStep() {
  const suggestion = suggestedReview();
  return `
    <div class="completion">
      <div class="completion__icon" aria-hidden="true">🌿</div>
      <span class="lesson-label">Bài A đã hoàn thành</span>
      <h2>Sạch nhẹ thôi, cũng là một bước tiến.</h2>
      <p>Linh đã hiểu điều cơ bản nhất và có thể bắt đầu mà không cần làm mọi thứ thật mạnh.</p>
      <ul class="takeaways">
        <li>Làm sạch cơ bản không cần tạo cảm giác the rát hay khô căng.</li>
        <li>Một sản phẩm rửa mặt dịu nhẹ và thao tác nhẹ là đủ cho phần thực hành này.</li>
        <li>Routine tốt hơn không nhất thiết là routine có thật nhiều bước.</li>
      </ul>
      <div class="review-suggestion">
        <strong>Gợi ý cho bạn: ${REVIEWS[suggestion].title}</strong>
        <p>${REVIEWS[suggestion].reason} Bạn vẫn có thể chọn bất kỳ phần ôn nào.</p>
        <div class="review-grid">
          ${Object.entries(REVIEWS).map(([id, review]) => `
            <button class="review-card ${id === suggestion ? "is-suggested" : ""}" data-action="open-review" data-id="${id}">
              <strong>${review.title}</strong>
              <small>${review.short}</small>
            </button>`).join("")}
        </div>
      </div>
      ${state.activeReview ? renderReviewPanel(state.activeReview) : ""}
      <div class="completion__actions">
        <button class="button button--secondary button--small" data-action="restart">Thực hành lại</button>
        <button class="button button--ghost button--small" data-action="edit-cat">Đổi mèo</button>
      </div>
    </div>`;
}

function renderStep() {
  if (state.step === 0) return renderModeStep();
  if (state.step === 1 || state.step === 2) return renderQuestionStep();
  if (state.step === 3) return renderPracticeStep();
  return renderSummaryStep();
}

function renderGame() {
  const cat = currentCat();
  const accent = currentAccent();
  const accessory = currentAccessory();
  return `
    <section class="game">
      ${renderProgress()}
      <div class="game-layout">
        <div class="scene-card" style="--accent: ${accent.value}">
          <div class="scene-window" aria-hidden="true"></div>
          <div class="scene-shelf" aria-hidden="true"></div>
          <div class="scene-floor" aria-hidden="true"></div>
          <div class="speech">
            <strong>${displayName()}</strong>
            <p>${catLine()}</p>
          </div>
          <div class="scene-character scene-character--cat">
            <img class="scene-character__image" src="${cat.image}" alt="${displayName()}, mèo chủ tiệm">
            <div class="name-tag"><span class="accessory-badge" aria-hidden="true">${accessory.icon}</span>${displayName()}</div>
          </div>
          <div class="scene-character scene-character--customer">
            <img class="scene-character__image" src="assets/customer-linh.webp" alt="Linh, vị khách đầu tiên">
            <div class="name-tag">Linh</div>
          </div>
        </div>
        <div class="lesson-card">
          ${renderStep()}
        </div>
      </div>
    </section>`;
}

function render() {
  const activeElement = document.activeElement;
  const focusKey = activeElement?.dataset?.action ? {
    action: activeElement.dataset.action,
    id: activeElement.dataset.id,
    index: activeElement.dataset.index
  } : null;

  if (state.screen === "welcome") app.innerHTML = renderWelcome();
  if (state.screen === "customize") app.innerHTML = renderCustomize();
  if (state.screen === "game") app.innerHTML = renderGame();

  if (focusKey) {
    let selector = `[data-action="${focusKey.action}"]`;
    if (focusKey.id !== undefined) selector += `[data-id="${focusKey.id}"]`;
    if (focusKey.index !== undefined) selector += `[data-index="${focusKey.index}"]`;
    app.querySelector(selector)?.focus({ preventScroll: true });
  }
}

function showHint() {
  if (!state.hintedSteps.includes(state.step)) {
    state.hintedSteps.push(state.step);
    state.hintsUsed += 1;
  }
  const text = state.step === 3
    ? "Chạm từng vùng một lần là đủ. Nếu không muốn thao tác, bạn có thể bấm Rửa lại để đi tiếp."
    : QUESTIONS[state.step].hint;
  state.feedback = { type: "hint", text };
  state.showWhy = false;
  render();
}

function answerQuestion(index) {
  const question = QUESTIONS[state.step];
  if (!question) return;
  state.answers[state.step] = index;
  state.showWhy = false;
  if (index === question.correct) {
    state.feedback = { type: "good", text: question.good };
  } else {
    if (!state.mistakeSteps.includes(state.step)) {
      state.mistakeSteps.push(state.step);
      state.retries += 1;
    }
    state.feedback = { type: "soft", text: question.soft };
  }
  render();
}

function openReview(id) {
  state.activeReview = id;
  state.reviewAnswer = null;
  render();
  window.setTimeout(() => {
    document.getElementById("review-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 30);
}

app.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-action]");
  if (!trigger) return;
  const { action, id, index } = trigger.dataset;

  if (action === "start-customize") {
    state.screen = "customize";
    render();
  }

  if (action === "back-welcome") {
    state.screen = "welcome";
    render();
  }

  if (action === "select-cat") {
    state.selectedCat = id;
    if (!state.nameTouched) state.catName = currentCat().name;
    render();
  }

  if (action === "select-accent") {
    state.accent = id;
    render();
  }

  if (action === "select-accessory") {
    state.accessory = id;
    render();
  }

  if (action === "open-shop") {
    state.catName = state.catName.trim() || currentCat().name;
    saveCat();
    resetLesson();
    state.screen = "game";
    render();
  }

  if (action === "select-mode") {
    state.mode = id;
    state.step = 1;
    state.feedback = null;
    state.showWhy = false;
    render();
  }

  if (action === "answer") answerQuestion(Number(index));

  if (action === "next-step") {
    state.step += 1;
    state.feedback = null;
    state.showWhy = false;
    render();
  }

  if (action === "toggle-why") {
    state.showWhy = !state.showWhy;
    render();
  }

  if (action === "hint") showHint();

  if (action === "touch-zone") {
    if (!state.zones.includes(id)) state.zones.push(id);
    render();
  }

  if (action === "rinse") {
    state.step = 4;
    state.feedback = null;
    state.showWhy = false;
    render();
  }

  if (action === "open-review") openReview(id);

  if (action === "close-review") {
    state.activeReview = null;
    state.reviewAnswer = null;
    render();
  }

  if (action === "review-answer") {
    state.reviewAnswer = Number(index);
    render();
    window.setTimeout(() => {
      document.getElementById("review-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 30);
  }

  if (action === "restart") {
    resetLesson();
    state.screen = "game";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (action === "edit-cat") {
    state.screen = "customize";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id !== "cat-name") return;
  state.catName = event.target.value.slice(0, 18);
  state.nameTouched = true;
});

render();
