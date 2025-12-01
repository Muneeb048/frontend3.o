import React from "react";
import Link from "next/link";
import { ContactInfo, SocialLink } from "@/app/types/footer";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

interface ContactProps {
  contact: ContactInfo;
  socialLinks: SocialLink[];
}

const SocialIcon: React.FC<{ icon: string }> = ({ icon }) => {
  const iconClass = "w-4 h-4";

  switch (icon) {
    case "X":
      return <FaTwitter className={iconClass} />;
    case "Facebook":
      return <FaFacebookF className={iconClass} />;
    case "Instagram":
      return <FaInstagram className={iconClass} />;
    case "YouTube":
      return <FaYoutube className={iconClass} />;
    case "LinkedIn":
      return <FaLinkedinIn className={iconClass} />;
    default:
      return null;
  }
};

export const Contact: React.FC<ContactProps> = ({ contact, socialLinks }) => {
  return (
    <div className="flex flex-col space-y-4">
      <h3 className="text-white text-lg font-semibold mb-2">Contact</h3>
      <div className="flex flex-col space-y-3">
        <Link
          href={`tel:${contact.phone}`}
          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
        >
          {contact.phone}
        </Link>
        <Link
          href={`mailto:${contact.email}`}
          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
        >
          {contact.email}
        </Link>
        <Link
          href={`mailto:${contact.info}`}
          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
        >
          {contact.info}
        </Link>
        <button
          onClick={() => {
            // Add live chat functionality here
            console.log("Open live chat");
          }}
          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm text-left"
        >
          {contact.liveChat}
        </button>
      </div>
      <div className="flex gap-3 pt-2">
        {socialLinks.map((social, index) => (
          <Link
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="text-gray-300 hover:text-white transition-colors duration-200"
          >
            <SocialIcon icon={social.icon} />
          </Link>
        ))}
      </div>
    </div>
  );
};
