'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface FooterSectionProps {
  className?: string;
}

const FooterSection = ({ className = '' }: FooterSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useState(() => {
    setIsHydrated(true);
  });

  const currentYear = isHydrated ? new Date().getFullYear() : 2026;

  const quickLinks = [
    { label: 'Home', href: '/homepage' },
    { label: 'Services', href: '/services' },
    { label: 'Life Here', href: '/life-here' },
    { label: 'Testimonials', href: '/testimonials' }
  ];

  const resources = [
    { label: 'Resources', href: '/resources' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' }
  ];

  return (
    <footer className={`bg-deepBlueGray text-white py-16 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-heading text-2xl font-semibold mb-4">Casa Theresita III</h3>
            <p className="font-body text-base text-white/80 leading-relaxed mb-4">
              Where family meets care. Providing intimate, personalized assisted living in the heart of Tucson.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 ease-organic hover:bg-white/20"
                aria-label="Facebook"
              >
                <Icon name="ShareIcon" size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 ease-organic hover:bg-white/20"
                aria-label="Instagram"
              >
                <Icon name="CameraIcon" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="font-body text-base text-white/80 transition-colors duration-300 ease-organic hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="font-body text-base text-white/80 transition-colors duration-300 ease-organic hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 font-body text-base text-white/80">
              <li className="flex items-start gap-2">
                <Icon name="MapPinIcon" size={20} className="flex-shrink-0 mt-1" />
                <span>5209 South 11th Avenue, Tucson, AZ 85706</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="PhoneIcon" size={20} className="flex-shrink-0" />
                <a href="tel:+15202944708" className="transition-colors duration-300 ease-organic hover:text-white">
                  (520) 294-4708
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="DocumentIcon" size={20} className="flex-shrink-0" />
                <span>Fax: (520) 889-2021</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="font-body text-base text-white/70">
            &copy; {currentYear} Casa Theresita III. All rights reserved. License: AL5877H - Licensed by Arizona Department of Health Services.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;