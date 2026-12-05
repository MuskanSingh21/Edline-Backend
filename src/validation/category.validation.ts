import { boolean, object, string } from 'yup';

const categoryNameSchema = string()
  .trim()
  .min(1, 'Category name is required')
  .max(120, 'Category name must be 120 characters or fewer')
  .required('Category name is required');

const categorySlugSchema = string()
  .trim()
  .lowercase()
  .matches(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'Category slug must use lowercase letters, numbers, and hyphens',
  )
  .required('Category slug is required');

export const createCategoryBodySchema = object({
  category_name: categoryNameSchema,
  is_active: boolean().default(true),
  category_slug: categorySlugSchema,
}).noUnknown();

export const updateCategoryBodySchema = object({
  category_name: categoryNameSchema.optional(),
  is_active: boolean(),
  category_slug: categorySlugSchema.optional(),
})
  .noUnknown()
  .test('not-empty', 'At least one category field is required', (value) =>
    Object.values(value ?? {}).some((field) => field !== undefined),
  );

export const categoryIdParamsSchema = object({
  id: string()
    .matches(/^[0-9a-fA-F]{24}$/, 'Category ID must be a valid MongoDB ObjectId')
    .required('Category ID is required'),
}).noUnknown();
