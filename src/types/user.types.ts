export interface UserFields {
  name: string;
  email: string;
  password: string;
}

export type RegisterInput = UserFields;
export type LoginInput = Pick<UserFields, 'email' | 'password'>;

export interface AuthResult {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}
