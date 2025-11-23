import React from 'react';
import { Button, Input, TextArea, useToast } from '../components/ui';
import { Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Github, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const { addToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
        addToast("Message sent successfully! We'll be in touch.", "success");
    }, 500);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl animate-fade-in">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-bold font-display text-gray-900 dark:text-white mb-4">Get in touch</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Have questions about pricing, features, or custom enterprise solutions? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        {/* Contact Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Send us a message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="First Name" placeholder="Jane" required />
              <Input label="Last Name" placeholder="Doe" required />
            </div>
            <Input label="Email Address" type="email" placeholder="jane@example.com" required />
            <Input label="Subject" placeholder="Pricing Inquiry" />
            <TextArea label="Message" rows={5} placeholder="Tell us how we can help..." required />
            <Button className="w-full py-3" type="submit">
              <Send className="w-4 h-4 mr-2" /> Send Message
            </Button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="space-y-10 flex flex-col justify-center">
          
          {/* Info Cards */}
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Chat to sales</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Speak to our friendly team.</p>
                <a href="mailto:abdiwahaaby9@gmail.com" className="text-primary-600 dark:text-primary-400 font-medium mt-2 inline-block hover:underline">abdiwahaaby9@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Visit us</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Visit our office HQ.</p>
                <p className="text-gray-900 dark:text-white font-medium mt-2">123 Innovation Blvd, Hargeisa, Somaliland</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Call us</h3>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Mon-Fri from 8am to 5pm.</p>
                <a href="tel:+252636430464" className="text-primary-600 dark:text-primary-400 font-medium mt-2 inline-block hover:underline">+252 63 643 0464</a>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Follow us</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary-500 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-pink-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-blue-600 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-900 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};