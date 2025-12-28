import express, { Request, Response, NextFunction } from "express";
import { logger } from "../../Utils/Logger";
import authenticatUser from "../../Middlewares/authenticationMid";
import { assignmentService } from "../../Models_Service/Assignment/assignmentService";
import { submissionService } from "../../Models_Service/Submission/submissionService";

const router = express.Router();

// כל המסלולים דורשים authentication
router.use(authenticatUser);

// GET /student/assignments - צפייה בכל התרגילים הפתוחים
router.get("/assignments", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const openAssignments = await assignmentService.getOpenAssignments();
    logger.info(`Students watched the open submission exercises`);
    res.json(openAssignments);
  } catch (err) {
    next(err);
  }
});

// POST /student/submissions - הגשת תרגיל
router.post("/submissions", async (req: Request, res: Response, next: NextFunction) => {
  try {
    //
    const studentToken = (req as any).user._id; // מה-token
    const { assignmentId, githubLink, partnerId } = req.body;//

    if (!assignmentId || !githubLink) {//
      return res.status(400).json({ error: "Missing data to submit assignment" });
    }

    const submission = await submissionService.submitAssignment(
      assignmentId,
      studentToken,
      githubLink,
      partnerId
    );

    logger.info(`Student ${studentToken} submitted assignment ${assignmentId}`);
    res.status(201).json({
      message: "Assignment submitted successfully",
      submission,
    });
  } catch (err) {
    next(err);
  }
});

// GET /student/submissions/me - צפייה בהגשות שלי
router.get("/submissions/me", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const studentId = (req as any).user._id;
    const submissions = await submissionService.getStudentSubmissions(studentId);

    // אתגר: חישוב ממוצע כיתתי לכל הגשה
    const submissionsWithAvg = await Promise.all(
      submissions.map(async (sub: any) => {
        const avg = await submissionService.getAssignmentAverage(sub.assignmentId._id);
        return {
          ...sub.toObject(),
          classAverage: avg.toFixed(2),
        };
      })
    );

    logger.info(`Student ${studentId} viewed their grades`);
    res.json(submissionsWithAvg);
  } catch (err) {
    next(err);
  }
});

export default router;