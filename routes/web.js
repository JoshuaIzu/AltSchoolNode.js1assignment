const fs = require("fs");
const path = require("path");

const indexPath = path.join(__dirname, "..", "display", "index.html");
const notFoundPath = path.join(__dirname, "..", "display", "404.html");


function handleWebRequest(req, res) {
// handle only root and index.html
    if (req.url === "/" || req.url === "/index.html") {
        fs.readFile(indexPath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Internal Server Error");
                return;
            }
            res.writeHead(200, { "Content-Type": "text/html" })
            res.end(data);
        });
        // handle 404 and random.html paths
    } else {
        fs.readFile(notFoundPath, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain"});
                res.end("Internal Server Error");
                return;
            }
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(data);
        });
    }
}


module.exports = handleWebRequest;