interface Props {
  params: Promise<{ userId: string; photoId: string }>;
}
const UserPhotos = async ({ params }: Props) => {
  const { userId, photoId } = await params;
  return (
    <div>
      <h1>User Id {userId}</h1>
      <h1>Photo Id {photoId}</h1>
    </div>
  );
};

export default UserPhotos;
