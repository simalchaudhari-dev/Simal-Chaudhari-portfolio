import './globals.css';

export const metadata = {
  title: 'Simal Chaudhari – Senior Full Stack Developer | React, Next.js, Node.js, SaaS, AI & Chrome Extensions',
  description: 'Simal Chaudhari is a Senior Full Stack Developer with 9+ years and 50+ completed projects: SaaS platforms, React and Next.js apps, Node.js backends, payment gateways, SSO login, real-time sockets, AI API integrations, chatbots, messaging, Chrome Extensions and WordPress sites. Upwork Top Rated Plus, 100% Job Success.',
  authors: [{ name: 'Simal Chaudhari' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'profile',
    title: 'Simal Chaudhari – Senior Full Stack Developer',
    description: 'SaaS, React, Next.js, Node.js, payment gateways, SSO, real-time sockets, AI chatbots and Chrome Extensions. 50+ projects, 9+ years, Top Rated Plus on Upwork.'
  },
  twitter: { card: 'summary' }
};

export const viewport = { width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Simal Chaudhari',
  jobTitle: 'Senior Full Stack Developer',
  email: 'mailto:simalchaudhari20496@gmail.com',
  telephone: '+917567219894',
  knowsAbout: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'SaaS development', 'Chrome Extensions', 'OpenAI API', 'AI chatbots', 'Payment gateway integration', 'Stripe', 'PayPal', 'Single sign-on (SSO)', 'WebSockets', 'Socket.IO', 'Real-time messaging', 'WordPress', 'AWS'],
  sameAs: ['https://www.upwork.com/'],
  subjectOf: { '@type': 'VideoObject', name: 'Simal Chaudhari – video introduction', url: 'https://www.youtube.com/watch?v=nhr2d5YIcgA' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
