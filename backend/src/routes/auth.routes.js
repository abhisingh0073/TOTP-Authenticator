import express from "express";
import { setUpAuthenticator, verifyAuthenticator } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/setup", setUpAuthenticator);

router.post("/verify", verifyAuthenticator);

export {router}

