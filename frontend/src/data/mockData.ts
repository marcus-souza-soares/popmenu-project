import { Restaurant, MenuItem } from "@/types/models";

const sharedItems: MenuItem[] = [
  { id: "mi-1", name: "Classic Bruschetta", description: "Fresh tomatoes, basil and olive oil on toasted Italian bread", price: 18.90, category: "Appetizers", available: true },
  { id: "mi-2", name: "Beef Carpaccio", description: "Thin slices of beef with capers, arugula and parmesan", price: 34.90, category: "Appetizers", available: true },
  { id: "mi-3", name: "Mushroom Risotto", description: "Arborio rice with mixed mushrooms and black truffle", price: 52.90, category: "Main Courses", available: true },
  { id: "mi-4", name: "Grilled Salmon", description: "With seasonal vegetables and passion fruit sauce", price: 62.90, category: "Main Courses", available: true },
  { id: "mi-5", name: "Tiramisu", description: "Classic Italian dessert with mascarpone and espresso", price: 24.90, category: "Desserts", available: true },
  { id: "mi-6", name: "Panna Cotta", description: "With red berry compote", price: 22.90, category: "Desserts", available: false },
  { id: "mi-7", name: "Beef Parmesan", description: "With white rice and fries", price: 48.90, category: "Main Courses", available: true },
  { id: "mi-8", name: "Caesar Salad", description: "Romaine lettuce, croutons, parmesan and Caesar dressing", price: 28.90, category: "Appetizers", available: true },
];

export const mockRestaurants: Restaurant[] = [
  {
     id: "r-1",
     name: "Bella Vita Trattoria",
     address: "Augusta Street, 1200 - São Paulo, SP",
     cuisine: "Italian",
     menus: [
       {
         id: "m-1",
         name: "Main Menu",
         description: "Dishes served throughout the day",
         menuItems: [sharedItems[0], sharedItems[1], sharedItems[2], sharedItems[3], sharedItems[4]],
       },
       {
         id: "m-2",
         name: "Executive Menu",
         description: "Quick lunch options",
         menuItems: [sharedItems[0], sharedItems[6], sharedItems[7]],
       },
     ],
   },
  {
     id: "r-2",
     name: "Flavor & Art",
     address: "Paulista Avenue, 900 - São Paulo, SP",
     cuisine: "Contemporary",
     menus: [
       {
         id: "m-3",
         name: "Tasting Menu",
         description: "Complete chef experience",
         menuItems: [sharedItems[1], sharedItems[2], sharedItems[3], sharedItems[4], sharedItems[5]],
       },
     ],
   },
  {
     id: "r-3",
     name: "Porto House",
     address: "Oscar Freire Street, 450 - São Paulo, SP",
     cuisine: "Portuguese",
     menus: [
       {
         id: "m-4",
         name: "Lunch Menu",
         description: "Midday specials",
         menuItems: [sharedItems[6], sharedItems[7], sharedItems[5]],
       },
       {
         id: "m-5",
         name: "Dinner Menu",
         description: "Evening special dishes",
         menuItems: [sharedItems[1], sharedItems[3], sharedItems[4]],
       },
     ],
   },
];
