function sendMessage() {
    const inputField = document.getElementById("userInput");
    const chatBox = document.getElementById("chatbox");
    const userText = inputField.value.trim();

    if (userText === "") return;


    const userMsg = document.createElement("div");
    userMsg.className = "user-message";
    userMsg.textContent = userText;
    chatBox.appendChild(userMsg);


    chatBox.scrollTop = chatBox.scrollHeight;


    inputField.value = "";


    setTimeout(() => {
        const botMsg = document.createElement("div");
        botMsg.className = "bot-message";
        botMsg.innerHTML = getBotResponse(userText);
        chatBox.appendChild(botMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);
}

function getBotResponse(input) {
    input = input.toLowerCase();

    if (input.includes("hello") || input.includes("hi")) {
        return "Hey sweetie! 👑 How can I help you today?";
    } else if (input.includes("how are you")) {
        return "Buzzing with joy! 🐝 Thanks for asking.";
    } else if (input.includes("your name")) {
        return "I'm QueenBee Bot, your royal assistant 👑✨.";
    } else if (input.includes("bye")) {
        return "Bye darling! Buzz you later! 🐝💕";
    } else if (input.includes("help")) {
        return "You can ask me about anything like time, greetings, or just say hi!";
    } else if (input.includes("time")) {
        return "⏰ Current time is: " + new Date().toLocaleTimeString();
    } else {
        return "Oops! QueenBee doesn't get that 🐝💭 Try asking something else!";
    }
}
