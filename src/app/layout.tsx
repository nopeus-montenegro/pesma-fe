import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'pesma',
  description: 'pesma',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en">
      <body className="py-36">
        <main className="flex flex-col w-3xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
