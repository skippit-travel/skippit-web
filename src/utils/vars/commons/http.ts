export enum HttpResponseCode {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  PAYMENT_REQUIRED = 402,
  NOT_FOUND = 404,
  NOT_ACCEPTABLE = 406,
  CONFLICT = 409,
  FAILED_DEPENDENCY = 424,
  TOO_MANY_REQUESTS = 429,
}

export const isMissing = (status?: number) => status === HttpResponseCode.NOT_FOUND || status === HttpResponseCode.BAD_REQUEST;
