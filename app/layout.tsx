import "./globals.css";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/Cartcontext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}