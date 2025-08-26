<<<<<<< HEAD
import { Geist, Geist_Mono, Raleway } from "next/font/google";
=======
import { Raleway } from "next/font/google";
>>>>>>> 35a84ddf958dc77eb401656c0e8cb39f215ba94c
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthProvider from "@/components/AuthProvider";

<<<<<<< HEAD


const raleway = Raleway({
  subsets:["latin"],
  weight:["100", "200", "300", "400", "500", "600", "700", "800", "900"],
})
=======
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
>>>>>>> 35a84ddf958dc77eb401656c0e8cb39f215ba94c

export const metadata = {
  title: "InkPress | A Book Review Platform",
  description: "User-friendly digital hub where we share book reviews",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
<<<<<<< HEAD
      <body
        className={`${raleway.className} antialiased`}
      >
        <AuthProvider>
          <Navbar/>
        {children}
        <Footer/>
        </AuthProvider>
        
=======
      <body className={`${raleway.className}  antialiased`}>
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
>>>>>>> 35a84ddf958dc77eb401656c0e8cb39f215ba94c
      </body>
    </html>
  );
}
