import { CategoryModel } from '@/model/category.model';
import { CategoryFields } from '@/types/category.types';
import type { HydratedDocument } from 'mongoose';
import { ConflictError } from 'hal-response';

type CategoryDocument = HydratedDocument<CategoryFields>;

const isDuplicateKeyError = (error: unknown): boolean =>
  typeof error === 'object' && error !== null && 'code' in error && error.code === 11000;

export const createCategory = async (data: CategoryFields): Promise<CategoryDocument> => {
  try {
    return await CategoryModel.create(data);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new ConflictError('A category with this slug already exists');
    }

    throw error;
  }
};

export const getAllCategories = async (): Promise<CategoryDocument[]> => {
  return CategoryModel.find().sort({ createdAt: -1 }).exec();
};

export const getCategoryById = async (id: string): Promise<CategoryDocument | null> => {
  return CategoryModel.findById(id).exec();
};

export const updateCategory = async (
  id: string,
  data: Partial<CategoryFields>,
): Promise<CategoryDocument | null> => {
  try {
    return await CategoryModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new ConflictError('A category with this slug already exists');
    }

    throw error;
  }
};

export const deleteCategory = async (id: string): Promise<CategoryDocument | null> => {
  return CategoryModel.findByIdAndDelete(id).exec();
};
