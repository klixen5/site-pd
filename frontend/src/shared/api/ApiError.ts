export class ApiError extends Error {
  readonly status: number
  constructor(status: number, message?: string) {
    super(message || 'Не удалось выполнить запрос')
    this.status = status
  }
}
