export async function doctorAgent(disease) {
    return {
        name: "Dr. Sharma",
        department: disease || "General Medicine"
    };
}