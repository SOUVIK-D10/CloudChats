import { api } from './api';
import type { UserDTO, TokenDTO, LoginDTO } from '../dtos/auth.dto';

export const registerUser = (data: UserDTO) => api.post<TokenDTO>('/auth/register', data);

export const loginUser = (data: LoginDTO) => api.post<TokenDTO>('/auth/login', data);