const input = document.getElementById("userInput");
const button = document.getElementById("sendButton");
const chatArea = document.getElementById("chatArea");

button.addEventListener("click", function () {
    const pertanyaan = input.value;

    if (pertanyaan === "") {
        return;
    }

    chatArea.innerHTML += "<p><strong>👤 Lu:</strong> " + pertanyaan + "</p>";

    let jawaban = "Maaf, gw belum ngerti. Coba tanya tentang kopi ☕";

    if (pertanyaan.toLowerCase().includes("espresso")) {
        jawaban = "Espresso adalah kopi yang dibuat dengan air bertekanan melalui bubuk kopi. ☕";
    } else if (pertanyaan.toLowerCase().includes("extraction")) {
        jawaban = "Extraction adalah proses ketika air mengambil rasa dan senyawa dari bubuk kopi saat penyeduhan.";
    } else if (
        pertanyaan.toLowerCase().includes("arabica") ||
        pertanyaan.toLowerCase().includes("robusta")
    ) {
        jawaban = "Arabica biasanya punya rasa lebih kompleks dan asam, sedangkan Robusta cenderung lebih kuat dan pahit.";
    }

    chatArea.innerHTML += "<p><strong>🤖 Barista Dasar AI:</strong> " + jawaban + "</p>";

    input.value = "";
});