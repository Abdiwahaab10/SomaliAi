import React, { useState } from 'react';
import { Button, Logo } from '../components/ui';
import { View, User } from '../types';
import { ArrowRight, Wand2, ShieldCheck, Zap, Image as ImageIcon, Layers, Cpu, Globe, Menu, X, Twitter, Github, Linkedin, Mail, ChevronDown } from 'lucide-react';
import { Contact } from './Contact';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 dark:border-gray-800 last:border-0">
      <button
        className="flex w-full items-center justify-between py-6 text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`text-lg font-medium transition-colors duration-300 ${isOpen ? 'text-primary-600 dark:text-primary-400' : 'text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400'}`}>
          {question}
        </span>
        <span className={`ml-6 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? 'border-primary-600 bg-primary-600 text-white rotate-180' : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 group-hover:border-primary-600 group-hover:text-primary-600'}`}>
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300 pr-12">
          {answer}
        </p>
      </div>
    </div>
  );
};

interface LandingProps {
  onNavigate: (view: View) => void;
  user?: User | null;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate, user }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHomeClick = () => {
    onNavigate(View.LANDING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col min-h-full bg-white dark:bg-[#0B0F19] transition-colors duration-300 overflow-x-hidden">
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* LANDING NAVBAR */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/70 dark:bg-[#0B0F19]/70 backdrop-blur-lg border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Logo onClick={handleHomeClick} />

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={handleHomeClick} className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Home</button>
              <button onClick={() => onNavigate(View.GALLERY)} className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Gallery</button>
              <button onClick={handleContactClick} className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</button>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <Button onClick={() => onNavigate(View.GENERATOR)} className="px-6 rounded-full shadow-lg shadow-primary-500/20">Dashboard</Button>
              ) : (
                <>
                  <button onClick={() => onNavigate(View.LOGIN)} className="text-sm font-medium text-gray-900 dark:text-white hover:opacity-70">Log in</button>
                  <Button onClick={() => onNavigate(View.SIGNUP)} className="px-6 rounded-full shadow-lg shadow-primary-500/20">Get Started</Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#0F131F] border-b border-gray-200 dark:border-gray-800 animate-slide-up">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => { onNavigate(View.LANDING); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">Home</button>
              <button onClick={() => { onNavigate(View.GALLERY); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">Gallery</button>
              <button onClick={() => { onNavigate(View.CONTACT); setMobileMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">Contact</button>
              <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                {user ? (
                   <Button onClick={() => onNavigate(View.GENERATOR)} className="w-full justify-center">Dashboard</Button>
                ) : (
                  <>
                   <button onClick={() => onNavigate(View.LOGIN)} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 mb-2">Log in</button>
                   <Button onClick={() => onNavigate(View.SIGNUP)} className="w-full justify-center">Get Started</Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center z-10">
        
        <div className="animate-slide-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center rounded-full border border-primary-200 dark:border-primary-500/30 bg-white/50 dark:bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-600 dark:text-primary-400 mb-8 backdrop-blur-md shadow-sm">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Gemini 2.5 Flash Integration Active
            </span>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 font-display animate-slide-up opacity-0" style={{ animationDelay: '0.2s' }}>
          Dream it. <br className="hidden md:block" />
          <span className="text-gradient">Generate it.</span>
        </h1>
        
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up opacity-0" style={{ animationDelay: '0.3s' }}>
          Unleash your creativity with the world's most advanced AI image generator. 
          Professional grade tools for artists, designers, and dreamers.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto animate-slide-up opacity-0" style={{ animationDelay: '0.4s' }}>
          <Button 
            onClick={() => onNavigate(user ? View.GENERATOR : View.SIGNUP)} 
            className="text-lg px-8 py-4 shadow-xl shadow-primary-500/20 hover:scale-105 transition-transform duration-200"
          >
            Start Creating <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => onNavigate(View.GALLERY)}
            className="text-lg px-8 py-4 hover:scale-105 transition-transform duration-200 backdrop-blur-sm bg-white/50 dark:bg-gray-800/50"
          >
            View Gallery
          </Button>
        </div>

        {/* Floating UI Mockups */}
        <div className="mt-20 relative w-full max-w-5xl mx-auto perspective-1000 hidden md:block animate-slide-up opacity-0" style={{ animationDelay: '0.6s' }}>
           <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-700 bg-gray-900 aspect-[16/9] animate-float">
              <img src="https://picsum.photos/seed/interface/1200/675" alt="App Interface" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 flex items-center gap-4">
                 <div className="h-12 w-12 rounded-full bg-white/10 backdrop-blur border border-white/20"></div>
                 <div className="h-4 w-1/3 rounded bg-white/10 backdrop-blur"></div>
              </div>
           </div>
           
           {/* Floating Cards */}
           <div className="absolute -right-12 top-1/4 w-48 p-4 rounded-xl glass animate-float-delayed z-20">
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500"><Zap size={16} /></div>
                 <span className="text-sm font-bold">Fast</span>
              </div>
              <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                 <div className="h-full bg-green-500 w-[90%]"></div>
              </div>
           </div>

           <div className="absolute -left-12 bottom-1/4 w-56 p-4 rounded-xl glass animate-float z-20" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-3 mb-2">
                 <div className="w-10 h-10 rounded-lg bg-indigo-500 overflow-hidden">
                    <img src="https://picsum.photos/seed/user1/100" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <div className="text-xs text-gray-400">Generated by</div>
                    <div className="text-sm font-bold">@Sarah_Design</div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-4">Everything you need</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">From quick ideation to final production assets, our suite of tools has you covered.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
              
              {/* Card 1: Large Span */}
              <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 transition-all hover:shadow-2xl hover:-translate-y-1">
                 <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-indigo-500/10 to-transparent"></div>
                 <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                       <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-500/30">
                          <Wand2 className="w-6 h-6" />
                       </div>
                       <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Text-to-Image Magic</h3>
                       <p className="text-gray-500 dark:text-gray-300 max-w-sm">Use natural language to describe anything. Our advanced semantic understanding captures the nuance of your prompt.</p>
                    </div>
                    <div className="flex gap-2">
                       <span className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600">Photorealistic</span>
                       <span className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600">Anime</span>
                       <span className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600">3D Render</span>
                    </div>
                 </div>
                 <img src="https://picsum.photos/seed/art/600/400" className="absolute bottom-0 right-0 w-1/2 h-3/4 object-cover rounded-tl-3xl shadow-2xl transition-transform group-hover:scale-110 duration-500" />
              </div>

              {/* Card 2 */}
              <div className="group relative overflow-hidden rounded-3xl bg-gray-900 border border-gray-800 p-8 transition-all hover:shadow-2xl hover:-translate-y-1">
                 <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/400/400')] bg-cover bg-center opacity-40 group-hover:opacity-20 transition-opacity"></div>
                 <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-emerald-500/30">
                       <Zap className="w-6 h-6" />
                    </div>
                    <div>
                       <h3 className="text-xl font-bold text-white mb-2">Lightning Fast</h3>
                       <p className="text-gray-300 text-sm">Powered by Gemini Flash 2.5. Generate 4 images in seconds, not minutes.</p>
                    </div>
                 </div>
              </div>

              {/* Card 3 */}
              <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 transition-all hover:shadow-2xl hover:-translate-y-1">
                 <div className="w-12 h-12 rounded-2xl bg-amber-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-amber-500/30">
                    <Layers className="w-6 h-6" />
                 </div>
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Image Editing</h3>
                 <p className="text-gray-500 dark:text-gray-400 text-sm">Upload existing photos and use AI to expand, inpaint, or restyle them completely.</p>
                 <div className="absolute bottom-4 right-4 text-amber-500 opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all">
                    <Layers size={80} />
                 </div>
              </div>

              {/* Card 4: Large Span */}
              <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 to-purple-900 border border-indigo-800 p-8 transition-all hover:shadow-2xl hover:-translate-y-1 text-white">
                 <div className="flex flex-col md:flex-row h-full items-center gap-8">
                    <div className="flex-1">
                       <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-white mb-4">
                          <Globe className="w-6 h-6" />
                       </div>
                       <h3 className="text-2xl font-bold mb-2">Community Gallery</h3>
                       <p className="text-indigo-200 mb-6">Join thousands of creators. Share your prompts, remix others' work, and get inspired daily.</p>
                       <Button onClick={() => onNavigate(View.GALLERY)} variant="secondary" className="bg-white/10 border-white/20 text-white hover:bg-white/20">Explore Feed</Button>
                    </div>
                    <div className="w-full md:w-1/2 grid grid-cols-2 gap-3">
                       <img src="https://picsum.photos/seed/g1/200" className="rounded-lg transform translate-y-4 shadow-lg" />
                       <img src="https://picsum.photos/seed/g2/200" className="rounded-lg transform -translate-y-4 shadow-lg" />
                       <img src="https://picsum.photos/seed/g3/200" className="rounded-lg transform translate-y-2 shadow-lg" />
                       <img src="https://picsum.photos/seed/g4/200" className="rounded-lg transform -translate-y-2 shadow-lg" />
                    </div>
                 </div>
              </div>

           </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-white dark:bg-[#0B0F19] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-4">How it works</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Three simple steps to generate professional assets.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Describe your vision', desc: 'Enter a detailed prompt describing what you want to see. Be as specific or abstract as you like.' },
              { step: '02', title: 'Adjust settings', desc: 'Choose your preferred style, aspect ratio, and other parameters to fine-tune the output.' },
              { step: '03', title: 'Generate & Download', desc: 'Hit generate and watch the magic happen. Download your high-res image instantly.' }
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50 hover:border-primary-500/50 transition-colors duration-300">
                <div className="text-6xl font-bold text-gray-200 dark:text-gray-800 absolute top-4 right-4 select-none">{item.step}</div>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white dark:bg-[#0F131F] relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-500 dark:text-gray-400">Everything you need to know about the product and billing.</p>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm">
            {[
              { q: 'What is SomaliAI Gen?', a: 'SomaliAI Gen is a next-generation AI image creation tool designed to help artists, marketers, and creators bring their ideas to life instantly. We combine advanced global AI models with a platform built for our local community.' },
              { q: 'Is it free to use?', a: 'Yes! We offer a generous free tier that allows you to generate up to 50 images per day. Credits refresh every 24 hours.' },
              { q: 'Can I use local payment methods for Pro?', a: 'Absolutely. We accept Zaad, E-Dahab, and Premier Wallet for all our premium subscriptions, making it easy to upgrade without a credit card.' },
              { q: 'Do I own the images I create?', a: 'Yes, you have full commercial ownership of every image you generate. You can use them for marketing, merchandise, or digital art sales.' },
              { q: 'Can I generate Somali cultural images?', a: 'Our prompts are processed by Gemini 2.5, which has a vast knowledge base. You can generate beautiful landscapes of Hargeisa, traditional artifacts, or futuristic Somali concepts with great detail.' },
              { q: 'How do I get support?', a: 'Our team is based in Hargeisa. You can contact us via the form below, email us, or visit our office at Innovation Blvd.' }
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50 dark:bg-[#0B0F19]/50 border-t border-gray-200 dark:border-gray-800">
        <Contact />
      </section>

      {/* Modern Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#05080f] pt-16 pb-8">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
               
               {/* Column 1: Brand */}
               <div className="col-span-1 md:col-span-1">
                  <Logo className="mb-6" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                     Empowering creators with the next generation of AI tools. Built on Gemini 2.5 Flash for speed and precision.
                  </p>
                  <div className="flex space-x-4">
                     <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                     <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                     <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                  </div>
               </div>

               {/* Column 2: Product */}
               <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">Product</h4>
                  <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                     <li><button onClick={() => onNavigate(user ? View.GENERATOR : View.LOGIN)} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Generator</button></li>
                     <li><button onClick={() => onNavigate(user ? View.GALLERY : View.LOGIN)} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Gallery</button></li>
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">API Access</a></li>
                  </ul>
               </div>

               {/* Column 3: Company */}
               <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">Company</h4>
                  <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About Us</a></li>
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Careers</a></li>
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Blog</a></li>
                     <li><button onClick={handleContactClick} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</button></li>
                  </ul>
               </div>

               {/* Column 4: Legal */}
               <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">Legal</h4>
                  <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy Policy</a></li>
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms of Service</a></li>
                     <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Cookie Policy</a></li>
                  </ul>
               </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-gray-500 text-sm">© 2024 SomaliAI Gen. All rights reserved.</p>
               <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Systems Operational
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};