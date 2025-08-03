import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '/services/packages', label: 'Health Packages' },
    { href: '/services/tests', label: 'Lab Tests' },
    { href: '/team', label: 'Our Doctors' },
    { href: '/resources/blog', label: 'Health Blog' },
    { href: '/contact', label: 'Appointments' },
  ]

  const services = [
    { label: 'Diagnostic Services' },
    { label: 'Health Checkups' },
    { label: 'Lab Testing' },
    { label: 'Preventive Care' },
    { label: 'Chronic Disease Management' },
  ]

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-700 footer-bg">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 px-6">
          {/* About */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white uppercase mb-4">About</h3>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-primary text-white rounded-full p-2">
                <div className="text-lg font-bold">S</div>
              </div>
              <div>
                <h4 className="font-bold text-white">Spandan Clinic</h4>
                <p className="text-xs text-gray-400 font-marathi">
                  स्पंदन सुपर स्पेशलिटी क्लिनिक
                </p>
              </div>
            </div>
            <p className="text-base text-gray-400 mb-4 leading-relaxed">
              Comprehensive healthcare with modern diagnostic facilities.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-white hover:text-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white uppercase mb-2">Subscribe to our Newsletter</h4>
              <form className="flex">
                <input type="email" placeholder="Your email" className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-accent" />
                <button type="submit" className="bg-accent text-white px-4 py-2 rounded-r-md hover:bg-opacity-80 transition-colors">Subscribe</button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-base text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-base text-gray-400">
                  {service.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white uppercase mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <div className="text-base text-gray-400">
                  <p>123 Main Street</p>
                  <p>Pune, Maharashtra</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-accent flex-shrink-0" />
                <p className="text-base text-gray-400">+91-9876543210</p>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-accent flex-shrink-0" />
                <p className="text-base text-gray-400">info@spandanclinic.com</p>
              </div>

              <div className="flex items-start space-x-2">
                <Clock className="h-4 w-4 text-accent mt-1 flex-shrink-0" />
                <div className="text-base text-gray-400">
                  <p>Mon-Sat: 8AM - 7PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © {currentYear} Spandan Super Speciality Clinic. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-xs text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-xs text-gray-500 hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/sitemap" className="text-xs text-gray-500 hover:text-white transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
