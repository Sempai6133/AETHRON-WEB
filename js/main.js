const raveButton = document.querySelector(".rave-toggle");
const ravePanel = document.querySelector(".rave-panel");
const raveMessage = document.querySelector(".rave-message");

const dripcutButton = document.querySelector("#demo-dripcut");
const dripcutModal = document.querySelector("#dripcut-modal");
const dripcutClose = document.querySelector(".demo-close");

const demoInput = document.querySelector(".demo-input-area input");
const demoSend = document.querySelector(".demo-input-area button");
const demoMessages = document.querySelector(".demo-messages");

let raveDismissed = false;


/* DRIP CUT MODAL */

dripcutButton.addEventListener("click", () => {
    dripcutModal.classList.remove("hidden");
    demoInput.focus();
});

dripcutClose.addEventListener("click", () => {
    dripcutModal.classList.add("hidden");
});

dripcutModal.addEventListener("click", (event) => {
    if (event.target === dripcutModal) {
        dripcutModal.classList.add("hidden");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        dripcutModal.classList.add("hidden");
    }
});


/* DEMO CHAT */

function addBotMessage(text) {
    const botMessage = document.createElement("p");

    botMessage.classList.add("demo-bot-message");
    botMessage.textContent = text;

    demoMessages.appendChild(botMessage);
    demoMessages.scrollTop = demoMessages.scrollHeight;
}


function getDemoResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (
        lowerMessage.includes("hola") ||
        lowerMessage.includes("buenas")
    ) {
        return "Hola 👋 Puedo ayudarte con servicios, disponibilidad o con una cita.";
    }

    if (
        lowerMessage.includes("cita") ||
        lowerMessage.includes("agendar") ||
        lowerMessage.includes("reservar")
    ) {
        return "Claro. Puedo ayudarte a agendar una cita. ¿Qué servicio necesitas?";
    }

    if (
        lowerMessage.includes("servicio") ||
        lowerMessage.includes("corte") ||
        lowerMessage.includes("barba")
    ) {
        return "Tenemos servicios de barbería como corte y arreglo de barba. ¿Quieres consultar disponibilidad?";
    }

    if (
        lowerMessage.includes("hora") ||
        lowerMessage.includes("horario") ||
        lowerMessage.includes("disponibilidad")
    ) {
        return "Puedo ayudarte a consultar disponibilidad. Esta es una demo visual; el flujo completo se integra en el proyecto DRIP CUT.";
    }

    if (
        lowerMessage.includes("precio") ||
        lowerMessage.includes("costo")
    ) {
        return "Puedo mostrar información de servicios y precios cuando el negocio define su catálogo.";
    }

    return "Puedo ayudarte con nuestros servicios, disponibilidad o con una cita.";
}


function sendDemoMessage() {
    const message = demoInput.value.trim();

    if (message === "") {
        return;
    }

    const userMessage = document.createElement("p");

    userMessage.classList.add("demo-user-message");
    userMessage.textContent = message;

    demoMessages.appendChild(userMessage);
    demoMessages.scrollTop = demoMessages.scrollHeight;

    demoInput.value = "";

    setTimeout(() => {
        addBotMessage(getDemoResponse(message));
    }, 550);
}


demoSend.addEventListener("click", sendDemoMessage);

demoInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendDemoMessage();
    }
});


/* RAVE */

raveButton.addEventListener("click", () => {
    ravePanel.classList.toggle("hidden");

    if (ravePanel.classList.contains("hidden")) {
        raveDismissed = true;
    }
});

setTimeout(() => {

    if (raveDismissed) {
        return;
    }

    if (window.innerWidth <= 640) {
        return;
    }

    raveMessage.textContent =
        "¿Te gustaría ver una demostración de lo que podemos construir para un negocio?";

    ravePanel.classList.remove("hidden");

}, 5000);
