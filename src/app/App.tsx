import { useState } from 'react';
import { Search } from 'lucide-react';
import { MenuItem, MenuItemType } from './components/MenuItem';
import { Cart, CartItem } from './components/Cart';
import { OrderTypeModal } from './components/OrderTypeModal';
import { CheckoutModal, OrderDetails } from './components/CheckoutModal';
import { OrderConfirmation } from './components/OrderConfirmation';
import { Login } from './components/Login';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const menuData: MenuItemType[] = [
  // STARTERS
  {
    id: 1,
    name: "Simple Salted Fries",
    description: "Crispy golden fries with a sprinkle of salt",
    price: 70,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllc3xlbnwxfHx8fDE3Njc1MDgxODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "starters"
  },
  {
    id: 2,
    name: "Peri Peri Fries",
    description: "Spicy peri peri seasoned fries",
    price: 90,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllc3xlbnwxfHx8fDE3Njc1MDgxODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "starters"
  },
  {
    id: 3,
    name: "Peri Peri with Cheese",
    description: "Peri peri fries loaded with melted cheese",
    price: 100,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllc3xlbnwxfHx8fDE3Njc1MDgxODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "starters"
  },
  {
    id: 4,
    name: "Tandoori Fries",
    description: "Fries with tangy tandoori seasoning",
    price: 100,
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllc3xlbnwxfHx8fDE3Njc1MDgxODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "starters"
  },
  {
    id: 5,
    name: "Nachos Veg Supreme",
    description: "Cheese with dressing of onion, capsicum, tomato",
    price: 79,
    image: "https://images.unsplash.com/photo-1669624272709-c5b91f66b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWNob3MlMjBjaGVlc2V8ZW58MXx8fHwxNzY3NTIxNDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "starters"
  },
  {
    id: 6,
    name: "Nachos Peri Prime",
    description: "Peri peri plus cheese with selected veggies",
    price: 89,
    image: "https://images.unsplash.com/photo-1669624272709-c5b91f66b1b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWNob3MlMjBjaGVlc2V8ZW58MXx8fHwxNzY3NTIxNDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "starters"
  },
  
  // MAIN COURSE - PIZZA
  {
    id: 7,
    name: "Margherita Pizza",
    description: "Mozzarella cheese",
    price: 199,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzY3NTk5MDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 8,
    name: "Cheese Corn Pizza",
    description: "Corn, cheese",
    price: 219,
    image: "https://images.unsplash.com/photo-1560009354-49952b965be2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwcGl6emF8ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 9,
    name: "Mexican Delight Pizza",
    description: "Mexican spices with cheese and veggies",
    price: 229,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzY3NTk5MDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  
  // BURGERS
  {
    id: 10,
    name: "Aloo Tikki Burger",
    description: "Classic potato patty burger",
    price: 50,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBidXJnZXJ8ZW58MXx8fHwxNzY3NTYwMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 11,
    name: "Cheese Aloo Tikki Burger",
    description: "Aloo tikki with melted cheese",
    price: 60,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBidXJnZXJ8ZW58MXx8fHwxNzY3NTYwMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 12,
    name: "Veg Classic Burger",
    description: "Classic veggie patty burger",
    price: 70,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBidXJnZXJ8ZW58MXx8fHwxNzY3NTYwMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 13,
    name: "Veg Peri Peri Burger",
    description: "Spicy peri peri veggie burger",
    price: 80,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBidXJnZXJ8ZW58MXx8fHwxNzY3NTYwMjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  
  // GRILL SANDWICHES
  {
    id: 14,
    name: "Veg Cheese Grill",
    description: "Grilled sandwich with vegetables and cheese",
    price: 80,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 15,
    name: "Chille Cheese Grill",
    description: "Spicy chilli with melted cheese",
    price: 80,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 16,
    name: "Aloo Matar Grill",
    description: "Potato and peas grilled sandwich",
    price: 90,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 17,
    name: "Paneer Tikka Grill",
    description: "Paneer tikka grilled sandwich",
    price: 100,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 18,
    name: "Mexican Grill",
    description: "Mexican style grilled sandwich",
    price: 110,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 19,
    name: "Veg Toofani Grill",
    description: "Loaded veggie storm sandwich",
    price: 120,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 20,
    name: "Café Special Grill",
    description: "Our signature grilled sandwich",
    price: 130,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 21,
    name: "Bombay Special",
    description: "Selected Mexican veg with special sauce and veg tikki crunch, chips",
    price: 160,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  {
    id: 22,
    name: "Café Special",
    description: "Premium cafe special combo",
    price: 170,
    image: "https://images.unsplash.com/photo-1475090169767-40ed8d18f67d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FuZHdpY2h8ZW58MXx8fHwxNzY3NTI0MTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "maincourse"
  },
  
  // DESSERTS - SIZZLING
  {
    id: 23,
    name: "Sizzling Star",
    description: "Chocolate brownie served with vanilla ice cream",
    price: 99,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 24,
    name: "Sizzling Chocobar",
    description: "Chocolate brownie served with choco bar",
    price: 119,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 25,
    name: "Oreo Crunch",
    description: "Chocolate brownie loaded with Oreo cookies and vanilla ice cream",
    price: 129,
    image: "https://images.unsplash.com/photo-1653750660628-49a3414cf892?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmVvJTIwYnJvd25pZXxlbnwxfHx8fDE3Njc2MDMyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 26,
    name: "Nuttela Thunder",
    description: "Chocolate brownie loaded with Nutella and vanilla ice cream and choco toppings",
    price: 179,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 27,
    name: "Sizzling Boat",
    description: "Chocolate brownie loaded with triple chocolate and choco balls and vanilla ice cream",
    price: 199,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  
  // MUD BROWNIE
  {
    id: 28,
    name: "Mud Brownie",
    description: "Rich chocolate mud brownie",
    price: 99,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 29,
    name: "Mud Brownie with Vanilla Ice Cream",
    description: "Mud brownie topped with vanilla ice cream",
    price: 119,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  
  // FUDGE BROWNIE
  {
    id: 30,
    name: "White Chocolate Fudge Brownie",
    description: "Fudge brownie with white chocolate",
    price: 149,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 31,
    name: "Dark Chocolate Fudge Brownie",
    description: "Fudge brownie with dark chocolate",
    price: 149,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  {
    id: 32,
    name: "Triple Chocolate Fudge Brownie",
    description: "Fudge brownie with triple chocolate",
    price: 149,
    image: "https://images.unsplash.com/photo-1702827402754-b1aef85e052a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicm93bmllJTIwaWNlJTIwY3JlYW18ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "desserts"
  },
  
  // BEVERAGES - MILKSHAKES
  {
    id: 33,
    name: "Chocolate Milkshake",
    description: "350 ML creamy chocolate shake",
    price: 80,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtaWxrc2hha2V8ZW58MXx8fHwxNzY3NTk2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 34,
    name: "Mango Milkshake",
    description: "350 ML fresh mango shake",
    price: 80,
    image: "https://images.unsplash.com/photo-1655476148304-1d1214683af4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5nbyUyMG1pbGtzaGFrZXxlbnwxfHx8fDE3Njc2MDMyMTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 35,
    name: "Strawberry Milkshake",
    description: "350 ML strawberry shake",
    price: 80,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtaWxrc2hha2V8ZW58MXx8fHwxNzY3NTk2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 36,
    name: "Pineapple Milkshake",
    description: "350 ML pineapple shake",
    price: 80,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtaWxrc2hha2V8ZW58MXx8fHwxNzY3NTk2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 37,
    name: "Watermelon Milkshake",
    description: "350 ML watermelon shake",
    price: 90,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtaWxrc2hha2V8ZW58MXx8fHwxNzY3NTk2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 38,
    name: "Saffron Milkshake",
    description: "350 ML saffron flavored shake",
    price: 100,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBtaWxrc2hha2V8ZW58MXx8fHwxNzY3NTk2ODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  
  // HOT SPECIAL
  {
    id: 39,
    name: "Hot Coffee",
    description: "200 ML freshly brewed hot coffee",
    price: 50,
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBjb2ZmZWV8ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 40,
    name: "Hot Chocolate",
    description: "200 ML rich hot chocolate",
    price: 50,
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBjb2ZmZWV8ZW58MXx8fHwxNzY3NjAzMjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  
  // MOJITO
  {
    id: 41,
    name: "Mint Mojito",
    description: "Refreshing mint mojito",
    price: 70,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 42,
    name: "Blue Curacao Mojito",
    description: "Blue curacao flavored mojito",
    price: 70,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 43,
    name: "Strawberry Mojito",
    description: "Sweet strawberry mojito",
    price: 80,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 44,
    name: "Watermelon Mojito",
    description: "Fresh watermelon mojito",
    price: 80,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 45,
    name: "Kiwi Mojito",
    description: "Tangy kiwi mojito",
    price: 80,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 46,
    name: "Chilli Guava Mojito",
    description: "Spicy chilli guava mojito",
    price: 90,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  },
  {
    id: 47,
    name: "Spicy Mango Mojito",
    description: "Spicy mango mojito",
    price: 90,
    image: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBkcmlua3xlbnwxfHx8fDE3Njc1OTQ3NTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "beverages"
  }
];

const categories = [
  { id: 'all', name: 'All Items' },
  { id: 'starters', name: 'Starters' },
  { id: 'maincourse', name: 'Main Course' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'beverages', name: 'Beverages' }
];

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isOrderTypeModalOpen, setIsOrderTypeModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway' | null>(null);
  const [orderNumber, setOrderNumber] = useState('');

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCartItems([]);
  };

  const handleAddToCart = (item: MenuItemType) => {
    setCartItems(prev => {
      const existing = prev.find(cartItem => cartItem.item.id === item.id);
      if (existing) {
        return prev.map(cartItem =>
          cartItem.item.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(cartItem => cartItem.item.id !== itemId));
    } else {
      setCartItems(prev =>
        prev.map(cartItem =>
          cartItem.item.id === itemId
            ? { ...cartItem, quantity }
            : cartItem
        )
      );
    }
  };

  const handleRemoveItem = (itemId: number) => {
    setCartItems(prev => prev.filter(cartItem => cartItem.item.id !== itemId));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsOrderTypeModalOpen(true);
  };

  const handleSelectOrderType = (type: 'dine-in' | 'takeaway') => {
    setOrderType(type);
    setIsOrderTypeModalOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handleConfirmOrder = (details: OrderDetails) => {
    const orderNum = 'ORD' + Date.now().toString().slice(-6);
    setOrderNumber(orderNum);
    setIsCheckoutModalOpen(false);
    setIsConfirmationOpen(true);
  };

  const handleConfirmationClose = () => {
    setIsConfirmationOpen(false);
    setCartItems([]);
    setOrderType(null);
  };

  const getItemQuantity = (itemId: number) => {
    return cartItems.find(cartItem => cartItem.item.id === itemId)?.quantity || 0;
  };

  const filteredMenu = menuData.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalItems = cartItems.reduce((sum, { quantity }) => sum + quantity, 0);
  const totalAmount = cartItems.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0) * 1.05;

  // Show login page if user is not logged in
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header 
        totalItems={totalItems} 
        onCartClick={() => setIsCartOpen(true)}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMenu.map(item => (
            <MenuItem
              key={item.id}
              item={item}
              onAddToCart={handleAddToCart}
              quantity={getItemQuantity(item.id)}
              onUpdateQuantity={handleUpdateQuantity}
            />
          ))}
        </div>

        {filteredMenu.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p>No items found matching your search.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart */}
      <Cart
        items={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveItem}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={handleCheckout}
        orderType={orderType}
      />

      {/* Order Type Modal */}
      <OrderTypeModal
        isOpen={isOrderTypeModalOpen}
        onClose={() => setIsOrderTypeModalOpen(false)}
        onSelectOrderType={handleSelectOrderType}
      />

      {/* Checkout Modal */}
      {orderType && (
        <CheckoutModal
          isOpen={isCheckoutModalOpen}
          onClose={() => setIsCheckoutModalOpen(false)}
          items={cartItems}
          orderType={orderType}
          onConfirmOrder={handleConfirmOrder}
        />
      )}

      {/* Order Confirmation */}
      {orderType && (
        <OrderConfirmation
          isOpen={isConfirmationOpen}
          onClose={handleConfirmationClose}
          orderType={orderType}
          orderNumber={orderNumber}
          totalAmount={totalAmount}
        />
      )}
    </div>
  );
}
