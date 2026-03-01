const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`
    <html>
      <head>
        <title>AI Chatbot</title>
      </head>
      <body>
        <h1>AI Chatbot</h1>
        <input type="text" id="msg" placeholder="Nhập tin nhắn..." />
        <button onclick="send()">Gửi</button>
        <p id="reply"></p>

        <script>
          function send() {
            const message = document.getElementById("msg").value;
            document.getElementById("reply").innerText =
              "Bot trả lời: Bạn vừa nói '" + message + "'";
          }
        </script>
      </body>
    </html>
  `);
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});