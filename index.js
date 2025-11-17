import http from "http";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT;

const posts = [
  {
    id: crypto.randomUUID(),
    title: "learning nodejs",
    desc: "erhtrht",
  },
  {
    id: crypto.randomUUID(),
    title: "learning backend",
    desc: "erhtrgtrhtrht",
  },
];

// const server = http.createServer(async (req, res) => {
//   try {
//     if (req.method === "GET") {
//       let filePath;
//       if (req.url === "/") {
//         filePath = path.join(__dirname, "public", "index.html");
//         console.log(req.url);
//       } else if (req.url === "/about") {
//         filePath = path.join(__dirname, "public", "about.html");
//         console.log(req.url);
//       } else {
//         throw new Error("page not found ");
//       }

//       const data = await fs.readFile(filePath);
//       res.setHeader("Content-Type", "text/html");
//       res.write(data);
//       res.end();
//     } else {
//       throw new Error("Method not supported");
//     }
//   } catch (error) {
//     console.log(error);
//   }
// });

const server = http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.write(JSON.stringify({ message: "success", posts }));
  res.end();
});

server.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
