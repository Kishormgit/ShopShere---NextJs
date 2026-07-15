import "./globals.css";
import Navigation from "./components/navbar/Navigation";
import Footer from "./components/footer/Footer";
import { CartProvider } from "./context/CartContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <CartProvider>

          <Navigation />

          <main>{children}</main>

          <Footer />

        </CartProvider>

      </body>
    </html>
  );
}