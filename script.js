"use strict";
// เลือก Element จาก DOM
const guessInput = document.querySelector("#guess");
const checkBtn = document.querySelector("#btn-check");
const message = document.querySelector("#message");
const scoreDisplay = document.querySelector("#score");
const numberBadge = document.querySelector("#reveal");
const btnAgain = document.querySelector("#btn-again");
const btnHint = document.querySelector("#btn-hint");
const highscoreDisplay = document.querySelector("#highscore");
const app = document.querySelector(".app");
// กำหนดค่าเริ่มต้นสำหรับคะแนนและสถิติสูงสุด
let secretNumber = secretNumberGenerator();
let score = 20; // กำหนดคะแนนเริ่มต้น
let highScore = 0; // กำหนดสถิติสูงสุดเริ่มต้น

// function
function secretNumberGenerator() {
  return Math.trunc(Math.random() * 20) + 1; // สุ่มเลขระหว่าง 1 ถึง 20
}

const updateScore = function () {
  score--; // ลดคะแนนเมื่อทายผิด
  scoreDisplay.textContent = score; // อัปเดตคะแนนบนหน้าจอ
};

const updateHighScore = function () {
  if (score > highScore) {
    highScore = score;
    highscoreDisplay.textContent = highScore; //อัปเดตสถิติสูงสุดบนหน้าจอ
  }
};

const onCheck = function () {
  // แปลงค่า guess จาก input
  const guessNumber = Number(guessInput.value);

  if (!guessNumber || guessNumber < 1 || guessNumber > 20) {
    message.textContent = "⛔ กรุณาใส่ตัวเลข 1-20";
    return;
  }

  // ตรวจสอบว่าทายถูกต้องหรือไม่
  if (guessNumber === secretNumber) {
    numberBadge.textContent = String(secretNumber); // แสดงเลขลับที่ถูกต้อง
    message.textContent = "🎉 ยินดีด้วย! คุณทายถูกต้อง";
    disableInput(); // ปิดการใช้งาน input และปุ่มตรวจสอบ
    app.classList.add("celebrate"); // เปลี่ยนสีพื้นหลังเมื่อทายถูก
    updateHighScore(); // อัปเดตสถิติสูงสุด
  } else if (guessNumber > secretNumber) {
    message.textContent = "📉 ตัวเลขที่คุณทายสูงเกินไป";
    updateScore(); // ลดคะแนนเมื่อทายผิด
  } else if (guessNumber < secretNumber) {
    message.textContent = "📈 ตัวเลขที่คุณทายต่ำเกินไป";
    updateScore(); // ลดคะแนนเมื่อทายผิด
  }

  // ตรวจสอบคะแนน
  if (score <= 0) {
    message.textContent = "💥 คุณหมดคะแนนแล้ว! เลขลับคือ " + secretNumber;
    scoreDisplay.textContent = 0; // แสดงคะแนนเป็น 0
    disableInput(); // ปิดการใช้งาน input และปุ่มตรวจสอบ
    numberBadge.textContent = String(secretNumber);
  }
};

// ฟังก์ชันสำหรับรีเซ็ตเกม
const resetGame = function () {
  // รีเซ็ตค่า
  secretNumber = secretNumberGenerator(); // สุ่มเลขลับใหม่
  score = 20;
  scoreDisplay.textContent = score; // อัปเดตคะแนนบนหน้าจอ
  message.textContent = "เริ่มเกมใหม่! ทายตัวเลขปริศนา";
  guessInput.value = "";
  numberBadge.textContent = "?"; // รีเซ็ตเลขลับที่แสดง
  guessInput.disabled = false; // เปิดใช้งาน input
  checkBtn.disabled = false;
  guessInput.focus(); // ตั้งโฟกัสที่ input
  app.classList.remove("celebrate"); // ลบคลาส celebrate เพื่อคืนพื้นหลัง
};

// ฟังก์ชันสำหรับแสดง Hint
const showHint = function () {
  if (score <= 1) {
    message.textContent =
      "💡 คุณไม่สามารถใช้ Hint ได้เมื่อคะแนนเหลือน้อยกว่า 2";
    return;
  }
  score -= 2; // ลดคะแนนเมื่อใช้ Hint
  scoreDisplay.textContent = score; // อัปเดตคะแนนบนหน้าจอ
  if (secretNumber % 2 === 0) {
    message.textContent = "💡 ตัวเลขปริศนาเป็นเลขคู่";
  } else {
    message.textContent = "💡 ตัวเลขปริศนาเป็นเลขคี่";
  }
};

// ฟังก์ชัน Disabled input
function disableInput() {
  guessInput.disabled = true; // ปิดการใช้งาน input
  checkBtn.disabled = true;
}

// ผูก event กับ Input
// ปุ่มตรวจสอบ
checkBtn.addEventListener("click", onCheck);
// ปุ่ม Enter
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    onCheck();
  }
});
// ปุ่มเล่นใหม่
btnAgain.addEventListener("click", resetGame);
// ปุ่ม ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    resetGame();
  }
});
// ปุ่ม Hint
btnHint.addEventListener("click", showHint);
