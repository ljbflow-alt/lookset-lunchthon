const screens = [...document.querySelectorAll(".screen")];
const chips = [...document.querySelectorAll(".map-chip")];
const progressSteps = [...document.querySelectorAll(".progress-step")];
const stepLabel = document.querySelector("#stepLabel");
const statusStep = document.querySelector("#statusStep");
const mainFlow = [0, 2, 3, 4, 5, 6];
let current = 0;

function setScreen(index) {
  current = Math.max(0, Math.min(index, screens.length - 1));
  screens.forEach((screen, i) => screen.classList.toggle("is-active", i === current));
  chips.forEach((chip) => chip.classList.toggle("active", Number(chip.dataset.map) === current));
  const progressIndex = mainFlow.includes(current) ? mainFlow.indexOf(current) : 1;
  progressSteps.forEach((step, i) => step.classList.toggle("active", i <= progressIndex));
  if (stepLabel) stepLabel.textContent = `${current + 1} / ${screens.length}`;
  const activeChip = chips.find((chip) => Number(chip.dataset.map) === current);
  const activeEyebrow = screens[current]?.querySelector(".eyebrow")?.textContent;
  if (statusStep) statusStep.textContent = activeChip?.textContent || activeEyebrow || "Lookset";
}

document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => setScreen(current + 1));
});

document.querySelectorAll("[data-goto]").forEach((button) => {
  button.addEventListener("click", () => setScreen(Number(button.dataset.goto)));
});

document.querySelectorAll("[data-prev]").forEach((button) => {
  button.addEventListener("click", () => setScreen(current - 1));
});

document.querySelectorAll("[data-reset]").forEach((button) => {
  button.addEventListener("click", () => setScreen(0));
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => setScreen(Number(chip.dataset.map)));
});

document.querySelectorAll(".choice-group").forEach((group) => {
  group.querySelectorAll(".choice-card").forEach((choice) => {
    choice.addEventListener("click", () => {
      group.querySelectorAll(".choice-card").forEach((item) => item.classList.remove("selected"));
      choice.classList.add("selected");
    });
  });
});

document.querySelectorAll(".item-card").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("selected");
    card.querySelector("b").textContent = card.classList.contains("selected") ? "주력템" : "표시";
  });
});

const upload = document.querySelector("#wardrobeUpload");
const scanner = document.querySelector("#cameraScanner");
const cameraFeed = document.querySelector("#cameraFeed");
const scanStatus = document.querySelector("#scanStatus");
let cameraStream = null;

function runScan(message = "Vision AI가 옷의 형태, 색상, 카테고리, 신뢰도를 분석하고 있어요") {
  if (!scanner) return;
  scanner.classList.remove("scanning");
  void scanner.offsetWidth;
  scanner.classList.add("scanning");
  if (scanStatus) {
    scanStatus.querySelector("strong").textContent = "AI Closet Memory 생성 중";
    scanStatus.querySelector("span").textContent = message;
  }
  window.setTimeout(() => {
    if (scanStatus) {
      scanStatus.querySelector("strong").textContent = "상의 2 · 하의 1 · 아우터 1 · 신발 2 감지 완료";
      scanStatus.querySelector("span").textContent = "카테고리와 confidence를 저장했고, 주력템 선택만 남았습니다.";
    }
  }, 1800);
}

const startCamera = document.querySelector("#startCamera");
if (startCamera && scanner && cameraFeed) {
  startCamera.addEventListener("click", async () => {
    try {
      if (!cameraStream) {
        cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        });
        cameraFeed.srcObject = cameraStream;
      }
      scanner.classList.add("live");
      runScan("카메라 화면에서 옷의 위치, 유형, 색상, confidence를 실시간으로 분류합니다.");
    } catch (error) {
      scanner.classList.remove("live");
      runScan("카메라 권한 없이도 데모 이미지로 AI 스캔을 재현합니다.");
    }
  });
}

if (upload && scanner) {
  upload.addEventListener("change", () => {
    const file = upload.files && upload.files[0];
    scanner.classList.add("has-image");
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      scanner.style.backgroundImage = `linear-gradient(180deg, rgba(0,0,0,0.08), rgba(0,0,0,0.46)), url("${reader.result}")`;
      runScan("업로드한 사진에서 옷의 위치, 유형, 색상, confidence를 분류합니다.");
    };
    reader.readAsDataURL(file);
  });
}

const connectCalendar = document.querySelector("#connectCalendar");
if (connectCalendar) {
  connectCalendar.addEventListener("click", () => {
    document.querySelector("#connectedCard").classList.add("ready");
  });
}

const locationModal = document.querySelector("#locationModal");
const locationSettings = document.querySelector("#locationSettings");
const closeLocationModal = document.querySelector("#closeLocationModal");
const confirmLocation = document.querySelector("#confirmLocation");
const calendarSetup = document.querySelector("#calendarSetup");

function setLocationModal(open) {
  if (!locationModal) return;
  locationModal.classList.toggle("is-open", open);
  locationModal.setAttribute("aria-hidden", open ? "false" : "true");
}

if (locationSettings) {
  locationSettings.addEventListener("click", () => setLocationModal(true));
}

[closeLocationModal, confirmLocation].forEach((button) => {
  if (!button) return;
  button.addEventListener("click", () => setLocationModal(false));
});

if (locationModal) {
  locationModal.addEventListener("click", (event) => {
    if (event.target === locationModal) setLocationModal(false);
  });
}

if (calendarSetup) {
  calendarSetup.addEventListener("click", () => {
    const permissionCard = document.querySelector(".permission-card");
    permissionCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    connectCalendar?.focus();
  });
}

setScreen(0);
