import { UserRole } from '../../users/enums/role.enum';

export interface UserPayload {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: UserRole;
}

export interface AuthResponseDto {
  accessToken: string;
  user: UserPayload;
}
