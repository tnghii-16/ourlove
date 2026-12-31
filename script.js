
const intro = document.getElementById("intro");
const usagiArea = document.getElementById("usagiArea");
const usagi = document.getElementById("usagi");
const mainText = document.getElementById("mainText");
const subText = document.getElementById("subText");
const hint = document.getElementById("hint");

const bookEntry = document.getElementById("bookEntry");
const openBook = document.getElementById("openBook");
const coverImage = document.getElementById("coverImage");
const coverFallback = document.getElementById("coverFallback");

const memoryFrame = document.getElementById("memoryFrame");
const bookScreen = document.getElementById("bookScreen");
const book = document.getElementById("book");
const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");
const turnSheet = document.getElementById("turnSheet");
const sheetFront = document.getElementById("sheetFront");
const sheetBack = document.getElementById("sheetBack");
const pageCount = document.getElementById("pageCount");
const closeBook = document.getElementById("closeBook");

const finalPanel = document.getElementById("finalPanel");
const finalSpeech = document.getElementById("finalSpeech");
const finalActions = document.getElementById("finalActions");
const praiseButton = document.getElementById("praiseButton");
const ignoreButton = document.getElementById("ignoreButton");
const praiseForm = document.getElementById("praiseForm");
const praiseMessage = document.getElementById("praiseMessage");
const sendStatus = document.getElementById("sendStatus");

// ================================
// ÂM THANH USAGI
// ================================

const usagiSound = new Audio("./ha.mp3");
usagiSound.volume = 0.8;
usagiSound.preload = "auto";

function playUsagiSound() {
  usagiSound.pause();
  usagiSound.currentTime = 0;

  const soundPromise = usagiSound.play();

  if (soundPromise !== undefined) {
    soundPromise.catch(error => {
      console.log("Không phát được tiếng Ú:", error);
    });
  }
}

// ================================
// NHẠC NỀN YOUTUBE
// ================================

let youtubeMusicStarted = false;

const youtubeMusic = document.createElement("iframe");

youtubeMusic.width = "1";
youtubeMusic.height = "1";
youtubeMusic.style.position = "fixed";
youtubeMusic.style.left = "0";
youtubeMusic.style.bottom = "0";
youtubeMusic.style.opacity = "0.01";
youtubeMusic.style.pointerEvents = "none";
youtubeMusic.style.border = "0";

youtubeMusic.allow = "autoplay; encrypted-media";
youtubeMusic.title = "P.S. I LOVE YOU - Paul Partohap";

document.body.appendChild(youtubeMusic);

const YOUTUBE_MUSIC_URL =
  "https://www.youtube.com/embed/n5i3QRvPA9Y?autoplay=1&loop=1&playlist=n5i3QRvPA9Y&playsinline=1";

// ================================
// BIẾN TRẠNG THÁI
// ================================

let usagiStage = 0;
let spread = 0;
let dragging = false;
let finishing = false;
let startX = 0;
let currentX = 0;
let dragDirection = 0;
let endingStarted = false;

// ================================
// NỘI DUNG 8 TRANG
// ================================

const pages = [
  {
    title: "Những ngày đầu",
    photos: ["1.png", "2.png"],
    text: `Lần đầu mình gặp nhau nè, lúc đó hai đứa cứ ngại ngại í, mà cũng hong ngờ đc là mới đó mà đã 1th mìn iu nhao gòi nèee

Em mong mình sẽ còn nhìu cái anni nữa anh nhaaa`
  },
  {
    title: "Những ngày bình thường",
    photos: ["3.png", "4.png"],
    text: `Có lẽ giữa 2 đứa luôn có những ngày rất bình thường với nhau, nhma bất thường ghê á, tại em hong bao giờ ngừng iu anh đc lun á >:(

Dù sao thì, mong cho những ngày bình thường đó, em vẫn là người anh thương nha`
  },
  {
    title: "Mấy điều linh tinh",
    photos: ["5.png", "6.png"],
    text: `Ê anh nhìn nè, toàn là mí thứ linh tinh em chụp, nhma lại là những kỉ niệm mà em muốn giữ lâu nhất, hỏng phải giấu đâu nhe, em giữ để bic rằng lúc đó anh và em đã từng như thế nào..`
  },
  {
    title: "Những nơi mình đi qua",
    photos: ["7.png", "8.png"],
    text: `Hai đứa mình đi với nhau cũng nhìu nơi ròi, nào là công viên, quán ăn, home..., nhma chắc nơi em muốn mình tới nhìu nhất lại là photobooth íii
Hong phải vì nó chụp đẹp đâu, mà tại em mún lưu lại những ngày mà anh yêu em thoai`
  },
  {
    title: "Ngày đáng nhớ",
    photos: ["9.png", "10.png"],
    text: `Umm, chắc với em ngày đáng nhớ nhất là ngày anh dám bỏ đi quy tắc 3tháng để tỏ tình em, em zui dữ lun í, iuuu anhhh vlll !!!

À còn cả quà noel nữaaa, sao cái dì cx đáng nhớ hếc z, cuốn này lưu sao nổiii >:((`
  },
  {
    title: "Những món quà nhỏ",
    photos: ["11.png", "12.png"],
    text: `Anh còn nhớ cái vòng tay hăm, em còn đeo trên cổ con ú á, em sợ đeo vào anh lại bắt tháo raaa nhưng em hếc bị dị ứng ròi ( ít nhất là em nghĩ zạy :>> )

Tira ngon lắmm nhma mốt đừng mua nhìu z nữa nghen`
  },
  {
    title: "Chuyện tình mình",
    photos: ["13.png", "14.png"],
    text: `Chuyện tình mình vẫn đang diễn ra anh ha, và em hi vọng rất lâu về sau nó vẫn sẽ tiếp tục như này
Dù cho hai đứa có những cuộc cãi vã hay là những lần em dỗi khùng dỗi điên để anh dỗ, em vẫn mong anh có thể ôm em trước khi nói những điều cả anh và em đều sợ để nghe`
  },
  {
    title: "Một lời cuối",
    photos: ["15.png", "16.png"],
    text: `E hèmmm, đọc kĩ những lời cuối nè !!!
EM YÊU ANH
Đúng zạy, là em iu anh á, à chắc là thương nữa, hì hì nên là đừng làm em thất vọng nha, em thật sự rất rất rất iu bé Trâu Húi á`
  }
];

