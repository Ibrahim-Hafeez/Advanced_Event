require('dotenv').config();

module.exports = function(req, res, next) {
    const key = req.header('x-api-key');

    if (!key) {
        return res.status(401).json({ error: "Missing API key" });
    }

    if (key === process.env.API_KEY || key === process.env.ADMIN_KEY) {
        req.user = {
            id: key === process.env.ADMIN_KEY ? "admin" : key,
            isAdmin: key === process.env.ADMIN_KEY
        }

        next();
    }

    return res.status(401).json({ error: "Invalid API key" });
}