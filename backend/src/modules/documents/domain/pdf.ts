import { DomainError } from '../../../shared/domain/DomainError.js'

export function validatePdf(bytes: Uint8Array) {
  if (
    !(bytes instanceof Uint8Array) ||
    String.fromCharCode(...bytes.slice(0, 5)) !== '%PDF-'
  )
    throw new DomainError('Выберите PDF-файл')
}
