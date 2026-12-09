import PT1 from "/src/assets/tree1.webp";
import PT2 from "/src/assets/tree2.webp";
import PT3 from "/src/assets/pt3.webp";
import PT4 from "/src/assets/pt4.webp";
import PT5 from "/src/assets/pt5.webp";
import PT6 from "/src/assets/pt6.webp";

export const products = [
  {
    id: 1,
    name: "Calathea Plant",
    price: 359,
    category: "Indoor",
    plantType: "Foliage",
    image: PT1,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    stock: 12,
    careInfo: {
      light: "Indirect bright light",
      water: "Keep soil lightly moist",
      humidity: "Medium to high",
    },
  },
  {
    id: 2,
    name: "Areca Palm",
    price: 449,
    category: "O2 Plants",
    plantType: "Air Purifying",
    image: PT2,
    description: "Natural air purifier ideal for living rooms and bright corners",
    stock: 8,
    careInfo: {
      light: "Bright filtered sunlight",
      water: "Water 2 times a week",
      humidity: "Moderate",
    },
  },
  {
    id: 3,
    name: "Blue Barrel Cactus",
    price: 299,
    category: "Succulent",
    plantType: "Desert",
    image: PT3,
    description: "Low-maintenance ribbed cactus with vibrant sculptural form",
    stock: 15,
    careInfo: {
      light: "Direct sunlight",
      water: "Water every 2-3 weeks",
      humidity: "Low",
    },
  },
  {
    id: 4,
    name: "Monstera Deliciosa",
    price: 649,
    category: "Indoor",
    plantType: "Tropical",
    image: PT4,
    description: "Iconic split-leaf tropical statement plant in ceramic pot",
    stock: 6,
    careInfo: {
      light: "Bright indirect light",
      water: "Once a week when top inch is dry",
      humidity: "Medium to high",
    },
  },
  {
    id: 5,
    name: "Bird of Paradise",
    price: 579,
    category: "O2 Plants",
    plantType: "Air Purifying",
    image: PT5,
    description: "Lush upright leaves bringing fresh oxygen and tropical calm",
    stock: 9,
    careInfo: {
      light: "Bright direct to indirect light",
      water: "Weekly watering",
      humidity: "Medium",
    },
  },
  {
    id: 6,
    name: "Haworthia Aloe",
    price: 359,
    category: "Succulent",
    plantType: "Desk Plant",
    image: PT6,
    description: "Compact patterned succulent suited for desks and shelves",
    stock: 20,
    careInfo: {
      light: "Bright indirect light",
      water: "Every 10-14 days",
      humidity: "Low to moderate",
    },
  },
];

export const productCategories = ["All", "Indoor", "O2 Plants", "Succulent"];
export const plantTypes = ["All", "Foliage", "Air Purifying", "Desert", "Tropical", "Desk Plant"];
