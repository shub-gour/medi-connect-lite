import express from "express";
import cors from "cors";
import { runAgents } from "./orchestrator.js";

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("MediConnect AI Agent Running 🚀");
});

app.post("/run-agents", async (req, res) => {
    try {
        const result = await runAgents(req.body);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Agent failed" });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});