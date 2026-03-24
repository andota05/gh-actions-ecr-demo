const port = 3000;

const http = require("http");

const server = http.createServer((req, res) => {
  res.end(JSON.stringify({ message: "Hello from Node.js container!" }));
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
