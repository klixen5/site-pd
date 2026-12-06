import type { RegisterData } from './auth.schemas.js'
import type { User } from '../users/users.types.js'
import { hashPassword } from './lib/password.js'
import * as usersService from '../users/users.service.js'


export async function register(data: RegisterData): Promise<User> {
  const { email, name, password } = data
  const passwordHash = await hashPassword(password)
  
  return usersService.create({ email, name, passwordHash })
}