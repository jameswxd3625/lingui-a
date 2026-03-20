import { motion } from 'motion/react';
import { DIFFERENTIALS } from '../constants';
import * as Icons from 'lucide-react';

export default function Differentials() {
  return (
    <section id="diferenciais" className="py-24 bg-brand-graphite relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(var(--color-brand-gold) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-white mb-4"
          >
            Por que escolher <span className="text-brand-gold italic font-light">Segredos Caseiros?</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Nossa dedicação à qualidade e ao sabor autêntico faz toda a diferença.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {DIFFERENTIALS.map((diff, index) => {
            const Icon = Icons[diff.icon as keyof typeof Icons] as React.ElementType;
            
            return (
              <motion.div
                key={diff.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col items-center text-center p-8 rounded-2xl bg-brand-black/50 border border-white/5 hover:border-brand-gold/20 transition-all duration-300 hover:bg-brand-black"
              >
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 transition-colors duration-300">
                  {Icon && <Icon className="w-8 h-8 text-brand-gold" />}
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3 group-hover:text-brand-gold transition-colors">
                  {diff.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {diff.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
