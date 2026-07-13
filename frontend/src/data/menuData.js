const menuData = [
  {
    title: "Veg",
    items: [
      {
        id: 1,
        name: "Paneer Butter Masala",
        description: "Creamy tomato gravy",
        half: 220,
        full: 390,
      },
      {
        id: 2,
        name: "Kadai Paneer",
        description: "Spicy cottage cheese",
        half: 240,
        full: 420,
      },
      {
        id: 3,
        name: "Dal Makhani",
        description: "Slow cooked black lentils",
        half: 180,
        full: 320,
      },
      {
        id: 4,
        name: "Shahi Paneer",
        description: "Rich creamy paneer curry",
        half: 240,
        full: 420,
      },
      {
        id: 5,
        name: "Palak Paneer",
        description: "Spinach and cottage cheese",
        half: 210,
        full: 380,
      },
    ],
  },

  {
    title: "Non Veg",
    items: [
      {
        id: 6,
        name: "Butter Chicken",
        description: "Creamy chicken curry",
        half: 280,
        full: 480,
      },
      {
        id: 7,
        name: "Chicken Curry",
        description: "Traditional style",
        half: 260,
        full: 430,
      },
      {
        id: 8,
        name: "Chicken Korma",
        description: "Mild creamy curry",
        half: 290,
        full: 490,
      },
      {
        id: 9,
        name: "Mutton Curry",
        description: "Slow cooked mutton",
        half: 380,
        full: 650,
      },
      {
        id: 10,
        name: "Fish Curry",
        description: "Fresh fish in spicy gravy",
        half: 300,
        full: 520,
      },
    ],
  },

  {
    title: "Biryani",
    items: [
      {
        id: 11,
        name: "Veg Biryani",
        description: "Hyderabadi style",
        half: 180,
        full: 340,
      },
      {
        id: 12,
        name: "Chicken Biryani",
        description: "Chef's special",
        half: 230,
        full: 420,
      },
      {
        id: 13,
        name: "Mutton Biryani",
        description: "Slow cooked dum biryani",
        half: 320,
        full: 590,
      },
      {
        id: 14,
        name: "Egg Biryani",
        description: "Boiled eggs with basmati rice",
        half: 170,
        full: 320,
      },
      {
        id: 15,
        name: "Paneer Biryani",
        description: "Spiced paneer rice",
        half: 200,
        full: 360,
      },
    ],
  },

  {
    title: "Chinese",
    items: [
      {
        id: 16,
        name: "Veg Hakka Noodles",
        description: "Stir-fried noodles",
        half: 150,
        full: 260,
      },
      {
        id: 17,
        name: "Chicken Hakka Noodles",
        description: "Chicken tossed noodles",
        half: 190,
        full: 320,
      },
      {
        id: 18,
        name: "Veg Fried Rice",
        description: "Classic fried rice",
        half: 150,
        full: 250,
      },
      {
        id: 19,
        name: "Chicken Fried Rice",
        description: "Loaded with chicken",
        half: 190,
        full: 320,
      },
      {
        id: 20,
        name: "Chilli Paneer",
        description: "Spicy Indo-Chinese",
        half: 180,
        full: 330,
      },
    ],
  },

  {
    title: "Rolls",
    items: [
      {
        id: 21,
        name: "Paneer Roll",
        description: "Stuffed with paneer",
        half: 90,
        full: 150,
      },
      {
        id: 22,
        name: "Chicken Roll",
        description: "Spicy chicken filling",
        half: 120,
        full: 180,
      },
      {
        id: 23,
        name: "Egg Roll",
        description: "Classic Kolkata style",
        half: 80,
        full: 140,
      },
      {
        id: 24,
        name: "Double Egg Roll",
        description: "Extra egg stuffing",
        half: 110,
        full: 170,
      },
      {
        id: 25,
        name: "Veg Roll",
        description: "Mixed vegetable filling",
        half: 80,
        full: 130,
      },
    ],
  },

  {
    title: "Roti",
    items: [
      {
        id: 26,
        name: "Tandoori Roti",
        description: "Fresh from tandoor",
        half: 20,
        full: 40,
      },
      {
        id: 27,
        name: "Butter Roti",
        description: "Butter coated",
        half: 30,
        full: 50,
      },
      {
        id: 28,
        name: "Butter Naan",
        description: "Soft naan",
        half: 40,
        full: 70,
      },
      {
        id: 29,
        name: "Garlic Naan",
        description: "Garlic flavored",
        half: 50,
        full: 80,
      },
      {
        id: 30,
        name: "Lachha Paratha",
        description: "Layered bread",
        half: 50,
        full: 80,
      },
    ],
  },

  {
    title: "Thali",
    items: [
      {
        id: 31,
        name: "Veg Thali",
        description: "Complete vegetarian meal",
        half: 180,
        full: 280,
      },
      {
        id: 32,
        name: "Special Veg Thali",
        description: "Premium veg meal",
        half: 240,
        full: 340,
      },
      {
        id: 33,
        name: "Chicken Thali",
        description: "Chicken with rice & roti",
        half: 260,
        full: 380,
      },
      {
        id: 34,
        name: "Mutton Thali",
        description: "Mutton special",
        half: 390,
        full: 520,
      },
    ],
  },

  {
    title: "Drinks",
    items: [
      {
        id: 35,
        name: "Coca Cola",
        description: "300ml",
        half: 40,
        full: 60,
      },
      {
        id: 36,
        name: "Sprite",
        description: "300ml",
        half: 40,
        full: 60,
      },
      {
        id: 37,
        name: "Lassi",
        description: "Sweet chilled lassi",
        half: 60,
        full: 90,
      },
      {
        id: 38,
        name: "Cold Coffee",
        description: "With ice cream",
        half: 90,
        full: 130,
      },
      {
        id: 39,
        name: "Fresh Lime Soda",
        description: "Refreshing drink",
        half: 50,
        full: 80,
      },
    ],
  },

  {
    title: "Dessert",
    items: [
      {
        id: 40,
        name: "Gulab Jamun",
        description: "2 Pieces",
        half: 40,
        full: 70,
      },
      {
        id: 41,
        name: "Rasgulla",
        description: "2 Pieces",
        half: 40,
        full: 70,
      },
      {
        id: 42,
        name: "Brownie",
        description: "Chocolate brownie",
        half: 90,
        full: 140,
      },
      {
        id: 43,
        name: "Ice Cream",
        description: "Vanilla scoop",
        half: 60,
        full: 90,
      },
    ],
  },

  {
    title: "Russian",
    items: [
      {
        id: 44,
        name: "Russian Salad",
        description: "Creamy vegetable salad",
        half: 140,
        full: 220,
      },
      {
        id: 45,
        name: "Russian Cutlet",
        description: "Crispy vegetable cutlet",
        half: 160,
        full: 250,
      },
      {
        id: 46,
        name: "Russian Sandwich",
        description: "Loaded with veggies",
        half: 120,
        full: 180,
      },
    ],
  },

  {
    title: "Paratha",
    items: [
      {
        id: 47,
        name: "Aloo Paratha",
        description: "Stuffed potato",
        half: 60,
        full: 100,
      },
      {
        id: 48,
        name: "Paneer Paratha",
        description: "Stuffed paneer",
        half: 90,
        full: 140,
      },
      {
        id: 49,
        name: "Gobhi Paratha",
        description: "Stuffed cauliflower",
        half: 70,
        full: 120,
      },
      {
        id: 50,
        name: "Mix Veg Paratha",
        description: "Mixed vegetable stuffing",
        half: 80,
        full: 130,
      },
      {
        id: 51,
        name: "Cheese Paratha",
        description: "Cheesy delight",
        half: 100,
        full: 160,
      },
    ],
  },
];

export default menuData;