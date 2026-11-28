export interface TokenDTO {
  accessToken: string;
  refreshToken: string;
  username?: string;
}

export interface UserDTO {
  email: string;
  password: string;
  username: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}