import express from "express";
import studentsRoutes from "./src/routes/studentRoute.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
import cors from "cors";
import {ensureDatabase, testConnection} from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";

import { protect } from "./src/middleware/authMiddleware.js";

const app = express();
const PORT = Number(process.env.PORT) || 8000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
//req.body is undefined unless we use express.json() middleware
app.use(cookieParser());
app.use(logger);

app.get("/",(req,res)=>{
    res.send("backend says hello")
});

app.get("/api/health",(req,res)=>{
    res.json({
        status:"OK",
        message:"Server is healthy"
    });
});
// app.use("/api/students",studentsRoutes);
app.use("/api/students", protect, studentsRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/about",(req,res)=>{
    res.json({
        project:"class",
        version:"v1.1.0"
    });
});
app.use(notFound);
app.use(errorHandler);
// app.listen((PORT),()=>{
//     console.log(`server started on ${PORT}`);
// });

async function start(){
    try{
        await initDb();
        app.listen(PORT,()=>{
            console.log(`server started on ${PORT}`);
        });
    } catch (error) {
        console.error("Error starting server:", error);
    }
}

start();
