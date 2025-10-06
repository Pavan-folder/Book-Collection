import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  data: T;
  total: number;
  limit: number;
  offset: number;
}

@Injectable()
export class PaginationInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
    const request = context.switchToHttp().getRequest();
    const { limit = 20, offset = 0 } = request.query;

    return next.handle().pipe(
      map(({ products, total }) => ({
        data: products,
        total,
        limit: +limit,
        offset: +offset,
      })),
    );
  }
}
