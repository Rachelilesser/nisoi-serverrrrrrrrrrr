import mongoose, { Schema } from "mongoose";
const assignmentSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    dueDate: { type: Date, required: true },
    createdAt: { type: Date, required: true, default: Date.now }

}, {
    _id: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
    }
}
)
assignmentSchema.virtual('isopen').get(function () {
    return this.dueDate > new Date();
});
export const assignment = mongoose.model('Assignment', assignmentSchema);
