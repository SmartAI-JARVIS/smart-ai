const output = document.getElementById("output");
const input = document.getElementById("userInput");
const button = document.getElementById("sendBtn");

function jarvisReply(message) {
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! Main JARVIS hoon. Kaise help karun?";
    }

    if (message.includes("your name")) {
        return "My name is JARVIS — your virtual assistant.";
    }

    if (message.includes("time")) {
        return "Current time: " + new Date().toLocaleTimeString();
    }

    if (message.includes("date")) {
        return "Today's date: " + new Date().toLocaleDateString();
    }

    if (message.includes("how are you")) {
        return "I'm working perfectly, boss! ??";
    }

    return "Sorry boss, abhi mujhe ye command samajh nahi aayi.";
}

function sendMessage() {
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    output.innerHTML = "<b>You:</b> " + message;

    setTimeout(() => {
        const reply = jarvisReply(message);
        output.innerHTML += "<br><br><b>JARVIS:</b> " + reply;
        speak(reply);
    }, 500);

    input.value = "";
}

function speak(text) {
    if ("speechSynthesis" in window) {
        const speech = new SpeechSynthesisUtterance(text);
        speech.lang = "en-US";
        speech.rate = 1;
        speech.pitch = 1;
        window.speechSynthesis.speak(speech);
    }
}

button.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});