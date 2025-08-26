import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuVariants = {
    open: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.07, delayChildren: 0.2 }
    },
    closed: {
      opacity: 0,
      y: -20,
      transition: { staggerChildren: 0.05, staggerDirection: -1 }
    }
  };

  const itemVariants = {
    open: {
      y: 0,
      opacity: 1,
      transition: {
        y: { stiffness: 1000, velocity: -100 }
      }
    },
    closed: {
      y: 50,
      opacity: 0,
      transition: {
        y: { stiffness: 1000 }
      }
    }
  };
  
  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="text-2xl md:text-3xl font-bold font-playfair text-primary">
              <span className={`transition-colors duration-300 ${isScrolled ? 'text-primary' : 'text-white'}`}>
                Maison de Provence
              </span>
            </div>
          </motion.div>
          
          {/* Desktop Navigation */}
          <motion.nav 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="hidden md:flex items-center space-x-8"
          >
            {['Accueil', 'Nos Biens', 'Notre Agence', 'Visite Virtuelle', 'Contact'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ scale: 1.05 }}
                className={`font-raleway font-medium transition-colors duration-300 ${
                  isScrolled ? 'text-secondary hover:text-primary' : 'text-white hover:text-primary'
                }`}
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-primary hover:bg-opacity-90 text-white px-6 py-2 rounded-md font-raleway font-medium transition-all duration-300 transform hover:-translate-y-1"
            >
              Estimation gratuite
            </motion.button>
          </motion.nav>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 focus:outline-none ${
                isScrolled ? 'text-secondary' : 'text-white'
              }`}
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <motion.div
        initial="closed"
        animate={isMenuOpen ? "open" : "closed"}
        variants={menuVariants}
        className={`absolute top-full left-0 right-0 bg-white shadow-md md:hidden ${
          isMenuOpen ? 'block' : 'hidden'
        }`}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col space-y-3">
            {['Accueil', 'Nos Biens', 'Notre Agence', 'Visite Virtuelle', 'Contact'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                variants={itemVariants}
                className="font-raleway font-medium py-2 text-secondary hover:text-primary border-b border-gray-100 last:border-b-0"
              >
                {item}
              </motion.a>
            ))}
            <motion.button
              variants={itemVariants}
              className="bg-primary hover:bg-opacity-90 text-white px-6 py-2 rounded-md font-raleway font-medium transition-all duration-300 self-start mt-2"
            >
              Estimation gratuite
            </motion.button>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

export default Header;
