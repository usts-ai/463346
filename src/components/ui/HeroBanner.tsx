import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import PropertyModel from '../3d/PropertyModel';

const HeroBanner: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      await controls.start("visible");
    };
    sequence();
  }, [controls]);

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.5,
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 1,
        duration: 1,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 1.3,
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0px 8px 15px rgba(0, 0, 0, 0.2)",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-dark to-black">
      {/* Overlay pour assombrir légèrement l'image */}
      <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
      
      {/* Image de fond avec effet parallax */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src="https://images.pexels.com/photos/7031406/pexels-photo-7031406.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Vue de Marseille"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="absolute inset-0 flex flex-col justify-center z-20">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 text-white mb-10 md:mb-0">
            <motion.h1
              initial="hidden"
              animate={controls}
              variants={titleVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-playfair leading-tight mb-6"
            >
              Votre Rêve <span className="text-primary">Immobilier</span> en Provence
            </motion.h1>
            
            <motion.p
              initial="hidden"
              animate={controls}
              variants={subtitleVariants}
              className="text-lg sm:text-xl font-raleway font-light mb-8 max-w-xl"
            >
              Découvrez des biens d'exception à Marseille et ses environs, accompagnés par nos experts passionnés par la région Provence-Alpes-Côte d'Azur.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.button
                initial="hidden"
                animate={controls}
                variants={buttonVariants}
                whileHover="hover"
                className="bg-primary text-white px-8 py-3 rounded-md font-raleway font-medium text-lg"
              >
                Découvrir nos biens
              </motion.button>
              
              <motion.button
                initial="hidden"
                animate={controls}
                variants={buttonVariants}
                whileHover="hover"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-raleway font-medium text-lg"
              >
                Visite virtuelle
              </motion.button>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="w-full max-w-lg"
            >
              <PropertyModel className="h-[400px]" />
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white flex flex-col items-center"
      >
        <p className="mb-2 text-sm font-raleway">Découvrir</p>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroBanner;
