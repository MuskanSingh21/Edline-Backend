import { number, object, string } from 'yup';

export const inquiryFieldsSchema = object({
  full_name: string()
    .trim()
    .max(120, 'Full Name must be 120 characters or fewer')
    .required('Full Name is required field'),
  email: string()
    .trim()
    .lowercase()
    .email('Email must be a valid email address')
    .max(254, 'Email must be 254 characters or fewer')
    .required('Email is required field'),
  phone: string()
    .trim()
    .max(32, 'Phone must be 32 characters or fewer')
    .required('Phone is required field'),
  service_type: string().trim().max(100, 'Service Type must be 100 characters or fewer'),
  project_details: string()
    .trim()
    .max(5000, 'Project Details must be 5000 characters or fewer')
    .required('Project Details is required field'),
  status: string().trim().max(32, 'Status must be 32 characters or fewer'),
}).noUnknown();

export const inquiryIdParamsSchema = object({
  id: string()
    .matches(/^[0-9a-fA-F]{24}$/, 'Inquiry ID must be a valid MongoDB ObjectId')
    .required('Inquiry ID is required'),
}).noUnknown();

export const inquiryListQuerySchema = object({
  service_type: string()
    .trim()
    .max(100, 'Service Type must be 100 characters or fewer')
    .transform((value) => (value === '' ? undefined : value)),
  status: string()
    .trim()
    .max(32, 'Status must be 32 characters or fewer')
    .transform((value) => (value === '' ? undefined : value)),
  search: string()
    .trim()
    .max(120, 'Search must be 120 characters or fewer')
    .transform((value) => (value === '' ? undefined : value)),
  page: number()
    .integer('Page must be a whole number')
    .min(1, 'Page must be at least 1')
    .default(1),
  limit: number()
    .integer('Limit must be a whole number')
    .min(1, 'Limit must be at least 1')
    .max(100, 'Limit must not exceed 100')
    .default(10),
}).noUnknown();
