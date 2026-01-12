import Link from 'next/link';

const NavBar = () => {
  return (
    <div className="flex bg-zinc-300 p-3">
      <Link href="/" className="mr-5">
        Next.js
      </Link>
      <Link href="/users?sortName=username">Users</Link>
    </div>
  );
};

export default NavBar;
