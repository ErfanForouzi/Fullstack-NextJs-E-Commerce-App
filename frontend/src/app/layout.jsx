import Providers from "@/providers/Providers";
import vazirFont from "@/constants/localFonts";
import "./globals.css"
import { Toaster } from "react-hot-toast";



import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


export const metadata = {
  title: {
    template: "%s | فروشگاه اپ",
    default: "فروشگاه اپ",
  },
  description: "وب اپلیکیشن مدیریت محصول ها",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className="dark-mod">
      <body  className={`${vazirFont.variable} font-sans  !bg-secondary-0`}>
        <Providers>
          <Toaster/>
          {children}
        </Providers>
      </body>
    </html>
  );
}
