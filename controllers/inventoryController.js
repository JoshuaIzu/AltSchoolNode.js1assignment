const fs = require("fs");
const path = require("path");
const {  readItems, writeItems } = require("../fileHandler");
const { parseRequestBody } = require("../middleware/requesthandler");


async function createItem(req, res) {
    try {
        const body = await parseRequestBody(req);

        const items = await readItems();

        const newItem = { id: Date.now(), ...body };
        items.push(newItem);
        await writeItems(items);
        res.writeHead(201, { "Content-Type": "application/json"});
        res.end(JSON.stringify(newItem));

    } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json"});
        res.end(JSON.stringify({ message: "Invalid JSON data" }))
    }
}


async function getAllItems(req, res) {
    const items = await readItems();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(items));
}

async function getOneItem(req, res, id) {
    const items = await readItems();
    const item = items.find(item => item.id === id);
    if (!item) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Item not found" }));
    } else {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(item));
    }
}

async function updateItem(req, res, id) {
try {
    const body = await parseRequestBody(req);
    const items = await readItems();
    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        res.writeHead(404, { "Content-Type": "application/json"});
        return res.end(JSON.stringify({ message: "Item not found" }));
    }

    //Update the item
    items[index] = { ...items[index], ...body, id: id};
    await writeItems(items);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(items[index]))
} catch (error) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Invalid JSON data" }));
}
}

async function UpdateAllItem(req, res) {
    try {
        const body = await parseRequestBody(req);
        const items = await readItems();

        const updatedItems = items.map(item => ({ ...item, ...body, id: item.id }));

        await writeItems(updatedItems);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(updatedItems));
    } catch (error) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid JSON data" }));
    }
}

async function deleteItem(req, res, id) {
    const items = await readItems();
    const index = items.findIndex(item => item.id === id);
    if (index === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Item not found" }));
    }
    items.splice(index, 1);
    await writeItems(items);
    res.writeHead(204);
    res.end();
}

module.exports = {
    getAllItems,
    getOneItem,
    createItem,
    updateItem,
    deleteItem,
    UpdateAllItem
};