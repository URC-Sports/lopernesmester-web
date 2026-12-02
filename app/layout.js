import './globals.css';

export const metadata = {
  metadataBase: new URL('https://lopernesmester.no'),
  title: { default: 'Løpernes Mester', template: '%s · Løpernes Mester' },
  description: 'Fem løpsdisipliner i ett løp. Hvem er den mest komplette løperen?',
};

export default function RootLayout({ children }) {
  return (
    <html lang="nb">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header className="top"><a href="/" className="brand"><span>Ultimate Running Championship</span>Løpernes Mester</a><a href="https://urcsports.no" className="toplink">urcsports.no</a></header>
        <main>{children}</main>
        <footer className="foot">URC · Ultimate Running Championship · <a href="mailto:urcsports@gmail.com">urcsports@gmail.com</a></footer>
      </body>
    </html>
  );
}
