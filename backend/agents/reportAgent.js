export function reportAgent(symptom, risk, doctor) {
    return {
        patient_summary: `Patient likely has ${symptom.disease}`,
        mental_health_risk: risk.risk_level,
        recommended_doctor: doctor.name,
        department: doctor.department,
        next_step: "Consult doctor immediately"
    };
}