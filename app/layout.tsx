import '../styles/globals.css';
import { Inter } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Script from 'next/script';
import { LINKEDIN_URL } from '../lib/constants';

// Google Analytics 4: property "skynexdigital.com" in the "Skynex Digital"
// account. Public by design (it ships in every page), so it lives in code.
const GA_MEASUREMENT_ID = 'G-BDC160S4W4';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/images/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/images/apple-icon-180.png',
  },
  title: {
    template: '%s | SKYNEX DIGITAL',
    default: 'SKYNEX DIGITAL — AI Tools & Automation for Business Growth',
  },
  description: 'Skynex Digital is a growth consultancy in Vancouver, BC. We help companies get found in AI search, automate their marketing, and put their data to use.',
  keywords: 'AI search visibility, GEO, generative engine optimization, brand visibility, AI SEO, data-driven growth, ChatGPT visibility',
  metadataBase: new URL('https://skynexdigital.com'),
  openGraph: {
    title: 'SKYNEX DIGITAL — AI Tools & Automation for Business Growth',
    description: 'We build the AI tools and automations that help businesses grow. A growth consultancy in Vancouver, BC.',
    url: './',
    siteName: 'SKYNEX DIGITAL',
    locale: 'en-US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SKYNEX DIGITAL — AI Tools & Automation for Business Growth',
    description: 'We build the AI tools and automations that help businesses grow.',
  },
  alternates: {
    // Relative, so each page points to its own URL instead of the homepage
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// JSON-LD structured data for GEO/SEO
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SKYNEX DIGITAL',
  url: 'https://skynexdigital.com',
  logo: 'https://skynexdigital.com/images/SKYNEX_500_BLUE.png',
  description: 'Growth consultancy in Vancouver, BC that builds AI tools and automations for businesses: AI search visibility, ad automation, outreach, and data workflows.',
  email: 'hello@skynexdigital.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Vancouver',
    addressRegion: 'BC',
    addressCountry: 'CA',
  },
  founder: {
    '@type': 'Person',
    name: 'Hao Li',
    url: 'https://haoli.ai',
  },
  sameAs: [LINKEDIN_URL],
  knowsAbout: [
    'Generative Engine Optimization',
    'AI Search Visibility',
    'Search Engine Optimization',
    'Brand Reputation Monitoring',
    'Growth Automation',
    'Data Analytics',
    'Business Development Automation',
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Growth consulting',
  provider: {
    '@type': 'Organization',
    name: 'SKYNEX DIGITAL',
  },
  description: 'AI search visibility, ad automation, outreach, and data and workflow automation for businesses.',
  areaServed: 'Worldwide',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Growth Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Search & Brand Visibility',
          description: 'Monitor brand presence across ChatGPT, Perplexity, Gemini. Detect unwanted associations. GEO & SEO optimization.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Growth & Ad Automation',
          description: 'AI-generated video content, automated ad placement at scale, and conversion tracking.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Outreach & Business Development',
          description: 'AI-powered prospect identification, personalized outreach automation, and pipeline management.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Data & Workflow Optimization',
          description: 'Automated data pipelines, dashboards, and workflow automation that drive decisions.',
        },
      },
    ],
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'SKYNEX DIGITAL',
  url: 'https://skynexdigital.com',
  description: 'AI Tools & Automation for Business Growth',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="flex flex-col min-h-screen font-sans">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        {/* Loaded after the page is interactive so it never delays the first paint */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
        </Script>
      </body>
    </html>
  );
}
