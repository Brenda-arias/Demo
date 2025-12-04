export const metadata = {
  title: 'Demo App',
  description: 'Next.js 16 Demo Application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
