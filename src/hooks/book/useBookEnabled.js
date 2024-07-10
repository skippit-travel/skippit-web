import { useAuthenticated } from 'auth';

export default function useBookEnabled(hasOffer, meInfo) {
  const { isAuthenticated } = useAuthenticated();

  if (meInfo?.isOwner) {
    return true;
  }
  if (hasOffer) {
    return !!isAuthenticated
  }

  return false;
}