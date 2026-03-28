
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

export const metadata: Metadata = {
  title: 'ArtCoop Connect - Collaborate & Create',
  description: 'A platform for artists to connect, collaborate, and form cooperatives.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background">
        <TooltipProvider>
          {/* AppHeader is now rendered by src/app/page.tsx as part of the new layout */}
          {children} {/* page.tsx will render the full layout */}
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
