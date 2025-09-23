export interface Empleado {
  id?: string;
  nombre: string;
  apaterno: string;
  amaterno: string;
  direccion: string;
  telefono: string;
  ciudad: string;
  estado: string;
  email: string;
  usuario: string;
  password: string;
  rol?: string;
  activo?: string;
  activeToken?: string | null;
}

export interface LoginPayload {
  usuario: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface DecodedToken {
  id: string;
  nombre: string;
  apaterno: string;
  amaterno: string;
  rol: string;
  exp: number;
  iat: number;
}
