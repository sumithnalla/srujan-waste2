import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  MapPin, 
  Clock, 
  Users, 
  Briefcase, 
  GraduationCap,
  Heart,
  Coffee,
  Trophy,
  Target
} from "lucide-react";

const Careers = () => {
  const openPositions = [
    {
      id: 1,
      title: "Senior Digital Marketing Manager",
      department: "Digital Marketing",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "5-7 years",
      description: "Lead digital marketing campaigns across multiple channels and manage a team of digital specialists.",
      requirements: ["5+ years in digital marketing", "Experience with Google Ads & Facebook Ads", "Team management skills", "Analytics expertise"]
    },
    {
      id: 2,
      title: "Creative Director",
      department: "Creative",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "8-10 years",
      description: "Drive creative vision and strategy for all client campaigns while mentoring the creative team.",
      requirements: ["8+ years in creative direction", "Portfolio of award-winning work", "Leadership experience", "Brand strategy knowledge"]
    },
    {
      id: 3,
      title: "Account Manager",
      department: "Account Management",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "3-5 years",
      description: "Manage client relationships and ensure successful campaign execution and client satisfaction.",
      requirements: ["3+ years in account management", "Excellent communication skills", "Client management experience", "Marketing knowledge"]
    },
    {
      id: 4,
      title: "Graphic Designer",
      department: "Creative",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "2-4 years",
      description: "Create compelling visual designs for various advertising campaigns and brand materials.",
      requirements: ["2+ years in graphic design", "Proficiency in Adobe Creative Suite", "Strong portfolio", "Brand design experience"]
    },
    {
      id: 5,
      title: "Social Media Specialist",
      department: "Digital Marketing",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "2-3 years",
      description: "Develop and execute social media strategies to build brand awareness and engagement.",
      requirements: ["2+ years in social media marketing", "Content creation skills", "Analytics knowledge", "Platform expertise"]
    },
    {
      id: 6,
      title: "Business Development Executive",
      department: "Business Development",
      location: "Bangalore, India",
      type: "Full-time",
      experience: "1-3 years",
      description: "Identify new business opportunities and build relationships with potential clients.",
      requirements: ["1+ years in business development", "Sales experience", "Communication skills", "Networking abilities"]
    }
  ];

  const benefits = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs"
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Learning & Development",
      description: "Continuous learning opportunities, training programs, and conference attendance"
    },
    {
      icon: <Coffee className="h-8 w-8" />,
      title: "Work-Life Balance",
      description: "Flexible working hours, remote work options, and generous vacation time"
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "Performance Rewards",
      description: "Competitive salary, performance bonuses, and recognition programs"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Collaborative Culture",
      description: "Open communication, team events, and inclusive work environment"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Career Growth",
      description: "Clear career progression paths and leadership development programs"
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
                Join Our <span className="text-primary">Team</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Be part of a dynamic team that's shaping the future of advertising. 
                We're looking for passionate, creative individuals who want to make an impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="cta" size="lg">
                  View Open Positions
                </Button>
                <Button variant="outline" size="lg">
                  Learn About Our Culture
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Work at Srujan Creations?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We believe that great work comes from great people. Here's what makes 
                Srujan Creations an exceptional place to build your career.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="text-primary">
                      {benefit.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Open Positions
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Explore exciting career opportunities and find the perfect role for your skills and ambitions
              </p>
            </div>

            <div className="space-y-6">
              {openPositions.map((position) => (
                <Card key={position.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{position.title}</CardTitle>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Briefcase className="h-4 w-4" />
                            <span>{position.department}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{position.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{position.type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <GraduationCap className="h-4 w-4" />
                            <span>{position.experience}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="cta" className="mt-4 lg:mt-0">
                        Apply Now
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 mb-4">
                      {position.description}
                    </CardDescription>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {position.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="flex items-center text-sm text-gray-600">
                            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Culture */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Our Culture & Values
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Innovation First</h3>
                    <p className="text-gray-600">
                      We encourage creative thinking and embrace new ideas. Every team member 
                      is empowered to contribute innovative solutions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Collaborative Environment</h3>
                    <p className="text-gray-600">
                      We believe in the power of teamwork. Our open office culture promotes 
                      collaboration and knowledge sharing across all departments.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Growth Mindset</h3>
                    <p className="text-gray-600">
                      We invest in our people's growth through continuous learning opportunities, 
                      mentorship programs, and career development initiatives.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Work-Life Balance</h3>
                    <p className="text-gray-600">
                      We understand the importance of balance. Our flexible policies ensure 
                      you can excel professionally while maintaining personal well-being.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-100 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Life at Srujan Creations
                </h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
                    <span className="text-2xl">🎨</span>
                    <div>
                      <h4 className="font-semibold">Creative Workspace</h4>
                      <p className="text-sm text-gray-600">Inspiring office design that fuels creativity</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
                    <span className="text-2xl">🏆</span>
                    <div>
                      <h4 className="font-semibold">Recognition Programs</h4>
                      <p className="text-sm text-gray-600">Regular appreciation and reward systems</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
                    <span className="text-2xl">🎉</span>
                    <div>
                      <h4 className="font-semibold">Team Events</h4>
                      <p className="text-sm text-gray-600">Regular team building and social activities</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-4 flex items-center space-x-4">
                    <span className="text-2xl">📚</span>
                    <div>
                      <h4 className="font-semibold">Learning Resources</h4>
                      <p className="text-sm text-gray-600">Access to courses, books, and conferences</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Application Process
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our hiring process is designed to be transparent and efficient while ensuring 
                we find the right fit for both you and our team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold mb-2">Apply Online</h3>
                <p className="text-gray-600">
                  Submit your application with resume and portfolio through our careers page.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold mb-2">Initial Screening</h3>
                <p className="text-gray-600">
                  Our HR team will review your application and conduct an initial phone screening.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold mb-2">Interview Process</h3>
                <p className="text-gray-600">
                  Meet with the hiring manager and team members to discuss your experience and fit.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  4
                </div>
                <h3 className="text-xl font-semibold mb-2">Welcome Aboard</h3>
                <p className="text-gray-600">
                  Join our team and start your journey with comprehensive onboarding.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Shape the Future of Advertising?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Don't see a position that fits? We're always looking for talented individuals. 
              Send us your resume and let's start a conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Send Your Resume
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                Contact HR Team
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;