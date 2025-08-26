import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={footerAnimation}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {/* À propos */}
          <motion.div variants={itemAnimation} className="space-y-4">
            <h3 className="text-xl font-playfair font-bold text-primary mb-4">Maison de Provence</h3>
            <p className="text-gray-300 font-raleway">
              Votre agence immobilière de confiance à Marseille depuis 2010. 
              Nous vous accompagnons dans tous vos projets immobiliers avec passion et expertise.
            </p>
            <div className="flex space-x-4 pt-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -5, color: '#D2B48C' }}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10zm-2 0a8 8 0 1 0-16 0 8 8 0 0 0 16 0z" clipRule="evenodd" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div variants={itemAnimation} className="space-y-4">
            <h3 className="text-xl font-playfair font-bold text-primary mb-4">Liens rapides</h3>
            <ul className="space-y-2 font-raleway">
              {['Accueil', 'Nos Biens', 'Notre Agence', 'Visite Virtuelle', 'Contact'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    className="text-gray-300 hover:text-primary transition-colors duration-300 flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Nos services */}
          <motion.div variants={itemAnimation} className="space-y-4">
            <h3 className="text-xl font-playfair font-bold text-primary mb-4">Nos services</h3>
            <ul className="space-y-2 font-raleway">
              {['Achat', 'Vente', 'Location', 'Gestion locative', 'Estimation gratuite', 'Conseils patrimoniaux'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    className="text-gray-300 hover:text-primary transition-colors duration-300 flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemAnimation} className="space-y-4">
            <h3 className="text-xl font-playfair font-bold text-primary mb-4">Nous contacter</h3>
            <div className="space-y-3 font-raleway">
              <p className="flex items-center text-gray-300">
                <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                125 Boulevard du Prado, 13008 Marseille
              </p>
              <p className="flex items-center text-gray-300">
                <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +33 4 91 XX XX XX
              </p>
              <p className="flex items-center text-gray-300">
                <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                contact@maisondeprovence.fr
              </p>
              <p className="flex items-center text-gray-300">
                <svg className="w-5 h-5 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Lun-Ven: 9h-19h | Sam: 10h-17h
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Barre de séparation */}
        <div className="border-t border-gray-700 my-8"></div>
        
        {/* Mentions légales et copyright */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 font-raleway"
        >
          <div className="mb-4 md:mb-0">
            © {new Date().getFullYear()} Maison de Provence. Tous droits réservés.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-primary transition-colors duration-300">Mentions légales</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">Politique de confidentialité</a>
            <a href="#" className="hover:text-primary transition-colors duration-300">CGV</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
