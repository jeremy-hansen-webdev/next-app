import { notFound } from 'next/navigation';

// app/user/[id]/page.tsx
interface Props {
  params: Promise<{ userId: string }>;
}

const UserDetailPage = async ({ params }: Props) => {
  const { userId } = await params;

  if (Number(userId) > 10) notFound();
  return (
    <div>
      <h1>User Id is {userId}.</h1>
    </div>
  );
};

export default UserDetailPage;
