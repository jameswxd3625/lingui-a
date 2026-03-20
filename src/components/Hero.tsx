import { motion } from 'motion/react';
import { generateWhatsAppLink } from '../constants';
import { ArrowRight, Flame } from 'lucide-react';

export default function Hero() {
  const handleScrollToProducts = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#produtos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex pt-48 md:pt-64 pb-20 overflow-hidden bg-brand-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1920"
          alt="Linguiças artesanais grelhadas"
          className="w-full h-full object-cover object-right opacity-60"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Flame className="text-brand-ember w-5 h-5" />
              <span className="text-brand-ember font-medium tracking-wider uppercase text-sm">Qualidade Premium</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6">
              Linguiças artesanais recheadas com <span className="text-brand-gold italic font-light">sabor de verdade</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
              Produção caseira, ingredientes selecionados e sabores irresistíveis para transformar qualquer churrasco ou refeição em um momento inesquecível.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={generateWhatsAppLink("Olá! Vim pelo site e quero fazer um pedido.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center bg-brand-gold text-brand-black px-8 py-4 rounded-full font-semibold text-lg overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(197,160,89,0.4)]"
              >
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
                <span className="relative flex items-center">
                  Quero pedir agora
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              
              <a
                href="#produtos"
                onClick={handleScrollToProducts}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-lg text-white border border-white/20 hover:bg-white/5 hover:border-brand-gold transition-all duration-300"
              >
                Ver sabores
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-black to-transparent z-10" />
    </section>
  );
}
