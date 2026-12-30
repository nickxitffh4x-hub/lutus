
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (req, res) => {
    res.json({
        name: "LUTUS NO COIN",
        version: "1.0.0",
        status: "online",
        gameIntegration: "pending"
    });
});

app.get("*path", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
    console.log("");
    console.log("================================");
    console.log("       LUTUS NO COIN");
    console.log("================================");
    console.log(`Site: http://localhost:${PORT}`);
    console.log("Servidor iniciado com sucesso!");
    console.log("================================");
});
