import { InquiryFields } from '@/types/inquiry.types';
import mongoose, { Schema } from 'mongoose';

const inquirySchema = new Schema<InquiryFields>(
  {
    full_name: { type: String },
    email: { type: String },
    phone: { type: String },
    service_type: { type: String },
    project_details: { type: String },
    status: { type: String, default: 'pending' },
  },
  {
    timestamps: true,
  },
);

export const InquiryModel: mongoose.Model<InquiryFields> = mongoose.model<InquiryFields>(
  'Inquiry',
  inquirySchema,
);
