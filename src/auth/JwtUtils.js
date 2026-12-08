function decodeBase64Url(value) {
  const bytes = Uint8Array.from(atob(value.replace(/-/g, '+').replace(/_/g, '/')), char => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export const decodeJwt = jwt => jwt ? JSON.parse(decodeBase64Url(jwt.split('.')[1])) : null;
export const isExpired = exp => exp ? Date.now() > new Date(exp * 1000) : true;
