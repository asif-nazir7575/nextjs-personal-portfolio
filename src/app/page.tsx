import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";

export default function HomePage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  );
}
