const welcomeScreen = document.getElementById('welcome-screen');
const giftScreen = document.getElementById('gift-screen');
const welcomeForm = document.getElementById('welcome-form');
const nombreInput = document.getElementById('nombreCompleto');
const errorMessage = document.getElementById('errorMessage');
const openButton = document.getElementById('open-button');
const letterSection = document.getElementById('letter-section');
const typedTextContainer = document.getElementById('typed-text-container');
const musicSection = document.getElementById('music-section');
const audioPlayer = document.getElementById('audio-player');
let heartBearInterval;

const letterContent = `
<h2>Amada Mia ❤</h2>
<p>Sé que han sido días difíciles para ti 😔, pero aun así te sigo eligiendo… y probablemente lo haga el resto de mi vida, si tú así lo quisieras y también me eligieras a mí.</p>
<p>Me he puesto a pensar en todo lo que hemos vivido, y no pude evitar que se me escaparan unas lágrimas 😢… porque recordar es volver a vivir.</p>
<p>Te amo tanto ❤. Quiero estar en tu vida, poder ver de cerca y celebrar tus logros 🏆, y también compartir los míos contigo.
Eres una gran persona que quiero tener a mi lado por siempre 💍.
Gracias por cada risa 😂, cada momento ✨, cada beso 💋 y cada abrazo 🤗 que me han hecho sentir que este amor vale todo.</p>
<p>Quiero recordarte que eres fuerte 💪, no solo por lo que has superado, sino porque Dios está a tu lado 🙌.
Él es quien te sostiene cuando crees que no puedes más, quien seca tus lágrimas y llena tu corazón de paz 🕊 en medio de cualquier tormenta.
Mientras Él esté contigo, nada ni nadie podrá derribarte ✝.</p>
<p>Decidí hacerte algo diferente… por eso te creé tu propia página virtual 💻✨.
Quiero transmitir de una manera especial lo que siento por ti en lo profundo de mi ser 💖.
Quiero que sepas que hay una parte de mí que te pertenece solo a ti 💓.
No hay día que no le pida a Dios por ti 🙏, que no agradezca por tu vida… y porque estés en la mía.</p>
<p class="bible-verse">
📖 Cantares 4:9-11 TLA<br>
Amada mía, desde que me miraste mi corazón te pertenece ❤. Es tuyo desde que lo envolviste entre los hilos de tu collar.
¡Qué dulces son tus caricias, amada mía! 💕 ¡Son más dulces que el vino! 🌸
Son tus labios un panal 🍯, amada mía; de tu lengua brotan leche y miel 🥛🍯. Hay en tus vestidos la dulce fragancia de los bosques del Líbano 🌲.
</p>
`;

const plainTextContent = new DOMParser().parseFromString(letterContent, 'text/html').body.textContent;

const validateName = (inputName) => {
    const correctName = "Heidy Sarai Amado Fernandez";
    const normalize = (str) => str.toLowerCase().replace(/\s/g, '').replace(/[áéíóúü]/g, c => ({'á':'a','é':'e','í':'i','ó':'o','ú':'u','ü':'u'})[c] || c);
    return normalize(inputName) === normalize(correctName);
};

const typeWriterEffect = (text, element, finalHTML, callback) => {
    let i = 0;
    const speed = 20;

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.innerHTML = finalHTML;
            if (callback) callback();
        }
    }
    type();
};

function createFloatingElement() {
    const element = document.createElement('div');
    element.classList.add('floating-element');
    if (Math.random() < 0.7) {
        element.innerHTML = '❤️';
        element.classList.add('heart');
    } else {
        element.innerHTML = '🐻';
    }
    element.style.left = `${Math.random() * 100}vw`;
    element.style.animationDuration = `${Math.random() * 2 + 6}s`;
    document.body.appendChild(element);
    setTimeout(() => element.remove(), 8000);
}

function startFloatingAnimation() {
    heartBearInterval = setInterval(createFloatingElement, 500);
}

function stopFloatingAnimation() {
    clearInterval(heartBearInterval);
}

welcomeForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const inputName = nombreInput.value.trim();

    if (validateName(inputName)) {
        welcomeScreen.classList.remove('active');
        giftScreen.classList.add('active');
    } else {
        errorMessage.textContent = 'Ese no es el nombre correcto, por favor inténtalo de nuevo.';
    }
});

openButton.addEventListener('click', function() {
    openButton.classList.add('hidden');
    musicSection.classList.remove('hidden');
    letterSection.classList.remove('hidden');
    audioPlayer.play();

    typedTextContainer.innerHTML = '';
    typeWriterEffect(plainTextContent, typedTextContainer, letterContent, () => {
        stopFloatingAnimation();
    });
});

document.addEventListener('DOMContentLoaded', () => {
    welcomeScreen.classList.add('active');
    letterSection.classList.add('hidden');
    musicSection.classList.add('hidden');
    startFloatingAnimation();
});

