import "./globals.css";

export const metadata = {
  title: "NFT Authenticity Checker",
  description: "Demo: Was eine Blockchain bei NFTs garantiert – und was nicht.",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: Browser-Erweiterungen (z. B. Dark-Mode-, Werbeblocker- oder
    // Wallet-Erweiterungen) setzen eigene Attribute auf <html>/<body>, bevor React lädt.
    // Das ist harmlos und soll in der Demo keine Fehlermeldung auslösen.
    <html lang="de" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
