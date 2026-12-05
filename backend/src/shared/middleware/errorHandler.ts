import type { ErrorRequestHandler } from 'express'
import { AppError, type ErrorCode } from '../errors/AppError.js'
import type { ErrorResponse } from '../contracts/errorResponse.js'


const errorStatuses: Record<ErrorCode, number> = {
  VALIDATION_ERROR: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409
}

export const errorHandler: ErrorRequestHandler<Record<string, string>, ErrorResponse> = (
  err,
  req,
  res,
  next
) => {
  if (res.headersSent) {
    next(err)
    return
  }

  if (err instanceof AppError) {
    const status = errorStatuses[err.code]

    res.status(status).json({
      error: {
        code: err.code,
        message: err.message
      }
    })

    return
  }

  if (
    err instanceof SyntaxError &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid JSON body'
      }
    })

    return
  }
  
  console.error(err);

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error'
    }
  })
}