export interface Product {
  title: string;
  category: string;
  author: string;
  description: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  sales: string;
  rating: string;
  image: string;
}

export const testProductData: Product[] = [
  { 
    title: "Neo-Tokyo Environment Kit", 
    category: "3D Asset", 
    author: "Might's Store Test",
    description: "Modular assets for high-end cinematic scenes.", 
    price: "599.99", 
    originalPrice: "789.99",
    discount: "24",
    sales: "15.5K+",
    rating: "4.5",
    image: "https://picsum.photos/seed/1/600/400" 
  },
  { 
    title: "Ultima UI System v2.0", 
    category: "Gaming", 
    author: "UI Labs",
    description: "Full interface suite for competitive shooters.", 
    price: "59.00", 
    originalPrice: "75.00",
    discount: "21",
    sales: "2.1K+",
    rating: "4.8",
    image: "https://picsum.photos/seed/2/600/400" 
  },
  { 
    title: "CPE241 Online Courses (แอบถ่ายตอนสอน)", 
    category: "Online Course", 
    author: "CPE241 Lover Store",
    description: "อย่าบอกอาจารย์ว่าเราแอบถ่ายตอนสอน", 
    price: "85.00", 
    sales: "850",
    rating: "5.0",
    image: "https://picsum.photos/seed/3/600/400" 
  },
];