
import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { SiteConfig, ViewState } from '../types';

interface FooterProps {
  siteConfig: SiteConfig;
  setView: (view: ViewState) => void;
}

const Footer: React.FC<FooterProps> = ({ siteConfig, setView }) => {
  return (
    <footer className="bg-forest text-beige pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold">{siteConfig.siteName}</h3>
            <p className="text-sm opacity-80 max-w-xs leading-relaxed">
              {siteConfig.footerAboutText || siteConfig.footerTagline}
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={siteConfig.socialFacebook} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
              <a href={siteConfig.socialTwitter} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Twitter size={20} /></a>
              <a href={siteConfig.socialInstagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href={siteConfig.socialLinkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-accent pb-2 inline-block">Explore</h4>
            <ul className="space-y-2 text-sm cursor-pointer">
              <li><button onClick={() => setView(ViewState.MAGAZINE)} className="hover:underline hover:text-accent transition-colors">Current Issue</button></li>
              <li><button onClick={() => setView(ViewState.MAGAZINE)} className="hover:underline hover:text-accent transition-colors">Past Editions</button></li>
              <li><button onClick={() => setView(ViewState.EVENTS)} className="hover:underline hover:text-accent transition-colors">Events Calendar</button></li>
              <li><button onClick={() => setView(ViewState.VIDEOS)} className="hover:underline hover:text-accent transition-colors">Video Gallery</button></li>
              <li><button onClick={() => setView(ViewState.SUBMIT_STORY)} className="hover:underline hover:text-accent transition-colors font-bold">Submit a Story</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 border-b border-accent pb-2 inline-block">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-accent min-w-[16px]" />
                <span>{siteConfig.contactAddress}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-accent min-w-[16px]" />
                <span>{siteConfig.contactPhone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-accent min-w-[16px]" />
                <span>{siteConfig.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent/30 pt-6 text-center text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} {siteConfig.siteName}. {siteConfig.copyrightText}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
