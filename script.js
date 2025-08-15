// เสียง
const clickSound = new Audio("./click.mp3");
const successSound = new Audio("./success.mp3");
const errorSound = new Audio("./error.mp3");

function playClickSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

// ดอกไม้ร่วง
function createFlower() {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.style.left = Math.random() * 100 + "vw";
    const size = Math.random() * 20 + 20;
    flower.style.width = size + "px";
    flower.style.height = size + "px";
    const duration = Math.random() * 5 + 5;
    flower.style.animationDuration = duration + "s";
    document.getElementById("flower-container").appendChild(flower);
    setTimeout(() => flower.remove(), duration * 1000);
}
setInterval(createFlower, 300);

// Toast แจ้งเตือน
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

// เพิ่มโค้ดสำหรับเพลงพื้นหลัง
const backgroundMusic = document.getElementById("background-music");
const musicToggleButton = document.getElementById("music-toggle");
const musicIcon = document.getElementById("music-icon");

let isMusicPlaying = false;
backgroundMusic.volume = 0.1; // ปรับความเบาของเสียง (0.0 ถึง 1.0)

// ฟังก์ชันสำหรับสลับการเล่นเพลง
function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicIcon.textContent = '🔇';
        isMusicPlaying = false;
    } else {
        backgroundMusic.play().catch(e => console.error("Autoplay failed:", e));
        musicIcon.textContent = '🎵';
        isMusicPlaying = true;
    }
}

// ผูกฟังก์ชัน toggleMusic กับปุ่ม
musicToggleButton.addEventListener("click", toggleMusic);

// เปลี่ยนหน้าแบบ Crossfade
let currentPage = 1;
function nextPage() {
    const current = document.getElementById(`page${currentPage}`);
    const next = document.getElementById(`page${currentPage + 1}`);

    if (!next) return;
    
    // เมื่อกดปุ่มครั้งแรกที่หน้า 1 ให้เริ่มเล่นเพลงอัตโนมัติ
    if (currentPage === 1 && !isMusicPlaying) {
        toggleMusic();
    }

    current.classList.remove("active");
    next.classList.add("active");
    currentPage++;
}

// ตรวจรหัสผ่าน
function checkPassword() {
    const passwordInput = document.getElementById("password-input");
    const pass = passwordInput.value;

    if (pass === "0808") {
        successSound.currentTime = 0;
        successSound.play();
        showToast("✅ รหัสถูกต้อง!");
        // Clear input field after success
        passwordInput.value = ""; 
        setTimeout(() => {
            nextPage();
        }, 800);
    } else {
        errorSound.currentTime = 0;
        errorSound.play();
        showToast("❌ รหัสไม่ถูกต้อง ลองใหม่นะ");
        // Clear input field after error
        passwordInput.value = "";
    }
}

// กด Enter เพื่อยืนยันรหัส
document.getElementById("password-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkPassword();
    }
});