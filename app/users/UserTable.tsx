import { sort } from 'fast-sort';
import Link from 'next/link';
import React from 'react';

interface User {
  id: number;
  username: string;
  name: string;
  email: string;
}

interface Props {
  sortName?: string;
}

const UserTable = async ({ sortName }: Props) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-cache',
  });
  let users: User[] = await res.json();

  if (sortName) {
    switch (sortName) {
      case 'username':
        users = sort(users).asc((u) => u.username);
        break;
      case 'name':
        users = sort(users).asc((u) => u.name);
        break;
      case 'email':
        users = sort(users).asc((u) => u.email);
        break;
    }
  }

  return (
    <div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>
              <Link href="/users?sortName=username">User Name</Link>
            </th>
            <th>
              <Link href="/users?sortName=name">Name</Link>
            </th>
            <th>
              <Link href="/users?sortName=email">Email</Link>
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <React.Fragment key={user.id}>
              <tr>
                <td>{user.username}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
