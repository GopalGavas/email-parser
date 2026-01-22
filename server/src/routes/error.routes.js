import Router from "express";
import {
  createEmail,
  getEmailById,
  getEmails,
} from "../controllers/email.controller.js";

const router = Router();

router.post("/", createEmail);
router.get("/", getEmails);
router.get("/:id", getEmailById);

export default router;
