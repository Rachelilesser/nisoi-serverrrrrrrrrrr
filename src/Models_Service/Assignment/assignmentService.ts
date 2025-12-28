import { assignment } from "./assignmentModel";

export class AssignmentService {
  // יצירת תרגיל חדש (מורה)
  async createAssignment(title: string, description: string, dueDate: Date) {
    const newAssignment = new assignment({
      title,
      description,
      dueDate,
    });
    return await newAssignment.save();
  }

  // קבלת כל התרגילים הפתוחים (תלמיד)
  async getOpenAssignments() {
    const now = new Date();
    return await assignment.find({ dueDate: { $gt: now } });
  }

  // קבלת כל התרגילים (מורה)
  async getAllAssignments() {
    return await assignment.find();
  }

  // קבלת תרגיל לפי ID
  async getAssignmentById(assignmentId: string) {
    return await assignment.findById(assignmentId);
  }
}

export const assignmentService = new AssignmentService();