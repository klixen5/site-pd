export class ApiError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`HTTP error ${status}`)
    this.name = 'ApiError'
    this.status = status
  }
}