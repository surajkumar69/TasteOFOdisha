export interface MenuItem {
  id: string;
  name: string;
  price: number | null;
  priceLabel?: string;
  category: string;
  isVeg: boolean;
  isThali?: boolean;
  isSpecial?: boolean;
  itemsIncluded?: string[];
  note?: string;
  image?: string;
}

export interface CategoryGroup {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  items: MenuItem[];
}

export const MENU_DATA: CategoryGroup[] = [
  {
    id: "lunch-thali",
    title: "Lunch Thalis",
    subtitle: "Authentic Odia Platter Experiences",
    description: "Grand, balanced Odia thalis prepared daily with traditional gravies, pithes, sagas, and chutneys.",
    items: [
      {
        id: "thali-reg-veg",
        name: "Regular Veg Thali",
        price: 350,
        category: "Lunch Thalis",
        isVeg: true,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "1 Masala Tarkari", "1 Besara Tarkari", "1 Bhaja",
          "1 Chips", "Saga", "Badi Chura", "Khata", "Badam Chura",
          "Aloo Bharta", "Baigana Bharta", "Tomato poda Chutney", "Pithau bhaja", "Jaau Kheeri"
        ],
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-prem-veg",
        name: "Premium Veg Thali",
        price: 430,
        category: "Lunch Thalis",
        isVeg: true,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "2 Masala Tarkari", "2 Besara Tarkari", "2 Bhaja",
          "1 Chips", "Saga", "Badi Chura", "Aloo Bharta", "Baigana Bharta",
          "Badam Chura", "Tomato poda Chutney", "Khata", "Pithau Bhaja", "Jaau Kheeri", "Sweets"
        ],
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-maharaja",
        name: "Maharaja Thali",
        price: 450,
        category: "Lunch Thalis",
        isVeg: true,
        isThali: true,
        note: "Occasionally Available",
        itemsIncluded: [
          "Mitha Pulao", "Puri", "Dalma", "Potala Korma", "Khata",
          "Nadia Bara Tarkari", "Cashew Paneer", "Baigani", "Chhena Nadia Pachedi",
          "Dahi boondi", "Kheeri", "Sweets"
        ],
        image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-khasi-mansa",
        name: "Khasi Mansa Thali",
        price: 570,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Mutton Aloo Jhola", "Badi Chura", "Badam Chura", "Khata",
          "Bhaja", "Pampad", "Dahi kakudi Raita", "Pithau Bhaja", "Jaau Kheeri"
        ],
        image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-broiler-chicken",
        name: "Broiler Chicken Thali",
        price: 390,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "Chicken Kassa", "Badi Chura", "Badam Chura",
          "Khata", "Bhaja", "Pampad", "Pithau Bhaja", "Jaau Kheeri"
        ],
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-desi-rohi",
        name: "Desi Rohi Machha Thali",
        price: 350,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "Machha Besara / Dahi Machha", "Badi Chura", "Badam Chura",
          "Khata", "Bhaja", "Pampad", "Pithau Bhaja", "Jaau Kheeri"
        ],
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-nai-pohala",
        name: "Nai Pohala Thali",
        price: 380,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "Pohola Machha Ambula Besara", "Badi Chura", "Badam Chura",
          "Khata", "Bhaja", "Pampad", "Pithau Bhaja", "Jaau Kheeri"
        ],
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-chingudi-rassa",
        name: "Chingudi Rassa Thali",
        price: 580,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "Nai Chingudi Besara/Janhi Chingudi", "Badi Chura",
          "Badam Chura", "Khata", "Bhaja", "Pithau Bhaja", "Jaau Kheeri", "Pampad"
        ],
        image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-desi-chicken",
        name: "Desi Chicken Thali",
        price: 520,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "Desi Chicken Aloo Jholo / kassa", "Badi Chura",
          "Badam Chura", "Khata", "Bhaja", "Pampad", "Pithau Bhaja", "Jaau Kheeri"
        ],
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "thali-spl-non-veg",
        name: "Special Non-Veg Thali",
        price: 590,
        category: "Lunch Thalis",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Bhata", "Dalma", "2pc Chicken Kassa", "Chuna Machha Besara", "1pc Rohi Machha Besara",
          "Chengudi Chhecha", "Badi Chura", "Badam Chura", "Khata", "Bhaja",
          "Pithau Bhaja", "Pampad", "Jaau Kheeri", "Sweets"
        ],
        image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "pakhala-special",
    title: "Pakhala Special",
    subtitle: "Traditional Fermented Rice Delicacy",
    description: "The pride of Odisha! Cooling spiced Dahi Pakhala accompanied by traditional sides and chutneys.",
    items: [
      {
        id: "pakhala-veg",
        name: "Veg Pakhala Pasara",
        price: 360,
        category: "Pakhala Special",
        isVeg: true,
        isThali: true,
        itemsIncluded: [
          "Dahi Pakhala", "1 Besara Tarkari (Dry)", "1 Masala Tarkari (Dry)", "2 Bhaja", "1 Chips",
          "Badam chura", "Badi Chura", "Aloo Bharta", "Baigana Bharta", "Tomato poda Chutney",
          "Saga", "Pithau Bhaja", "Khata", "Pampad"
        ],
        image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: "pakhala-nonveg",
        name: "Non-Veg Pakhala Pasara",
        price: 540,
        category: "Pakhala Special",
        isVeg: false,
        isThali: true,
        itemsIncluded: [
          "Dahi Pakhala", "Chicken Kassa (2pc)", "machha bhaja (1 pc)", "chingudi Chhecha",
          "Chuna Machha besara(Dry)", "badi chura", "Badam Chura", "Khata", "Bhaja",
          "Pampad", "Pithau bhaja"
        ],
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
      }
    ]
  },
  {
    id: "veg-dishes",
    title: "Vegetarian Delicacies",
    subtitle: "Authentic Odia Home-Style Veg Preparation",
    description: "Traditional Dalma, Chaktu, Chhena gravies, Badi preparations, and aromatic rice.",
    items: [
      { id: "veg-bhata", name: "Bhata", price: 80, category: "Veg", isVeg: true },
      { id: "veg-khechudi", name: "Khechudi", price: 160, category: "Veg", isVeg: true },
      { id: "veg-dali-dalma", name: "Dali/Dalma", price: 120, category: "Veg", isVeg: true },
      { id: "veg-chhena-tarkari", name: "Chhena tarkari", price: 290, category: "Veg", isVeg: true },
      { id: "veg-chhatu-rai", name: "Chhatu rai", price: 320, category: "Veg", isVeg: true },
      { id: "veg-chhatu-masala", name: "Chhatu masala tarkari", price: 320, category: "Veg", isVeg: true },
      { id: "veg-kaju-paneer", name: "Kaju paneer", price: 290, category: "Veg", isVeg: true },
      { id: "veg-ghanta", name: "Ghanta", price: 190, category: "Veg", isVeg: true },
      { id: "veg-potala-aloo-rasa", name: "Potala aloo Rasa", price: 190, category: "Veg", isVeg: true },
      { id: "veg-phula-kobi-rasa", name: "Phula kobi aloo rasa", price: 190, category: "Veg", isVeg: true },
      { id: "veg-nadia-bara", name: "Nadia bara", price: 220, category: "Veg", isVeg: true },
      { id: "veg-chhena-nadia-pachedi", name: "Chhena Nadia pachedi", price: 280, category: "Veg", isVeg: true },
      { id: "veg-kakharu-phula-bhaja", name: "Kakharu phula bhaja", price: 40, category: "Veg", isVeg: true },
      { id: "veg-dahi-kakudi-raita", name: "Dahi kakudi raita", price: 90, category: "Veg", isVeg: true },
      { id: "veg-salad", name: "Vegetable salad", price: 70, category: "Veg", isVeg: true },
      { id: "veg-roti", name: "Roti", price: 20, category: "Veg", isVeg: true },
      { id: "veg-ghee-roti", name: "Desi ghee roti", price: 30, category: "Veg", isVeg: true },
      { id: "veg-paratha", name: "Paratha", price: 30, category: "Veg", isVeg: true },
      { id: "veg-chakuli-pitha", name: "Chakuli pitha", price: 35, category: "Veg", isVeg: true },
      { id: "veg-puri", name: "Puri", price: 30, category: "Veg", isVeg: true },
      { id: "veg-pampada", name: "Pampada", price: 35, category: "Veg", isVeg: true },
      { id: "veg-masala-pampada", name: "Masala pampada", price: 50, category: "Veg", isVeg: true }
    ]
  },
  {
    id: "non-veg-dishes",
    title: "Non-Veg & Coastal Seafood",
    subtitle: "Fresh Fish, Prawns, Mutton & Country Chicken",
    description: "Prepared using traditional mustard paste (Besara), raw mango (Ambula), and rustic wood-fire style gravies.",
    items: [
      { id: "nv-mutton-aloo-jhola", name: "Mutton Aloo Jhola (5Pc)", price: 440, category: "Non-Veg", isVeg: false },
      { id: "nv-broiler-chicken-kassa", name: "Broiler Chicken Kassa (5Pc)", price: 330, category: "Non-Veg", isVeg: false },
      { id: "nv-desi-chicken-kassa", name: "Desi Chicken Kassa (5 Pc)", price: 430, category: "Non-Veg", isVeg: false },
      { id: "nv-nai-chingudi-ambula", name: "Nai Chingudi Ambula Besara", price: 390, category: "Non-Veg", isVeg: false },
      { id: "nv-rohi-ambula-besara", name: "Rohi Machha Ambula Besara (2 Pc)", price: 270, category: "Non-Veg", isVeg: false },
      { id: "nv-rohi-masala-tarkari", name: "Rohi Machha Masala Tarkari", price: 270, category: "Non-Veg", isVeg: false },
      { id: "nv-pohala-ambula-besara", name: "Pohala machha Ambula besara", price: 290, category: "Non-Veg", isVeg: false },
      { id: "nv-pohala-ambula-tarkari", name: "Pohala Machha Ambula Tarkari", price: 290, category: "Non-Veg", isVeg: false },
      { id: "nv-mahurali-ambula-besara", name: "Mahurali Machha Ambula Besara", price: 260, category: "Non-Veg", isVeg: false },
      { id: "nv-chengudi-chhecha", name: "Chengudi Chhecha", price: 290, category: "Non-Veg", isVeg: false },
      { id: "nv-chingudi-rassa", name: "Chingudi Rassa", price: 480, category: "Non-Veg", isVeg: false }
    ]
  },
  {
    id: "atithi-veg",
    title: "Atithi Devo Bhaba Special — Veg",
    subtitle: "Heritage Recipes & Sacred Odia Treats",
    description: "Specially curated rustic appetizers, Baras, Pithaus, and authentic sour digestives.",
    items: [
      { id: "atithi-v-chhatu-bara", name: "Chhatu Bara", price: 330, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-chaula-bara", name: "Chaula Bara", price: 220, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-kakharu-phula-pithau", name: "Kakharu Phula Pithau", price: 40, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-saga-pithau", name: "Saga Pithau", price: 40, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-makka-bara", name: "Makka Bara", price: 220, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-posta-bara", name: "Posta Bara", price: 350, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-nadia-bara", name: "Nadia Bara", price: 220, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-buta-dali-bara", name: "Buta Dali Bara", price: 200, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-mix-veg-bara", name: "Mix Vegetable Bara", price: 200, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-aloo-poda-pagaw", name: "Aloo Poda Vegetable Poda Mixture Pagaw", price: 160, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-chhatu-poda-pagaw", name: "Chhatu Poda Pagaw", price: 200, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-chhatu-bhaja-tomato", name: "Chhatu Bhaja Tomato Pagaw", price: 200, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-poda-aloo-baigana", name: "Poda Aloo,baigana Tomato Poda Pagaw", price: 150, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-kala-chana-piaja", name: "Kala Chana Piaja Fry", price: 160, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-sorisa-pura-bhendi", name: "Sorisa Pura Dia Gota Bhendi Bhaja", price: 170, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-sorisa-pura-kalara", name: "Sorisa Pura Dia Kalara Bhaja", price: 150, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-ambula-charu", name: "Ambula Charu", price: 150, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-tentuli-charu", name: "Tentuli Charu", price: 150, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-dahi-baghara-bhata", name: "Dahi Baghara Bhata", price: 160, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-masala-bhata", name: "Masala Bhata", price: 160, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-ghee-arna", name: "Ghee Arna", price: 180, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-chhena-nadia-pachedi", name: "Chhena Nadia Pachedi", price: 280, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-dahi-nadia-pachedi", name: "Dahi Nadia Pachedi", price: 220, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-chhena-nadia-panaa", name: "Chhena Nadia Panaa", price: 220, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-rasa-bara", name: "Rasa Bara (green Moong)", price: 140, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-chhena-poda", name: "Chhena Poda", price: 100, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-malpua-aloo-kasa", name: "Malpua Aloo Kasa", price: 210, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true },
      { id: "atithi-v-tanka-torani", name: "Tanka Torani", price: 140, category: "Atithi Devo Bhaba Special Dish Veg", isVeg: true, isSpecial: true }
    ]
  },
  {
    id: "atithi-nonveg",
    title: "Atithi Devo Bhaba Special — Non-Veg",
    subtitle: "Exotic Regional Non-Veg & Seafood Delights",
    description: "Handcrafted fish roe fry, prawns, Sukhua besara, Mutton bhaja, and Ghee Arna.",
    items: [
      { id: "atithi-nv-chingudi-bara", name: "Chingudi Bara", price: 350, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-chingudi-kakharu", name: "Chingudi Kakharu Phula Pithau", price: 200, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-machha-manji-piaja", name: "Machha Manji Piaja Bhaja", price: 220, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-machha-chhecha", name: "Machha Chhecha", price: 230, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-pohala-besara-bhaja", name: "Desi Pohala Machha Besara Bhaja", price: 300, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-mahurali-besara-bhaja", name: "Mahurali Machha Besara Bhaja", price: 300, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-mutton-bhaja", name: "Mutton Bhaja", price: 470, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-chicken-bhaja", name: "Chicken Bhaja", price: 380, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-mutton-besara", name: "Mutton Besara", price: 470, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-chicken-besara", name: "Chicken Besara", price: 380, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-ghee-arna-mutton", name: "Ghee Arna Mutton", price: 610, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-nali-chaula-chicken", name: "Desi Nali Chaula Bhata, desi Chicken Aloo Jhola", price: 530, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-nali-chaula-mutton", name: "Desi Nali Chaula Bhata, khasi Mansa Aloo Jhola", price: 540, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-mudhi-mutton", name: "Mudhi / Khasi Mansa", price: 500, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-baghara-chakuli-mutton", name: "Baghara Chakuli Khasi Mansa", price: 530, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-poi-machha-munda", name: "Poi Machha Munda Chingudi Ghanta", price: 340, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-chingudi-dalma", name: "Chingudi Dalma", price: 340, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-keema-kaliji", name: "keema Kaliji", price: 520, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-chingudi-rasa", name: "Chingudi Rasa", price: 480, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-khainga-sukhua", name: "khainga Sukhua Besara Bhaja", price: 270, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-iljshi-sukhua", name: "Iljshi Sukhua Besara Bhaja", price: 270, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-aloo-poda-janhi", name: "Aloo Poda Janhi Chingudi Sukhua Pagaw", price: 190, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-machha-lembu-pagaw", name: "Machha Bhaja Lembu Pagaw", price: 200, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-poda-aloo-chuna", name: "Poda Aloo Chuna Chingudi Ambula Pagaw", price: 300, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true },
      { id: "atithi-nv-machha-ambila", name: "Machha Ambila", price: 280, category: "Atithi Devo Bhaba Special Dish Non-Veg", isVeg: false, isSpecial: true }
    ]
  },
  {
    id: "patra-poda-pitha",
    title: "Patra Poda & Pitha Specials",
    subtitle: "Wrapped in Banana Leaf & Traditional Rice Cakes",
    description: "Authentic Odia Poda (char-cooked in leaf wrap) and traditional festive Pithas.",
    items: [
      { id: "pp-paneer-patra-poda", name: "Paneer Patra Poda", price: 310, category: "Patra Poda (Regular)", isVeg: true, isSpecial: true },
      { id: "pp-chhatu-patra-poda", name: "Chhatu Patra Poda", price: 340, category: "Patra Poda (Regular)", isVeg: true, isSpecial: true },
      { id: "pp-chuna-machha-patra", name: "Chuna Machha Patra Poda", price: 260, category: "Patra Poda (Regular)", isVeg: false, isSpecial: true },
      { id: "pp-rohi-machha-patra", name: "Rohi Machha Patra Poda", price: 260, category: "Patra Poda (Regular)", isVeg: false, isSpecial: true },
      { id: "pp-mutton-patra-poda", name: "Mutton Patra Poda", price: 510, category: "Patra Poda (Regular)", isVeg: false, isSpecial: true },
      { id: "pp-chicken-patra-poda", name: "Chicken Patra Poda", price: 320, category: "Patra Poda (Regular)", isVeg: false, isSpecial: true },
      { id: "pp-chingudi-patra-poda", name: "Chingudi Patra Poda", price: 370, category: "Patra Poda (Regular)", isVeg: false, isSpecial: true },
      { id: "pp-chingudi-chhecha-reg", name: "Chingudi Chhecha", price: 290, category: "Patra Poda (Regular)", isVeg: false, isSpecial: true },
      { id: "pp-chicken-biriyani-order", name: "Chicken Dum Biriyani", price: 300, category: "Patra Poda (Regular)", isVeg: false, note: "On Order" },

      /* Occasional Pithas */
      { id: "pitha-muan", name: "Muan Pitha (1pc)", price: 80, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-chitau", name: "Chitau Pitha (2pcs)", price: 100, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-chhena-manda", name: "Chena Nadia Chhana Manda Pitha (2pcs)", price: 100, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-kadhei", name: "Kadhei Pitha (1pc)", price: 50, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-enduri", name: "Enduri Pitha (2pcs)", price: 100, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-chaula-janta", name: "Chaula Janta Poda Pitha (1pc)", price: 70, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-biri-poda", name: "Biri Poda Pitha (1pc)", price: 70, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-sijha-manda", name: "Sijha Nadia Manda Pitha (2pcs)", price: 100, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-chuda-ghasa-dalma", name: "Chuda Ghasa, Dalma", price: 320, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-chhena-pana", name: "Chhena Pana", price: 180, category: "Occasional Pitha", isVeg: true },
      { id: "pitha-chuda-kadamba", name: "Chuda Kadamba + Dalama", price: 380, category: "Occasional Pitha", isVeg: true }
    ]
  },
  {
    id: "occasional-monsoon",
    title: "Occasional & Monsoon Catch",
    subtitle: "Seasonal Fresh Catch & Daily Special Board Prices",
    description: "Wild Chilika crabs, fresh sea fish, and special Dum Biriyanis.",
    items: [
      { id: "occ-chingudi-dalma", name: "Chingudi Dalma", price: 340, category: "Occasional Special", isVeg: false },
      { id: "occ-mutton-dalcha", name: "Mutton Dalcha", price: 440, category: "Occasional Special", isVeg: false },
      { id: "occ-keema-kaliji", name: "Keema Kaliji", price: 450, category: "Occasional Special", isVeg: false },
      { id: "occ-chilika-kankada", name: "Chilika Kankada Tarkari (1pc)", price: null, priceLabel: "Board Price", category: "Occasional Special", isVeg: false },
      { id: "occ-mutton-dum-biriyani", name: "Mutton Dum Biriyani", price: 400, category: "Occasional Special", isVeg: false, note: "On Order" },
      { id: "occ-poi-chingudi-ghanta", name: "Poi Chingudi Ghanta/Mudhi ghanta", price: 290, category: "Occasional Special", isVeg: false },

      /* Monsoon Special Board Price Items */
      { id: "monsoon-pomfret-masala", name: "Pomfret machha masala", price: null, priceLabel: "Board Price", category: "Monsoon Special", isVeg: false },
      { id: "monsoon-pomfret-tawa", name: "Pomfret machha tawa fry", price: null, priceLabel: "Board Price", category: "Monsoon Special", isVeg: false },
      { id: "monsoon-ellishi-besara", name: "Ellishi machha besara", price: null, priceLabel: "Board Price", category: "Monsoon Special", isVeg: false },
      { id: "monsoon-khainga-besara", name: "Khainga machha besara", price: null, priceLabel: "Board Price", category: "Monsoon Special", isVeg: false }
    ]
  },
  {
    id: "dinner-specials",
    title: "Dinner Combos & Combos",
    subtitle: "Complete Night Delights",
    description: "Evening Puri, Paratha, Roti, and Chakuli combos paired with rich curries and sweet kheeri.",
    items: [
      /* Veg Dinner */
      {
        id: "din-v-luchi-puri",
        name: "Luchi/Puri Special",
        price: 270,
        category: "Dinner Veg",
        isVeg: true,
        isThali: true,
        itemsIncluded: ["4 pc Puri/Luchi", "Buta Dali Aloo Tarkari/Dalma", "Aloo kassa", "1 Bhaja", "Simei Kheeri/ Suji halwa"]
      },
      {
        id: "din-v-paratha",
        name: "Paratha Special",
        price: 270,
        category: "Dinner Veg",
        isVeg: true,
        isThali: true,
        itemsIncluded: ["2 pc paratha", "Ghuguni/ Dalma", "Aloo kassa", "1 Bhaja", "Simei Kheeri/ Suji halwa", "Sweets"]
      },
      {
        id: "din-v-roti",
        name: "Roti Special",
        price: 240,
        category: "Dinner Veg",
        isVeg: true,
        isThali: true,
        itemsIncluded: ["2 pc Roti", "Ghuguni /Buta dali Aloo Tarkari", "Alookassa", "1 Bhaja", "Simei Kheeri/ Suji halwa", "Sweets"]
      },
      {
        id: "din-v-chakuli",
        name: "Chakuli Special",
        price: 270,
        category: "Dinner Veg",
        isVeg: true,
        isThali: true,
        itemsIncluded: ["3 pc chakuli", "Aloo Kassa", "Matar Aloo Tarkari", "Simei Kheeri/Suji halwa", "Sweets"]
      },

      /* Non-Veg Dinner */
      {
        id: "din-nv-anda",
        name: "Anda Special",
        price: 290,
        category: "Dinner Non-Veg",
        isVeg: false,
        isThali: true,
        itemsIncluded: ["3pc Roti/2 Pc Paratha", "Andaa Chhole/ Andaa Ghuguni", "Bhurji/Tadka", "Aloo kassa", "Bhaja of the Day", "Simei Kheeri/ Suji halwa", "Sweets"]
      },
      {
        id: "din-nv-chicken",
        name: "Chicken Special",
        price: 390,
        category: "Dinner Non-Veg",
        isVeg: false,
        isThali: true,
        itemsIncluded: ["3 pc Roti/2pc Paratha", "Chicken kassa", "Aloo Kassa/Ghuguni", "Simei Kheeri/ Suji halwa", "Sweets"]
      },
      {
        id: "din-nv-mutton",
        name: "Mutton Special",
        price: 540,
        category: "Dinner Non-Veg",
        isVeg: false,
        isThali: true,
        itemsIncluded: ["3 pc Roti/2pc Paratha", "Mutton Aloo Jhola", "Aloo Kasa/Ghuguni", "Simei Kheeri/Suji halwa", "Sweets"]
      },
      {
        id: "din-nv-chakuli-mutton",
        name: "Chakuli Mutton Special",
        price: 570,
        category: "Dinner Non-Veg",
        isVeg: false,
        isThali: true,
        itemsIncluded: ["3 pc Chakuli", "Mutton Aloo Jhola/keema/ Aloo Kassa/ Ghuguni", "Simei Kheeri/Suji halwa", "Sweets"]
      },
      {
        id: "din-nv-chakuli-chicken",
        name: "Chakuli Chicken Special",
        price: 390,
        category: "Dinner Non-Veg",
        isVeg: false,
        isThali: true,
        itemsIncluded: ["3 pc Chakuli", "Chicken Aloo Jhola", "Aloo kassa/ Ghuguni", "Simei Kheeri", "Sweets"]
      },
      {
        id: "din-nv-prem-thali",
        name: "Premium Non Veg Thali",
        price: 460,
        category: "Dinner Non-Veg",
        isVeg: false,
        isThali: true,
        itemsIncluded: ["1 pc Paratha", "1 pc Chakuli", "2 pc Puri/1 Pc Chitau Pitha", "Andaa Ghuguni", "3 Pc Chicken Kassa", "Andaa bhurji Curry", "Simei kheeri", "Sweets"]
      }
    ]
  },
  {
    id: "desserts-beverages",
    title: "Desserts & Refreshing Drinks",
    subtitle: "Authentic Sweets & Coolers",
    description: "Traditional Chhena Poda, Rasgulla, Jaau Kheeri, Dahi Lassi, and Tanka Torani.",
    items: [
      { id: "sweet-simei-kheeri", name: "Simei Kheeri", price: 140, category: "Dessert", isVeg: true },
      { id: "sweet-suji-halwa", name: "Suji halwa", price: 130, category: "Dessert", isVeg: true },
      { id: "sweet-chhena-jhilli", name: "Chhena Jhilli", price: 30, category: "Dessert", isVeg: true },
      { id: "sweet-rasgulla", name: "Rasgulla", price: 30, category: "Dessert", isVeg: true },
      { id: "sweet-jaau-kheeri", name: "Jaau Kheeri", price: 160, category: "Dessert", isVeg: true },
      { id: "sweet-chhena-poda", name: "Chhena Poda", price: 100, category: "Dessert", isVeg: true },

      { id: "bev-dahi-lassi", name: "Dahi Lassi", price: 110, category: "Beverage", isVeg: true },
      { id: "bev-butter-milk", name: "Butter Milk", price: 90, category: "Beverage", isVeg: true },
      { id: "bev-masala-cold-drinks", name: "Masala Cold Drinks", price: 60, category: "Beverage", isVeg: true },
      { id: "bev-cold-drinks", name: "Cold Drinks", price: 40, category: "Beverage", isVeg: true },
      { id: "bev-mineral-water", name: "Mineral Water", price: null, priceLabel: "MRP", category: "Beverage", isVeg: true }
    ]
  }
];

export const BUSINESS_INFO = {
  name: "Taste of Odisha",
  tagline: "Authentic Flavours of Odisha",
  subTagline: "Traditional Odia cuisine, seafood and regional favourites served with the warmth of Odisha.",
  phone: "9717111345",
  phoneFormatted: "+91 9717111345",
  email: "hellotasteofodisha@gmail.com",
  address: {
    line1: "C85, West Rajeev Nagar",
    line2: "New Mata Road, Sector 12",
    city: "Gurgaon",
    pincode: "122001",
    full: "C85, West Rajeev Nagar, New Mata Road, Sector 12, Gurgaon 122001"
  },
  whatsappMessage: "Hi Taste of Odisha, I would like to know more about your menu.",
  services: "Seafood and special Odia/Odiya cuisine"
};
