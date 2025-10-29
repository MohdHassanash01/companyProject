import HeroSection from "@/components/HeroSection";

/**
 * Home Page Component
 * -------------------
 * This is the main entry point of the landing page.
 * It imports and renders the HeroSection component.
 * Tailwind CSS classes handle layout and spacing.
 */

export default function Home() {
  return (
    <>
      <main className="h-full w-full">
        {/* Page content container */}
        <div className="flex flex-col gap-20">
          {/* Hero Section (Top of the page) */}
          <HeroSection />
        </div>
      </main>
    </>
  );
}
