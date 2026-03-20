import { motion } from 'motion/react';
import { ShoppingCart, MousePointerClick, MessageCircle } from 'lucide-react';

export default function HowToOrder() {
  const steps = [
    {
      icon: ShoppingCart,
      title: "Escolha seu sabor",
      description: "Navegue pela nossa seleção de linguiças artesanais e recheadas."
    },
    {
      icon: MousePointerClick,
      title: "Clique no botão",
      description: "Selecione o produto desejado e clique em 'Pedir no WhatsApp'."
    },
    {
      icon: MessageCircle,
      title: "Finalize o pedido",
      description: "Envie a mensagem automática e nossa equipe atenderá você rapidamente."
    }
  ];

  return (
    <section id="como-pedir" className="py-24 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
          >
            Como <span className="text-brand-gold italic font-light">Pedir</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Em apenas 3 passos simples, você garante o melhor sabor para sua mesa.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-gold/0 via-brand-gold/30 to-brand-gold/0 -translate-y-1/2 z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-brand-graphite border-2 border-brand-gold/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(197,160,89,0.15)] group-hover:shadow-[0_0_40px_rgba(197,160,89,0.3)] transition-all duration-500">
                  <Icon className="w-10 h-10 text-brand-gold" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-brand-gold text-brand-black font-bold flex items-center justify-center border-4 border-brand-black">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
