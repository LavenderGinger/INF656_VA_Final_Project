import express from "express";
import { checkPetId, validatePetBody, getAllPets, getPetById, createPet, updatePet, deletePet } from "../controllers/petController.js";

const router = express.Router();

router.route("/").get(getAllPets).post(validatePetBody, createPet);

router
    .route("/:id")
    .get(checkPetId, getPetById)
    .put(checkPetId, validatePetBody, updatePet)
    .patch(checkPetId, validatePetBody, updatePet)
    .delete(checkPetId, deletePet);

export default router;