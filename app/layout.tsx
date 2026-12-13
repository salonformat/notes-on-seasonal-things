import type { Metadata } from 'next';
import './cookbook.css';
import './journal.css';
export const metadata: Metadata = {
  title: 'Notes on Seasonal Things — Isabella Kohout',
  description: 'Ein illustriertes Küchenjournal von Isabella Kohout mit Zutatenregister und Rezeptkarten.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
