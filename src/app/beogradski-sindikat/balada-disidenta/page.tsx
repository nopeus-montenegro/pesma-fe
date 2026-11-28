import Link from 'next/link';

export default function SongPage() {
  return (
    <>
      <h1 className="text-2xl mb-8">Balada Disidenta</h1>

      <Link href="https://open.spotify.com/track/1PjhXKV0OiE8NxbpmpqVi4?si=482e9c8069ff460f" target="_blanc">Spotify</Link>

      <Link href="https://www.musixmatch.com/lyrics/Beogradski-Sindikat/Balada-disidenta" target="_blanc">Text & Translation</Link>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate
        velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
        occaecat cupidatat non proident, sunt in culpa qui officia deserunt
        mollit anim id est laborum.
      </p>
    </>
  );
}
