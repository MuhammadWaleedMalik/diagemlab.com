import mongoose, { Schema, Document, models, model } from "mongoose";

export interface ISiteConfig extends Document {
  contactEmail: string;
  phone: string;
  address: string;
  instagramUrl?: string;
  facebookUrl?: string;
  whatsappNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SiteConfigSchema = new Schema<ISiteConfig>(
  {
    contactEmail: { type: String, required: true, default: "contact@diagemlab.com" },
    phone: { type: String, required: true, default: "+65 1234 5678" },
    address: { type: String, required: true, default: "10 Bayfront Ave, Marina Bay Sands, Singapore 018956" },
    instagramUrl: { type: String, default: "https://instagram.com/diagemlab" },
    facebookUrl: { type: String, default: "https://facebook.com/diagemlab" },
    whatsappNumber: { type: String, default: "+65 1234 5678" },
  },
  { timestamps: true }
);

export const SiteConfig = models.SiteConfig || model<ISiteConfig>("SiteConfig", SiteConfigSchema);
