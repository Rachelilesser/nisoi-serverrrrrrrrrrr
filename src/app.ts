import Express from "express";
import { logRequest } from "./Middlewares/loggerMid";
import { errorHandler } from "./Middlewares/errorHendling";
import identificationRouter from "./Routers/Identification/identificationRouter";
import studentRouter from "./Routers/Student/studentRouter";
import teacherRouter from "./Routers/Teacher/teacherRouter";
import { myDB } from "./Utils/ConnectDB";
import cors from "cors";

const app = Express();
app.use(cors({
  origin: 'http://localhost:3001', // ה־React
  credentials: true
}));
// app.use(cors());
// Middleware גלובלי
app.use(Express.json()); // לקריאת JSON מה-body
app.use(logRequest); // לוג לכל בקשה

// חיבור ל-DB
myDB.getDB();

// Routes
app.use("/auth", identificationRouter);
app.use("/student", studentRouter);
app.use("/teacher", teacherRouter);

// Error handler - תמיד אחרון!
app.use(errorHandler);

export default app;