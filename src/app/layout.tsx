import './globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import BootstrapClient from '@/components/BootstrapClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

import { Montserrat, Open_Sans } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-opensans',
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
});

export const metadata = {
  title: 'Gurukul',
  description: 'Education is the most powerful weapon which you can use to change the world',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openSans.variable} ${montserrat.variable}`}>
      <head>
        {/* ✅ Add Font Awesome */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-p6U9bFlsY+RmOQF1lS8h2bsWzm5dY3SmXZqEEXGZ4GYeOQUn7wYfDUPk+nXC64eyKZKplr7nN8J+uj1yGqk5rQ=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="font-sans">
        <BootstrapClient />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
