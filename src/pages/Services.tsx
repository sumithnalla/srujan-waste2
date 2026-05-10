import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Smartphone, 
  MonitorSpeaker, 
  Palette, 
  BarChart, 
  Target, 
  Megaphone,
  Search,
  Camera,
  PenTool,
  TrendingUp
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies including social media, PPC, and content marketing.",
      features: ["Social Media Management", "Google Ads", "Content Creation", "Email Marketing"]
    },
    {
      icon: <MonitorSpeaker className="h-8 w-8" />,
      title: "Billboard Advertising",
      description: "Strategic outdoor advertising placements for maximum visibility and brand impact.",
      features: ["Prime Location Hoardings", "Digital Billboards", "Transit Advertising", "Street Furniture"]
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Brand Strategy",
      description: "Complete brand development from conceptualization to market positioning.",
      features: ["Brand Identity Design", "Logo Creation", "Brand Guidelines", "Market Research"]
    },
    {
      icon: <BarChart className="h-8 w-8" />,
      title: "Media Planning",
      description: "Data-driven media planning and buying across all channels for optimal reach.",
      features: ["Media Strategy", "Budget Optimization", "Channel Selection", "Performance Tracking"]
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Performance Marketing",
      description: "ROI-focused campaigns designed to drive conversions and measurable results.",
      features: ["Conversion Optimization", "A/B Testing", "Attribution Modeling", "ROI Analysis"]
    },
    {
      icon: <Search className="h-8 w-8" />,
      title: "SEO & SEM",
      description: "Search engine optimization and marketing to improve online visibility.",
      features: ["Keyword Research", "On-page SEO", "Link Building", "Technical SEO"]
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: "Video Production",
      description: "High-quality video content for commercials, social media, and digital campaigns.",
      features: ["Commercial Production", "Social Media Videos", "Animation", "Post-Production"]
    },
    {
      icon: <PenTool className="h-8 w-8" />,
      title: "Creative Design",
      description: "Visual storytelling through compelling designs that capture audience attention.",
      features: ["Print Design", "Digital Assets", "Packaging Design", "UI/UX Design"]
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Marketing Analytics",
      description: "In-depth analytics and reporting to measure campaign effectiveness.",
      features: ["Performance Dashboards", "Custom Reports", "Data Visualization", "Insights & Recommendations"]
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
                Our <span className="text-primary">Services</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive advertising and marketing solutions tailored to your business needs. 
                From strategy to execution, we've got you covered.
              </p>
              <Button variant="cta" size="lg">
                Get Started
              </Button>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <div className="text-primary">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Process
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We follow a proven methodology to ensure every project delivers exceptional results
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Discovery</h3>
                <p className="text-gray-600">
                  We start by understanding your business, goals, and target audience.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">Strategy</h3>
                <p className="text-gray-600">
                  Develop a comprehensive strategy based on insights and market research.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">Execute</h3>
                <p className="text-gray-600">
                  Implement campaigns across chosen channels with creative excellence.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  4
                </div>
                <h3 className="text-xl font-semibold mb-2">Optimize</h3>
                <p className="text-gray-600">
                  Monitor performance and optimize campaigns for maximum ROI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Why Choose Srujan Creations?
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">9+ Years of Experience</h3>
                      <p className="text-gray-600">Deep industry knowledge and proven track record</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Full-Service Solutions</h3>
                      <p className="text-gray-600">Everything you need under one roof</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Data-Driven Approach</h3>
                      <p className="text-gray-600">Every decision backed by analytics and insights</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary">✓</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Creative Excellence</h3>
                      <p className="text-gray-600">Award-winning creative team and innovative solutions</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-primary/5 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">2500+</div>
                    <div className="text-gray-600">Successful Projects</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">1000+</div>
                    <div className="text-gray-600">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">72+</div>
                    <div className="text-gray-600">Industry Awards</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">95%</div>
                    <div className="text-gray-600">Client Retention</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Elevate Your Brand?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let's create a custom solution that fits your unique business needs. 
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Get Free Quote
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Schedule Call
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;