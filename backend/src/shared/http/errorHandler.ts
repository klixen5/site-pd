import { DomainError } from '../domain/DomainError.js'
import { ZodError } from 'zod'
import type { ErrorRequestHandler } from 'express'
import { AppError, type ErrorCode } from '../application/AppError.js'
import type { ErrorResponse } from './errorResponse.js'

const errorStatuses: Record<ErrorCode, number> = {
  VALIDATION_ERROR: 400,
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
}

export const errorHandler: ErrorRequestHandler<Record<string, string>, ErrorResponse> = (
  err: unknown,
  req,
  res,
  next,
) => {
  if (res.headersSent) {
    next(err)
    return
  }

  if (err instanceof DomainError) err = new AppError('VALIDATION_ERROR', err.message)
  if (err && typeof err === 'object' && 'status' in err && err.status === 413) {
    res
      .status(413)
      .json({ error: { code: 'VALIDATION_ERROR', message: 'Слишком большой файл или запрос' } })
    return
  }
  if (err instanceof AppError) {
    const status = errorStatuses[err.code]

    res.status(status).json({
      error: {
        code: err.code,
        message: err.message,
      },
    })

    return
  }

  if (err instanceof SyntaxError && 'type' in err && err.type === 'entity.parse.failed') {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid JSON body',
      },
    })

    return
  }

  if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      path: issue.path.map((key) => (typeof key === 'symbol' ? String(key) : key)),
      message: issue.message,
    }))

    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid request data',
        details,
      },
    })

    return
  }

  console.error(err)

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
    },
  })
}
