import express from "express";
import patientController from "../controllers/patient.js";

import { authMiddleware } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

router.post(
    "/profile",
    authMiddleware,
    authorizeRoles("patient"),
    patientController.createPatientProfile
);

// Get logged-in patient profile
router.get(
    "/profile",
    authMiddleware,
    authorizeRoles("patient"),
    patientController.getPatientProfile
);

router.put(
    "/profile",
    authMiddleware,
    authorizeRoles("patient"),
    patientController.updatePatientProfile
);

export default router;