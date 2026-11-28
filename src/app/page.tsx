import Link from 'next/link';

export default function Home() {
  return (
    <>
      <h1 className="text-2xl mb-8">artists</h1>

      <ul className="flex flex-col gap-4">
        <li>
          <Link href="/beogradski-sindikat">1. Beogradski Sindikat</Link>
        </li>

        <li>
          <Link href="/marcelo">2. Marčelo</Link>
        </li>

        <li>
          <Link href="/miladin-sobic">3. Miladin Šobić</Link>
        </li>
      </ul>
    </>
  );
}
