import { Submission } from "./submissionModel";
import mongoose from "mongoose";

export class SubmissionService {
  // הגשת תרגיל (תלמיד)
  async submitAssignment(
    assignmentId: string,
    studentId: string,
    githubLink: string,
    partnerId?: string
  ) {
    const newSubmission = new Submission({
      assignmentId: new mongoose.Types.ObjectId(assignmentId),
      studentId,
      githblinq: githubLink,
      partnerId: partnerId || undefined,
    });
    return await newSubmission.save();
  }

  // קבלת כל ההגשות (מורה)
  async getAllSubmissions() {
    return await Submission.find()
      .populate("assignmentId", "title description dueDate")
      .populate("studentId", "name email")
      .populate("partnerId", "name email");
  }

  // קבלת הגשות של תלמיד ספציפי
  async getStudentSubmissions(studentId: string) {
    return await Submission.find({
      $or: [{ studentId }, { partnerId: studentId }],
    })
      .populate("assignmentId", "title description dueDate")
      .populate("studentId", "name")
      .populate("partnerId", "name");
  }

  // מתן ציון ופידבק (מורה)
  async gradeSubmission(
    studentId: string,
    assignmentId: string,
    grade: number,
    feedback?: string
  ) {
    const submission = await Submission.findOne({
      studentId,
      assignmentId: new mongoose.Types.ObjectId(assignmentId),
    });

    if (!submission) {
      const error = new Error("Submission not found");
      (error as any).status = 404;
      throw error;
    }

    submission.grade = grade;
    if (feedback) submission.feedback = feedback;

    return await submission.save();
  }

  // חישוב ממוצע כיתתי לתרגיל ספציפי
  async getAssignmentAverage(assignmentId: string) {//
    const submissions = await Submission.find({//
      assignmentId: new mongoose.Types.ObjectId(assignmentId),//
      grade: { $ne: null },
    });

    if (submissions.length === 0) return 0;

    const sum = submissions.reduce((acc, sub) => acc + (sub.grade || 0), 0);
    return sum / submissions.length;
  }

  // חישוב ממוצעים לכל התרגילים (מורה)
  async getAllAverages() {
    const assignments = await Submission.aggregate([
      { $match: { grade: { $ne: null } } },
      {
        $group: {
          _id: "$assignmentId",
          average: { $avg: "$grade" },
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "assignments",
          localField: "_id",
          foreignField: "_id",
          as: "assignment",
        },
      },
      { $unwind: "$assignment" },
      {
        $project: {
          assignmentTitle: "$assignment.title",
          average: 1,
          count: 1,
        },
      },
    ]);

    return assignments;
  }
}

export const submissionService = new SubmissionService();