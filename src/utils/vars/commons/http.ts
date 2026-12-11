export enum HttpResponseCode {
  OK = 200,
  CREATED = 201,
  BAD_REQUEST = 400,
  PAYMENT_REQUIRED = 402,
  NOT_FOUND = 404,
  NOT_ACCEPTABLE = 406,
  CONFLICT = 409,
}

export const isMissing = (status?: number) => status === HttpResponseCode.NOT_FOUND || status === HttpResponseCode.BAD_REQUEST;
