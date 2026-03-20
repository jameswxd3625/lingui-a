import { INSTAGRAM_LINK, generateWhatsAppLink } from '../constants';
import { Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-12">
          {/* Brand Info */}
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <a href="#inicio" className="inline-block mb-6">
              <img src="/logo.png" alt="Segredos Caseiros" className="h-64 md:h-96 w-auto object-contain drop-shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-[1.3] md:scale-[1.6] origin-top md:origin-top-left" />
            </a>
            <p className="text-gray-400 max-w-xs mx-auto md:mx-0 leading-relaxed">
              Linguiças artesanais e recheadas, feitas com paixão e ingredientes selecionados para o seu churrasco.
            </p>
          </div>

          {/* Social & Contact */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <h4 className="text-white font-serif font-semibold text-lg mb-2">Conecte-se conosco</h4>
            <div className="flex space-x-4">
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-brand-graphite border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold/50 transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={generateWhatsAppLink("Olá! Vim pelo site e quero fazer um pedido.")}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-brand-graphite border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold/50 transition-all duration-300 hover:scale-110"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} Segredos Caseiros. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com excelência.</p>
        </div>
      </div>
    </footer>
  );
}
