
import express from "express";
import nurseController from "../controllers/nurse.js";
import AvailabilityController  from "../controllers/nurseAvailability.js";


import { authMiddleware } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

// Nurse routes
router.post(
    "/profile",
    authMiddleware,
    authorizeRoles("nurse"),
    nurseController.createNurseProfile
);

router.get(
    "/profile",
    authMiddleware,
    authorizeRoles("nurse"),
    nurseController.getNurseProfile
);

// Admin routes
router.get(
    "/listNurse",
    authMiddleware,
    authorizeRoles("admin"),
    nurseController.getAllNurses
);

router.get(
    "/pendingNurses",
    authMiddleware,
    authorizeRoles("admin"),
    nurseController.getPendingNurses
);

router.put(
    "/updateStatus/:nurseId",
    authMiddleware,
    authorizeRoles("admin"),
    nurseController.updateNurseStatus
);

router.get(
    "/:nurseId",
    authMiddleware,
    authorizeRoles("admin"),
    nurseController.getNurseDetailById
);

router.post(
    "/createAvailability",
    authMiddleware,
    authorizeRoles("nurse"),
    AvailabilityController.createAvailability

);

router.put("/updateAvailability", authMiddleware,
    authorizeRoles("nurse"),
    AvailabilityController.updateAvailability

);

export default router;