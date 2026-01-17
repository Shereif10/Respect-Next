import "./globals.css";
import Navbar from "../components/Navbar/Navbar";
import BootstrapClient from "../components/BootstrapClient/BootstrapClient";

export const metadata = {
  title: "Respect",
  description: "Marketing that makes impact",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <Navbar />
        <div>{children}</div>
        {/* Bootstrap JS */}
        <script src="/bootstrap.bundle.min.js" defer></script>
      </body>
    </html>
  );
}

