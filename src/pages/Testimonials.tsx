import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      position: "CEO",
      company: "TechCorp",
      rating: 5,
      testimonial: "Srujan Creations transformed our brand presence completely. Their strategic approach and creative execution exceeded our expectations. We saw a 250% increase in brand awareness within just 6 months.",
      image: "👨‍💼",
      category: "Technology"
    },
    {
      id: 2,
      name: "Priya Sharma",
      position: "Marketing Director",
      company: "ShopMax",
      rating: 5,
      testimonial: "Outstanding results! Our online sales increased by 300% within just 6 months of working with them. Their digital marketing strategies are top-notch and ROI-focused.",
      image: "👩‍💼",
      category: "E-commerce"
    },
    {
      id: 3,
      name: "Amit Patel",
      position: "Founder",
      company: "HealthPlus",
      rating: 5,
      testimonial: "Professional, creative, and results-driven. They truly understand our brand and deliver campaigns that resonate with our audience. The billboard campaign was phenomenal.",
      image: "👨‍💼",
      category: "Healthcare"
    },
    {
      id: 4,
      name: "Sneha Reddy",
      position: "Brand Manager",
      company: "FashionHub",
      rating: 5,
      testimonial: "Working with Srujan Creations has been a game-changer for our fashion brand. Their creative team brought our vision to life in ways we never imagined possible.",
      image: "👩‍💼",
      category: "Fashion"
    },
    {
      id: 5,
      name: "Vikram Singh",
      position: "CMO",
      company: "FoodieDelight",
      rating: 5,
      testimonial: "Their social media campaigns helped us build a community of over 100k followers in just 4 months. The engagement rates are consistently high, and our brand loyalty has skyrocketed.",
      image: "👨‍💼",
      category: "Food & Beverage"
    },
    {
      id: 6,
      name: "Kavya Nair",
      position: "Marketing Head",
      company: "EduTech Solutions",
      rating: 5,
      testimonial: "The team at Srujan Creations understood our unique challenges in the education sector. Their campaigns not only increased enrollments but also enhanced our brand credibility.",
      image: "👩‍💼",
      category: "Education"
    },
    {
      id: 7,
      name: "Ravi Agarwal",
      position: "Founder & CEO",
      company: "GreenTech Innovations",
      rating: 5,
      testimonial: "From brand strategy to execution, every aspect was handled with utmost professionalism. Our sustainability message reached the right audience, and we've seen tremendous growth.",
      image: "👨‍💼",
      category: "Green Technology"
    },
    {
      id: 8,
      name: "Meera Joshi",
      position: "Head of Marketing",
      company: "WellnessCare",
      rating: 5,
      testimonial: "Their data-driven approach and creative storytelling helped us connect with our target audience on an emotional level. The campaign results exceeded all our expectations.",
      image: "👩‍💼",
      category: "Wellness"
    },
    {
      id: 9,
      name: "Arjun Kapoor",
      position: "Digital Marketing Manager",
      company: "TravelMania",
      rating: 5,
      testimonial: "Srujan Creations helped us pivot our marketing strategy during challenging times. Their innovative digital campaigns kept our brand relevant and our bookings steady.",
      image: "👨‍💼",
      category: "Travel"
    }
  ];

  const stats = [
    { value: "98%", label: "Client Satisfaction Rate" },
    { value: "5.0", label: "Average Rating" },
    { value: "250%", label: "Average ROI Increase" },
    { value: "95%", label: "Client Retention Rate" }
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
                Client <span className="text-primary">Testimonials</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Don't just take our word for it. Here's what our clients have to say about 
                their experience working with Srujan Creations.
              </p>
              <div className="flex justify-center items-center space-x-2 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-8 w-8 text-yellow-400 fill-current" />
                ))}
                <span className="text-2xl font-bold text-gray-900 ml-4">5.0/5</span>
                <span className="text-gray-600">from 1000+ reviews</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-8 w-8 text-primary/20" />
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed italic">
                    "{testimonial.testimonial}"
                  </p>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xl">{testimonial.image}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.position}</div>
                      <div className="text-sm text-primary">{testimonial.company}</div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <span className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                      {testimonial.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Video Testimonials
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Hear directly from our clients about their experience and results
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">▶️</span>
                  </div>
                  <p className="text-gray-600">TechCorp Success Story</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">▶️</span>
                  </div>
                  <p className="text-gray-600">ShopMax Case Study</p>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">▶️</span>
                  </div>
                  <p className="text-gray-600">HealthPlus Journey</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Awards & Recognition */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Awards & Recognition
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our work has been recognized by industry leaders and award bodies
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
              {[
                { name: "Digital Marketing Excellence", year: "2024", icon: "🏆" },
                { name: "Creative Campaign Award", year: "2023", icon: "🥇" },
                { name: "Best Agency Growth", year: "2023", icon: "📈" },
                { name: "Client Satisfaction Award", year: "2022", icon: "⭐" },
                { name: "Innovation in Advertising", year: "2022", icon: "💡" },
                { name: "Industry Leadership", year: "2021", icon: "👑" }
              ].map((award, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-lg">
                  <div className="text-3xl mb-2">{award.icon}</div>
                  <div className="text-sm font-semibold text-gray-900">{award.name}</div>
                  <div className="text-xs text-gray-600">{award.year}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Experience the same level of excellence and results that our clients rave about. 
              Let's create your success story together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Start Your Journey
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Download Case Studies
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;