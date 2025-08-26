// Données mockées pour les témoignages clients
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sophie Martin",
    role: "Propriétaire",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    content: "L'équipe de Maison de Provence a su vendre notre bien en un temps record et à un excellent prix. Leur connaissance du marché marseillais est impressionnante.",
    rating: 5
  },
  {
    id: 2,
    name: "Thomas Durand",
    role: "Acheteur récent",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    content: "Un accompagnement personnalisé du début à la fin. Ils ont su comprendre nos besoins et nous ont présenté uniquement des biens correspondant à nos critères.",
    rating: 5
  },
  {
    id: 3,
    name: "Émilie Blanc",
    role: "Investisseur",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    content: "En tant qu'investisseur, je cherchais des biens avec un bon potentiel locatif. Leur expertise m'a permis de trouver exactement ce que je cherchais.",
    rating: 4
  }
];
