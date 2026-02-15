

class ErrorHandler extends Error {
  public statusCode: number = 500;
  constructor(message: string, statusCode: number) {
    super()
    this.message = message;
    this.statusCode = statusCode;

    Error.captureStackTrace(this, this.constructor)
  }
}

export default ErrorHandler