// ================================
// TẠO TRANG SÁCH
// ================================

function makePage(data, number) {
  const photos = data.photos.map((src, i) => `
    <div class="photo-frame">
      <div class="photo-window">
        <img src="${src}" alt="Kỉ niệm ${number} - ${i + 1}">
      </div>
    </div>
  `).join("");

  return `
    <div class="page-content">
      <span class="page-number">MEMORY ${String(number).padStart(2, "0")}</span>
      <h2 class="page-title">${data.title}</h2>
      <div class="photo-row">${photos}</div>
      <p class="photo-caption">a little piece of us ♡</p>
      <div class="letter-space">${data.text}</div>
      <div class="page-footer">with love, always.</div>
    </div>
  `;
}

// ================================
// HIỂN THỊ SÁCH
// ================================

function renderBook() {
  leftPage.innerHTML = makePage(pages[spread], spread * 2 + 1);
  rightPage.innerHTML = makePage(pages[spread + 1], spread * 2 + 2);

  pageCount.textContent =
    `${String(spread * 2 + 1).padStart(2, "0")} — ${String(spread * 2 + 2).padStart(2, "0")}`;

  turnSheet.style.transition = "none";
  turnSheet.style.left = "50%";
  turnSheet.style.right = "auto";
  turnSheet.style.transformOrigin = "left center";
  turnSheet.style.transform = "rotateY(0deg)";
  turnSheet.style.pointerEvents = "none";

  sheetFront.innerHTML = makePage(pages[spread + 1], spread * 2 + 2);

  sheetBack.innerHTML = spread < 6
    ? makePage(pages[spread + 2], spread * 2 + 3)
    : "";
}

// ================================
// KÉO LẬT TRANG
// ================================

function startDrag(event) {
  if (event.target.closest(".letter-space")) return;
  if (endingStarted || finishing || dragging) return;

  const rect = book.getBoundingClientRect();
  const x = event.clientX - rect.left;

  if (x > rect.width * 0.65 && spread < 6) {
    dragDirection = 1;

    turnSheet.style.left = "50%";
    turnSheet.style.transformOrigin = "left center";

    sheetFront.innerHTML = makePage(pages[spread + 1], spread * 2 + 2);
    sheetBack.innerHTML = makePage(pages[spread + 2], spread * 2 + 3);

  } else if (x < rect.width * 0.35 && spread > 0) {
    dragDirection = -1;

    turnSheet.style.left = "0";
    turnSheet.style.transformOrigin = "right center";

    sheetFront.innerHTML = makePage(pages[spread], spread * 2 + 1);
    sheetBack.innerHTML = makePage(pages[spread - 1], spread * 2);

  } else {
    return;
  }

  dragging = true;
  startX = event.clientX;
  currentX = startX;

  turnSheet.style.transition = "none";
  turnSheet.style.pointerEvents = "auto";

  try {
    book.setPointerCapture(event.pointerId);
  } catch (error) {}
}

function moveDrag(event) {
  if (!dragging) return;

  currentX = event.clientX;

  const rect = book.getBoundingClientRect();

  const distance = dragDirection === 1
    ? Math.max(0, startX - currentX)
    : Math.max(0, currentX - startX);

  const progress = Math.min(1, distance / (rect.width / 2));

  turnSheet.style.transform = dragDirection === 1
    ? `rotateY(${-progress * 180}deg)`
    : `rotateY(${progress * 180}deg)`;
}

