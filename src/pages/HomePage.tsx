import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroBanner from '../components/ui/HeroBanner';
import PropertyCard from '../components/ui/PropertyCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import AnimatedSection from '../components/ui/AnimatedSection';
import { properties } from '../data/properties';
import { testimonials } from '../data/testimonials';

const HomePage: React.FC = () => {
  const [searchRef, searchInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const [statsRef, statsInView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const featuredProperties = properties.filter(property => property.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroBanner />

      {/* Section recherche immobilière */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">Trouvez votre bien idéal</h2>
            <p className="text-gray-600 font-raleway max-w-2xl mx-auto">
              Utilisez notre moteur de recherche avancé pour trouver le bien qui correspond à vos critères en Provence.
            </p>
          </AnimatedSection>

          <motion.div
            ref={searchRef}
            initial={{ opacity: 0, y: 50 }}
            animate={searchInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white rounded-xl shadow-lg p-6 md:p-8 max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Type de bien</label>
                <select className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Tous types</option>
                  <option>Appartement</option>
                  <option>Maison</option>
                  <option>Villa</option>
                  <option>Terrain</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Localisation</label>
                <select className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Marseille</option>
                  <option>Aix-en-Provence</option>
                  <option>Cassis</option>
                  <option>La Ciotat</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Budget max</label>
                <select className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Sans limite</option>
                  <option>200 000 €</option>
                  <option>500 000 €</option>
                  <option>1 000 000 €</option>
                  <option>2 000 000 €</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Surface min</label>
                <select className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Indifférent</option>
                  <option>50 m²</option>
                  <option>100 m²</option>
                  <option>150 m²</option>
                  <option>200 m²</option>
                </select>
              </div>
            </div>

            <div className="mt-8 text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary hover:bg-opacity-90 text-white px-10 py-3 rounded-md font-medium text-lg transition-colors duration-300"
              >
                Rechercher
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section biens en vedette */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">Nos biens en vedette</h2>
            <p className="text-gray-600 font-raleway max-w-2xl mx-auto">
              Découvrez notre sélection de propriétés d'exception en Provence.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>

          <div className="text-center mt-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="bg-accent hover:bg-opacity-90 text-white px-8 py-3 rounded-md font-medium transition-colors duration-300"
            >
              Voir tous nos biens
            </motion.button>
          </div>
        </div>
      </section>

      {/* Section visite virtuelle */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center">
            <AnimatedSection className="w-full lg:w-1/2 mb-10 lg:mb-0" direction="left">
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Visite virtuelle d'un appartement"
                  className="rounded-xl shadow-xl w-full"
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-20 w-20 bg-primary rounded-full flex items-center justify-center shadow-lg cursor-pointer">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>

            <AnimatedSection className="w-full lg:w-1/2 lg:pl-16" direction="right" delay={0.3}>
              <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-6">Visite virtuelle immersive</h2>
              <p className="text-gray-600 font-raleway mb-8 text-lg">
                Explorez nos biens confortablement depuis chez vous grâce à notre technologie de visite virtuelle en 3D. 
                Une expérience immersive qui vous permet de visualiser chaque détail et de vous projeter dans votre futur chez-vous.
              </p>
              <ul className="mb-10 space-y-4">
                {['Visite 360° en haute définition', 'Navigation intuitive dans toutes les pièces', 'Mesures précises des espaces', 'Disponible 24h/24 et 7j/7'].map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (index * 0.1), duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                    <svg className="w-5 h-5 text-primary mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary hover:bg-opacity-90 text-white px-8 py-3 rounded-md font-medium transition-all duration-300"
              >
                Essayer une visite virtuelle
              </motion.button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section statistiques */}
      <section className="py-16 md:py-20 bg-dark text-white">
        <div 
          ref={statsRef}
          className="container mx-auto px-4 md:px-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '+1500', label: 'Biens vendus' },
              { value: '98%', label: 'Clients satisfaits' },
              { value: '15', label: 'Années d\'expérience' },
              { value: '+50', label: 'Professionnels' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold font-playfair text-primary mb-2">{stat.value}</div>
                <div className="text-lg font-raleway">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section témoignages */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">Ce que disent nos clients</h2>
            <p className="text-gray-600 font-raleway max-w-2xl mx-auto">
              Découvrez les expériences de nos clients qui ont trouvé leur bonheur immobilier grâce à notre agence.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Expertise */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-6">Notre expertise immobilière en Provence</h2>
              <p className="text-gray-600 font-raleway mb-8 text-lg">
                Depuis plus de 15 ans, notre équipe de professionnels passionnés met son expertise au service de vos projets immobiliers dans toute la région Provence-Alpes-Côte d'Azur.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {[
                  { title: 'Achat & Vente', description: 'Accompagnement personnalisé pour tous vos projets d\'acquisition ou de vente.' },
                  { title: 'Location', description: 'Gestion locative complète, de la recherche de locataires au suivi administratif.' },
                  { title: 'Investissement', description: 'Conseils personnalisés pour optimiser vos investissements immobiliers.' },
                  { title: 'Estimation', description: 'Évaluation précise de votre bien grâce à notre connaissance du marché local.' }
                ].map((service, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + (index * 0.1), duration: 0.5 }}
                    viewport={{ once: true }}
                    className="p-5 rounded-lg border border-gray-200 hover:border-primary hover:shadow-md transition-all duration-300"
                  >
                    <h3 className="font-bold text-xl mb-2">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </motion.div>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-accent hover:bg-opacity-90 text-white px-8 py-3 rounded-md font-medium transition-all duration-300"
              >
                En savoir plus
              </motion.button>
            </AnimatedSection>
            
            <AnimatedSection direction="right" delay={0.3}>
              <div className="relative">
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary rounded-lg"></div>
                <img
                  src="https://images.pexels.com/photos/1560065/pexels-photo-1560065.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="Équipe Maison de Provence"
                  className="rounded-lg shadow-xl relative z-10 w-full"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-lg"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Section newsletter et contact */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-dark to-dark/80 text-white">
        <div className="container mx-auto px-4 md:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-6">Restez informés de nos nouveaux biens</h2>
            <p className="mb-8 text-lg">
              Inscrivez-vous à notre newsletter pour recevoir en avant-première nos nouveaux biens et nos conseils immobiliers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl mx-auto">
              <input 
                type="email" 
                placeholder="Votre adresse email" 
                className="p-3 rounded-md flex-grow text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary hover:bg-opacity-90 text-white px-6 py-3 rounded-md font-medium transition-all duration-300 whitespace-nowrap"
              >
                S'inscrire
              </motion.button>
            </div>
            <p className="mt-4 text-sm text-gray-300">
              En vous inscrivant, vous acceptez notre politique de confidentialité.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
