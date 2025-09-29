export default function Footer() {
  const footerLinks = [
    { title: 'About Us', href: '#about' },
    { title: 'Careers', href: '#careers' },
    { title: 'Partnership', href: '#partnership' },
    { title: 'Terms of Service', href: '#terms' },
    { title: 'Privacy Policy', href: '#privacy' },
    { title: 'Youth Protection', href: '#youth' },
    { title: 'Company Policy', href: '#policy' },
    { title: 'Customer Support', href: '#support' }
  ];

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-green-600 font-bold text-xl mb-4">Where2Go</h3>
            <p className="text-gray-600 text-sm mb-2">
              Where2Go Philippines Inc.
            </p>
            <p className="text-gray-600 text-sm mb-2">
              CEO: Maria Santos
            </p>
            <p className="text-gray-600 text-sm">
              Makati City, Metro Manila, Philippines
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.slice(0, 4).map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-600 hover:text-green-600 text-sm transition-colors"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Policies & Support</h4>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.slice(4).map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-600 hover:text-green-600 text-sm transition-colors"
                >
                  {link.title}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-xs mb-4 md:mb-0">
              Copyright © Where2Go Philippines Inc. All Rights Reserved.
            </p>
            <div className="flex space-x-4">
              <a href="#facebook" className="text-gray-400 hover:text-gray-600">
                <span className="sr-only">Facebook</span>
                📘
              </a>
              <a href="#twitter" className="text-gray-400 hover:text-gray-600">
                <span className="sr-only">Twitter</span>
                🐦
              </a>
              <a href="#instagram" className="text-gray-400 hover:text-gray-600">
                <span className="sr-only">Instagram</span>
                📷
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}