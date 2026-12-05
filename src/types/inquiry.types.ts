export interface InquiryFields {
  full_name?: string;
  email?: string;
  phone?: string;
  service_type?: string;
  project_details?: string;
  status?: string;
}

export interface InquiryListOptions {
  service_type?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}
