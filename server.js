const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/api/scripts", async (req, res) => {
    const q = req.query.q || "";
    const skip = req.query.skip || 0;
    const limit = req.query.limit || 20;

    try {
        const url =
            `https://scriptblox.com/api/script/search?q=${encodeURIComponent(q)}&skip=${skip}&limit=${limit}`;

        const response = await fetch(url);
        const data = await response.json();

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch ScriptBlox" });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
