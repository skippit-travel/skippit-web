import { useAuthenticated } from 'auth';

export default function useBookDisabled(meInfo) {
  const { isAuthenticated } = useAuthenticated();

  if (meInfo?.isOwner === false) {
    return false;
  }

  return !!isAuthenticated;
}