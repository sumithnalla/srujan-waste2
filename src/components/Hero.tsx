import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 to-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Professional advertising team"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Side - Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-lg tracking-wide">
                We are your Brand Guardians
              </p>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Helping you to{" "}
                <span className="text-primary">Advertise</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-xl">
                Transform your brand with our comprehensive advertising solutions. 
                From digital campaigns to traditional media, we create impactful 
                marketing strategies that drive results.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="cta" size="xl" asChild>
                <Link to="/contact">
                  Start Your Campaign
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/services">Our Services</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">2500+</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">9+</div>
                <div className="text-sm text-gray-600">Years</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">1000+</div>
                <div className="text-sm text-gray-600">Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">72+</div>
                <div className="text-sm text-gray-600">Awards</div>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Element */}
          <div className="relative lg:h-[600px] animate-slide-up">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl"></div>
            <div className="relative z-10 p-8">
              {/* Floating Elements */}
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg animate-float">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-xl">AD</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Creative Campaigns</h3>
                      <p className="text-gray-600 text-sm">Engaging visual content</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg animate-float ml-8" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-xl">📊</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Data-Driven Results</h3>
                      <p className="text-gray-600 text-sm">ROI focused strategies</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg animate-float ml-4" style={{ animationDelay: '2s' }}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-xl">🎯</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Target Audience</h3>
                      <p className="text-gray-600 text-sm">Precise market reach</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;