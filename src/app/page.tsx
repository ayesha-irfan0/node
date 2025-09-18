import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <div className="relative w-full h-[75vh]">
        <Image
          src="/fashion-hero.jpg"
          alt="Fashion model showcase"
          fill
          className="object-cover"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-green/40" />

        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-green mb-4">
            Redefine Your <span className="text-green-400">Style</span>
          </h1>
          <p className="text-lg md:text-xl text-green-200 max-w-2xl leading-relaxed">
            Discover the latest fashion trends and elevate your wardrobe  
            with <span className="font-semibold">StyleHub</span>.
          </p>
        </div>
      </div>

      {/* Info Section */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-purple-600">
          Fashion That Speaks
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          Our curated collection brings you the latest in fashion,  
          from timeless classics to bold new looks. StyleHub is where  
          elegance meets everyday wear.
        </p>
      </section>
    </main>
  );
};

export default Home;
