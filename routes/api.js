const inventoryController = require('../controllers/inventoryController');

function handleRequest(req, res) {
    const url = decodeURIComponent(req.url.split('?')[0]).trim(); // Remove query parameters
    const method = req.method;

    if (url === '/api/items' && method === 'GET') {
        inventoryController.getAllItems(req, res);
    } else if (url === '/api/items' && method === 'POST') {
        inventoryController.createItem(req, res);
    } else if (url === '/api/items' && method === 'PUT') {
        inventoryController.UpdateAllItem(req, res);
    } else if (url.startsWith('/api/items/') && method === 'GET') {
        const id = url.split('/')[3];
        inventoryController.getOneItem(req, res, id);
    } else if (url.startsWith('/api/items/') && method === 'PUT') {
        const id = url.split('/')[3];
        console.log("Updating item with ID:", id); 
        inventoryController.updateItem(req, res, id);
    } else if (url.startsWith('/api/items/') && method === 'DELETE') {
        const id = url.split('/')[3];
        inventoryController.deleteItem(req, res, id);
    } else {
        console.log("Route not matched!"); 
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Not Found' }));
    }
}

module.exports = handleRequest;
