import { object, string } from 'yup';

const emailSchema = string()
  .trim()
  .lowercase()
  .email('Email must be a valid email address')
  .required('Email is required field');

const passwordSchema = string()
  .min(8, 'Password must be at least 8 characters')
  .test(
    'bcrypt-byte-limit',
    'Password must not exceed 72 bytes',
    (value) => !value || Buffer.byteLength(value, 'utf8') <= 72,
  )
  .required('Password is required field');

export const registerBodySchema = object({
  name: string()
    .trim()
    .min(1, 'Name is required field')
    .max(100, 'Name must be 100 characters or fewer')
    .required('Name is required field'),
  email: emailSchema,
  password: passwordSchema,
}).noUnknown();

export const loginBodySchema = object({
  email: emailSchema,
  password: string().required('Password is required field'),
}).noUnknown();
