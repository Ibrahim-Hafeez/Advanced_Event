const express = require('express');
const fs = require('fs-extra');
const path = require('path');
const router = express.Router();
const { v4: uuid } = require('uuid');

const auth = require('../middlewares/auth');
const FILE = path.join(__dirname, "..", "data", "events.json");

function readData() {
    if (!fs.existsSync(FILE)) return [];
    try {
        return JSON.parse(fs.readFileSync(FILE, 'utf8'));
    } catch(err) {
        console.error(err);
        return [];
    }
}

function writeData(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

router.post('/', auth, (req, res) => {
    const { eventName, date, location, description, tags } = req.body;
    const events = readData();
    const userId = req.user.id;

    const exists = events.find(e => e.eventName === eventName && e.date === date)

    if (exists) {
        return res.status(400).json({ error: "Duplicate event is not allowed" });
    }

    const newEvent = {
        id: uuid(),
        eventName, 
        date,
        location,
        description,
        tags: tags || [],
        userId,
        createdAt: new Date().toISOString(),
    }

    events.push(newEvent);
    writeData(events);

    res.status(201).json(newEvent);
})

router.get('/', (req, res) => {
    const events = readData();

    res.json(events);
})

module.exports = router;