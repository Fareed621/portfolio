import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-8">
      <h1>Welcome to my App</h1>
      {/* This will navigate instantly without refreshing the page */}
      <Link href="/about" className="text-blue-500 hover:underline">
        Go to About Page
      </Link>
    </main>
  );
}
