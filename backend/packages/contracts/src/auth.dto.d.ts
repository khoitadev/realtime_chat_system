export interface RegisterDto {
    email: string;
    password: string;
}
export interface LoginDto {
    email: string;
    password: string;
}
export interface AuthTokensResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: string;
}
export interface JwtPayload {
    sub: string;
    email: string;
    iat?: number;
    exp?: number;
}
