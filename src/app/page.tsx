import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";
import { GameSection } from "@/components/GameSection";
import { HeroSection } from "@/components/HeroSection";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { creatorProfile, featuredGames } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#07070b] text-white">
      <ScrollProgressBar />
      <HeroSection creator={creatorProfile} games={featuredGames} />

      {featuredGames.map((game, index) => (
        <GameSection
          key={game.id}
          game={game}
          reverseLayout={index % 2 === 1}
        />
      ))}

      <AboutSection creator={creatorProfile} />
      <ContactFooter creator={creatorProfile} />
    </main>
  );
}
