import { symptomAgent } from "./agents/symptomAgent.js";
import { riskAgent } from "./agents/riskAgent.js";
import { doctorAgent } from "./agents/doctorAgent.js";
import { reportAgent } from "./agents/reportAgent.js";

export async function runAgents(input) {
    const symptom = await symptomAgent(input.symptoms);
    const risk = await riskAgent(input.userData);
    const doctor = await doctorAgent(symptom.disease);

    return reportAgent(symptom, risk, doctor);
}