import type { Vehicle } from "@shared/schema";

export const vehicleData: Vehicle[] = [
  // Evolution Carrier Series
  {
    id: "evolution-carrier-6-plus",
    name: "EVolution® Carrier 6 Plus",
    brand: "EVOLUTION",
    category: "Carrier Series",
    price: 9595,
    description: "Versatile 6-passenger utility golf cart designed for heavy-duty hauling and passenger transport. Perfect for commercial and residential use.",
    images: ["/attached_assets/EVOLUTIONCARRIER6PLUS_1751893115778_1753135231314.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Heavy Duty Frame", "Cargo Bed", "Commercial Grade", "Extended Range"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-carrier-8-plus",
    name: "EVolution® Carrier 8 Plus",
    brand: "EVOLUTION",
    category: "Carrier Series",
    price: 13995,
    description: "Premium 8-passenger commercial golf cart with maximum payload capacity for large group transportation and heavy cargo hauling.",
    images: ["/attached_assets/EVOLUTIONCARRIER8PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 8,
      batteryType: "High Capacity Lithium",
      chargingTime: "8-10 hours",
      payload: "1500 lbs"
    },
    features: ["Maximum Seating", "Heavy Duty", "Commercial Grade", "High Payload"],
    inStock: true,
    isNew: true
  },
  
  // Evolution Classic Series
  {
    id: "evolution-classic-2-plus",
    name: "EVolution® Classic 2 Plus",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6695,
    description: "Affordable 2-passenger golf cart with essential features and reliable performance for personal transportation.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "25-35 miles",
      seatingCapacity: 2,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "400 lbs"
    },
    features: ["Affordable", "Reliable", "Essential Features", "Compact Design"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-2-pro",
    name: "EVolution® Classic 2 Pro",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6995,
    description: "Enhanced 2-passenger golf cart with upgraded features and improved performance over the standard Classic model.",
    images: ["/attached_assets/EVOLUTIONCLASSIC2PRO_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "22 mph",
      range: "30-40 miles",
      seatingCapacity: 2,
      batteryType: "Enhanced Lithium",
      chargingTime: "6-8 hours",
      payload: "450 lbs"
    },
    features: ["Enhanced Performance", "Upgraded Interior", "LED Lighting", "Digital Display"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-plus",
    name: "EVolution® Classic 4 Plus",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6995,
    description: "Four-passenger classic golf cart offering excellent value and reliable performance for families and small groups.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PLUS_1751893115779_1753135231314.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "25-35 miles",
      seatingCapacity: 4,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Family Friendly", "Reliable", "Value Pricing", "Four Passenger"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-classic-4-pro",
    name: "EVolution® Classic 4 Pro",
    brand: "EVOLUTION",
    category: "Classic Series",
    price: 6995,
    description: "Premium 4-passenger classic golf cart with enhanced features and superior comfort for discerning customers.",
    images: ["/attached_assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg"],
    specifications: {
      topSpeed: "22 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Enhanced Lithium",
      chargingTime: "6-8 hours",
      payload: "850 lbs"
    },
    features: ["Premium Features", "Enhanced Comfort", "LED Package", "Digital Display"],
    inStock: true,
    isNew: true
  },
  
  // Evolution D3 Series
  {
    id: "evolution-d3-standard",
    name: "EVolution® D3 Standard",
    brand: "EVOLUTION",
    category: "D3 Series",
    price: 14995,
    description: "High-performance street-legal electric vehicle with advanced features for urban and suburban transportation.",
    images: ["/attached_assets/EVOLUTIOND3STANDARD_1751893232492_1752720853702_1753146283104.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45-60 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Street Legal", "High Performance", "Advanced Technology", "Modern Design"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d3-lifted",
    name: "EVolution® D3 Lifted",
    brand: "EVOLUTION",
    category: "D3 Series",
    price: 17995,
    description: "Lifted street-legal electric vehicle with enhanced ground clearance and off-road capabilities for adventurous driving.",
    images: ["/attached_assets/EVOLUTIOND3LIFTED_1751893232492_1752720853701_1753146283104.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-55 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Lifted Suspension", "Off-Road Ready", "Street Legal", "All-Terrain Tires"],
    inStock: true,
    isNew: true
  },
  
  // Evolution D5 Maverick Series
  {
    id: "evolution-d5-maverick-2-2",
    name: "EVolution® D5 Maverick 2+2",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 7995,
    description: "Compact 4-passenger golf cart with flexible seating arrangement and modern styling for versatile use.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "23 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "700 lbs"
    },
    features: ["Flexible Seating", "Modern Design", "Compact Size", "Easy Handling"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-2-2-plus",
    name: "EVolution® D5 Maverick 2+2 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 8995,
    description: "Enhanced 4-passenger golf cart with premium features and upgraded performance over the standard 2+2 model.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK2+2PLUS_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Enhanced Lithium",
      chargingTime: "6-8 hours",
      payload: "750 lbs"
    },
    features: ["Premium Package", "Enhanced Performance", "LED Lighting", "Upgraded Interior"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4",
    name: "EVolution® D5 Maverick 4",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 8995,
    description: "Standard 4-passenger golf cart with reliable performance and essential features for everyday transportation needs.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "23 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Standard Features", "Reliable Performance", "Four Passenger", "Value Pricing"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-plus",
    name: "EVolution® D5 Maverick 4 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 9995,
    description: "Premium 4-passenger golf cart with advanced features and superior performance for discerning customers.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4PLUS_1751893115781_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Enhanced Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Premium Seating", "LED Lighting", "USB Charging", "All-Terrain Tires"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-4-2-plus",
    name: "EVolution® D5 Maverick 4+2 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 11995,
    description: "Six-passenger premium golf cart with flexible seating and enhanced features for larger groups.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK4+2PLUS_1751893115780_1753135231312.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "High Capacity Lithium",
      chargingTime: "8-10 hours",
      payload: "1000 lbs"
    },
    features: ["Six Passenger", "Premium Features", "Flexible Seating", "Extended Range"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6",
    name: "EVolution® D5 Maverick 6",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 10995,
    description: "Standard 6-passenger golf cart with reliable performance and spacious seating for larger groups.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6_1751893115781_1753135350621.jpg"],
    specifications: {
      topSpeed: "23 mph",
      range: "30-40 miles",
      seatingCapacity: 6,
      batteryType: "Standard Lithium",
      chargingTime: "8-10 hours",
      payload: "1000 lbs"
    },
    features: ["Six Passenger", "Spacious Seating", "Reliable Performance", "Group Transportation"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-maverick-6-plus",
    name: "EVolution® D5 Maverick 6 Plus",
    brand: "EVOLUTION",
    category: "Maverick Series",
    price: 11995,
    description: "Premium 6-passenger golf cart with luxury amenities and extended range for larger groups requiring superior comfort.",
    images: ["/attached_assets/EVOLUTIOND5MAVERICK6PLUS_1751893115781_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "High Performance Lithium",
      chargingTime: "8-10 hours",
      payload: "1000 lbs"
    },
    features: ["Premium Luxury", "Six Passenger", "Extended Range", "Advanced Features"],
    inStock: true,
    isNew: true
  },
  
  // Evolution D5 Ranger Series
  {
    id: "evolution-d5-ranger-2-2",
    name: "EVolution® D5 Ranger 2+2",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 7695,
    description: "Rugged 4-passenger utility golf cart designed for outdoor adventures and work applications with durable construction.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2_1751893115781_1753135350622.jpg"],
    specifications: {
      topSpeed: "23 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Rugged Construction", "Utility Ready", "Four Passenger", "Outdoor Capable"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-2-2-plus",
    name: "EVolution® D5 Ranger 2+2 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 8695,
    description: "Enhanced 4-passenger utility golf cart with premium features and improved performance for demanding applications.",
    images: ["/attached_assets/EVOLUTIOND5RANGER2+2PLUS_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "Enhanced Lithium",
      chargingTime: "6-8 hours",
      payload: "850 lbs"
    },
    features: ["Enhanced Features", "Utility Ready", "Premium Package", "All-Terrain"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4",
    name: "EVolution® D5 Ranger 4",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 8695,
    description: "Standard 4-passenger utility golf cart with reliable performance and rugged construction for work and recreation.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "23 mph",
      range: "30-40 miles",
      seatingCapacity: 4,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Utility Ready", "Rugged Design", "Four Passenger", "Work Capable"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-plus",
    name: "EVolution® D5 Ranger 4 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 9595,
    description: "Premium 4-passenger utility golf cart with enhanced features and superior performance for demanding users.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4PLUS_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Premium Features", "High Performance", "Utility Ready", "Enhanced Comfort"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-4-2-plus",
    name: "EVolution® D5 Ranger 4+2 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 11595,
    description: "Six-passenger utility golf cart with premium features and maximum capability for large groups and heavy-duty applications.",
    images: ["/attached_assets/EVOLUTIOND5RANGER4+2PLUS(9)_1751893115782_1753135350622.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "High Capacity Lithium",
      chargingTime: "8-10 hours",
      payload: "1100 lbs"
    },
    features: ["Six Passenger", "Premium Utility", "Heavy Duty", "Maximum Capacity"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6",
    name: "EVolution® D5 Ranger 6",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 10595,
    description: "Standard 6-passenger utility golf cart with reliable performance and spacious seating for work crews and large families.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6_1751893159004_1753135350623.jpg"],
    specifications: {
      topSpeed: "23 mph",
      range: "30-40 miles",
      seatingCapacity: 6,
      batteryType: "Standard Lithium",
      chargingTime: "8-10 hours",
      payload: "1100 lbs"
    },
    features: ["Six Passenger", "Utility Ready", "Crew Transport", "Work Capable"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d5-ranger-6-plus",
    name: "EVolution® D5 Ranger 6 Plus",
    brand: "EVOLUTION",
    category: "Ranger Series",
    price: 11595,
    description: "Premium 6-passenger utility golf cart with luxury features and superior performance for discerning customers.",
    images: ["/attached_assets/EVOLUTIOND5RANGER6PLUS_1751893159004_1753135350619.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "35-45 miles",
      seatingCapacity: 6,
      batteryType: "High Performance Lithium",
      chargingTime: "8-10 hours",
      payload: "1100 lbs"
    },
    features: ["Premium Features", "Six Passenger", "High Performance", "Luxury Comfort"],
    inStock: true,
    isNew: true
  },
  
  // Evolution D6 Max Series
  {
    id: "evolution-d6-max-gt4",
    name: "EVolution® D6 Max GT4",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 13595,
    description: "High-performance 4-passenger golf cart with cutting-edge technology and sporty design for enthusiasts.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25+ mph",
      range: "40-55 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Sport Performance", "Premium Interior", "Advanced Suspension", "Digital Dashboard"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-gt6",
    name: "EVolution® D6 Max GT6",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 15595,
    description: "High-performance 6-passenger golf cart combining sport performance with luxury seating for larger groups.",
    images: ["/attached_assets/EVOLUTIOND6MAXGT6_1751893159004_1753135350620.jpg"],
    specifications: {
      topSpeed: "25+ mph",
      range: "40-55 miles",
      seatingCapacity: 6,
      batteryType: "High Performance Lithium",
      chargingTime: "8-10 hours",
      payload: "1200 lbs"
    },
    features: ["Sport Performance", "Six Passenger", "Luxury Interior", "Advanced Technology"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt4",
    name: "EVolution® D6 Max XT4",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 15595,
    description: "Extreme performance 4-passenger golf cart with maximum capabilities and rugged construction for demanding applications.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT4_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "28 mph",
      range: "45-60 miles",
      seatingCapacity: 4,
      batteryType: "Extreme Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "1000 lbs"
    },
    features: ["Extreme Performance", "Maximum Speed", "Rugged Construction", "Advanced Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-d6-max-xt6",
    name: "EVolution® D6 Max XT6",
    brand: "EVOLUTION",
    category: "D-MAX Series",
    price: 17595,
    description: "Ultimate 6-passenger extreme performance golf cart with maximum capabilities and luxury features for the most demanding users.",
    images: ["/attached_assets/EVOLUTIOND6MAXXT6_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "28 mph",
      range: "45-60 miles",
      seatingCapacity: 6,
      batteryType: "Extreme Performance Lithium",
      chargingTime: "8-10 hours",
      payload: "1300 lbs"
    },
    features: ["Ultimate Performance", "Six Passenger", "Maximum Capabilities", "Luxury Features"],
    inStock: true,
    isNew: true
  },
  
  // Evolution Forester Series
  {
    id: "evolution-forester-4-plus",
    name: "EVolution® Forester 4 Plus",
    brand: "EVOLUTION",
    category: "Forester Series",
    price: 6995,
    description: "Value-oriented 4-passenger golf cart designed for basic transportation needs with reliable performance and essential features.",
    images: ["/attached_assets/EVOLUTIONFORESTER4PLUS_1751893159005_1753135437836.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "25-35 miles",
      seatingCapacity: 4,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "700 lbs"
    },
    features: ["Value Pricing", "Reliable Performance", "Essential Features", "Four Passenger"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-forester-6-plus",
    name: "EVolution® Forester 6 Plus",
    brand: "EVOLUTION",
    category: "Forester Series",
    price: 9995,
    description: "Affordable 6-passenger golf cart offering excellent value and reliable performance for larger families and groups.",
    images: ["/attached_assets/EVOLUTIONFORESTER6PLUS_1751893159005_1753135437837.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "25-35 miles",
      seatingCapacity: 6,
      batteryType: "Standard Lithium",
      chargingTime: "8-10 hours",
      payload: "1000 lbs"
    },
    features: ["Value Pricing", "Six Passenger", "Family Friendly", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  
  // Evolution Turfman Series
  {
    id: "evolution-turfman-1000",
    name: "EVolution® Turfman 1000",
    brand: "EVOLUTION",
    category: "Turfman Series",
    price: 9995,
    description: "Heavy-duty utility vehicle designed for landscaping, maintenance, and commercial applications with maximum payload capacity.",
    images: ["/attached_assets/EVOLUTIONTURFMAN1000_1751893159006_1753135437836.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30-40 miles",
      seatingCapacity: 2,
      batteryType: "Heavy Duty Lithium",
      chargingTime: "6-8 hours",
      payload: "1500 lbs"
    },
    features: ["Heavy Duty", "Commercial Grade", "Maximum Payload", "Work Ready"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-200",
    name: "EVolution® Turfman 200",
    brand: "EVOLUTION",
    category: "Turfman Series",
    price: 6795,
    description: "Compact utility vehicle perfect for light landscaping and maintenance tasks with efficient operation and maneuverability.",
    images: ["/attached_assets/EVOLUTIONTURFMAN200_1751893159006_1753135437837.jpg"],
    specifications: {
      topSpeed: "18 mph",
      range: "25-35 miles",
      seatingCapacity: 2,
      batteryType: "Standard Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Compact Size", "Light Duty", "Efficient Operation", "Maneuverable"],
    inStock: true,
    isNew: true
  },
  {
    id: "evolution-turfman-800",
    name: "EVolution® Turfman 800",
    brand: "EVOLUTION",
    category: "Turfman Series",
    price: 9995,
    description: "Mid-range utility vehicle combining payload capacity with versatility for various landscaping and maintenance applications.",
    images: ["/attached_assets/EVOLUTIONTURFMAN800_1751893159006_1753135437836.jpg"],
    specifications: {
      topSpeed: "20 mph",
      range: "30-40 miles",
      seatingCapacity: 2,
      batteryType: "Enhanced Lithium",
      chargingTime: "6-8 hours",
      payload: "1200 lbs"
    },
    features: ["Versatile", "Mid-Range Payload", "Work Capable", "Reliable Performance"],
    inStock: true,
    isNew: true
  },
  
  // DENAGO EV Series
  {
    id: "denago-ev-city",
    name: "DENAGO® EV CITY",
    brand: "DENAGO",
    category: "Urban Series",
    price: 15000,
    description: "Premium urban mobility solution with street-legal capabilities and modern design for sophisticated city transportation.",
    images: ["/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "50-65 miles",
      seatingCapacity: 4,
      batteryType: "Premium Lithium Ion",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Street Legal", "DOT Approved", "Modern Design", "City Ready", "Premium Features"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-nomad",
    name: "DENAGO® EV NOMAD",
    brand: "DENAGO",
    category: "Adventure Series",
    price: 8495,
    description: "Versatile adventure vehicle designed for exploration and outdoor activities with rugged construction and reliable performance.",
    images: ["/attached_assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-50 miles",
      seatingCapacity: 4,
      batteryType: "Adventure Lithium",
      chargingTime: "6-8 hours",
      payload: "800 lbs"
    },
    features: ["Adventure Ready", "Rugged Construction", "All-Terrain", "Explorer Package"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-nomad-xl",
    name: "DENAGO® EV NOMAD XL",
    brand: "DENAGO",
    category: "Adventure Series",
    price: 8495,
    description: "Extended adventure vehicle with enhanced space and capabilities for longer expeditions and larger groups.",
    images: ["/attached_assets/DENAGONEVNOMADXL_1751893047472_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "40-50 miles",
      seatingCapacity: 4,
      batteryType: "Extended Range Lithium",
      chargingTime: "6-8 hours",
      payload: "900 lbs"
    },
    features: ["Extended Size", "Adventure Ready", "Enhanced Space", "Long Range"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl",
    name: "DENAGO® EV ROVER XL",
    brand: "DENAGO",
    category: "Rover Series",
    price: 9995,
    description: "Premium exploration vehicle with advanced capabilities and luxury features for sophisticated outdoor enthusiasts.",
    images: ["/attached_assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45-55 miles",
      seatingCapacity: 4,
      batteryType: "High Performance Lithium",
      chargingTime: "6-8 hours",
      payload: "950 lbs"
    },
    features: ["Premium Explorer", "Advanced Features", "Luxury Comfort", "High Performance"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xl6",
    name: "DENAGO® EV ROVER XL6",
    brand: "DENAGO",
    category: "Rover Series",
    price: 11995,
    description: "Six-passenger premium exploration vehicle combining luxury features with maximum seating capacity for group adventures.",
    images: ["/attached_assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45-55 miles",
      seatingCapacity: 6,
      batteryType: "High Capacity Lithium",
      chargingTime: "8-10 hours",
      payload: "1200 lbs"
    },
    features: ["Six Passenger", "Premium Explorer", "Luxury Features", "Group Adventure"],
    inStock: true,
    isNew: true
  },
  {
    id: "denago-ev-rover-xxl",
    name: "DENAGO® EV ROVER XXL",
    brand: "DENAGO",
    category: "Rover Series",
    price: 11995,
    description: "Ultimate exploration vehicle with maximum space, capabilities, and luxury features for the most demanding adventures.",
    images: ["/attached_assets/DENAGONEVROVERXXL_1751893047473_1753135231313.jpg"],
    specifications: {
      topSpeed: "25 mph",
      range: "45-55 miles",
      seatingCapacity: 6,
      batteryType: "Ultra High Capacity Lithium",
      chargingTime: "8-10 hours",
      payload: "1300 lbs"
    },
    features: ["Maximum Space", "Ultimate Explorer", "Luxury Features", "Extreme Capability"],
    inStock: true,
    isNew: true
  }
];