import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Clients = () => {
  const clientCategories = [
    {
      title: "Technology",
      clients: [
        { name: "TechCorp", logo: "🖥️", description: "Leading software solutions provider" },
        { name: "DataFlow", logo: "📊", description: "Big data analytics platform" },
        { name: "CloudTech", logo: "☁️", description: "Cloud infrastructure services" },
        { name: "AI Solutions", logo: "🤖", description: "Artificial intelligence products" }
      ]
    },
    {
      title: "E-commerce & Retail",
      clients: [
        { name: "ShopMax", logo: "🛒", description: "Online marketplace leader" },
        { name: "FashionHub", logo: "👗", description: "Fashion retail chain" },
        { name: "ElectroStore", logo: "📱", description: "Electronics retailer" },
        { name: "BookWorld", logo: "📚", description: "Online bookstore" }
      ]
    },
    {
      title: "Healthcare & Wellness",
      clients: [
        { name: "HealthPlus", logo: "🏥", description: "Healthcare services provider" },
        { name: "WellnessCare", logo: "💊", description: "Wellness and nutrition" },
        { name: "FitLife", logo: "💪", description: "Fitness and lifestyle brand" },
        { name: "MedTech", logo: "🔬", description: "Medical technology solutions" }
      ]
    },
    {
      title: "Food & Beverage",
      clients: [
        { name: "TasteBuds", logo: "🍽️", description: "Restaurant chain" },
        { name: "FreshMart", logo: "🥗", description: "Organic food retailer" },
        { name: "CafeConnect", logo: "☕", description: "Coffee shop franchise" },
        { name: "QuickBite", logo: "🍕", description: "Food delivery platform" }
      ]
    },
    {
      title: "Financial Services",
      clients: [
        { name: "SecureBank", logo: "🏦", description: "Digital banking solutions" },
        { name: "InvestSmart", logo: "📈", description: "Investment platform" },
        { name: "PayEasy", logo: "💳", description: "Payment gateway services" },
        { name: "InsureAll", logo: "🛡️", description: "Insurance provider" }
      ]
    },
    {
      title: "Education & Training",
      clients: [
        { name: "EduTech", logo: "🎓", description: "Online learning platform" },
        { name: "SkillBuilder", logo: "📖", description: "Professional training" },
        { name: "KidsLearn", logo: "🧸", description: "Children's education" },
        { name: "CourseMax", logo: "🎯", description: "Course marketplace" }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Our <span className="text-primary">Clients</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                We're proud to work with industry leaders, innovative startups, and ambitious brands 
                across various sectors. Here are some of the amazing companies we've partnered with.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="cta" size="lg">
                  Become a Client
                </Button>
                <Button variant="outline" size="lg">
                  View Case Studies
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Client Categories */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="space-y-16">
              {clientCategories.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                    {category.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {category.clients.map((client, clientIndex) => (
                      <div key={clientIndex} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
                        <div className="text-4xl mb-4">{client.logo}</div>
                        <h3 className="text-xl font-semibold mb-2 text-gray-900">{client.name}</h3>
                        <p className="text-gray-600 text-sm">{client.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Stats */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Client Success by Numbers
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our partnerships have delivered exceptional results across all industries
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-5xl font-bold text-primary mb-2">1000+</div>
                <div className="text-gray-600">Happy Clients</div>
                <div className="text-sm text-gray-500 mt-1">Across 50+ Industries</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-5xl font-bold text-primary mb-2">95%</div>
                <div className="text-gray-600">Client Retention</div>
                <div className="text-sm text-gray-500 mt-1">Long-term Partnerships</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-5xl font-bold text-primary mb-2">250%</div>
                <div className="text-gray-600">Average ROI</div>
                <div className="text-sm text-gray-500 mt-1">Client Campaign Results</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-5xl font-bold text-primary mb-2">72+</div>
                <div className="text-gray-600">Industry Awards</div>
                <div className="text-sm text-gray-500 mt-1">Won with Our Clients</div>
              </div>
            </div>
          </div>
        </section>

        {/* Client Testimonials Preview */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Don't just take our word for it - hear from the brands we've helped grow
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-lg p-8">
                <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 mb-6 italic">
                  "Srujan Creations transformed our brand presence completely. 
                  Their strategic approach and creative execution exceeded our expectations."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xl">👨‍💼</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Rajesh Gupta</div>
                    <div className="text-sm text-gray-600">CEO, TechCorp</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 mb-6 italic">
                  "Outstanding results! Our online sales increased by 300% within 
                  just 6 months of working with them."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xl">👩‍💼</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Priya Sharma</div>
                    <div className="text-sm text-gray-600">Marketing Director, ShopMax</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-8">
                <div className="text-4xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-600 mb-6 italic">
                  "Professional, creative, and results-driven. They truly understand 
                  our brand and deliver campaigns that resonate with our audience."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-xl">👨‍💼</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Amit Kumar</div>
                    <div className="text-sm text-gray-600">Founder, HealthPlus</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                View All Testimonials
              </Button>
            </div>
          </div>
        </section>

        {/* Partnership Benefits */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Why Brands Choose Us
              </h2>
              <p className="text-xl max-w-2xl mx-auto">
                We don't just create campaigns - we build lasting partnerships that drive sustainable growth
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Strategic Approach</h3>
                <p className="text-gray-100">
                  Data-driven strategies tailored to your specific business goals and market position.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
                <p className="text-gray-100">
                  Track record of delivering measurable results and exceeding client expectations.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Partnership Focus</h3>
                <p className="text-gray-100">
                  We become an extension of your team, invested in your long-term success.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button variant="secondary" size="lg">
                Become Our Next Success Story
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Clients;