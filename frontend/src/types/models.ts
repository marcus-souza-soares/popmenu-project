// Types for the BiteBoss menu management system

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

export interface Menu {
  id: string;
  name: string;
  description: string;
  menuItems: MenuItem[];
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  cuisine: string;
  menus: Menu[];
}

export interface ImportLogEntry {
  menuItemName: string;
  status: "success" | "fail";
  message: string;
}
