const FIELDS = ["name", "petType","breed", "gender", "age", "notes"];

export function validatePetData(body) {
    const data = {};
    const errors = [];

    for (const field of FIELDS) {
        if (body[field] !== undefined) {
            data[field] = String(body[field]).trim();
        }
    }

    if (!data.name) errors.push("Your pet's name is required.");
    if (!data.petType) errors.push("Your pet's type is required.");

    return { data, errors };
}