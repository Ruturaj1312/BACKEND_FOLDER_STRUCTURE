import http from "http";

const myServer = http.createServer((req, res) => {
  console.log("Server created successfully...");
  res.end("Hello from Ruturaj becouse the server runinng successfully..");
});

myServer.listen(8000, () => {
  console.log("Server running on http://localhost:8000");
});
