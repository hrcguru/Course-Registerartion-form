import { Router } from "express";
import { submitRegistration, listRegistrations } from "../controllers/registration.controller.js";
import { uploadRegistrationFiles } from "../middleware/upload.js";


const router = Router();


// HTML form-compatible endpoint
router.post("/submit-registration", uploadRegistrationFiles, submitRegistration);


// Simple GET to verify/save results
router.get("/registrations", listRegistrations);


export default router;