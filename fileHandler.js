const fs = require("fs");
const path = require("path");
const itemsDbPath = path.join(__dirname, "db", "items.json");

function readItems() {
    return new Promise((resolve, reject) => {
        fs.readFile(itemsDbPath, "utf8", (err, data) => {
            if (err) {
                return reject(err);
            }
            resolve(JSON.parse(data || "[]"));
        });
    });
}

function writeItems(items) {
    return new Promise((resolve, reject) => {
        fs.writeFile(itemsDbPath, JSON.stringify(items, null, 2), (err) => {
            if (err) {
                return reject(err);
            }
            resolve();
        });
    });
}
    
module.exports = {
    readItems,
    writeItems
};