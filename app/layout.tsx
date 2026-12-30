import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEWOSIS | Technology, Marketing & Creative',
  description: 'Intelligent systems. Better business growth. NEWOSIS brings technology, marketing and creative solutions together for businesses in Mumbai and beyond.',
  keywords: ['NEWOSIS', 'technology', 'marketing', 'creative', 'Mumbai', 'business automation'],
  openGraph: { title: 'NEWOSIS — Intelligent systems. Better business growth.', description: 'Technology, marketing and creative solutions for businesses ready to evolve.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
