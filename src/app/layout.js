import localFont from "next/font/local";
import "./globals.css";
import AskDonna from "../components/AskDonna";
import SmoothScroll from "../components/SmoothScroll";
import "lenis/dist/lenis.css";

const satoshi = localFont({
  src: [
    {
      path: "./Fonts/Satoshi-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Fonts/Satoshi-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Fonts/Satoshi-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata = {
  title: "Swapnil Portfolio",
  description: "Portfolio Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={satoshi.className}>
        <SmoothScroll>{children}</SmoothScroll>
        <AskDonna />
      </body>
    </html>
  );
}