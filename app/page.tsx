import AnimatedPortfolio from "@/components/AnimatedPortfolio";
import WelcomeHero from "@/components/WelcomeHero";
import LanguageProvider from "@/components/LanguageProvider";

export default function Home() {
  return (
    <LanguageProvider>
      <main>
        <WelcomeHero />
        <AnimatedPortfolio />
      </main>
    </LanguageProvider>
  );
}
