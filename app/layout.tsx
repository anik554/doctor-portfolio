import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { LocaleProvider } from '@/components/locale-provider';
import { FloatingContact } from '@/components/floating-contact';
import en from '@/src/locales/en';
import '@fontsource/noto-sans-bengali/bengali-400.css';
import '@fontsource/noto-sans-bengali/bengali-500.css';
import '@fontsource/noto-sans-bengali/bengali-600.css';
import '@fontsource/noto-sans-bengali/bengali-700.css';
import '@fontsource/noto-sans-bengali/latin-400.css';
import '@fontsource/noto-sans-bengali/latin-500.css';
import '@fontsource/noto-sans-bengali/latin-600.css';
import '@fontsource/noto-sans-bengali/latin-700.css';
import './globals.css';

export const metadata: Metadata = {
  title: en.seo.title,
  description: en.seo.description,
  applicationName: en.doctor.name,
  openGraph: {
    title: en.seo.title,
    description: en.seo.openGraphDescription,
    type: 'website',
    locale: 'en_BD',
    siteName: en.doctor.name,
  },
  twitter: {
    card: 'summary',
    title: en.seo.title,
    description: en.seo.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <body suppressHydrationWarning>
      <LocaleProvider>{children}<FloatingContact /></LocaleProvider>
      {process.env.NODE_ENV === 'production' && <Analytics />}
    </body>
  </html>;
}
