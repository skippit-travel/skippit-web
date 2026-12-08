type JwtPayload = { exp: number; authorities: string };

function decodeBase64Url(value: string) {
  const bytes = Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export const decodeJwt = (jwt: string): JwtPayload => JSON.parse(decodeBase64Url(jwt.split('.')[1]));
export const isExpired = (exp: number) => (exp ? Date.now() > exp * 1000 : true);
