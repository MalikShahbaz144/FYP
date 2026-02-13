/***********************
 * LOVE LETTER TYPING
 ***********************/
const letter = `My Dearest Love ❤️,

From the very first moment our eyes met,
I knew my life had found its missing piece.

Every laugh we’ve shared,
Every tear we’ve comforted,
Every adventure we’ve taken together
Has made my heart fall even deeper for you.

You are my sunlight on cloudy days,
my calm in the chaos,
and the one I want beside me for every tomorrow.

Today, on this special Valentine’s Day,
I want to promise you my forever.
Will you continue this beautiful journey with me,
hand in hand, heart to heart, always? 💍

Forever yours,
Shahbaz 💖`;

let letterIndex = 0;

/***********************
 * SCREEN NAVIGATION
 ***********************/
function goToStory() {
    const music = document.getElementById("bg-music");
    if (music) {
        music.volume = 0.6;
        music.play().catch(() => {});
    }

    document.getElementById("welcome")?.classList.remove("active");
    document.getElementById("story")?.classList.add("active");
}

function goToLetter() {
    document.getElementById("story")?.classList.remove("active");
    document.getElementById("letter")?.classList.add("active");
    typeLetter();
}

function typeLetter() {
    const target = document.getElementById("letter-text");
    if (!target) return;

    if (letterIndex < letter.length) {
        target.innerHTML += letter.charAt(letterIndex);
        letterIndex++;
        setTimeout(typeLetter, 50);
    } else {
        setTimeout(goToGallery, 2000);
    }
}

function goToGallery() {
    document.getElementById("letter")?.classList.remove("active");
    document.getElementById("gallery")?.classList.add("active");
    launchConfetti();
}

function goToProposal() {
    document.getElementById("gallery")?.classList.remove("active");
    document.getElementById("proposal")?.classList.add("active");
    launchConfetti();
}

/***********************
 * CONFETTI ANIMATION
 ***********************/
function launchConfetti() {
    const canvas = document.getElementById("confetti");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = Array.from({ length: 150 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        r: Math.random() * 6 + 4,
        d: Math.random() * 150,
        color: `hsl(${Math.random() * 360}, 100%, 50%)`,
        tilt: Math.random() * 10 - 10
    }));

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetti.forEach(c => {
            ctx.beginPath();
            ctx.lineWidth = c.r;
            ctx.strokeStyle = c.color;
            ctx.moveTo(c.x + c.tilt, c.y);
            ctx.lineTo(c.x + c.tilt + c.r, c.y + c.tilt);
            ctx.stroke();

            c.y += Math.cos(c.d) + 2;
            c.x += Math.sin(c.d);
            c.tilt = Math.sin(c.d) * 15;

            if (c.y > canvas.height) {
                c.y = -10;
                c.x = Math.random() * canvas.width;
            }
        });
        requestAnimationFrame(draw);
    }
    draw();
}

/***********************
 * STORY MEMORIES
 ***********************/
const memories = {
    met: {
        title: "💑 The Day We Met",
        text: "Jis din me apke sath phli dfa mila, jb hum mcdonalds gaye, muje aj tk wo din yaad ha. halake kesi bat tb halke koi feelings wali bt ni thi lakin kisse pta tha ke mere samne aj jo bethi wo me biwi 😂. Lakin me such me dil se khush ke ap meri biwi meri jan 💕"
    },
    date: {
        title: "💕 Our First Date",
        text: "As a friend to mcdonald lakin sb se phli date as relation wo aradian cafe tha or yaad apko tb humne sb se phle hath pakra HAEEEEEE apka hath pakra muje zindagi ka best kam lgta kyu le i love it sooooo soooo much, your cutiee pretty hands 💕"
    },
    funny: {
        title: "😂 Our Funny Moments",
        text: "Humare funny momet apka mere andr krna hi ha 😂😂. Lakin koi ni cutiee phir krna bhi mere andr hi ha na jan ne."
    },
    love: {
    title: "❤️ Falling in Love",
    text: `kese ni apse piyar skta? meri jan ap such me bohot bohot achi ho meri pretty jan ❤️❤️
Apse acha na to is dunya me koi ha na koi ho skta na muje koi milskta.
Such me jan ap bohot bohot achi ho, ap ak frishta ho jan jo Allah ne muje dunya me hi de dia.
Such me zoha me khta, Allah ne pta ni konsi meri naiki dekhli ke muje apse milwaya.
Such me jan me dil se kh rha:
I LOVE YOU SOOO SOOOO MUCH ❤️❤️❤️
Me hamisha apke sath khrah jan, or me such me bohot khush ho ke ap meri cutiee pretty Valentine ho meri jan ❤️💖`
}
};

/***********************
 * CARD CLICK HANDLING
 ***********************/
document.querySelectorAll(".card[data-key]").forEach(card => {
    card.addEventListener("click", () => {
        const key = card.dataset.key;
        const data = memories[key];
        if (!data) return;

        document.getElementById("modal-title").innerText = data.title;
        document.getElementById("modal-text").innerText = data.text;
        document.getElementById("memoryModal").style.display = "flex";
    });
});

function closeModal() {
    document.getElementById("memoryModal").style.display = "none";
}

/***********************
 * SECRET LONG PRESS CARD
 ***********************/
let pressTimer;
const secretCard = document.querySelector(".secret-card");

if (secretCard) {
    secretCard.addEventListener("mousedown", startPress);
    secretCard.addEventListener("mouseup", cancelPress);
    secretCard.addEventListener("mouseleave", cancelPress);
    secretCard.addEventListener("touchstart", startPress);
    secretCard.addEventListener("touchend", cancelPress);
}

function startPress() {
    pressTimer = setTimeout(() => {
        document.getElementById("secret-love").style.display = "flex";
    }, 1500);
}

function cancelPress() {
    clearTimeout(pressTimer);
}

function closeSecret() {
    document.getElementById("secret-love").style.display = "none";
}

/***********************
 * PROPOSAL YES BUTTON
 ***********************/
const yesBtn = document.getElementById("yes-btn");
if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        launchConfetti();
        document.querySelector(".proposal-text").innerHTML =
            "You just made me the happiest person alive 🤍<br><br>" +
            "I promise to love you,<br>" +
            "protect you,<br>" +
            "and choose you every day.<br><br>" +
            "Forever starts now 💍💖";
  // 🔒 Show final locked screen after 3 seconds
        setTimeout(() => {
            const lockedScreen = document.getElementById("locked-screen");
            if (lockedScreen) {
                lockedScreen.classList.add("active");
            }
        }, 3000);
    });
}