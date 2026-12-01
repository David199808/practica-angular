import { HttpInterceptorFn } from '@angular/common/http';

export const registroInterceptor: HttpInterceptorFn = (req, next) => {
  console.log(req.url);
  return next(req);
};
