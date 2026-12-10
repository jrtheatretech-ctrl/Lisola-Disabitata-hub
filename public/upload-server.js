const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3001;
const PDF_DIR = path.join(__dirname, "public", "pdfs");

fs.mkdirSync(PDF_DIR, { recursive: true });

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Filename");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === "POST" && req.url === "/save-pdf") {
    const rawName = req.headers["x-filename"] || "uploaded.pdf";
    const safeName = path.basename(rawName).replace(/[^a-zA-Z0-9._-]/g, "-");
    const finalName = safeName.toLowerCase().endsWith(".pdf") ? safeName : `${safeName}.pdf`;
    const destPath = path.join(PDF_DIR, finalName);

    const fileStream = fs.createWriteStream(destPath);
    req.pipe(fileStream);

    fileStream.on("finish", () => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, route: `/pdfs/${finalName}` }));
    });

    fileStream.on("error", (err) => {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: err.message }));
    });
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Local PDF saver running at http://127.0.0.1:${PORT}`);
});
