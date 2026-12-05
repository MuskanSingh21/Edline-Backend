import {
  createInquiryInstance,
  deleteInquiryInstance,
  getAllInquiryInstances,
  getInquiryInstanceById,
  updateInquiryInstance,
} from '@/controller/inquiry.controller';
import {
  inquiryFieldsSchema,
  inquiryIdParamsSchema,
  inquiryListQuerySchema,
} from '@/validation/inquiry.validation';
import { Router } from 'express';
import { TooManyRequestsError, yupValidator } from 'hal-response';
import { rateLimit } from 'express-rate-limit';

const inquiryCreateRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new TooManyRequestsError('Too many inquiry requests. Please try again in 15 minutes.'));
  },
});

export const inquiryRoutes = (): Router => {
  const routes: Router = Router();

  routes
    .route('/create')
    .post(
      inquiryCreateRateLimit,
      yupValidator({ body: inquiryFieldsSchema }),
      createInquiryInstance,
    );
  routes
    .route('/list')
    .get(yupValidator({ query: inquiryListQuerySchema }), getAllInquiryInstances);
  routes
    .route('/details/:id')
    .get(yupValidator({ params: inquiryIdParamsSchema }), getInquiryInstanceById);
  routes
    .route('/update/:id')
    .patch(
      yupValidator({ params: inquiryIdParamsSchema, body: inquiryFieldsSchema }),
      updateInquiryInstance,
    );
  routes
    .route('/delete/:id')
    .delete(yupValidator({ params: inquiryIdParamsSchema }), deleteInquiryInstance);

  return routes;
};
