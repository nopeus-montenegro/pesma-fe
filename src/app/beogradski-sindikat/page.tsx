import Link from 'next/link';

export default function ArtistPage() {
  return (
    <>
      <h1 className="text-2xl mb-8">Beogradski Sindikat</h1>

      <ul>
        <li>
          <Link href="/beogradski-sindikat/balada-disidenta">1. Balada Disidenta</Link>
        </li>
      </ul>
    </>
  );
}
