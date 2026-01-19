
export type Category = 
  | 'All' 
  | 'Apple' 
  | 'Xiaomi' 
  | 'Poco' 
  | 'Samsung' 
  | 'Motorola' 
  | 'Semi-Novos' 
  | 'Informática' 
  | 'Relógios' 
  | 'JBL' 
  | 'Perfumes' 
  | 'Acessórios'
  | 'IWILL';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  description: string;
  images: string[];
  specs: {
    screen?: string;
    processor?: string;
    camera?: string;
    battery?: string;
    storage?: string;
    memory?: string;
    health?: string;
    condition?: string;
    [key: string]: string | undefined;
  };
  inStock: boolean;
  isUsed?: boolean;
  health?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
