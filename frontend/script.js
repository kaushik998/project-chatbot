async function sendMessage() {
  const input = document.getElementById("input");
  const message = input.value;

  const res = await fetch("http://localhost:8080/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(message)
  });

  const data = await res.text();

  const chat = document.getElementById("chat");
  chat.innerHTML += `<p><b>You:</b> ${message}</p>`;
  chat.innerHTML += `<p><b>${data}</b></p>`;

  input.value = "";
}