// Throw one of these from a controller; errorMiddleware turns it into a JSON
// response. Express 5 forwards errors from async handlers automatically.
export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export const badRequest = (message, details) => new HttpError(400, message, details);
export const forbidden = (message = 'You are not allowed to do that') => new HttpError(403, message);
export const notFound = (what = 'Item') => new HttpError(404, `${what} not found`);
export const conflict = (message) => new HttpError(409, message);
