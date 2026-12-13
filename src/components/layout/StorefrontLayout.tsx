import Header from "./StoreHeader";
import Footer from "./Footer";
import AnnouncementBar from "./AnnouncementBar/AnnouncementBar";
import BackToTop from "../home/common/BackToTop/BackToTop";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <AnnouncementBar />
      <main>{children}</main>
      <BackToTop />
      <Footer />
    </>
  );
}
