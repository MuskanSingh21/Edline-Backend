import { CategoryFields } from '@/types/category.types';
import mongoose, { Schema } from 'mongoose';

const categorySchema = new Schema<CategoryFields>(
  {
    category_name: { type: String, required: true, trim: true },
    is_active: { type: Boolean, default: true },
    category_slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true },
);

export const CategoryModel: mongoose.Model<CategoryFields> = mongoose.model<CategoryFields>(
  'Category',
  categorySchema,
);
