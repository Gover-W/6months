/* ==========================================================================
   CONFIGURACIÓN Y VARIABLES PRINCIPALES
   ========================================================================== */

// 1. FECHA EN QUE SE HICIERON NOVIOS (Año, Mes [0 = Enero, 1 = Feb...], Día, Hora, Min)
// 26 de Febrero de 2026 -> (2026, 1, 26, 0, 0, 0)
const START_DATE = new Date(2026, 1, 26, 0, 0, 0);

// 2. CONTRASEÑA DE INGRESO (Fecha especial)
const CORRECT_PASSWORD = "260226";

/* ==========================================================================
   INICIALIZACIÓN AL CARGAR LA PÁGINA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initFloatingHearts();
    initLoginSystem();
    initTimer();
    initModals();
    initCarousel3D();
});

/* ==========================================================================
   1. FONDO DE CORAZONES FLOTANTES
   ========================================================================== */
function initFloatingHearts() {
    const container = document.getElementById("hearts-container");
    if (!container) return;

    const heartSymbols = ["❤️", "💖", "💕", "🌸", "✨", "💗"];
    const heartCount = 20;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart-particle");
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Propiedades aleatorias
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 5 + 5 + "s"; // 5s a 10s
        heart.style.animationDelay = Math.random() * 5 + "s";
        heart.style.fontSize = Math.random() * 1.2 + 0.8 + "rem";

        container.appendChild(heart);
    }
}

/* ==========================================================================
   2. SISTEMA DE LOGIN (VALIDACIÓN DE FECHA)
   ========================================================================== */
function initLoginSystem() {
    const loginForm = document.getElementById("login-form");
    const passwordInput = document.getElementById("password-input");
    const loginCard = document.querySelector(".card-login");
    const errorMsg = document.getElementById("error-message");
    const loginScreen = document.getElementById("login-screen");
    const mainScreen = document.getElementById("main-screen");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const value = passwordInput.value.trim();

        if (value === CORRECT_PASSWORD) {
            // Contraseña correcta
            errorMsg.classList.add("hidden");
            loginScreen.classList.remove("active");
            loginScreen.classList.add("hidden");

            setTimeout(() => {
                mainScreen.classList.remove("hidden");
                mainScreen.classList.add("active");
            }, 300);
        } else {
            // Contraseña incorrecta
            errorMsg.classList.remove("hidden");
            loginCard.classList.add("shake");
            passwordInput.value = "";
            passwordInput.focus();

            setTimeout(() => {
                loginCard.classList.remove("shake");
            }, 400);
        }
    });
}

/* ==========================================================================
   3. CONTADOR DE TIEMPO EN VIVO
   ========================================================================== */
function initTimer() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    function updateCounter() {
        const now = new Date();
        const diff = now - START_DATE;

        if (diff < 0) {
            // Si la fecha está en el futuro
            daysEl.innerText = "0";
            hoursEl.innerText = "00";
            minutesEl.innerText = "00";
            secondsEl.innerText = "00";
            return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / (3600 * 24));
        const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        daysEl.innerText = days;
        hoursEl.innerText = hours < 10 ? "0" + hours : hours;
        minutesEl.innerText = minutes < 10 ? "0" + minutes : minutes;
        secondsEl.innerText = seconds < 10 ? "0" + seconds : seconds;
    }

    updateCounter();
    setInterval(updateCounter, 1000);
}

/* ==========================================================================
   4. CONTROL DE MODALES (RECUERDOS Y CARTA)
   ========================================================================== */
function initModals() {
    const btnMemories = document.getElementById("btn-memories");
    const btnLetter = document.getElementById("btn-letter");
    
    const memoriesModal = document.getElementById("memories-modal");
    const letterModal = document.getElementById("letter-modal");

    const closeMemories = document.getElementById("close-memories");
    const closeLetter = document.getElementById("close-letter");

    const memoriesOverlay = document.getElementById("memories-overlay");
    const letterOverlay = document.getElementById("letter-overlay");

    // Abrir recuerdos
    btnMemories.addEventListener("click", () => {
        memoriesModal.classList.remove("hidden");
        // Ajustar carrusel tras hacer visible el modal
        setTimeout(updateCarouselPositions, 50);
    });

    // Abrir carta
    btnLetter.addEventListener("click", () => {
        letterModal.classList.remove("hidden");
    });

    // Cierre recuerdos
    closeMemories.addEventListener("click", () => memoriesModal.classList.add("hidden"));
    memoriesOverlay.addEventListener("click", () => memoriesModal.classList.add("hidden"));

    // Cierre carta
    closeLetter.addEventListener("click", () => letterModal.classList.add("hidden"));
    letterOverlay.addEventListener("click", () => letterModal.classList.add("hidden"));

    // Cerrar con tecla Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            memoriesModal.classList.add("hidden");
            letterModal.classList.add("hidden");
        }
    });
}

/* ==========================================================================
   5. CARRUSEL 3D CIRCULAR ROTATIVO
   ========================================================================== */
let carouselIndex = 0;

function updateCarouselPositions() {
    const carousel = document.getElementById("carousel-3d");
    const cards = carousel.querySelectorAll(".carousel-card");
    const totalCards = cards.length;

    if (totalCards === 0) return;

    const angleStep = 360 / totalCards;
    // Ajustar el radio según la pantalla
    const isMobile = window.innerWidth <= 480;
    const radius = isMobile ? 180 : 250;

    cards.forEach((card, index) => {
        const cardAngle = angleStep * index;
        card.style.transform = `rotateY(${cardAngle}deg) translateZ(${radius}px)`;
    });

    // Rotar el contenedor principal
    const currentRotateY = -carouselIndex * angleStep;
    carousel.style.transform = `rotateY(${currentRotateY}deg)`;
}

function initCarousel3D() {
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const carouselContainer = document.querySelector(".carousel-container");

    nextBtn.addEventListener("click", () => {
        carouselIndex++;
        updateCarouselPositions();
    });

    prevBtn.addEventListener("click", () => {
        carouselIndex--;
        updateCarouselPositions();
    });

    // Soporte para gestos táctiles (Swipe en celulares)
    let startX = 0;
    let isDragging = false;

    carouselContainer.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    });

    carouselContainer.addEventListener("touchend", (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;

        if (diffX > 40) {
            // Swipe a la izquierda -> Siguiente
            carouselIndex++;
            updateCarouselPositions();
        } else if (diffX < -40) {
            // Swipe a la derecha -> Anterior
            carouselIndex--;
            updateCarouselPositions();
        }
        isDragging = false;
    });

    // Reajustar en cambio de tamaño de ventana
    window.addEventListener("resize", updateCarouselPositions);
}
