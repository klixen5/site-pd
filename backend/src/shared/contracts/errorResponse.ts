import type { ErrorCode } from '../errors/AppError.js'


export interface ErrorResponse {
  error: {
    code: ErrorCode | 'INTERNAL_ERROR'
    message: string
  }
}