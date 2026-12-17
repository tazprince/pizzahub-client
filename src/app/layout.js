
import "./globals.css";
import AppShell from "@/components/shared/AppShell";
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
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
};

export default RootLayout;
