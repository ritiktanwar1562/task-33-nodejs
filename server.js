const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    let filePath = "";

    if (req.url === "/") {
        filePath = "./pages/index.html";
        res.statusCode = 200;
    } 
    else if (req.url === "/about") {
        filePath = "./pages/about.html";
        res.statusCode = 200;
    } 
    else if (req.url === "/contact") {
        filePath = "./pages/contact.html";
        res.statusCode = 200;
    } 
    else if (req.url === "/style.css") {
        fs.readFile("./public/style.css", (err, data) => {
            res.writeHead(200, { "Content-Type": "text/css" });
            res.end(data);
        });
        return;
    } 
    else {
        filePath = "./pages/404.html";
        res.statusCode = 404;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.end("Error");
            return;
        }

        res.writeHead(res.statusCode, {
            "Content-Type": "text/html"
        });

        res.end(data);
    });

});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});