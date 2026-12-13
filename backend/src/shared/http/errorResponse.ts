import type { ErrorCode } from '../application/AppError.js'

export interface ErrorResponse {
  error: {
    code: ErrorCode | 'INTERNAL_ERROR'
    message: string
    details?: ValidationIssue[]
  }
}

export interface ValidationIssue {
  path: (string | number)[]
  message: string
}
