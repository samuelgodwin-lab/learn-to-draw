import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Learn to Draw',
  description: 'Learn to draw through illustrated step-by-step lessons.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
