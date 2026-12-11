import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ToastProvider from "@/components/shared/ToastProvider";

export const metadata = {
  title: "PizzaHub | Fresh Pizza Delivered",
  description:
    "Discover delicious pizzas from local restaurants with PizzaHub.",
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#fffaf2]">
        <ToastProvider />

        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
};

export default RootLayout;