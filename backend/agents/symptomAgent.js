import fetch from "node-fetch";

export async function symptomAgent(symptoms) {
    try {
        const res = await fetch("https://disease-prediction-api-r084.onrender.com/predict-disease", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ symptoms })
        });

        const data = await res.json();

        return {
            disease: data.predicted_disease || "Flu"
        };
    } catch {
        return { disease: "Flu" };
    }
}