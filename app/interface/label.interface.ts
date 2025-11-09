import { Document, ObjectId } from "mongoose";

export interface ILabel extends Document {
  name: string;
  color: string;
  userId: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}