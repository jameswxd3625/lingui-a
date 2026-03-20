import { motion } from 'motion/react';
import { PRODUCTS, generateWhatsAppLink } from '../constants';
import { ShoppingBag } from 'lucide-react';

export default function Products() {
  return (
    <section id="produtos" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
          >
            Nossos <span className="text-brand-gold italic font-light">Sabores</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Escolha sua linguiça artesanal favorita e surpreenda-se com a qualidade dos nossos ingredientes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-brand-graphite rounded-2xl overflow-hidden border border-white/5 hover:border-brand-gold/30 transition-all duration-500 hover:shadow-[0_10px_40px_-15px_rgba(197,160,89,0.3)] flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite to-transparent z-10" />
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow relative z-20 -mt-12 bg-gradient-to-t from-brand-graphite via-brand-graphite to-transparent">
                <h3 className="text-2xl font-serif font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>
                
                <a
                  href={generateWhatsAppLink(product.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center bg-white/5 hover:bg-brand-gold text-white hover:text-brand-black px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(197,160,89,0.4)]"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Pedir no WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
