import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Award, Users, Target, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                About <span className="text-primary">Srujan Creations</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                We are a full-service advertising agency with 9+ years of experience 
                in creating impactful brand experiences and driving business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="cta" size="lg">
                  Our Story
                </Button>
                <Button variant="outline" size="lg">
                  Meet Our Team
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Our Story
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Founded in 2015, Srujan Creations began as a small team of passionate 
                  creatives with a vision to transform how brands connect with their audiences. 
                  What started as a local advertising agency has grown into a trusted partner 
                  for over 1000+ brands across various industries.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our name "Srujan" means "creation" in Sanskrit, reflecting our core philosophy 
                  of bringing innovative ideas to life. We believe that great advertising is not 
                  just about selling products—it's about creating meaningful connections between 
                  brands and people.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, we continue to push the boundaries of creativity while delivering 
                  measurable results for our clients. Our team combines strategic thinking 
                  with creative excellence to create campaigns that not only look great but 
                  also drive real business impact.
                </p>
              </div>
              <div className="bg-gray-100 rounded-2xl p-8 text-center">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">2500+</div>
                    <div className="text-gray-600">Projects</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">9+</div>
                    <div className="text-gray-600">Years</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">1000+</div>
                    <div className="text-gray-600">Clients</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-primary mb-2">72+</div>
                    <div className="text-gray-600">Awards</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                These values guide everything we do and shape our approach to every project
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Innovation</h3>
                <p className="text-gray-600">
                  We constantly push creative boundaries and embrace new technologies 
                  to deliver cutting-edge solutions.
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Excellence</h3>
                <p className="text-gray-600">
                  We strive for excellence in every project, ensuring the highest 
                  quality standards and attention to detail.
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Collaboration</h3>
                <p className="text-gray-600">
                  We believe in the power of teamwork and maintain close partnerships 
                  with our clients throughout the journey.
                </p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Results</h3>
                <p className="text-gray-600">
                  We focus on delivering measurable results that drive real business 
                  impact and ROI for our clients.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our diverse team of creative professionals brings together expertise 
                from various fields to deliver exceptional results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👨‍💼</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Rajesh Kumar</h3>
                <p className="text-primary mb-2">CEO & Founder</p>
                <p className="text-gray-600">
                  Visionary leader with 15+ years of experience in advertising and brand strategy.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👩‍🎨</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Priya Sharma</h3>
                <p className="text-primary mb-2">Creative Director</p>
                <p className="text-gray-600">
                  Award-winning creative director specializing in brand identity and campaigns.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">👨‍💻</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Amit Patel</h3>
                <p className="text-primary mb-2">Digital Marketing Head</p>
                <p className="text-gray-600">
                  Digital marketing expert with deep expertise in performance marketing and analytics.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help your brand reach new heights. 
              Get in touch with our team today.
            </p>
            <Button variant="secondary" size="lg">
              Start Your Project
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;