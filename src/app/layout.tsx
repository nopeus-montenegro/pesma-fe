import type { Metadata } from 'next';
import './globals.css';
import ThemeToggle from './theme-toggle';

export const metadata: Metadata = {
  title: 'pesma',
  description: 'pesma',
};

// Inline script to apply saved theme before paint (prevents FOUC)
const themeScript = `
(function(){
  var t = localStorage.getItem('theme');
  if (t) document.documentElement.setAttribute('data-theme', t);
})()
`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className="py-36">
        <main className="flex flex-col gap-4 max-w-3xl px-4 mx-auto">{children}</main>

        <ThemeToggle />
      </body>
    </html>
  );
}
