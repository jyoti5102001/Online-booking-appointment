
import express from "express";

import {
    createNurseProfile,
    getNurseProfile,
    getAllNurses,
    getPendingNurses,
    updateNurseStatus,
    getNurseDetailById,
} from "../controllers/nurse.js";

import { authMiddleware } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/role.js";

const router = express.Router();

// Nurse APIs
router.post(
    "/profile",
    authMiddleware,
    authorizeRoles("nurse"),
    createNurseProfile
);

router.get(
    "/profile",
    authMiddleware,
    authorizeRoles("nurse"),
    getNurseProfile
);

// Admin APIs
router.get(
    "/listNurse",
    authMiddleware,
    authorizeRoles("admin"),
    getAllNurses
);

router.get(
    "/pendingNurseList",
    authMiddleware,
    authorizeRoles("admin"),
    getPendingNurses
);

router.put(
    "/updateNurseStatus/:nurseId",
    authMiddleware,
    authorizeRoles("admin"),
    updateNurseStatus
);

router.get(
    "/getNurseDetails/:nurseId",
    authMiddleware,
    authorizeRoles("admin"),
    getNurseDetailById
);

export default router;
