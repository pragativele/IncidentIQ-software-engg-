/**
 * Custom error class for consistent error responses.
 */
class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;

    // Capture stack trace (V8)
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ErrorResponse;