import { InquiryModel } from '@/model/inquiry.model';
import { InquiryFields, InquiryListOptions } from '@/types/inquiry.types';
import type { HydratedDocument } from 'mongoose';

type InquiryDocument = HydratedDocument<InquiryFields>;

interface InquiryListResult {
  inquiries: InquiryDocument[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const createInquiry = async (data: InquiryFields): Promise<InquiryDocument> => {
  return await InquiryModel.create(data);
};

export const getAllInquiries = async (
  options: InquiryListOptions = {},
): Promise<InquiryListResult> => {
  const { service_type, status, search, page = 1, limit = 10 } = options;
  const escapedSearch = search?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const searchRegex = escapedSearch ? new RegExp(escapedSearch, 'i') : undefined;
  const filter = {
    ...(service_type ? { service_type } : {}),
    ...(status ? { status } : {}),
    ...(searchRegex
      ? {
          $or: [
            { full_name: searchRegex },
            { email: searchRegex },
            { phone: searchRegex },
            { service_type: searchRegex },
            { project_details: searchRegex },
          ],
        }
      : {}),
  };

  const skip = (page - 1) * limit;
  const [inquiries, total] = await Promise.all([
    InquiryModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec(),
    InquiryModel.countDocuments(filter).exec(),
  ]);

  return {
    inquiries,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getInquiryById = async (id: string): Promise<InquiryDocument | null> => {
  return await InquiryModel.findById(id).exec();
};

export const updateInquiry = async (
  id: string,
  data: Partial<InquiryFields>,
): Promise<InquiryDocument | null> => {
  return await InquiryModel.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).exec();
};

export const deleteInquiry = async (id: string): Promise<InquiryDocument | null> => {
  return await InquiryModel.findByIdAndDelete(id).exec();
};
