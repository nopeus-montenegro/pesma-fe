import Link from 'next/link';

export default function ArtistPage() {
  return (
    <>
      <h1 className="text-2xl mb-8">Marčelo</h1>

      <ul>
        <li>
          <Link href="/marcelo/jbg">1. JBG</Link>
        </li>
      </ul>
    </>
  );
}
