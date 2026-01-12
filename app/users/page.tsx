import React, { Suspense } from 'react';
import UserTable from './UserTable';
import Link from 'next/link';

interface SortProps {
  searchParams: Promise<{ sortName?: string }>;
}

const UsersPage = async ({ searchParams }: SortProps) => {
  const { sortName } = await searchParams;
  return (
    <>
      <h1>Users</h1>
      <Link className="btn" href="/users/new">
        New User
      </Link>
      <Suspense fallback={<p>Loading...</p>}>
        <UserTable sortName={sortName} />
      </Suspense>
    </>
  );
};

export default UsersPage;
