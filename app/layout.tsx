
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DAYIPTV – Stream Live TV, Sports & Movies in HD',
  description: 'Your #1 Choice for Premium IPTV Services. Watch all your favorite series, interesting movies and channels in high quality.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="relative min-h-screen">
        <div 
          className="fixed inset-0 z-0"
          style={{
            backgroundImage: 'url(/img/pngtree-families.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        ></div>
        <div className="fixed inset-0 bg-black/5 z-[1]"></div>
        <div className="relative z-[2]">
          {children}
        </div>
      </body>
    </html>
  )
}

