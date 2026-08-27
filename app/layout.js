import { Poppins, Grandstander } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const grandstander = Grandstander({
  variable: "--grandstander",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Taurus Naturals",
  description: "Goodness, Naturally!",
};

import StoreProvider from "../store/StoreProvider";
import AuthModal from "../components/AuthModal";
import DataLoader from "../components/DataLoader";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${grandstander.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col font-poppins">
        <StoreProvider>
          <DataLoader />
          {children}
          <AuthModal />
          <ToastContainer position="bottom-right" autoClose={3000} />
        </StoreProvider>
      </body>
    </html>
  );
}
