'use client';

import { useRouter } from 'next/navigation';

const NewUserPage = () => {
  const router = useRouter();
  return (
    <div>
      <button onClick={() => router.push('/users?sortName=username')}>Create</button>
    </div>
  );
};

export default NewUserPage;
