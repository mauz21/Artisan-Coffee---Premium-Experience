
export interface CoffeeProduct {
  id: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  image: string;
  features: string[];
}

export interface FeatureHighlight {
  title: string;
  description: string;
  position: 'left' | 'right';
}
