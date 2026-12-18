"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/BrandIcons";
import { personalData } from "@/data/personal";

const Footer = () => {
  const socialLinks = [
    { icon: GithubIcon, href: personalData.social.github, label: "GitHub" },
    { icon: LinkedinIcon, href: personalData.social.linkedin, label: "LinkedIn" },
    { icon: XIcon, href: personalData.social.twitter, label: "Twitter" },
  ];

  const contactInfo = [
    { icon: Mail, text: personalData.email },
    { icon: Phone, text: personalData.phone },
    { icon: MapPin, text: personalData.location },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-primary">Developer</h3>
            <p className="text-muted-foreground">
              Full Stack Developer creating digital experiences that matter.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href || "#"}
                  onClick={(e) => {
                    if (!href) {
                      e.preventDefault();
                    }
                  }}
                  target={href ? "_blank" : "_self"}
                  rel={href ? "noopener noreferrer" : ""}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-lg bg-accent hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold">Get in Touch</h4>
            <div className="space-y-2">
              {contactInfo.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center space-x-3">
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              {["About", "Projects", "Experience", "Contact"].map((link) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  whileHover={{ x: 5 }}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 pt-8 border-t border-border text-center text-muted-foreground"
        >
          <p>&copy; 2024 Developer. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
