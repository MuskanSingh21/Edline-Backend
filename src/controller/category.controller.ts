import { config } from '@/config/env.config';
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
} from '@/service/category.service';
import { CategoryFields } from '@/types/category.types';
import { Request, Response } from 'express';
import { AsyncHandler, HalSuccess, NotFoundError } from 'hal-response';
import { StatusCodes } from 'http-status-codes';

const response = new HalSuccess(
  config.NODE_ENV === 'development' ? { service: 'category.controller.ts' } : {},
);

export const createCategoryInstance = AsyncHandler(async (req: Request, res: Response) => {
  const result = await createCategory(req.body as CategoryFields);
  res.status(StatusCodes.CREATED).json(response.created(result, { message: 'Category created.' }));
});

export const getAllCategoryInstances = AsyncHandler(async (_req: Request, res: Response) => {
  const result = await getAllCategories();
  res.status(StatusCodes.OK).json(response.ok(result));
});

export const getCategoryInstanceById = AsyncHandler(async (req: Request, res: Response) => {
  const result = await getCategoryById(req.params['id'] as string);

  if (!result) {
    throw new NotFoundError('Category not found');
  }

  res.status(StatusCodes.OK).json(response.ok(result));
});

export const updateCategoryInstance = AsyncHandler(async (req: Request, res: Response) => {
  const result = await updateCategory(
    req.params['id'] as string,
    req.body as Partial<CategoryFields>,
  );

  if (!result) {
    throw new NotFoundError('Category not found');
  }

  res.status(StatusCodes.OK).json(response.ok(result));
});

export const deleteCategoryInstance = AsyncHandler(async (req: Request, res: Response) => {
  const result = await deleteCategory(req.params['id'] as string);

  if (!result) {
    throw new NotFoundError('Category not found');
  }

  res.status(StatusCodes.OK).json(response.ok(null, { message: 'Category deleted successfully.' }));
});
