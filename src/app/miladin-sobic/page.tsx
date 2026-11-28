import Link from 'next/link';

export default function ArtistPage() {
  return (
    <>
      <h1 className="text-2xl mb-8">Miladin Šobić</h1>

      <ul>
        <li>
          <Link href="/miladin-sobic/dzemper-za-vinograd">1. Džemper za vinograd</Link>
        </li>
      </ul>
    </>
  );
}
