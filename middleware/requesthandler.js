const parseRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        const body = [];

        req.on("data", (chunk) => {
            body.push(chunk);

        });

        req.on("end", () => {
            const parsedBody = Buffer.concat(body).toString();
            try {
                const jsonBody = JSON.parse(parsedBody)
                resolve(jsonBody);
            } catch (error) {
                reject("Invalid JSON format")
            }
        })
    })
}

module.exports = { parseRequestBody };