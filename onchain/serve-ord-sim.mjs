import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const host = "127.0.0.1";
const port = Number(process.env.PORT || 8765);
const inscriptionId =
  "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaai0";
const source = await readFile(
  new URL("./index-onchain.html", import.meta.url),
);

const server = createServer((request, response) => {
  if (
    request.url === "/" ||
    request.url === `/content/${inscriptionId}` ||
    request.url === "/index-onchain.html"
  ) {
    response.writeHead(200, {
      "Content-Type": "text/html;charset=utf-8",
      "Content-Length": source.length,
      "Content-Security-Policy": "default-src 'self' 'unsafe-inline' data: blob:",
      "Cache-Control": "no-store",
    });
    response.end(source);
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain;charset=utf-8" });
  response.end("not found");
});

server.listen(port, host, () => {
  console.log(`Ord simulation: http://${host}:${port}/content/${inscriptionId}`);
});
