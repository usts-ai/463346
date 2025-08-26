// Données mockées pour les propriétés immobilières
export interface Property {
  id: number;
  title: string;
  address: string;
  price: number;
  description: string;
  surface: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  featured: boolean;
  type: 'apartment' | 'house' | 'villa' | 'land';
  status: 'for-sale' | 'for-rent' | 'sold';
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Villa de luxe avec vue sur la mer",
    address: "125 Boulevard du Prado, 13008 Marseille",
    price: 1250000,
    description: "Magnifique villa contemporaine offrant une vue panoramique sur la Méditerranée. Profitez d'un espace de vie lumineux et spacieux, d'une piscine à débordement et d'un jardin paysager.",
    surface: 280,
    bedrooms: 5,
    bathrooms: 4,
    images: [
      "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    featured: true,
    type: "villa",
    status: "for-sale"
  },
  {
    id: 2,
    title: "Appartement rénové dans le Vieux-Port",
    address: "45 Quai des Belges, 13001 Marseille",
    price: 450000,
    description: "Charmant appartement entièrement rénové situé au cœur du Vieux-Port. Cet espace de caractère allie le charme de l'ancien et le confort moderne avec des prestations haut de gamme.",
    surface: 95,
    bedrooms: 3,
    bathrooms: 2,
    images: [
      "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    featured: true,
    type: "apartment",
    status: "for-sale"
  },
  {
    id: 3,
    title: "Maison de ville avec jardin",
    address: "28 Rue Paradis, 13006 Marseille",
    price: 680000,
    description: "Belle maison de ville avec jardin privatif au cœur d'un quartier résidentiel prisé. Cette propriété offre un cadre de vie idéal pour une famille, proche de toutes commodités.",
    surface: 160,
    bedrooms: 4,
    bathrooms: 2,
    images: [
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    featured: false,
    type: "house",
    status: "for-sale"
  },
  {
    id: 4,
    title: "Appartement moderne avec terrasse",
    address: "56 Avenue du Prado, 13008 Marseille",
    price: 3500,
    description: "Superbe appartement contemporain avec une grande terrasse offrant une vue dégagée. Cet espace lumineux est idéal pour profiter du climat méditerranéen et recevoir vos amis.",
    surface: 110,
    bedrooms: 3,
    bathrooms: 2,
    images: [
      "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1428348/pexels-photo-1428348.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    featured: true,
    type: "apartment",
    status: "for-rent"
  },
  {
    id: 5,
    title: "Villa d'architecte avec piscine",
    address: "15 Chemin des Calanques, 13009 Marseille",
    price: 1850000,
    description: "Exceptionnelle villa d'architecte nichée dans un environnement privilégié. Cette propriété d'exception offre des prestations haut de gamme, une piscine à débordement et un jardin méditerranéen.",
    surface: 320,
    bedrooms: 6,
    bathrooms: 5,
    images: [
      "https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/221024/pexels-photo-221024.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    featured: false,
    type: "villa",
    status: "for-sale"
  },
  {
    id: 6,
    title: "Loft industriel proche La Joliette",
    address: "78 Boulevard de Dunkerque, 13002 Marseille",
    price: 520000,
    description: "Magnifique loft dans un ancien bâtiment industriel entièrement réhabilité. Cet espace atypique offre de beaux volumes et une atmosphère unique, à proximité du quartier dynamique de La Joliette.",
    surface: 135,
    bedrooms: 2,
    bathrooms: 2,
    images: [
      "https://images.pexels.com/photos/1098982/pexels-photo-1098982.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/1918291/pexels-photo-1918291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    featured: true,
    type: "apartment",
    status: "for-sale"
  }
];
