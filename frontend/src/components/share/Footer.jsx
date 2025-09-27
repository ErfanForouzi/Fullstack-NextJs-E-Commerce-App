import BottomNavigation from "@/components/footer/BottomNavigation";
import Divider from "@/common/Divider";
import Info from "@/components/footer/Info";
import Backup from "@/components/footer/Backup";
import Services from "@/components/footer/Services";
import FooterBottomLogo from "@/components/footer/FooterBottomLogo";
import FooterBottomStyles from "@/components/footer/FooterBottomStyles";
import FooterCopyright from "@/components/footer/FooterCopyright";

export default function Footer() {
  return (
    <>
      <footer>
        <section className="w-full mt-6 border-t border-secondary-300 bg-secondary-0 hidden lg:flex flex-col">
          <Info />
          <Backup />

          <Services />
          <Divider />
          <FooterBottomLogo />
          <Divider />
          <FooterCopyright />

          <FooterBottomStyles />
        </section>
      </footer>
      <BottomNavigation />
    </>
  );
}
