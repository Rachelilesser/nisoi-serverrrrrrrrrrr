
import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
    assignmentId: { type: mongoose.Types.ObjectId, ref: 'Assignment', required: true },
    studentId: { type: String, ref: 'User', required: true },
    githblinq: { type: String, required: true },
    partnerId: { type: String, ref: 'User', required: false },
    grade: { type: Number },
    feedback: { type: String },
}, {
    _id: false,
    toJSON: {
        virtuals: true,
        versionKey: false,
    }
}
)
submissionSchema.virtual('isGraded').get(function () {
    return this.grade != null;
});
export const Submission = mongoose.model('Submission', submissionSchema);
