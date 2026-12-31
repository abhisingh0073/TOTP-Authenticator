import express from "express";
import { router } from "./routes/auth.routes.js";
import cors from "cors";

const app = express();
// app.use(cors());

app.use(cors({
    origin: "http://localhost:5173"
}));


app.use(express.json());

app.use("/api/authenticator", router);

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: "Internal server error",
    });
})

export {app};