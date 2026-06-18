import mongoose, { Schema, Document, Types, models, model } from "mongoose";

export interface IPayment extends Document {
  userId: Types.ObjectId;
  plan: "basic" | "standard" | "premium";
  cardName: string;
  cardLast4: string;
  expiry: string;
  amount: number;
  createdAt: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: String, enum: ["basic", "standard", "premium"], required: true },
    cardName: { type: String, required: true },
    cardLast4: { type: String, required: true, maxlength: 4 },
    expiry: { type: String, required: true },
    amount: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Payment = models.Payment || model<IPayment>("Payment", PaymentSchema);
