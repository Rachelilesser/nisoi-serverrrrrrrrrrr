import express, { Request, Response, NextFunction } from "express";
import {logger} from '../../Utils/Logger';
import authenticatUser from "../../Middlewares/authenticationMid";
import { authorizeUser } from "../../Middlewares/authorizationMid";
import { assignmentService } from "../../Models_Service/Assignment/assignmentService";
import { submissionService } from "../../Models_Service/Submission/submissionService";

const router = express.Router();

// כל המסלולים דורשים authentication + authorization (Teacher בלבד)
router.use(authenticatUser);
router.use(authorizeUser("Teacher"));

// POST /teacher/assignments - יצירת תרגיל חדש
router.post("/assignments", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, description, dueDate } = req.body;

    if (!title || !description || !dueDate) {
      return res.status(400).json({ error: "Missing required fields" });
      logger.error("Missing required fields for creating assignment");
    }

    const newAssignment = await assignmentService.createAssignment(
      title,
      description,
      new Date(dueDate)
    );

    logger.info(`Teacher created new assignment: ${newAssignment._id}`);
    res.status(201).json({
      message: "Assignment created successfully",
      assignment: newAssignment,
    });
  } catch (err) {
    next(err);
  }
});

// GET /teacher/submissions - צפייה בכל ההגשות
router.get("/submissions", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const submissions = await submissionService.getAllSubmissions();
    logger.info(`Teacher viewed all submissions`);
    res.json(submissions);
  } catch (err) {
    next(err);
  }
});

// PUT /teacher/submissions/:studentId/:assignmentId - מתן ציון ופידבק
router.put(
  "/submissions/:studentId/:assignmentId",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { studentId, assignmentId } = req.params;
      const { grade, feedback } = req.body;

      if (grade === undefined) {
        return res.status(400).json({ error: "Grade is required" });
      }

      if (grade < 0 || grade > 100) {
        return res.status(400).json({ error: "Grade must be between 0-100" });
      }

      const updatedSubmission = await submissionService.gradeSubmission(
        studentId,
        assignmentId,
        grade,
        feedback
      );

      logger.info(`Teacher graded submission for student ${studentId}`);
      res.json({
        message: "Grade submitted successfully",
        submission: updatedSubmission,
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /teacher/stats/averages - צפייה בכל הממוצעים
router.get("/stats/averages", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const averages = await submissionService.getAllAverages();
    logger.info(`Teacher viewed class averages`);
    res.json(averages);
  } catch (err) {
    next(err);
  }
});

export default router;