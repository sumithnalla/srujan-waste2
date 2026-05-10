import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-gray-900 text-white py-2 px-4 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+91 990 247 8800</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>contact@srujanCreations.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>Follow Us:</span>
            {/* Social Media Icons */}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary text-white px-4 py-2 rounded-md font-bold text-xl">
                SRUJAN
              </div>
              <span className="text-gray-700 font-medium">CREATIONS</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                HOME
              </Link>
              <Link
                to="/services"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                OUR SERVICES
              </Link>
              <Link
                to="/gallery"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                CAMPAIGN GALLERY
              </Link>
              <Link
                to="/clients"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                CLIENTS
              </Link>
              <Link
                to="/testimonials"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                TESTIMONIALS
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                ABOUT US
              </Link>
              <Link
                to="/careers"
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                CAREERS
              </Link>
              <Button variant="cta" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <Link
                  to="/"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  HOME
                </Link>
                <Link
                  to="/services"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  OUR SERVICES
                </Link>
                <Link
                  to="/gallery"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  CAMPAIGN GALLERY
                </Link>
                <Link
                  to="/clients"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  CLIENTS
                </Link>
                <Link
                  to="/testimonials"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  TESTIMONIALS
                </Link>
                <Link
                  to="/about"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  ABOUT US
                </Link>
                <Link
                  to="/careers"
                  onClick={toggleMenu}
                  className="block px-3 py-2 text-gray-700 hover:text-primary font-medium"
                >
                  CAREERS
                </Link>
                <div className="px-3 py-2">
                  <Button variant="cta" size="lg" className="w-full" asChild>
                    <Link to="/contact" onClick={toggleMenu}>
                      Contact Us
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;