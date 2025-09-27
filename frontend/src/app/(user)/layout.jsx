import Header from "@/components/share/Header";
import "../globals.css";
import Footer from "@/components/share/Footer";

export default function UserLayout({ children }) {
  return (
        <>
        <Header/>
        {children}
        <Footer/>
        </>
  );
}
