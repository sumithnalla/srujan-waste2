import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Campaigns" },
    { id: "digital", label: "Digital Marketing" },
    { id: "billboard", label: "Billboard Ads" },
    { id: "brand", label: "Brand Campaigns" },
    { id: "social", label: "Social Media" }
  ];

  const campaigns = [
    {
      id: 1,
      title: "Tech Brand Launch Campaign",
      category: "digital",
      image: "🖥️",
      description: "Complete digital marketing campaign for a leading tech startup"
    },
    {
      id: 2,
      title: "City Billboard Campaign",
      category: "billboard",
      image: "🏢",
      description: "Strategic outdoor advertising across major city locations"
    },
    {
      id: 3,
      title: "Fashion Brand Identity",
      category: "brand",
      image: "👗",
      description: "Complete brand makeover for fashion retailer"
    },
    {
      id: 4,
      title: "Restaurant Social Media",
      category: "social",
      image: "🍽️",
      description: "Engaging social media campaigns for restaurant chain"
    },
    {
      id: 5,
      title: "E-commerce Growth Campaign",
      category: "digital",
      image: "🛒",
      description: "Multi-channel digital strategy for online retail growth"
    },
    {
      id: 6,
      title: "Healthcare Awareness Drive",
      category: "billboard",
      image: "🏥",
      description: "Public awareness campaign with strategic billboard placements"
    },
    {
      id: 7,
      title: "Luxury Brand Positioning",
      category: "brand",
      image: "💎",
      description: "Premium brand positioning strategy and execution"
    },
    {
      id: 8,
      title: "Food Delivery App Promotion",
      category: "social",
      image: "📱",
      description: "Viral social media campaign for food delivery platform"
    },
    {
      id: 9,
      title: "Real Estate Digital Push",
      category: "digital",
      image: "🏡",
      description: "Comprehensive digital marketing for real estate developer"
    }
  ];

  const filteredCampaigns = activeFilter === "all" 
    ? campaigns 
    : campaigns.filter(campaign => campaign.category === activeFilter);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Campaign <span className="text-primary">Gallery</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Explore our portfolio of successful advertising campaigns and creative projects. 
                See how we've helped brands achieve their marketing goals.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-12 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {filters.map((filter) => (
                <Button
                  key={filter.id}
                  variant={activeFilter === filter.id ? "default" : "outline"}
                  onClick={() => setActiveFilter(filter.id)}
                  className="transition-all duration-300"
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCampaigns.map((campaign) => (
                <div key={campaign.id} className="group bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-6xl">
                    {campaign.image}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">
                      {campaign.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {campaign.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {filters.find(f => f.id === campaign.category)?.label}
                      </span>
                      <Button variant="ghost" size="sm" className="group-hover:text-primary">
                        View Details →
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Campaign Success Stories
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our campaigns consistently deliver exceptional results across all metrics
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-4xl font-bold text-primary mb-2">250%</div>
                <div className="text-gray-600">Average ROI Increase</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-4xl font-bold text-primary mb-2">85%</div>
                <div className="text-gray-600">Brand Awareness Boost</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-4xl font-bold text-primary mb-2">300%</div>
                <div className="text-gray-600">Social Engagement Growth</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-gray-600">Client Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let's work together to create a campaign that drives real results for your business. 
              Contact us today to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Start Your Campaign
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Download Portfolio
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;