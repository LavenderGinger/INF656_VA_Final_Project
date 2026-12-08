import { getPetsCollection } from "../data/dataMongo.js";
import { ObjectId } from "mongodb";
import { validatePetData } from "../models/petModel.js";

export async function checkPetId(req, res, next) {
    try {
        const { id } = req.params;
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                status: "fail",
                message: "Invalid pet ID.",
            });
        }

        const pet = await getPetsCollection().findOne({
            _id: new ObjectId(id)
        });
        if (!pet) {
            return res.status(404).json({
                status: "fail",
                message: "Pet not found.",
            });
        }
        req.pet = pet;
        next();
    } catch (error) {
        next(error);
    }
}

export function validatePetBody(req, res, next) {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            status: "fail",
            message: "The request body must be a valid JSON object.",
            errors,
        });
    }

    const { data, errors } = validatePetData(req.body);
    if (errors.length > 0) {
        return res.status(400).json({
            status: "fail",
            message: "Validation errors.",
            errors,
        });
    }
    req.validatedData = data;
    next();
}

export async function getAllPets(req, res, next) {
    try {
        const pets = await getPetsCollection().find({}).toArray();
        res.status(200).json({
            status: "success",
            results: pets.length,
            data: { pets },
        });
    } catch (error) {
        next(error);
    }
}

export async function getPetById(req, res) {
    res.status(200).json({
        status: "success",
        data: { pet: req.pet },
    });
}

export async function createPet(req, res, next) {
    try {
        const newPet = { "breed": "", "gender": "", "age": "", notes: "", ...req.validatedData };
        const result = await getPetsCollection().insertOne(newPet);
        res.status(201).json({
            status: "success",
            data: { pet: { _id: result.insertedId, ...newPet } },
        });
    } catch (error) {
        next(error);
    }
}

export async function updatePet(req, res, next) {
    try {
        const pets = getPetsCollection();
        const result = await pets.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.validatedData }
        );
        if (result.matchedCount === 0) {
            return res.status(404).json({
                status: "fail",
                message: "Pet not found.",
            });
        }
        const updatedPet = await getPetsCollection().findOne({ _id: req.pet._id });
        res.status(200).json({
            status: "success",
            data: { pet: updatedPet },
        });
    } catch (error) {
        next(error);
    }
}

export async function deletePet(req, res, next) {
    try {
        const result = await getPetsCollection().deleteOne({ _id: req.pet._id });
        if (result.deletedCount === 0) {
            return res.status(404).json({
                status: "fail",
                message: "Pet not found.",
            });
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
}