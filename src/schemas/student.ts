import { Schema, model, models } from "mongoose";

export interface IStudent {
  name: string;
  email: string;
  course: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const StudentSchema = new Schema<IStudent>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    course: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const Student = models.Student || model<IStudent>("Student", StudentSchema);

export default Student;
