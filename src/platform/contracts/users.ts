export interface PublicUserDto {
  id: string
  email: string
  name: string
  createdAt: Date | string | null
  updatedAt?: Date | string | null
}

export interface AuthSessionUser {
  id: string
  email: string
  name: string
}
