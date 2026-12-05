import { config } from '@/config/env.config';
import {
  createInquiry,
  deleteInquiry,
  getAllInquiries,
  getInquiryById,
  updateInquiry,
} from '@/service/Inquiry.service';
import { InquiryFields, InquiryListOptions } from '@/types/inquiry.types';
import { Request, Response } from 'express';
import { AsyncHandler, HalSuccess, NotFoundError } from 'hal-response';
import { StatusCodes } from 'http-status-codes';

const response = new HalSuccess(
  config.NODE_ENV === 'development' ? { service: 'inquiry.controller.ts' } : {},
);

export const createInquiryInstance = AsyncHandler(async (req: Request, res: Response) => {
  const data = req.body as InquiryFields;

  const result = await createInquiry(data);
  res
    .status(StatusCodes.CREATED)
    .json(response.created(result, { message: 'Inquiry saved. We will be in touch shortly.' }));
});

export const getAllInquiryInstances = AsyncHandler(async (req: Request, res: Response) => {
  const options = req.query as unknown as InquiryListOptions;
  const result = await getAllInquiries(options);
  res
    .status(StatusCodes.OK)
    .json(response.ok(result.inquiries, { meta: { pagination: result.pagination } }));
});

export const getInquiryInstanceById = AsyncHandler(async (req: Request, res: Response) => {
  const id = req.params['id'] as string;
  const result = await getInquiryById(id);

  if (!result) {
    throw new NotFoundError('Inquiry not found');
  }

  res.status(StatusCodes.OK).json(response.ok(result));
});

export const updateInquiryInstance = AsyncHandler(async (req: Request, res: Response) => {
  const id = req.params['id'] as string;
  const data = req.body as Partial<InquiryFields>;
  const result = await updateInquiry(id, data);

  if (!result) {
    throw new NotFoundError('Inquiry not found');
  }

  res.status(StatusCodes.OK).json(response.ok(result));
});

export const deleteInquiryInstance = AsyncHandler(async (req: Request, res: Response) => {
  const id = req.params['id'] as string;
  const result = await deleteInquiry(id);

  if (!result) {
    throw new NotFoundError('Inquiry not found');
  }

  res.status(StatusCodes.OK).json(response.ok(null, { message: 'Inquiry deleted successfully.' }));
});
