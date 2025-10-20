
export interface MenuItem {
  name: string;
  description: string;
  price: string;
  tags: string[];
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export interface Product {
  id: number;
  name:string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Location {
    name: string;
    address: string;
    phone: string;
    hours: string[];
    mapImage: string;
}

export interface EventInfo {
    title: string;
    description: string;
    image: string;
}
