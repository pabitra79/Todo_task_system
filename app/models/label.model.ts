import { Schema, model } from "mongoose";
import { ILabel } from "../interface/label.interface";

const labelSchema = new Schema<ILabel>({
  name: { type: String, required: true },
  color: { type: String, default: '#6c757d' },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
  timestamps: true
});

export const Label = model<ILabel>('Label', labelSchema);