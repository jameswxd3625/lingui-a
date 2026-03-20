import { motion } from 'motion/react';
import { generateWhatsAppLink } from '../constants';

export default function Header() {
  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Produtos', href: '#produtos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Como Pedir', href: '#como-pedir' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="absolute top-0 left-0 w-full z-50 pt-6 md:pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24 md:h-32">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 flex items-center"
          >
            <a href="#inicio" onClick={(e) => handleNavClick(e, '#inicio')} className="flex items-center">
              <img src="/logo.png" alt="Segredos Caseiros" className="h-24 md:h-32 w-auto object-contain drop-shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-[2.0] md:scale-[2.8] origin-top-left" />
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center"
          >
            <a
              href={generateWhatsAppLink("Olá! Vim pelo site e quero fazer um pedido.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-gold-light text-brand-black px-4 md:px-6 py-2 md:py-2.5 rounded-full font-semibold text-xs md:text-sm transition-all duration-300 shadow-[0_0_15px_rgba(197,160,89,0.3)] hover:shadow-[0_0_25px_rgba(197,160,89,0.5)] whitespace-nowrap"
            >
              Pedir no WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
