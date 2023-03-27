import { useRouter } from 'next/router';

export const metadata = {
  title: 'Next.js'
};

export default function Page() {
  const router = useRouter();
  const { id } = router.query;
  return (
    <div>
      <h1>This is the boat page!!</h1>
      <span>Boat id: {id}</span>
    </div>
  );
}