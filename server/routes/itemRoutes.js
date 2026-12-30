
const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// GET all items + search + filter
router.get("/", async (req, res) => {
    try {
        const { search, type } = req.query;

        let query = {};

        if (type && ["Lost", "Found"].includes(type)) {
            query.type = type;
        }

        if (search) {
            query.$or = [
                { itemName: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } }
            ];
        }

        const items = await Item.find(query).sort({ createdAt: -1 });

        res.json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE a new item
router.post("/", async (req, res) => {
    try {
        const newItem = new Item(req.body);
        const savedItem = await newItem.save();

        res.status(201).json(savedItem);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE an item
router.delete("/:id", async (req, res) => {
    try {
        const deletedItem = await Item.findByIdAndDelete(req.params.id);

        if (!deletedItem) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.json({ message: "Item deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
