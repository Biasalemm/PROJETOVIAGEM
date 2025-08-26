import "./globals.css";
import {Header} from "../app/Componentes/header"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
     <Header/>
        {children}
       </body>
    </html>
  );
}
  