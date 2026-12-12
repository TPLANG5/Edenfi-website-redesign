import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import BrandStrip from "@/components/BrandStrip";
import Ecosystem from "@/components/Ecosystem";
import Swap from "@/components/Swap";
import CardSection from "@/components/CardSection";
import UseCases from "@/components/UseCases";
import Footer from "@/components/Footer";
import AppDialogProvider from "@/components/AppDialog";

export default function Home() {
  return (
    <AppDialogProvider>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <BrandStrip />
        <Ecosystem />
        <Swap />
        <CardSection />
        <UseCases />
      </main>
      <Footer />
    </AppDialogProvider>
  );
}
