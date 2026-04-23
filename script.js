/**
 * NEWPOINT Schawarma Pizzeria – Hauptlogik
 * Warenkorb, Menü, Quiz, Happy Hour, Tracker, WhatsApp, Theme, PWA
 */

(function () {
  "use strict";

  // —— Konfiguration: hier anpassen (WhatsApp, Liefergebühr, Instagram-URL) ——
  const CONFIG = {
    /** Internationale Nummer ohne + für wa.me */
    whatsappPhone: "41711234567",
    /** CHF Liefergebühr (0 bei Abholung) */
    deliveryFee: 4.9,
    /** Mindestbestellwert Lieferung (optional Hinweis) */
    minOrderDelivery: 25,
    /** Instagram Profil (Platzhalter) */
    instagramUrl: "https://www.instagram.com/newpoint_rorschach/",
    /** LocalStorage Key Warenkorb */
    storageKey: "newpoint-cart-v1",
    /** Theme LocalStorage */
    themeKey: "newpoint-theme",
  };

  // Bilder sind pro Kategorie generisch (damit du später schnell tauschen kannst).
  const IMG = {
    spezial:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    kinder:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80",
    doener_schawarma:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
    pizza:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    pide:
      "https://images.unsplash.com/photo-1604909052743-2e1d8e1c7b88?w=600&q=80",
    sandwich:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80",
    teller:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
    boxen:
      "https://images.unsplash.com/photo-1593001874117-2d6b61d3f530?w=600&q=80",
    ueberbacken:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600&q=80",
    salate:
      "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=600&q=80",
    snacks:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80",
    beilagen:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80",
    saucen:
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=600&q=80",
    desserts:
      "https://images.unsplash.com/photo-1542826438-1d8c8d0d0a7a?w=600&q=80",
    getraenke:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80",
    alkohol:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80",
  };

  /** Produktdaten (aus deinem Menütext). Kategorien müssen zu den Filter-Buttons passen. */
  const PRODUCTS = [
    // Spezialmenüs
    {
      id: "spezial_1",
      name: "Spezialmenü 1 - Schawarma 1 Stück",
      desc: "1 Stück Schawarma mit syrischer Baklava oder Salat oder Pommes Frites und 1 alkoholfreiem Getränk 0,33l deiner Wahl.",
      price: 24.0,
      category: "spezial",
      image: IMG.spezial,
      badges: [],
    },
    {
      id: "spezial_2",
      name: "Spezialmenü 2 - Schwarma 2 Stück",
      desc: "2 Stück Schawarma mit syrischer Baklava oder Salat oder Pommes Frites und 2 alkoholfreien Getränken 0,33l deiner Wahl.",
      price: 40.0,
      category: "spezial",
      image: IMG.spezial,
      badges: ["bestseller"],
    },
    {
      id: "spezial_3",
      name: "Spezialmenü 3 - Schawarma Mix Teller",
      desc: "Schawarma Mix Teller mit Hummus, Creme Toum, Baba Ganoush, Pommes Frites, Salat und 1 alkoholfreiem Getränk 0,33l deiner Wahl.",
      price: 24.0,
      category: "spezial",
      image: IMG.spezial,
      badges: ["chef"],
    },
    {
      id: "spezial_4",
      name: "Spezialmenü 4 - Pizza Ø32cm",
      desc: "1 Pizza deiner Wahl mit gemischtem Salat oder 1 Baklava und 1 Softgetränk 0,33l.",
      price: 25.0,
      category: "spezial",
      image: IMG.spezial,
      badges: [],
    },

    // Kinder (nur die klaren Kinder-Deals)
    {
      id: "kinder_pommes",
      name: "Pommes Frites (Kinder)",
      desc: "Pommes Frites mit Sauce nach Wahl und 0,33l Dosengetränk nach Wahl.",
      price: 12.0,
      category: "kinder",
      image: IMG.kinder,
      badges: [],
    },
    {
      id: "kinder_nuggets",
      name: "Chicken Nuggets Box (Kinder)",
      desc: "4 Nuggets mit Pommes Frites und 0,33l Dosengetränk nach Wahl.",
      price: 14.0,
      category: "kinder",
      image: IMG.kinder,
      badges: [],
    },

    // Pizza
    {
      id: "pizza_mista",
      name: "Pizza-Mista",
      desc: "Tomaten, Mozzarella, Schinken, Thunfisch, Champignons, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_paprika",
      name: "Pizza Paprika",
      desc: "Tomaten, Mozzarella, Peperoni, Oregano.",
      price: 15.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_sole_mio",
      name: "Pizza Sole Mio",
      desc: "Tomaten, Mozzarella, Schinken, Ei, Zwiebeln, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_siciliana",
      name: "Pizza Siciliana",
      desc: "Tomaten, Mozzarella, Sardellen, Kapern, Oliven, Zwiebeln, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_spinaci",
      name: "Pizza Spinaci",
      desc: "Tomaten, Mozzarella, Spinat, Knoblauch, Ei, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_amude",
      name: "Pizza Amude",
      desc: "Tomaten, Mozzarella, Spinat, Peperoni, Oliven, Knoblauch, Ei, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_rorschach",
      name: "Pizza Rorschach",
      desc: "Tomaten, Mozzarella, Schinken, Champignons, Ei, Knoblauch, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: ["bestseller"],
    },
    {
      id: "pizza_vegetarisch",
      name: "Pizza Vegetarisch",
      desc: "Tomaten, Mozzarella, verschiedene Gemüsesorten, Oregano.",
      price: 15.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_sucuk",
      name: "Pizza Sucuk",
      desc: "Tomaten, Mozzarella, Sucuk, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "calzone",
      name: "Calzone (zugedeckt)",
      desc: "Tomaten, Mozzarella, Schinken, Champignons, Ei, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: ["neu"],
    },
    {
      id: "pizza_quattro_formaggi",
      name: "Pizza Quattro Formaggi",
      desc: "Tomaten, Mozzarella, verschiedene Käsesorten, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_luna",
      name: "Pizza Luna",
      desc: "Tomaten, Mozzarella, Champignons, Spinat, Ei, Knoblauch, Oregano.",
      price: 15.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_fantasia",
      name: "Pizza Fantasia",
      desc: "Tomaten, Mozzarella, Schinken, Salami, Oliven, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_cipolla",
      name: "Pizza Cipolla",
      desc: "Tomaten, Mozzarella, Zwiebeln, Oregano.",
      price: 15.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_hawaii",
      name: "Pizza Hawaii",
      desc: "Tomaten, Mozzarella, Schinken, Ananas, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_salami",
      name: "Pizza Salami",
      desc: "Tomaten, Mozzarella, Salami, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_milano",
      name: "Pizza Milano",
      desc: "Tomaten, Mozzarella, Salami, Oliven, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_tonno",
      name: "Pizza Tonno",
      desc: "Tomaten, Mozzarella, Thunfisch, Zwiebeln, Oregano.",
      price: 17.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_napoli",
      name: "Pizza Napoli",
      desc: "Tomaten, Mozzarella, Sardellen, Kapern, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_frutti_di_mare",
      name: "Pizza Frutti di Mare",
      desc: "Tomaten, Mozzarella, Meeresfrüchten, Knoblauch, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_quattro_sagioni",
      name: "Pizza Quattro Satgioni",
      desc: "Tomaten, Mozzarella, Schinken, Champignons, Artischocken, Peperoni, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_newpoint_schawarma",
      name: "Pizza Newpoint Schawarma",
      desc: "Tomatensauce, Mozzarella, Poulet-Schawarma, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: ["neu"],
    },
    {
      id: "pizza_margherita",
      name: "Pizza Margherita",
      desc: "Tomaten, Mozzarella, Oregano.",
      price: 13.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_sandwich",
      name: "Pizza Sandwich",
      desc: "Tomaten, Mozzarella, Pouletfleisch, gemischter Salat, Cocktailsauce, Oregano.",
      price: 17.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_funghi",
      name: "Pizza Funghi",
      desc: "Tomaten, Mozzarella, Champignons, Oregano.",
      price: 15.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_prosciutto",
      name: "Pizza Prosciutto",
      desc: "Tomaten, Mozzarella, Schinken, Oregano.",
      price: 15.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },
    {
      id: "pizza_prosciutto_funghi",
      name: "Pizza Prosciutto e Funghi",
      desc: "Tomaten, Mozzarella, Schinken, Champignons, Oregano.",
      price: 16.0,
      category: "pizza",
      image: IMG.pizza,
      badges: [],
    },

    // Pide
    {
      id: "pide_spinat_ei",
      name: "Pide Spinat mit Ei",
      desc: "Mozzarella, Fetakäse, Spinat, Ei.",
      price: 17.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_salami",
      name: "Pide Salami",
      desc: "Mozzarella, Fetakäse, Rind-Salami.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_sucuk_ei",
      name: "Pide Sucuk mit Ei",
      desc: "Mozzarella, Fetakäse, Sucuk, Ei.",
      price: 17.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_funghi",
      name: "Pide Funghi",
      desc: "Mozzarella, Fetakäse, Champignons.",
      price: 15.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_thunfisch",
      name: "Pide Thunfisch",
      desc: "Mozzarella, Fetakäse, Thunfisch.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_schinken",
      name: "Pide Schinken",
      desc: "Mozzarella, Fetakäse, Schinken.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_spinat",
      name: "Pide Spinat",
      desc: "Mozzarella, Fetakäse, Spinat.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_vegetarisch",
      name: "Pide Vegetarisch",
      desc: "Mozzarella, Fetakäse, verschiedene Gemüsesorten.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_sucuk",
      name: "Pide Sucuk",
      desc: "Mozzarella, Fetakäse, Sucuk.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_kaese",
      name: "Pide Käse",
      desc: "Mozzarella, Fetakäse.",
      price: 13.0,
      category: "pide",
      image: IMG.pide,
      badges: [],
    },
    {
      id: "pide_shawarma",
      name: "Pide Shawarma",
      desc: "Mozzarella und Fetakäse mit Schawarma-Fleisch.",
      price: 16.0,
      category: "pide",
      image: IMG.pide,
      badges: ["chef"],
    },

    // Sandwiches
    {
      id: "sandwich_falafel",
      name: "Sandwich Falafel (Vegetarisch)",
      desc: "Falafel, Salat, saure Gurken und Sesamsauce im Fladenbrot.",
      price: 12.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },
    {
      id: "sandwich_makali",
      name: "Sandwich Makali Vegi (vegetarisch)",
      desc: "Frittiertes Gemüse, Salat, Tomaten, saure Gurken und Sesamsauce im Fladenbrot.",
      price: 12.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },
    {
      id: "sandwich_kebab",
      name: "Kebab im Taschenbrot",
      desc: "Poulet, Salat, Tomaten, Zwiebeln und Cocktailsauce.",
      price: 12.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },
    {
      id: "sandwich_durum",
      name: "Dürüm im Fladenbrot",
      desc: "Poulet, Salat, Tomaten, Zwiebeln und Cocktailsauce.",
      price: 12.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },
    {
      id: "sandwich_newpoint",
      name: "Sandwich Newpoint",
      desc: "Poulet, Pommes Frites, Salat und Crème Toum im Fladenbrot.",
      price: 13.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: ["bestseller"],
    },
    {
      id: "sandwich_newpoint_gross",
      name: "Sandwich Newpoint (gross)",
      desc: "Poulet, Pommes Frites, Salat und Crème Toum im Fladenbrot.",
      price: 16.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },
    {
      id: "sandwich_shawarma",
      name: "Sandwich Shawarma",
      desc: "Poulet, Salat und Crème Toum im Fladenbrot.",
      price: 12.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },
    {
      id: "sandwich_shawarma_gross",
      name: "Sandwich Shawarma (gross)",
      desc: "Poulet, Salat und Crème Toum im Fladenbrot.",
      price: 15.0,
      category: "sandwich",
      image: IMG.sandwich,
      badges: [],
    },

    // Teller-Gerichte + Burger (für Filter „Tellergerichte“ zusammengefasst)
    {
      id: "lahmacun_teller",
      name: "Lahmacun-Teller",
      desc: "Mit Hackfleisch, Hummus, Mutabel und Crème Toum oder gemischtem Salat + Zitrone.",
      price: 21.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "dip_mix_teller",
      name: "Dip Mix-Teller",
      desc: "3 Dips: Hummus, Mutabal Aubergine, Crème Toum + Brot.",
      price: 13.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "creme_toum_teller",
      name: "Crème Toum Teller",
      desc: "Knoblauch-Dip + Brot.",
      price: 10.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "falafel_teller_22",
      name: "Falafel-Teller 22",
      desc: "6 Falafel, Hummus und Brot.",
      price: 14.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "muhammara_teller",
      name: "Muhammara-Teller",
      desc: "Paprika-Walnuss + Brot.",
      price: 10.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "hummus_teller",
      name: "Hummus-Teller",
      desc: "Kichererbsen-Sesam-Dip + Brot.",
      price: 10.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "mutabel_teller",
      name: "Mutabel-Teller",
      desc: "Dip aus gebratenen Auberginen und Sesam + Brot.",
      price: 10.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "chicken_nuggets_mix_teller",
      name: "Chicken Nuggets Mix-Teller",
      desc: "6 Nuggets, Hummus, Mutabal, Crème Toum, Pommes, Salat + Dressing nach Wahl.",
      price: 19.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "shawarma_teller",
      name: "Shawarma-Teller",
      desc: "Geschnittene Schawarma, Crème Toum und Beilage nach Wahl.",
      price: 17.0,
      category: "doener_schawarma",
      image: IMG.doener_schawarma,
      badges: [],
    },
    {
      id: "hamburger_teller",
      name: "Hamburger-Teller",
      desc: "Mit Hummus, Mutabel, Crème Toum und Pommes Frites.",
      price: 20.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "falafel_teller_16",
      name: "Falafel-Teller 16",
      desc: "Falafel, Hummus, gemischter Salat (Dressing nach Wahl) und Brot.",
      price: 17.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "newpoint_teller",
      name: "Newpoint-Teller",
      desc: "Poulet, Hummus, Mutabel, Crème Toum, Brot, Salat + Dressing nach Wahl.",
      price: 19.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "shawarma_mix_teller",
      name: "Shawarma Mix-Teller",
      desc: "Shawarma, Hummus, Crème Toum, Mutabal, Pommes, Salat + Dressing nach Wahl.",
      price: 21.0,
      category: "doener_schawarma",
      image: IMG.doener_schawarma,
      badges: ["bestseller"],
    },
    {
      id: "falafel_mix_teller",
      name: "Falafel Mix-Teller",
      desc: "6 Falafel, Hummus, Mutabal, Crème Toum, Sesam-Dip, Salat + Dressing nach Wahl.",
      price: 19.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },

    // Burger (ebenfalls im Teller-Filter)
    {
      id: "burger_cheeseburger_ei",
      name: "Cheeseburger mit Ei (150g)",
      desc: "Rindfleisch, Käse, Salat, Zwiebeln, Tomaten, Ei, Sauergurken, Cocktailsauce.",
      price: 14.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "burger_doppel_cheeseburger",
      name: "Doppelter Cheeseburger (300g)",
      desc: "Rindfleisch, Käse, Salat, Zwiebeln, Tomaten, Sauergurken, Cocktailsauce.",
      price: 18.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "burger_doppel_hamburger",
      name: "Doppelter Hamburger (300g)",
      desc: "Rindfleisch, Salat, Zwiebeln, Tomaten, Cocktailsauce.",
      price: 17.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "burger_cheeseburger",
      name: "Cheeseburger (150g)",
      desc: "Rindfleisch, Käse, Salat, Zwiebeln, Tomaten, Sauergurken, Cocktailsauce.",
      price: 13.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "burger_hamburger_ei",
      name: "Hamburger mit Ei (150g)",
      desc: "Rindfleisch, Salat, Zwiebeln, Tomaten, Ei, Cocktailsauce.",
      price: 13.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },
    {
      id: "burger_hamburger",
      name: "Hamburger (150g)",
      desc: "Rindfleisch, Salat, Zwiebeln, Tomaten, Cocktailsauce.",
      price: 12.0,
      category: "teller",
      image: IMG.teller,
      badges: [],
    },

    // Boxen
    {
      id: "boxen_falafel",
      name: "Falafel Box",
      desc: "5 Falafeln mit Sesamsauce.",
      price: 13.0,
      category: "boxen",
      image: IMG.boxen,
      badges: [],
    },
    {
      id: "boxen_nuggets",
      name: "Chicken Nuggets Box",
      desc: "6 Nuggets mit Cocktailsauce.",
      price: 13.0,
      category: "boxen",
      image: IMG.boxen,
      badges: [],
    },
    {
      id: "boxen_newpoint",
      name: "Newpoint Box",
      desc: "Poulet mit Cocktailsauce.",
      price: 13.0,
      category: "boxen",
      image: IMG.boxen,
      badges: ["chef"],
    },

    // Überbacken
    {
      id: "ueberbacken_hawaii",
      name: "Hawaii überbacken",
      desc: "Poulet, Tomatensauce, Ananas und Käse.",
      price: 20.0,
      category: "ueberbacken",
      image: IMG.ueberbacken,
      badges: [],
    },
    {
      id: "ueberbacken_katik",
      name: "Katik überbacken",
      desc: "Poulet, Pommesfrites, Tomatensauce und Käse.",
      price: 20.0,
      category: "ueberbacken",
      image: IMG.ueberbacken,
      badges: [],
    },
    {
      id: "ueberbacken_shawarma",
      name: "Shawarma überbacken",
      desc: "Poulet, Tomatensauce und Käse.",
      price: 20.0,
      category: "ueberbacken",
      image: IMG.ueberbacken,
      badges: [],
    },
    {
      id: "ueberbacken_newpoint",
      name: "Newpoint überbacken",
      desc: "Poulet, Tomatensauce, Champignons, Paprika, Zwiebeln und Käse.",
      price: 20.0,
      category: "ueberbacken",
      image: IMG.ueberbacken,
      badges: ["bestseller"],
    },

    // Salate
    {
      id: "salat_hawaii",
      name: "Hawaii Salat",
      desc: "Saisongemüse und Ananas.",
      price: 11.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_bauern",
      name: "Bauernsalat",
      desc: "Saisongemüse, Oliven und Feta.",
      price: 12.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_thon",
      name: "Thon Salat",
      desc: "Saisongemüse und Thunfisch.",
      price: 12.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_poulet",
      name: "Poulet Salat",
      desc: "Saisongemüse und Poulet.",
      price: 12.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_newpoint",
      name: "Newpoint Salat",
      desc: "Saisongemüse, Poulet und gebratene Champignons.",
      price: 12.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_gruener",
      name: "Grüner Salat",
      desc: "Eisbergsalat und Gurken.",
      price: 9.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_caprese",
      name: "Caprese Salat",
      desc: "Tomaten und Mozzarella.",
      price: 12.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },
    {
      id: "salat_gemischt",
      name: "Gemischter Salat",
      desc: "Saisongemüse (Dressing nach Wahl).",
      price: 10.0,
      category: "salate",
      image: IMG.salate,
      badges: [],
    },

    // Snacks
    {
      id: "snack_nuggets_8",
      name: "Chicken Nuggets (8 Stück)",
      desc: "8 Nuggets mit Sauce.",
      price: 13.0,
      category: "snacks",
      image: IMG.snacks,
      badges: [],
    },
    {
      id: "snack_nuggets_10",
      name: "Chicken Nuggets (10 Stück)",
      desc: "10 Nuggets mit Sauce.",
      price: 14.0,
      category: "snacks",
      image: IMG.snacks,
      badges: [],
    },

    // Beilagen
    {
      id: "beilage_pommes_gross",
      name: "Pommes Frites (gross)",
      desc: "Grosses Portion Pommes mit Sauce nach Wahl.",
      price: 13.0,
      category: "beilagen",
      image: IMG.beilagen,
      badges: [],
    },
    {
      id: "beilage_pommes",
      name: "Pommes Frites",
      desc: "Pommes mit Sauce nach Wahl.",
      price: 9.0,
      category: "beilagen",
      image: IMG.beilagen,
      badges: ["bestseller"],
    },

    // Saucen & Dips
    {
      id: "sauce_mutabal",
      name: "Mutabal Aubergine",
      desc: "Dip.",
      price: 1.5,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },
    {
      id: "sauce_hummus",
      name: "Hummus",
      desc: "Dip.",
      price: 1.5,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },
    {
      id: "sauce_ketchup",
      name: "Ketchup",
      desc: "Dip.",
      price: 1.0,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },
    {
      id: "sauce_tahin",
      name: "Sesamsauce (Tahin)",
      desc: "Dip.",
      price: 1.5,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },
    {
      id: "sauce_cocktail",
      name: "Cocktailsauce",
      desc: "Dip.",
      price: 1.0,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },
    {
      id: "sauce_scharf",
      name: "Scharfe Sauce",
      desc: "Dip.",
      price: 1.0,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },
    {
      id: "sauce_creme_toum",
      name: "Crème Toum",
      desc: "Dip.",
      price: 1.0,
      category: "saucen",
      image: IMG.saucen,
      badges: [],
    },

    // Desserts
    {
      id: "dessert_harissa",
      name: "Harissa (2 Stück)",
      desc: "Dessert.",
      price: 9.0,
      category: "desserts",
      image: IMG.desserts,
      badges: [],
    },
    {
      id: "dessert_griesskuchen",
      name: "Griesskuchen",
      desc: "Dessert.",
      price: 9.0,
      category: "desserts",
      image: IMG.desserts,
      badges: [],
    },
    {
      id: "dessert_baklava",
      name: "Syrische Baklava (3 Stück)",
      desc: "Dessert.",
      price: 9.0,
      category: "desserts",
      image: IMG.desserts,
      badges: [],
    },

    // Getränke (alkoholfrei)
    {
      id: "drink_mineral_15_gas",
      name: "Mineralwasser mit Kohlensäure 1,5l",
      desc: "Mineralwasser.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_valser_05",
      name: "Valser ohne Kohlensäure 0,5l",
      desc: "Mineralwasser.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_mineral_15_no_gas",
      name: "Mineralwasser ohne Kohlensäure 1,5l",
      desc: "Mineralwasser.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ayran_033",
      name: "Ayran 0,33l",
      desc: "Joghurtgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_gazoz_gruen_033",
      name: "Istanbul Gazoz grün 0,33l",
      desc: "Erfrischungsgetränk.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_gazoz_gruen_045",
      name: "Istanbul Gazoz grün 0,45l",
      desc: "Erfrischungsgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_istanbul_orange_033",
      name: "Istanbul orange 0,33l",
      desc: "Erfrischungsgetränk.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ice_peach_033",
      name: "Ice Tea Peach 0,33l",
      desc: "Enthält Koffein.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ice_peach_05",
      name: "Ice Tea Peach 0,5l",
      desc: "Enthält Koffein.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ice_peach_15",
      name: "Ice Tea Peach 1,5l",
      desc: "Enthält Koffein.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_redbull_025",
      name: "Red Bull 0,25l",
      desc: "Koffeinhaltig.",
      price: 5.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_istanbul_orange_045",
      name: "Istanbul Orange 0,45l",
      desc: "Erfrischungsgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ice_lemon_033",
      name: "Ice Tea Lemon 0,33l",
      desc: "Enthält Koffein.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ice_lemon_05",
      name: "Ice Tea Lemon 0,5l",
      desc: "Enthält Koffein.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_ice_lemon_15",
      name: "Ice Tea Lemon 1,5l",
      desc: "Enthält Koffein.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_fanta_045",
      name: "Fanta 0,45l",
      desc: "Erfrischungsgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_fanta_15",
      name: "Fanta 1,5l",
      desc: "Erfrischungsgetränk.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_sprite_045",
      name: "Sprite 0,45l",
      desc: "Erfrischungsgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_sprite_15",
      name: "Sprite 1,5l",
      desc: "Erfrischungsgetränk.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_rivella_rot_05",
      name: "Rivella Rot 0,5l",
      desc: "Erfrischungsgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_apfelschorle_05",
      name: "Apfelschorle 0,5l",
      desc: "Erfrischungsgetränk.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_valser_gas_05",
      name: "Valser mit Kohlensäure 0,5l",
      desc: "Mineralwasser.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_cola_033",
      name: "Coca-Cola 0,33l",
      desc: "Koffeinhaltig.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_cola_045",
      name: "Coca-Cola 0,45l",
      desc: "Koffeinhaltig.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_cola_15",
      name: "Coca-Cola 1,5l",
      desc: "Koffeinhaltig.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_cola_zero_033",
      name: "Coca-Cola Zero 0,33l",
      desc: "Koffeinhaltig.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_cola_zero_045",
      name: "Coca-Cola Zero 0,45l",
      desc: "Koffeinhaltig.",
      price: 4.5,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_cola_zero_15",
      name: "Coca-Cola Zero 1,5l",
      desc: "Koffeinhaltig.",
      price: 8.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },
    {
      id: "drink_fanta_033",
      name: "Fanta 0,33l",
      desc: "Erfrischungsgetränk.",
      price: 4.0,
      category: "getraenke",
      image: IMG.getraenke,
      badges: [],
    },

    // Alkohol
    {
      id: "alcohol_weisswein_075",
      name: "Weisswein 0,75l",
      desc: "Wein.",
      price: 21.5,
      category: "alkohol",
      image: IMG.alkohol,
      badges: [],
    },
    {
      id: "alcohol_rotwein_075",
      name: "Rotwein 0,75l",
      desc: "Wein.",
      price: 21.5,
      category: "alkohol",
      image: IMG.alkohol,
      badges: [],
    },
    {
      id: "alcohol_feldschloesschen_05",
      name: "Feldschlösschen 0,5l",
      desc: "Bier.",
      price: 5.5,
      category: "alkohol",
      image: IMG.alkohol,
      badges: [],
    },
    {
      id: "alcohol_heineken_05",
      name: "Heineken 0,5l",
      desc: "Bier.",
      price: 5.5,
      category: "alkohol",
      image: IMG.alkohol,
      badges: [],
    },
    {
      id: "alcohol_schuetzengarten_lager_05",
      name: "Schützengarten Lager 0,5l",
      desc: "Bier.",
      price: 5.5,
      category: "alkohol",
      image: IMG.alkohol,
      badges: [],
    },
  ];

  /** Badge-Labels für die Anzeige */
  const BADGE_LABELS = {
    bestseller: { class: "badge-bestseller", text: "Bestseller" },
    neu: { class: "badge-neu", text: "Neu" },
    chef: { class: "badge-chef", text: "Chef's Choice" },
  };

  // —— State Warenkorb: { id, qty } ——
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart));
    updateCartBadge();
    renderCartLines();
    renderTotals();
  }

  function updateCartBadge() {
    const el = document.getElementById("cartBadge");
    if (!el) return;
    const count = cart.reduce((s, l) => s + l.qty, 0);
    el.textContent = String(count);
  }

  function addToCart(productId) {
    const line = cart.find((l) => l.id === productId);
    if (line) line.qty += 1;
    else cart.push({ id: productId, qty: 1 });
    saveCart();
  }

  function setQty(productId, qty) {
    const n = Math.max(0, parseInt(qty, 10) || 0);
    const line = cart.find((l) => l.id === productId);
    if (!line) return;
    if (n === 0) cart = cart.filter((l) => l.id !== productId);
    else line.qty = n;
    saveCart();
  }

  function removeLine(productId) {
    cart = cart.filter((l) => l.id !== productId);
    saveCart();
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function formatCHF(n) {
    return (
      n.toLocaleString("de-CH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + " CHF"
    );
  }

  function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map((p) => {
      const badges = (p.badges || [])
        .map((b) => {
          const meta = BADGE_LABELS[b];
          if (!meta) return "";
          return `<span class="badge ${meta.class}">${meta.text}</span>`;
        })
        .join("");
      return `
        <article class="product-card" data-category="${p.category}" data-id="${p.id}">
          <img class="product-card-image" src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" width="600" height="450" />
          <div class="product-card-body">
            <div class="product-badges">${badges}</div>
            <h3>${escapeHtml(p.name)}</h3>
            <p class="product-desc">${escapeHtml(p.desc)}</p>
            <div class="product-meta">
              <span class="price">${formatCHF(p.price)}</span>
              <button type="button" class="btn btn-primary btn-sm add-to-cart" data-id="${p.id}">
                Zum Warenkorb
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll(".add-to-cart").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.getAttribute("data-id"));
        openCart();
      });
    });
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  /** Kategorie-Filter mit einfacher Animation (opacity) */
  function setupFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = () => document.querySelectorAll(".product-card");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        buttons.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        cards().forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.classList.toggle("is-hidden", !show);
          card.style.opacity = show ? "1" : "0";
        });
      });
    });
  }

  function renderCartLines() {
    const container = document.getElementById("cartLines");
    const empty = document.getElementById("cartEmpty");
    const summary = document.getElementById("cartSummary");
    if (!container || !empty || !summary) return;

    if (cart.length === 0) {
      empty.hidden = false;
      summary.hidden = true;
      container.querySelectorAll(".cart-line").forEach((n) => n.remove());
      return;
    }

    empty.hidden = true;
    summary.hidden = false;
    container.querySelectorAll(".cart-line").forEach((n) => n.remove());

    cart.forEach((line) => {
      const p = getProduct(line.id);
      if (!p) return;
      const div = document.createElement("div");
      div.className = "cart-line";
      div.innerHTML = `
        <div>
          <div class="cart-line-title">${escapeHtml(p.name)}</div>
          <div class="qty-row">
            <button type="button" class="qty-btn" data-act="minus" data-id="${p.id}" aria-label="Minder">−</button>
            <span>${line.qty}</span>
            <button type="button" class="qty-btn" data-act="plus" data-id="${p.id}" aria-label="Mehr">+</button>
            <button type="button" class="remove-line" data-id="${p.id}">Entfernen</button>
          </div>
        </div>
        <div class="cart-line-price">${formatCHF(p.price * line.qty)}</div>
      `;
      container.appendChild(div);
    });

    container.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        const line = cart.find((l) => l.id === id);
        if (!line) return;
        const act = btn.getAttribute("data-act");
        if (act === "minus") setQty(id, line.qty - 1);
        else setQty(id, line.qty + 1);
      });
    });
    container.querySelectorAll(".remove-line").forEach((btn) => {
      btn.addEventListener("click", () => removeLine(btn.getAttribute("data-id")));
    });
  }

  function getTotals() {
    let sub = 0;
    cart.forEach((line) => {
      const p = getProduct(line.id);
      if (p) sub += p.price * line.qty;
    });
    const form = document.getElementById("checkoutForm");
    const isDelivery =
      form && form.querySelector('input[name="orderType"]:checked')?.value === "delivery";
    const fee = isDelivery ? CONFIG.deliveryFee : 0;
    return { sub, delivery: fee, total: sub + fee };
  }

  function renderTotals() {
    const { sub, delivery, total } = getTotals();
    const elSub = document.getElementById("sumSub");
    const elDel = document.getElementById("sumDelivery");
    const elTot = document.getElementById("sumTotal");
    const note = document.getElementById("deliveryNote");
    if (elSub) elSub.textContent = formatCHF(sub);
    if (elDel) elDel.textContent = formatCHF(delivery);
    if (elTot) elTot.textContent = formatCHF(total);
    if (note) {
      const form = document.getElementById("checkoutForm");
      const isDelivery =
        form?.querySelector('input[name="orderType"]:checked')?.value === "delivery";
      note.textContent = isDelivery
        ? `Liefergebühr ${formatCHF(CONFIG.deliveryFee)} · Abholung ohne Gebühr`
        : "Abholung – keine Liefergebühr.";
    }
  }

  function openCart() {
    const drawer = document.getElementById("cartDrawer");
    if (!drawer) return;
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    const drawer = document.getElementById("cartDrawer");
    if (!drawer) return;
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function buildWhatsAppText(orderNo, data) {
    const lines = [];
    lines.push(`*NEWPOINT Bestellung ${orderNo}*`);
    lines.push("");
    cart.forEach((line) => {
      const p = getProduct(line.id);
      if (p) lines.push(`• ${line.qty}× ${p.name} – ${formatCHF(p.price * line.qty)}`);
    });
    const { sub, delivery, total } = getTotals();
    lines.push("");
    lines.push(`Zwischensumme: ${formatCHF(sub)}`);
    lines.push(`Liefergebühr: ${formatCHF(delivery)}`);
    lines.push(`*Gesamt: ${formatCHF(total)}*`);
    lines.push("");
    lines.push(`Name: ${data.name}`);
    lines.push(`Telefon: ${data.phone}`);
    lines.push(`Art: ${data.type === "delivery" ? "Lieferung" : "Abholung"}`);
    if (data.type === "delivery" && data.address) lines.push(`Adresse: ${data.address}`);
    lines.push("");
    lines.push("_Gesendet über newpoint-rorschach.ch_");
    return lines.join("\n");
  }

  function validateForm() {
    const name = document.getElementById("customerName");
    const phone = document.getElementById("customerPhone");
    const address = document.getElementById("customerAddress");
    const agb = document.getElementById("agb");
    const errName = document.getElementById("errName");
    const errPhone = document.getElementById("errPhone");
    const errAddress = document.getElementById("errAddress");
    const errAgb = document.getElementById("errAgb");

    [name, phone, address].forEach((el) => el?.classList.remove("is-invalid"));
    [errName, errPhone, errAddress, errAgb].forEach((el) => {
      if (el) el.textContent = "";
    });

    let ok = true;
    const type =
      document.querySelector('input[name="orderType"]:checked')?.value || "pickup";

    if (!name?.value.trim()) {
      ok = false;
      name?.classList.add("is-invalid");
      if (errName) errName.textContent = "Bitte Namen eingeben.";
    }

    const phoneVal = phone?.value.trim() || "";
    const phoneRe = /^[0-9+\s()-]{8,}$/;
    if (!phoneRe.test(phoneVal)) {
      ok = false;
      phone?.classList.add("is-invalid");
      if (errPhone) errPhone.textContent = "Gültige Telefonnummer eingeben.";
    }

    if (type === "delivery" && address && !address.value.trim()) {
      ok = false;
      address.classList.add("is-invalid");
      if (errAddress) errAddress.textContent = "Für Lieferung Adresse angeben.";
    }

    if (cart.length === 0) {
      ok = false;
      if (errAgb) errAgb.textContent = "Warenkorb ist leer.";
    }

    if (agb && !agb.checked) {
      ok = false;
      if (errAgb) errAgb.textContent = "Bitte AGB/Datenschutz akzeptieren.";
    }

    return ok;
  }

  function setupCheckout() {
    const form = document.getElementById("checkoutForm");
    form?.querySelectorAll('input[name="orderType"]').forEach((r) => {
      r.addEventListener("change", renderTotals);
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const submitBtn = document.getElementById("submitOrder");
      submitBtn?.classList.add("is-loading");
      submitBtn?.setAttribute("disabled", "true");

      // Kurze künstliche Verzögerung = Loading-State sichtbar
      await new Promise((r) => setTimeout(r, 600));

      const orderNo = "NP-" + Date.now().toString(36).toUpperCase().slice(-8);
      const name = document.getElementById("customerName")?.value.trim();
      const phone = document.getElementById("customerPhone")?.value.trim();
      const address = document.getElementById("customerAddress")?.value.trim() || "";
      const type =
        document.querySelector('input[name="orderType"]:checked')?.value || "pickup";

      const text = buildWhatsAppText(orderNo, {
        name,
        phone,
        address,
        type,
      });
      const url = `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(text)}`;

      document.getElementById("orderNumberDisplay").textContent = orderNo;
      const modal = document.getElementById("orderModal");
      modal?.removeAttribute("hidden");
      modal?.setAttribute("aria-hidden", "false");

      window.open(url, "_blank", "noopener,noreferrer");

      cart = [];
      saveCart();
      form.reset();
      const agb = document.getElementById("agb");
      if (agb) agb.checked = false;

      submitBtn?.classList.remove("is-loading");
      submitBtn?.removeAttribute("disabled");

      closeCart();
    });
  }

  function setupCartUi() {
    document.getElementById("openCart")?.addEventListener("click", openCart);
    document.getElementById("openCartFromShop")?.addEventListener("click", openCart);
    document.getElementById("closeCart")?.addEventListener("click", closeCart);
    document.getElementById("cartBackdrop")?.addEventListener("click", closeCart);

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", () => {
        const modal = document.getElementById("orderModal");
        modal?.setAttribute("hidden", "");
        modal?.setAttribute("aria-hidden", "true");
      });
    });
  }

  /** Öffnungszeiten: Mo–So – heute hervorheben */
  function renderOpeningHours() {
    const ul = document.getElementById("openingHours");
    if (!ul) return;
    const schedule = [
      { day: 1, label: "Montag", hours: "11:00 – 22:00" },
      { day: 2, label: "Dienstag", hours: "11:00 – 22:00" },
      { day: 3, label: "Mittwoch", hours: "11:00 – 22:00" },
      { day: 4, label: "Donnerstag", hours: "11:00 – 23:00" },
      { day: 5, label: "Freitag", hours: "11:00 – 24:00" },
      { day: 6, label: "Samstag", hours: "12:00 – 24:00" },
      { day: 0, label: "Sonntag", hours: "12:00 – 21:00" },
    ];
    const today = new Date().getDay();
    ul.innerHTML = schedule
      .map((row) => {
        const isToday = row.day === today;
        return `<li class="${isToday ? "is-today" : ""}"><span>${row.label}</span><span>${row.hours}</span></li>`;
      })
      .join("");
  }

  /** Instagram-Platzhalter: 6 Kacheln – später durch API/Embed ersetzen */
  function renderInstagramPlaceholders() {
    const feed = document.getElementById("instagramFeed");
    if (!feed) return;
    const imgs = [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80",
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80",
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80",
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    ];
    feed.innerHTML = imgs
      .map(
        (src, i) => `
      <a class="ig-tile" href="${CONFIG.instagramUrl}" target="_blank" rel="noopener noreferrer" aria-label="Instagram Post ${i + 1}">
        <img src="${src}" alt="" loading="lazy" width="400" height="400" />
      </a>
    `
      )
      .join("");
    const link = document.getElementById("instagramProfileLink");
    if (link) link.href = CONFIG.instagramUrl;
  }

  /** Tagesangebot: wochentags wechselnd */
  function renderDealSlider() {
    const el = document.getElementById("dealSlider");
    if (!el) return;
    const deals = [
      { title: "Montag: Döner + Ayran", desc: "Kombi für 13.90 CHF" },
      { title: "Dienstag: Pizza Mittag", desc: "20 cm Margherita 12 CHF" },
      { title: "Mittwoch: Schawarma-Teller", desc: "+ Dessert gratis" },
      { title: "Donnerstag: 2-für-1 Pommes", desc: "Bei jeder Hauptbestellung" },
      { title: "Freitag: Family Pizza", desc: "10% auf 40+ cm" },
      { title: "Wochenende: Happy Hour doppelt", desc: "16–18 Uhr" },
    ];
    const day = new Date().getDay();
    const index = day % deals.length;
    const d = deals[index];
    el.innerHTML = `<div class="deal-slide"><strong>${escapeHtml(d.title)}</strong><span>${escapeHtml(d.desc)}</span></div>`;
  }

  /** Happy Hour 16:00–18:00: Countdown bis Start, aktiv, oder bis morgen */
  function updateHappyHour() {
    const el = document.getElementById("happyHourCountdown");
    if (!el) return;
    const now = new Date();
    const start = new Date(now);
    start.setHours(16, 0, 0, 0);
    const end = new Date(now);
    end.setHours(18, 0, 0, 0);

    if (now >= start && now < end) {
      el.textContent = "Jetzt aktiv – 20% auf ausgewählte Getränke!";
      return;
    }

    let target = start;
    if (now >= end) {
      target = new Date(start);
      target.setDate(target.getDate() + 1);
    }

    const diff = target - now;
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `Noch ${pad(h)}:${pad(m)}:${pad(s)} bis Happy Hour`;
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  /** Simulierter Liefertracker */
  function setupTrackerDemo() {
    const btn = document.getElementById("startTrackerDemo");
    const steps = document.querySelectorAll("#trackerSteps li");
    btn?.addEventListener("click", () => {
      let current = 0;
      steps.forEach((s) => s.classList.remove("is-active", "is-done"));
      const tick = () => {
        steps.forEach((s, idx) => {
          s.classList.toggle("is-active", idx === current);
          s.classList.toggle("is-done", idx < current);
        });
        if (current < steps.length - 1) {
          current += 1;
          setTimeout(tick, 1600);
        }
      };
      tick();
    });
  }

  /** Rorschach Quiz */
  const QUIZ = [
    {
      q: "Wie hungrig bist du?",
      options: [
        { t: "Snack-Modus", scores: { pizza: 1, doener_schawarma: 2 } },
        { t: "Richtig satt", scores: { pizza: 2, doener_schawarma: 1 } },
        { t: "Team teilen", scores: { pizza: 2 } },
      ],
    },
    {
      q: "Welches Mood?",
      options: [
        { t: "Knusprig & schnell", scores: { doener_schawarma: 2 } },
        { t: "Ofen & Käse", scores: { pizza: 2 } },
        { t: "Frisch & würzig", scores: { doener_schawarma: 2 } },
      ],
    },
    {
      q: "Sauce?",
      options: [
        { t: "Scharf", scores: { doener_schawarma: 2, pizza: 1 } },
        { t: "Cremig / Joghurt", scores: { doener_schawarma: 2 } },
        { t: "Tomaten & Basilikum", scores: { pizza: 2 } },
      ],
    },
  ];

  let quizIndex = 0;
  let quizScores = { pizza: 0, doener_schawarma: 0 };

  function renderQuizStep() {
    const root = document.getElementById("quizStep");
    const result = document.getElementById("quizResult");
    if (!root) return;
    if (quizIndex >= QUIZ.length) {
      root.innerHTML = "";
      const best = Object.entries(quizScores).sort((a, b) => b[1] - a[1])[0];
      const map = {
        pizza: { name: "Pizza Rorschach", id: "pizza_rorschach" },
        doener_schawarma: { name: "Shawarma Mix-Teller", id: "shawarma_mix_teller" },
      };
      const rec = map[best[0]] || map.pizza;
      if (result) {
        result.hidden = false;
        result.innerHTML = `<p><strong>Dein Match:</strong> ${rec.name}</p><button type="button" class="btn btn-primary btn-sm" id="quizAddRec" data-id="${rec.id}">In den Warenkorb</button>`;
        document.getElementById("quizAddRec")?.addEventListener("click", () => {
          addToCart(rec.id);
          openCart();
        });
      }
      return;
    }

    const step = QUIZ[quizIndex];
    result.hidden = true;
    root.innerHTML = `
      <p class="quiz-question">${escapeHtml(step.q)}</p>
      <div class="quiz-options">
        ${step.options
          .map(
            (o, i) =>
              `<button type="button" data-o="${i}">${escapeHtml(o.t)}</button>`
          )
          .join("")}
      </div>
    `;
    root.querySelectorAll(".quiz-options button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.getAttribute("data-o"), 10);
        const opt = step.options[i];
        Object.entries(opt.scores).forEach(([k, v]) => {
          quizScores[k] = (quizScores[k] || 0) + v;
        });
        quizIndex++;
        renderQuizStep();
      });
    });
  }

  function setupQuiz() {
    document.getElementById("quizNext")?.addEventListener("click", () => {
      if (quizIndex < QUIZ.length) quizIndex++;
      renderQuizStep();
    });
    document.getElementById("quizReset")?.addEventListener("click", () => {
      quizIndex = 0;
      // Wird in renderQuizStep() / QUIZ verwendet
      quizScores = { pizza: 0, doener_schawarma: 0 };
      document.getElementById("quizResult").hidden = true;
      renderQuizStep();
    });
    renderQuizStep();
  }

  /** Navigation Mobile */
  function setupNav() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("siteNav");
    toggle?.addEventListener("click", () => {
      const open = nav?.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
    });
    nav?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle?.setAttribute("aria-expanded", "false");
      });
    });
  }

  /** Dark/Light Mode */
  function setupTheme() {
    const saved = localStorage.getItem(CONFIG.themeKey);
    if (saved === "light") document.documentElement.setAttribute("data-theme", "light");

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      if (isLight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(CONFIG.themeKey, "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem(CONFIG.themeKey, "light");
      }
    });
  }

  /** Scroll-Reveal & Hero-Titel */
  function setupReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    document.querySelectorAll(".title-line").forEach((line, i) => {
      const delay = line.getAttribute("data-delay");
      setTimeout(() => line.classList.add("is-visible"), delay ? parseInt(delay, 10) * 120 : i * 120);
    });
  }

  /** Impressum / Datenschutz */
  const LEGAL = {
    impressum: `
      <p><strong>Inhaber</strong> (Muster): NEWPOINT GmbH, Musterstrasse 12, 9400 Rorschach, Schweiz.</p>
      <p><strong>Kontakt:</strong> hello@newpoint-rorschach.ch · +41 71 123 45 67</p>
      <p><strong>UID / Handelsregister:</strong> Nachtrag bei finaler Gründung.</p>
    `,
    datenschutz: `
      <p>Diese Demo-Website speichert den Warenkorb lokal im Browser (LocalStorage). Bestellungen werden über WhatsApp weitergeleitet; es gelten die Datenschutzbestimmungen von Meta/WhatsApp.</p>
      <p>Bei Fragen: hello@newpoint-rorschach.ch</p>
    `,
  };

  function setupLegal() {
    const modal = document.getElementById("legalModal");
    const content = document.getElementById("legalContent");
    const title = document.getElementById("legalTitle");

    function openLegal(kind) {
      if (!modal || !content || !title) return;
      title.textContent = kind === "impressum" ? "Impressum" : "Datenschutz";
      content.innerHTML = LEGAL[kind];
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
    }

    document.getElementById("openImpressum")?.addEventListener("click", (e) => {
      e.preventDefault();
      openLegal("impressum");
    });
    document.getElementById("openDatenschutz")?.addEventListener("click", (e) => {
      e.preventDefault();
      openLegal("datenschutz");
    });
    document.querySelectorAll("[data-close-legal]").forEach((el) => {
      el.addEventListener("click", () => {
        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");
      });
    });
  }

  /** PWA: Service Worker registrieren */
  function registerSw() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  /** Optional: Push – nur Hinweis, VAPID nötig für Produktion */
  function notePush() {
    // Für echte Push: Backend mit VAPID + Nutzer-Consent
  }

  /** Social Proof: Follower-Zähler animiert (Zielwert hier: 2400 → Anzeige 2,4k) */
  function animateFollowerCounter() {
    const el = document.getElementById("igFollowers");
    if (!el) return;
    const target = 2400;
    const duration = 1100;
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const n = Math.floor(target * t);
      el.textContent = (n / 1000).toFixed(1).replace(".", ",") + "k";
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function init() {
    document.getElementById("year").textContent = String(new Date().getFullYear());
    animateFollowerCounter();
    renderProducts();
    setupFilters();
    renderCartLines();
    renderTotals();
    updateCartBadge();
    setupCartUi();
    setupCheckout();
    renderOpeningHours();
    renderInstagramPlaceholders();
    renderDealSlider();
    updateHappyHour();
    setInterval(updateHappyHour, 1000);
    setupTrackerDemo();
    setupQuiz();
    setupNav();
    setupTheme();
    setupReveal();
    setupLegal();
    registerSw();
    notePush();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