function finishDrag() {
  if (!dragging) return;

  const rect = book.getBoundingClientRect();

  const distance = dragDirection === 1
    ? startX - currentX
    : currentX - startX;

  const shouldTurn = distance > rect.width * 0.13;
  const direction = dragDirection;

  dragging = false;
  finishing = true;

  turnSheet.style.transition = "transform .55s ease";

  turnSheet.style.transform = shouldTurn
    ? `rotateY(${direction * -180}deg)`
    : "rotateY(0deg)";

  setTimeout(() => {
    if (shouldTurn) {
      spread += direction;
      spread = Math.max(0, Math.min(6, spread));
    }

    finishing = false;
    renderBook();
  }, 570);
}

// ================================
// USAGI
// ================================

usagiArea.addEventListener("click", () => {
  playUsagiSound();

  if (usagiStage === 0) {
    usagiStage = 1;

    usagi.src = "u-gian.png";
    mainText.textContent = "Nói là không có chọt nhaaa";
    subText.textContent = "Anh không nghe lời em gì hết á!";
    hint.textContent = "nhấn thêm lần nữa coi >:(";

  } else if (usagiStage === 1) {
    usagiStage = 2;

    usagi.src = "u-quang.png";
    mainText.textContent = "HÁAAAA !!!";
    subText.textContent = "Cho anh cái này nè!";
    hint.style.display = "none";

    setTimeout(() => {
      bookEntry.style.display = "block";
    }, 900);
  }
});

// ================================
// ẢNH BÌA
// ================================

coverImage.addEventListener("error", () => {
  coverImage.style.display = "none";
  coverFallback.style.display = "flex";
});

// ================================
// MỞ SỔ + PHÁT NHẠC
// ================================

openBook.addEventListener("click", () => {
  intro.style.display = "none";
  memoryFrame.style.display = "flex";
  bookScreen.style.display = "flex";

  bookScreen.classList.remove("final-mode");
  finalPanel.style.display = "none";

  endingStarted = false;
  spread = 0;

  renderBook();

  if (!youtubeMusicStarted) {
    youtubeMusic.src = YOUTUBE_MUSIC_URL;
    youtubeMusicStarted = true;
  }
});

// ================================
// LẬT SÁCH
// ================================

book.addEventListener("pointerdown", startDrag);
book.addEventListener("pointermove", moveDrag);
book.addEventListener("pointerup", finishDrag);
book.addEventListener("pointercancel", finishDrag);

// ================================
// KẾT THÚC CUỐN SỔ
// ================================

closeBook.addEventListener("click", () => {
  if (dragging || finishing) return;

  endingStarted = true;

  ignoreButton.style.transform = "translate(0, 0)";

  bookScreen.classList.add("final-mode");
  finalPanel.style.display = "flex";

  finalActions.style.display = "none";
  praiseForm.style.display = "none";

  sendStatus.textContent = "";
  finalSpeech.textContent = "Anh thấy saooo?";

  setTimeout(() => {
    if (endingStarted) {
      finalSpeech.textContent = "Em tự code á nghen";
    }
  }, 3000);

  setTimeout(() => {
    if (endingStarted) {
      finalSpeech.textContent =
        "Em bic ngiu code dỏi hơn em nhma cũng nên khen em đi chứ ha";
    }
  }, 8000);

  setTimeout(() => {
    if (endingStarted) {
      finalActions.style.display = "flex";
    }
  }, 12000);
});

// ================================
// NÚT MẶC KỆ NÉ
// ================================

ignoreButton.addEventListener("mouseenter", () => {
  const x = (Math.random() - 0.5) * 220;
  const y = (Math.random() - 0.5) * 120;

  ignoreButton.style.transition = "transform .25s ease";
  ignoreButton.style.transform = `translate(${x}px, ${y}px)`;
});

// ================================
// NÚT KHEN EM
// ================================

praiseButton.addEventListener("click", () => {
  finalActions.style.display = "none";
  praiseForm.style.display = "block";
});

// ================================
// GOOGLE FORMS
// ================================

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSftVFhVif6k30tD9f8WPR7odfsLoOXpy8BmoV8VJOyyQDvutQ/formResponse";

const GOOGLE_ENTRY_ID = "entry.1554391049";

praiseForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = praiseMessage.value.trim();

  if (!message) return;

  sendStatus.textContent = "Đang gửi lời khen...";

  const formData = new FormData();
  formData.append(GOOGLE_ENTRY_ID, message);

  try {
    await fetch(GOOGLE_FORM_URL, {
      method: "POST",
      mode: "no-cors",
      body: formData
    });

    sendStatus.textContent = "Đã gửi lời khen cho em ròiii 💗";
    praiseMessage.value = "";

  } catch (error) {
    sendStatus.textContent = "Gửi chưa được, anh thử lại nha.";
  }
});
