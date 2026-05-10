import { useEffect, useState } from "react";

const TrustedBrands = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById("trusted-brands");
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  // Brand logos placeholder - you can replace these with actual brand logos
  const brands = [
    { name: "TechCorp", logo: "🏢" },
    { name: "InnovateCo", logo: "💡" },
    { name: "GlobalTech", logo: "🌐" },
    { name: "FutureBrand", logo: "🚀" },
    { name: "CreativeStudio", logo: "🎨" },
    { name: "DigitalHub", logo: "📱" },
    { name: "MarketLeader", logo: "📈" },
    { name: "BrandMax", logo: "⭐" },
  ];

  return (
    <section id="trusted-brands" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by{" "}
            <span className="text-primary">1000+ Brands</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We've helped brands of all sizes achieve their marketing goals 
            through innovative advertising solutions.
          </p>
        </div>

        {/* Brand Logos Carousel */}
        <div className="overflow-hidden">
          <div className={`flex space-x-12 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            {/* First Set */}
            <div className="flex space-x-12 animate-[slide_20s_linear_infinite]">
              {brands.map((brand, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-32 h-20 bg-white rounded-lg shadow-md flex items-center justify-center group hover:shadow-lg transition-shadow"
                >
                  <div className="text-center">
                    <div className="text-3xl mb-1">{brand.logo}</div>
                    <div className="text-xs text-gray-600 font-medium">{brand.name}</div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Duplicate Set for Seamless Loop */}
            <div className="flex space-x-12 animate-[slide_20s_linear_infinite]">
              {brands.map((brand, index) => (
                <div
                  key={`duplicate-${index}`}
                  className="flex-shrink-0 w-32 h-20 bg-white rounded-lg shadow-md flex items-center justify-center group hover:shadow-lg transition-shadow"
                >
                  <div className="text-center">
                    <div className="text-3xl mb-1">{brand.logo}</div>
                    <div className="text-xs text-gray-600 font-medium">{brand.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">2500+</div>
            <div className="text-gray-600 font-medium">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">9+</div>
            <div className="text-gray-600 font-medium">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">1000+</div>
            <div className="text-gray-600 font-medium">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">72+</div>
            <div className="text-gray-600 font-medium">Industry Awards</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBrands;