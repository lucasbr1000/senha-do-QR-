document.addEventListener("DOMContentLoaded", () => {
    const keypad = document.getElementById("keypad");
    const input = document.getElementById("passwordInput");
    const okBtn = document.getElementById("okBtn");
    const successImage = document.getElementById("successImage");

    const sound = new Audio("/static/sounds/som.mp3");

    // Cria botões numéricos
    for (let i = 1; i <= 9; i++) {
        let btn = document.createElement("button");
        btn.textContent = i;
        btn.onclick = () => input.value += i;
        keypad.appendChild(btn);
    }
    let zeroBtn = document.createElement("button");
    zeroBtn.textContent = 0;
    zeroBtn.onclick = () => input.value += "0";
    keypad.appendChild(zeroBtn);

    okBtn.onclick = async () => {
        const senha = input.value;
        if (!senha) return;

        const response = await fetch("/verificar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ senha })
        });
        const data = await response.json();

        if (data.status === "ok") {
            sound.play();
            successImage.style.display = "block";
            setTimeout(() => {
                successImage.style.display = "none";
            }, 1500);
        } else {
            alert(data.msg);
        }
        input.value = "";
    };
});