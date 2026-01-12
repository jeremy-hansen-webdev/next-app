interface Props {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ sortOrder?: string }>;
}

export default async function UsersPage({ params, searchParams }: Props) {
  const { slug = [] } = await params;
  const { sortOrder } = await searchParams;

  // `/users`
  if (slug.length === 0) {
    return <h1>All users</h1>;
  }

  // `/users/123`
  if (slug.length === 1) {
    return (
      <h1>
        User ID: {slug[0]} Query String {sortOrder}
      </h1>
    );
  }

  // `/users/123/settings`
  return (
    <h1>
      Sub page: {slug.join('/')} Query String {sortOrder}
    </h1>
  );
}
