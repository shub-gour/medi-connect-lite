import fetch from "node-fetch";

export async function riskAgent(userData) {
    try {
        const res = await fetch("https://schizophrenia-api.onrender.com/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const data = await res.json();

        return {
            risk_level: data.risk_level || "Medium"
        };
    } catch {
        return { risk_level: "Medium" };
    }
}