import { motion } from 'motion/react';
import { generateWhatsAppLink } from '../constants';
import { MessageCircle } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-32 bg-brand-black overflow-hidden flex items-center justify-center">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/90 to-brand-black z-10" />
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=1920"
          alt="Churrasco premium"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-brand-graphite/80 backdrop-blur-md border border-brand-gold/20 rounded-3xl p-10 md:p-16 shadow-[0_0_50px_rgba(197,160,89,0.15)]"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Peça agora e leve mais <span className="text-brand-gold italic font-light">sabor</span> para sua mesa
          </h2>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Escolha seu sabor favorito e faça seu pedido agora mesmo. Transforme sua refeição com a verdadeira linguiça artesanal.
          </p>

          <a
            href={generateWhatsAppLink("Olá! Vim pelo site e quero fazer um pedido.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center bg-brand-gold text-brand-black px-10 py-5 rounded-full font-bold text-xl overflow-hidden transition-all hover:scale-105 shadow-[0_0_30px_rgba(197,160,89,0.5)]"
          >
            <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-72 group-hover:h-72 opacity-10"></span>
            <span className="relative flex items-center">
              <MessageCircle className="w-6 h-6 mr-3" />
              Falar no WhatsApp
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
