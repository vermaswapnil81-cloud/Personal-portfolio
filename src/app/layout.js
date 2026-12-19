import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";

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
  title: "Swapnil Verma — UI/UX Designer",
  description:
    "Selected product design, research and film work by Swapnil Verma, based in Dehradun.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={satoshi.className}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
