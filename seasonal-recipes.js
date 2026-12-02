// Fotografies reals de referencia. Credits i variants visibles a cada fitxa.
const recipePhotos = {
  "101": {
    "image": "photos/recipe-101.jpg",
    "photoCredit": {
      "author": "Miansari66",
      "source": "https://commons.wikimedia.org/wiki/File:Palak_Paneer.JPG",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "note": "Espinacs especiats amb paneer; la nostra versió se serveix amb arròs."
    }
  },
  "102": {
    "image": "photos/recipe-102.jpg",
    "photoCredit": {
      "author": "Senjuti Dey",
      "source": "https://commons.wikimedia.org/wiki/File:Egg_soup_restaurant_style.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Sopa de verdures amb ou; la nostra versió també porta cigrons."
    }
  },
  "103": {
    "image": "photos/recipe-103.jpg",
    "photoCredit": {
      "author": "Miscellaneous contributor",
      "source": "https://commons.wikimedia.org/wiki/File:Baked_Tofu_with_Potatoes_and_Broccoli.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Tofu al forn amb patata i bròquil."
    }
  },
  "104": {
    "image": "photos/recipe-104.jpg",
    "photoCredit": {
      "author": "Einladung_zum_Essen",
      "source": "https://commons.wikimedia.org/wiki/File:Seitan-vegetables-Pixabay.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "note": "Seitan amb verdures; la guarnició pot variar."
    }
  },
  "105": {
    "image": "photos/recipe-105.jpg",
    "photoCredit": {
      "author": "Tiia Monto",
      "source": "https://commons.wikimedia.org/wiki/File:Baked_cod_fillet.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Filets de peix blanc al forn; la nostra versió és de lluç amb guarnició."
    }
  },
  "106": {
    "image": "photos/recipe-106.jpg",
    "photoCredit": {
      "author": "Yaron Koren",
      "source": "https://commons.wikimedia.org/wiki/File:Green_shakshuka_from_Oren%27s_Hummus.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "note": "Ous amb verdures verdes; presentació de referència."
    }
  },
  "107": {
    "image": "photos/recipe-107.jpg",
    "photoCredit": {
      "author": "Petar Milošević",
      "source": "https://commons.wikimedia.org/wiki/File:Grilled_salmon.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Salmó a la planxa amb patates; la nostra guarnició inclou xampinyons."
    }
  },
  "108": {
    "image": "photos/recipe-108.jpg",
    "photoCredit": {
      "author": "Josefine Stenudd from Gothenburg, Sweden",
      "source": "https://commons.wikimedia.org/wiki/File:Marinated_tofu,_broccoli,_potatoes,_onions_(3084642155).jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "note": "Tofu marinat amb bròquil, patata i ceba."
    }
  },
  "201": {
    "image": "photos/recipe-201.jpg",
    "photoCredit": {
      "author": "BrokenSphere",
      "source": "https://commons.wikimedia.org/wiki/File:Tofu_with_spinach_and_mushrooms.JPG",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "note": "Tofu amb espinacs i bolets; referència dels ingredients, amb una preparació diferent del saag."
    }
  },
  "202": {
    "image": "photos/recipe-202.jpg",
    "photoCredit": {
      "author": "Whoisjohngalt",
      "source": "https://commons.wikimedia.org/wiki/File:Bowl_of_lentil_soup_with_green_and_red_lentils.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Guisat de llenties; la nostra variant inclou carbassa i espinacs."
    }
  },
  "203": {
    "image": "photos/recipe-203.jpg",
    "photoCredit": {
      "author": "Kari Sullivan from Austin, TX",
      "source": "https://commons.wikimedia.org/wiki/File:Spinach-Chickpea_Curry_(3117324894).jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "note": "Cigrons amb espinacs; la nostra versió també porta xampinyons."
    }
  },
  "204": {
    "image": "photos/recipe-204.jpg",
    "photoCredit": {
      "author": "Thriving Vegetarian",
      "source": "https://commons.wikimedia.org/wiki/File:Collard_Greens_and_White_Bean_Soup.jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "note": "Sopa de mongeta blanca i fulles verdes; la nostra variant porta porro."
    }
  },
  "205": {
    "image": "photos/recipe-205.jpg",
    "photoCredit": {
      "author": "Miscellaneous contributor",
      "source": "https://commons.wikimedia.org/wiki/File:Baked_Tofu_with_Broccoli_and_Rice.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Tofu amb bròquil i arròs; la nostra versió afegeix bolets."
    }
  },
  "206": {
    "image": "photos/recipe-206.jpg",
    "photoCredit": {
      "author": "Cajsa Lilliehook from Portland",
      "source": "https://commons.wikimedia.org/wiki/File:Hungarian_Mushroom_Omelette_(8414795810).jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "note": "Truita de bolets; la nostra recepta afegeix espinacs i no porta salsa cremosa."
    }
  },
  "207": {
    "image": "photos/recipe-207.jpg",
    "photoCredit": {
      "author": "Mack Male from Edmonton, AB, Canada",
      "source": "https://commons.wikimedia.org/wiki/File:Baked_Cod_%26_Lentils_(38881075884).jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "note": "Peix blanc al forn amb llenties; la nostra versió afegeix coliflor i no porta crosta."
    }
  },
  "208": {
    "image": "photos/recipe-208.jpg",
    "photoCredit": {
      "author": "HaJunkiyada",
      "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Grilled_chicken_with_rice_and_vegetables.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Pollastre amb arròs i verdures; la nostra versió fa servir pit i bròquil."
    }
  },
  "209": {
    "image": "photos/recipe-209.jpg",
    "photoCredit": {
      "author": "Back ache",
      "source": "https://commons.wikimedia.org/wiki/File:Chickpea_Omelette_Complete.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "note": "Truita de cigrons de referència; no és la recepta de MaydenFit ni una fotografia del seu vídeo."
    }
  },
  "301": {
    "image": "photos/recipe-301.jpg",
    "photoCredit": {
      "author": "Karen and Brad Emerson",
      "source": "https://commons.wikimedia.org/wiki/File:Peanut_noodles_(4260867491).jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "note": "Noodles amb cacauet; la foto no inclou l’ou ferrat."
    }
  },
  "302": {
    "image": "photos/recipe-302.jpg",
    "photoCredit": {
      "author": "Katrin Gilger",
      "source": "https://commons.wikimedia.org/wiki/File:Gnocchi_mit_Rucola_und_Pilzen_(5370762432).jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "note": "Nyoquis amb bolets i ruca. La nostra versió fa la salsa amb cottage i no requereix ruca."
    }
  },
  "303": {
    "image": "photos/recipe-303.jpg",
    "photoCredit": {
      "author": "GeoTrinity",
      "source": "https://commons.wikimedia.org/wiki/File:Selfmade_Mulligatawny_with_Chicken_(Nov._2008).jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "note": "Sopa especiada amb pollastre. La nostra versió és una crema més densa amb patata i ou escalfat."
    }
  },
  "304": {
    "image": "photos/recipe-304.jpg",
    "photoCredit": {
      "author": "Brassluff",
      "source": "https://commons.wikimedia.org/wiki/File:Salad_combined_together_and_made_on_the_plate.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "note": "Amanida d’enciam, tomàquet, cogombre i pastanaga. Foto de referència: no mostra la nostra salsa ni tots els ingredients."
    }
  },
  "305": {
    "image": "photos/recipe-305.jpg",
    "photoCredit": {
      "author": "Juan Emilio Prades Bel",
      "source": "https://commons.wikimedia.org/wiki/File:Guiso_de_frijoles_negros.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Guisat de fasols negres com a referència. La nostra versió incorpora col i arròs, que no es mostren a la foto."
    }
  },
  "306": {
    "image": "photos/recipe-306.jpg",
    "photoCredit": {
      "author": "jeffreyw",
      "source": "https://commons.wikimedia.org/wiki/File:Mmm..._pretty_summer_salad_(6005733739).jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "note": "Pasta amb bròquil i tomàquet com a referència. La nostra versió incorpora tofu esmicolat i sofregit."
    }
  },
  "307": {
    "image": "photos/recipe-307.jpg",
    "photoCredit": {
      "author": "Javier Leiva from Manlleu, Barcelona",
      "source": "https://commons.wikimedia.org/wiki/File:Arr%C3%B2s_a_la_cubana_-_Barcelona.jpg",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "note": "Arròs amb ou i tomàquet. La nostra versió hi afegeix salsa de llom fresc, ceba i carbassó."
    }
  },
  "308": {
    "image": "photos/recipe-308.jpg",
    "photoCredit": {
      "author": "FBenjr123",
      "source": "https://commons.wikimedia.org/wiki/File:Eggplant_with_tofu_02.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "note": "Tofu amb albergínia com a referència. La nostra versió té un marinat diferent i s’acompanya d’arròs."
    }
  },
  "309": {
    "image": "photos/recipe-309.jpg",
    "photoCredit": {
      "author": "Tamorlan",
      "source": "https://commons.wikimedia.org/wiki/File:Tortilla_de_Patatas_(Corte_transversal).jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "note": "Truita de patata de referència. La nostra versió afegeix clares i olives i inclou tomàquet d’acompanyament."
    }
  },
  "310": {
    "image": "photos/recipe-310.jpg",
    "photoCredit": {
      "author": "Korea.net / Korean Culture and Information Service",
      "source": "https://commons.wikimedia.org/wiki/File:KOCIS_doenjangguk,_Soybean_Paste_Soup_(4556778160).jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "note": "Sopa coreana de tofu i patata com a referència. El nostre guisat fa servir un brou i uns condiments diferents."
    }
  },
  "401": {
    "image": "photos/recipe-401.jpg",
    "photoCredit": {
      "author": "Fabrismugnano",
      "source": "https://commons.wikimedia.org/wiki/File:Mele_cotte.jpg",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "note": "Pomes cuites senceres com a referència d’aspecte. La nostra recepta es fa a meitats al microones."
    }
  },
  "402": {
    "image": "photos/recipe-402.jpg",
    "photoCredit": {
      "author": "MarkusHagenlocher",
      "source": "https://commons.wikimedia.org/wiki/File:Birnenkompott.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "note": "Compota de pera com a referència d’aspecte. La nostra recepta cou les meitats al microones, sense xarop."
    }
  }
};

// Preparacions pròpies adaptades a les preferències personals. Les fonts són
// inspiració culinària: els seus càlculs nutricionals no s'apliquen a les variants.
const recipeSources = {
    saag: { title: 'Elena Silcock · Good Food: Saag paneer', url: 'https://www.bbcgoodfoodme.com/recipes/saag-paneer/' },
    tofuOven: { title: 'Cookie and Kate: Crispy baked tofu', url: 'https://cookieandkate.com/how-to-make-crispy-baked-tofu/' },
    winterSoup: { title: 'Sara Buenfeld · Good Food: Winter vegetable & lentil soup', url: 'https://www.bbcgoodfood.com/recipes/winter-vegetable-lentil-soup' },
    tofuAir: { title: "Maggie Zhu · Omnivore’s Cookbook: Air fryer tofu", url: 'https://omnivorescookbook.com/air-fryer-tofu-recipe/' },
    chips: { title: 'Lulu Grimes · Good Food: Air-fryer chips', url: 'https://www.bbcgoodfood.com/recipes/air-fried-chips' },
    fish: { title: 'Diabetes UK: Fish traybake with cauliflower and lentils', url: 'https://www.diabetes.org.uk/guide-to-diabetes/recipes/fish-traybake-cauliflower-and-lentils' },
    chickpeas: { title: 'Plant Powered Metro New York: Chickpea spinach stew', url: 'https://plantpoweredmetrony.org/recipes/chickpea-spinach-stew/' },
    lentils: { title: 'Esther Clark · Good Food: Curried spinach & lentil soup', url: 'https://www.bbcgoodfood.com/recipes/curried-spinach-lentil-soup' },
    beans: { title: 'California Olive Ranch: White bean, leek and kale soup', url: 'https://www.californiaoliveranch.com/recipes/white-bean-leek-and-kale-soup' },
    mapo: { title: 'Ching-He Huang · Good Food: Mushroom mapo tofu', url: 'https://www.bbcgoodfood.com/recipes/mushroom-mapo-tofu' },
    omelette: { title: 'Good Food: Mushroom omelette', url: 'https://www.bbcgoodfood.com/recipes/1744/cheesy-mushroom-omelette' },
    chicken: { title: 'Sara Buenfeld · Good Food: Healthy chicken stir-fry', url: 'https://www.bbcgoodfood.com/recipes/healthy-chicken-stir-fry' },
    peanutNoodles: { title: 'University of Maryland Extension: Easy Peanut Noodles', url: 'https://extension.umd.edu/programs/family-consumer-sciences/snap-ed/eat-smart/recipes/easy-peanut-noodles' },
    peanutSauce: { title: 'Meghan Splawn · The Kitchn: Creamy Peanut Sauce', url: 'https://www.thekitchn.com/how-to-make-easy-creamy-peanut-sauce-246266' },
    maydenCream: { title: 'MaydenFit · Crema al curri amb pollastre (font indicada per l’usuari)', url: 'https://www.youtube.com/watch?v=g_bthu9MhgI' },
    maydenChickpeaOmelette: { title: 'MaydenFit · Truita de cigrons (ingredients de la descripció)', url: 'https://www.youtube.com/watch?v=2sLECGB-Re8' },
    maydenPotatoBalls: { title: 'MaydenFit · Ingredients i preparació de les boles de patata', url: 'https://www.youtube.com/watch?v=CcNG3ydeRHQ&t=528s' },
    chickpeaOmeletteSteps: { title: 'HolyCook · Versió de la truita de cigrons de Mayden', url: 'https://holycook.es/noticias/recetas/tortilla-garbanzos-mozzarella-mayden/' },
    cuttlefishStew: { title: 'Penchi Briones García · Cookpad: Cassola de sípia guisada amb verdures', url: 'https://cookpad.com/es/recetas/103369' },
    caprese: { title: 'La Cucina Italiana: Insalata caprese', url: 'https://www.lacucinaitaliana.it/ricetta/antipasti/caprese/' }
};

function seasonalRecipe(data) {
    return {
        difficulty: 'Fàcil', servings: 2, seasons: ['Tardor', 'Hivern'],
        mealTypes: ['Dinar', 'Sopar'], sourceChecked: '2026-11-02',
        ...data,
        time: data.time || `${data.totalMinutes} min`,
        ingredients: data.ingredients.map(([item, qty, servings]) => ({ item, qty, ...(servings ? { servings } : {}) })),
        instructions: data.steps.map((step, index) => `${index + 1}. ${step}`).join('\n')
    };
}

const seasonalRecipes = [
    seasonalRecipe({
        id: 311, title: 'Amanida caprese', collection: 'mine', emoji: '🥗',
        image: 'photos/recipe-311.jpg',
        description: 'Tomàquet madur, mozzarella fresca i alfàbrega amb un raig d’oli d’oliva. Un entrant per a dues persones, sense cocció.',
        seasons: ['Estiu'], totalMinutes: 10, activeMinutes: 10, sourceChecked: '2026-11-23',
        equipment: ['Ganivet', 'Taula de tallar', 'Plat'], tags: ['Amanida', 'Entrant', 'Sense cocció'],
        sourceIds: ['caprese'],
        ingredients: [
            ['Tomàquet', '300 g'],
            ['Mozzarella fresca', '125 g'],
            ['Alfàbrega fresca', '10 fulles'],
            ['Oli d’oliva verge extra', '15 ml'],
            ['Sal', 'Al gust']
        ],
        steps: [
            'Renta i eixuga els tomàquets i l’alfàbrega. Escorre la mozzarella.',
            'Talla els tomàquets i la mozzarella a rodanxes d’un dit de gruix. Sala lleugerament el tomàquet i deixa’l escórrer uns minuts si deixa anar gaire suc.',
            'Alterna les rodanxes al plat, reparteix-hi les fulles d’alfàbrega i amaneix-ho amb l’oli just abans de servir.'
        ],
        variations: ['Pots fer servir mozzarella fresca de vaca o de búfala.'],
        adaptationNote: 'Quantitats adaptades a dues racions d’entrant. Imatge de referència generada amb IA.'
    }),
    seasonalRecipe({
        id: 305, title: 'Fasols negres amb verdures i arròs', collection: 'mine', emoji: '🫘',
        description: 'Guisat de fasols negres ja cuits amb col, tomàquet i una ració d’arròs. Dues racions de plat únic.',
        time: '30–35 min', totalMinutes: 35, activeMinutes: 20, sourceChecked: null,
        equipment: ['Olla', 'Cassó'], tags: ['Llegums', 'Plat únic', 'Fesols negres'], sourceIds: [],
        ingredients: [['Fasols negres cuits', '500 g escorreguts'], ['Arròs', '60 g en cru'], ['Ceba', '150 g'], ['Col', '250 g'], ['Tomàquet triturat', '200 g'], ['All', '2 grans'], ['Oli d’oliva', '10 g'], ['Llorer', 'Al gust'], ['Pebre vermell', 'Al gust'], ['Aigua o brou', 'Fins a la textura desitjada']],
        steps: ['Estova la ceba i l’all amb l’oli durant 8–10 minuts; afegeix-hi un raig d’aigua si s’enganxa. Incorpora la col tallada fina i cou-la 5 minuts.', 'Afegeix el pebre vermell i, de seguida, el tomàquet. Cou-ho 8 minuts. Incorpora els fasols, el llorer i una mica d’aigua o brou; fes xup-xup 10 minuts.', 'Bull l’arròs a part i reparteix-lo amb els fasols. Per espessir el guisat, aixafa unes cullerades de llegum i torna-les a l’olla.'],
        nutritionNote: 'Estimació del document aportat, no verificada ni recalculada: aproximadament 500–570 kcal i 23–28 g de proteïnes per ració, amb l’arròs i l’oli indicats. Pot variar segons els productes.',
        balanceNote: 'Plat únic amb llegum, verdures i arròs. La versió habitual és sense xoriço.',
        variations: ['Si parteixes de fasols secs, remulla’ls i cou-los primer segons l’envàs. Els 30–35 minuts de la fitxa són amb llegum ja cuit.', 'Pots ajustar la textura amb aigua o brou, sense haver d’afegir més oli.'],
        batchNote: 'Pots avançar el guisat de fasols i preparar l’arròs a part. Reparteix-ho en racions i conserva-ho refrigerat.',
        adaptationNote: 'Recepta del recull personal que has aportat, ajustada a dues racions. Quantitats, passos, temps i estimació nutricional transcrits del document.'
    }),
    seasonalRecipe({
        id: 306, title: 'Macarrons amb bròquil i tofu', collection: 'mine', emoji: '🍝',
        description: 'Macarrons amb tofu esmicolat, bròquil i sofregit de tomàquet, amb llet desnatada i una mica de Grana Padano.',
        time: '25–30 min', totalMinutes: 30, activeMinutes: 20, sourceChecked: null,
        equipment: ['Olla', 'Paella ampla'], tags: ['Tofu', 'Pasta', 'Plat únic'], sourceIds: [],
        ingredients: [['Macarrons integrals', '120 g en cru'], ['Tofu ferm', '300 g'], ['Bròquil', '300 g'], ['Tomàquet triturat', '250 g'], ['Ceba', '100 g'], ['Llet desnatada', '100 ml'], ['Grana Padano', '15 g'], ['Oli d’oliva', '10 g'], ['Salsa de soja', '10 ml'], ['Vinagre', '1 culleradeta'], ['All', 'Al gust'], ['Pebre vermell', 'Al gust']],
        steps: ['Esmicola el tofu i barreja’l amb la soja, el vinagre i el pebre vermell mentre prepares la resta.', 'Estova la ceba i l’all amb la meitat de l’oli. Afegeix el tomàquet i cou-lo 10 minuts. Mentrestant, bull la pasta i incorpora el bròquil els últims minuts, fins que sigui tendre.', 'En una paella ampla, daura el tofu amb la resta de l’oli. Incorpora el sofregit, la llet, la pasta i el bròquil. Remena i acaba amb el Grana Padano.'],
        nutritionNote: 'Estimació del document aportat, no verificada ni recalculada: aproximadament 530–620 kcal i 31–39 g de proteïnes per ració, segons el tofu i la resta de productes. Inclou l’oli indicat.',
        balanceNote: 'Plat únic amb pasta, verdura i tofu. La pasta es pesa en cru; els 15 g de formatge són per a les dues racions.',
        variations: ['Reserva aigua de la pasta per ajustar la salsa sense afegir més oli.', 'Pots fer servir macarrons no integrals si és el que tens; els temps de cocció i els valors nutricionals poden variar.'],
        batchNote: 'Pots avançar el sofregit i deixar el tofu marinat a la nevera. Cuina pasta i bròquil quan muntis el plat.',
        adaptationNote: 'Recepta del recull personal que has aportat, ajustada a dues racions. Quantitats, passos, temps i estimació nutricional transcrits del document.'
    }),
    seasonalRecipe({
        id: 307, title: 'Arròs a la cubana amb llom fresc picat', collection: 'mine', emoji: '🍚',
        description: 'Arròs amb una salsa de llom fresc, ceba, carbassó i tomàquet, amb un ou per persona.',
        totalMinutes: 30, activeMinutes: 20, sourceChecked: null,
        equipment: ['Cassó', 'Paella'], tags: ['Carn magra', 'Amb ou', 'Plat únic'], sourceIds: [],
        ingredients: [['Arròs', '120 g en cru'], ['Llom de porc fresc picat', '250 g'], ['Ous', '2 unitats'], ['Tomàquet triturat', '300 g'], ['Ceba', '150 g'], ['Carbassó', '250 g'], ['Oli d’oliva', '10 g'], ['All', 'Al gust'], ['Pebre', 'Al gust']],
        steps: ['Bull l’arròs segons l’envàs. Pica la ceba i el carbassó ben petits.', 'Estova les verdures amb la meitat de l’oli durant 8–10 minuts. Afegeix l’all i el llom, desfés-lo amb l’espàtula i cuina’l completament. Incorpora el tomàquet i cou-ho 10 minuts més.', 'Prepara els ous en una paella antiadherent amb la resta de l’oli, o fes-los escalfats. Serveix una ració d’arròs amb la salsa de carn i un ou.'],
        nutritionNote: 'Estimació del document aportat, no verificada ni recalculada: aproximadament 540–610 kcal i 36–42 g de proteïnes per ració, amb l’ou i l’oli indicats. Pot variar segons els productes.',
        balanceNote: 'Plat únic. La ceba i el carbassó amplien la salsa; són l’ajust vegetal d’aquesta versió.',
        variations: ['Utilitza llom fresc, no llom curat.', 'Els ous poden ser a la paella o escalfats; no afegeixis més oli al que ja compta la recepta si vols mantenir les quantitats indicades.'],
        batchNote: 'Pots avançar la salsa de carn i verdures. Guarda-la refrigerada i prepara l’ou al moment de servir.',
        adaptationNote: 'Recepta del recull personal que has aportat, ajustada a dues racions. Quantitats, passos, temps i estimació nutricional transcrits del document.'
    }),
    seasonalRecipe({
        id: 308, title: 'Tofu marinat amb albergínia i arròs', collection: 'mine', emoji: '🍆',
        description: 'Tofu daurat amb albergínia tendra, arròs i salsa de soja i llima. El marinat previ de 15 minuts és opcional.',
        time: '30 min · +15 min de marinat opcional', totalMinutes: 30, activeMinutes: 20, sourceChecked: null,
        seasons: ['Hivern', 'Primavera', 'Estiu', 'Tardor'], equipment: ['Paella', 'Microones', 'Cassó'], tags: ['Tofu', 'Plat únic'], sourceIds: [],
        ingredients: [['Tofu ferm', '350 g'], ['Albergínia', '500–600 g'], ['Arròs', '100 g en cru'], ['Midó de blat de moro', '10 g'], ['Oli d’oliva', '10 g'], ['Salsa de soja', '15 ml'], ['Llima', '1/2 unitat'], ['All', '1 gra'], ['Gingebre', 'Al gust'], ['Pebre vermell', 'Al gust']],
        steps: ['Eixuga el tofu abans de marinar-lo i talla’l a daus. Barreja la soja, la llima, l’all, el gingebre i el pebre vermell; incorpora-hi el tofu. Si tens temps, deixa’l 15 minuts.', 'Bull l’arròs. Talla l’albergínia, posa-la en un recipient apte amb tapa entreoberta i cuina-la al microones en tandes de 5 minuts fins que sigui tendra.', 'Escorre el tofu, reservant el líquid, i arrebossa’l lleugerament amb la maizena just abans de coure’l. Daura’l amb l’oli a foc mitjà-alt, sense atapeir la paella. Afegeix l’albergínia i el marinat reservat amb un raig d’aigua; fes-lo bullir breument i serveix amb l’arròs.'],
        nutritionNote: 'Estimació del document aportat, no verificada ni recalculada: aproximadament 490–610 kcal i 27–36 g de proteïnes per ració, segons el tofu. Inclou l’arròs i l’oli indicats.',
        balanceNote: 'Plat únic amb tofu, albergínia i arròs. La maizena correspon a midó de blat de moro.',
        variations: ['Retira els trossets d’all que es torrin massa.', 'Si vols preservar la crosta del tofu, serveix la salsa al costat.', 'Els 15 minuts de marinat són opcionals i s’afegeixen als 30 minuts orientatius de preparació.'],
        batchNote: 'Pots deixar el tofu marinat a la nevera i preparar l’albergínia abans. Daura el tofu al moment si vols conservar-ne la crosta.',
        adaptationNote: 'Recepta del recull personal que has aportat, ajustada a dues racions. Quantitats, passos, temps i estimació nutricional transcrits del document.'
    }),
    seasonalRecipe({
        id: 309, title: 'Truita de patata lleugera amb clares', collection: 'mine', emoji: '🍳',
        description: 'Truita de patata i ceba amb ous, clares pasteuritzades i olives. L’acompanyament de tomàquet està inclòs.',
        time: '30–35 min', totalMinutes: 35, activeMinutes: 20, sourceChecked: null,
        equipment: ['Paella antiadherent amb tapa', 'Bol', 'Plat per girar'], tags: ['Amb ou', 'Plat complet'], sourceIds: [],
        ingredients: [['Patata', '400 g'], ['Ous', '4 unitats'], ['Clares pasteuritzades', '200 g'], ['Ceba', '150 g'], ['Oli d’oliva', '10 g'], ['Olives', '30 g'], ['Pebre', 'Al gust'], ['Tomàquet', '300 g'], ['Vinagre o suc de llimona', 'Al gust']],
        optionalIngredients: [{ item: 'Tonyina', qty: 'Al gust · opció d’aprofitament' }],
        steps: ['Talla la patata fina i la ceba a tires. Cou-les en una paella antiadherent amb l’oli i unes cullerades d’aigua, tapades i a foc mitjà-baix, durant 15–20 minuts. Remena i afegeix aigua a poc a poc si cal.', 'Quan la patata sigui tendra, destapa perquè s’evapori l’excés d’aigua. Bat els ous amb les clares, afegeix-hi les olives picades i barreja-ho amb la patata.', 'Qualla la truita per les dues cares, fins que el centre sigui cuit al teu gust i sense ou líquid. Serveix-ne la meitat amb el tomàquet amanit amb vinagre o llimona.'],
        nutritionNote: 'Estimació del document aportat, no verificada ni recalculada: aproximadament 450–510 kcal i 28–32 g de proteïnes per ració, amb el tomàquet i l’oli indicats. La tonyina opcional queda fora del càlcul.',
        balanceNote: 'Plat complet amb l’acompanyament de tomàquet indicat. Les olives hi aporten el punt de sabor de la teva versió.',
        variations: ['La tonyina de la versió d’aprofitament és opcional: no s’inclou a la compra bàsica ni a les estimacions nutricionals.', 'Afegeix aigua a poc a poc en coure la patata per evitar que s’enganxi, sense haver d’augmentar l’oli.'],
        batchNote: 'Pots avançar la patata i la ceba. Barreja-hi ous i clares i qualla la truita quan l’hagis de servir.',
        adaptationNote: 'Recepta del recull personal que has aportat, ajustada a dues racions. Quantitats, passos, temps i estimació nutricional transcrits del document.'
    }),
    seasonalRecipe({
        id: 310, title: 'Guisat de tofu amb patata i verdures', collection: 'mine', emoji: '🥣',
        description: 'Tofu i patata en un guisat de brou lleuger amb verdures fresques o congelades, gingebre i pebre vermell.',
        time: '35–40 min', totalMinutes: 40, activeMinutes: 15, sourceChecked: null,
        equipment: ['Olla'], tags: ['Tofu', 'Una olla', 'Plat únic'], sourceIds: [],
        ingredients: [['Tofu ferm', '350 g'], ['Patata', '400 g'], ['Ceba', '150 g'], ['Verdures variades', '300 g, fresques o congelades'], ['Brou desgreixat', '600–800 ml'], ['All', '2 grans'], ['Oli d’oliva', '10 g'], ['Salsa de soja', '10 ml'], ['Gingebre', 'Al gust'], ['Pebre vermell', 'Al gust']],
        steps: ['Talla el tofu a daus i la patata a trossos petits. Estova la ceba amb l’oli durant 8 minuts; afegeix-hi l’all i el gingebre i remena un minut.', 'Incorpora el pebre vermell i, tot seguit, el brou. Afegeix la patata i cou-la 12–15 minuts a foc suau.', 'Afegeix les verdures i el tofu. Continua la cocció 8–10 minuts, o fins que la patata i les verdures siguin tendres. Si les verdures necessiten més temps, incorpora-les abans.', 'Acaba amb la soja, tasta abans de salar i aixafa uns trossos de patata dins del brou per espessir-lo.'],
        nutritionNote: 'Estimació del document aportat, no verificada ni recalculada: aproximadament 440–560 kcal i 26–35 g de proteïnes per ració, amb brou lleuger i segons el tofu. Inclou l’oli indicat; un altre tipus de brou pot canviar aquests valors.',
        balanceNote: 'Plat únic de tofu, patata i verdures. El brou desgreixat ajuda a ajustar-ne la textura.',
        variations: ['Pots utilitzar brou de verdures o el brou de peus de porc de la recepta original, ben desgreixat. Aquest últim pot modificar el resum nutricional.', 'Avança o retarda les verdures segons el temps que necessitin per coure’s.'],
        batchNote: 'Prepara el guisat en una olla i reparteix-lo en racions per a diferents àpats; conserva-les refrigerades.',
        adaptationNote: 'Recepta del recull personal que has aportat, ajustada a dues racions. Quantitats, passos, temps i estimació nutricional transcrits del document.'
    }),
    seasonalRecipe({
        id: 304, sourceName: 'Recepta pròpia', title: 'Amanida verda amb salsa de iogurt i mostassa', collection: 'mine', emoji: '🥗',
        description: 'Enciam, ruca, verdura fresca, poma i olives amb una salsa cremosa. Base per a dues racions, amb opcions de proteïna.',
        seasons: ['Hivern', 'Primavera', 'Estiu', 'Tardor'], totalMinutes: 15, activeMinutes: 15, sourceChecked: null,
        equipment: ['Bol', 'Ganivet'], tags: ['Amanida', 'Recepta personal'], sourceIds: [],
        ingredients: [['Enciam i ruca', '100–125 g'], ['Tomàquet', '1 unitat grossa'], ['Cogombre', '1/2 unitat'], ['Ceba morada', '1/2 unitat'], ['Poma', '1/2 unitat'], ['Olives negres', '8–10 unitats'], ['Iogurt natural', '125 g', 3], ['Mostassa', '2 culleradetes', 3], ['Suc de llimona o vinagre', '2 culleradetes', 3], ['Oli d’oliva', '1 cullerada', 3], ['Sal', 'Un pessic', 3]],
        optionalIngredients: [{ item: 'Nous', qty: 'Un grapat petit' }, { item: 'Pebre', qty: 'Al gust' }, { item: 'Ous durs', qty: '2 unitats · 1 per persona' }, { item: 'Tonyina', qty: 'Al gust · alternativa als ous' }, { item: 'Cigrons cuits', qty: 'Al gust · alternativa als ous' }],
        steps: ['Renta i prepara l’enciam, la ruca i les verdures. Talla el tomàquet, el cogombre, la ceba i la poma; barreja-ho amb les olives.', 'Per a la salsa, barreja els 125 g de iogurt, les dues culleradetes de mostassa, les dues de llimona o vinagre, la cullerada d’oli i la sal. Afegeix-hi pebre si vols i una mica d’aigua si queda massa espessa.', 'La fórmula original de salsa rendeix per a tres amanides, sense mida especificada. Amaneix aquestes dues racions al gust i reserva la salsa que no necessitis: no cal abocar-la tota.', 'Si vols completar-la, tria un ou dur per persona, tonyina o cigrons. Afegeix nous si et venen de gust. Amanir al moment manté la base més cruixent.'],
        balanceNote: 'La base és una amanida de verdura i fruita. Per fer-ne un àpat més complet pots triar una de les opcions de proteïna; no s’inclouen totes automàticament a la compra.',
        variations: ['La compra escala la base per a dues racions i la tanda sencera de salsa per a tres amanides.', 'Nous, pebre i opcions de proteïna són opcionals: afegeix a la compra només els que vulguis. Si has de bullir els ous, calcula el temps addicional.', 'Pots aprofitar altres fulles verdes o verdures que tinguis a la nevera.'],
        batchNote: 'Prepara la salsa a part i conserva-la refrigerada segons els ingredients utilitzats. Guarda l’amanida sense amanir i talla la poma quan la vagis a servir.',
        adaptationNote: 'Proposta personal que has compartit des d’un altre xat de ChatGPT. Amanida per a dues racions i recepta original de salsa per a tres amanides, amb el rendiment explicat. Temps orientatiu. S’ha afegit una foto de referència d’internet; no és la fotografia esmentada de l’altre xat, que no s’ha rebut.'
    }),
    seasonalRecipe({
        id: 301, title: 'Noodles amb salsa de cacauet i ou ferrat', collection: 'mine', emoji: '🍜', pantry: true,
        description: 'Per quan no tens res preparat: noodles amb salsa cremosa de rebost i un ou ferrat per persona.',
        seasons: ['Hivern', 'Primavera', 'Estiu', 'Tardor'], sourceChecked: '2026-11-03',
        totalMinutes: 15, activeMinutes: 8, equipment: ['Olla', 'Bol', 'Paella'],
        tags: ['Rebost', 'Nevera buida', 'Vegetarià', 'Amb ou'], sourceIds: ['peanutNoodles', 'peanutSauce'],
        ingredients: [['Noodles secs', '140 g'], ['Crema de cacauet 100%', '2 cullerades'], ['Salsa de soja baixa en sal', '1 cullerada'], ['Oli de sèsam torrat', '1 culleradeta'], ['Vinagre d’arròs sense sucre afegit', '1 cullerada'], ['Aigua calenta', '60 ml'], ['Ous', '2 unitats'], ['Oli d’oliva verge extra', '1 culleradeta']],
        steps: ['Posa aigua a bullir i cou els noodles el temps que indiqui el paquet. Si no en tens, fes servir espaguetis; el temps total pot variar.', 'Mentrestant, barreja al bol la crema de cacauet, la soja, l’oli de sèsam i el vinagre. Incorpora els 60 ml d’aigua calenta a poc a poc, remenant fins que la salsa quedi llisa.', 'Escalfa una paella antiadherent amb l’oli d’oliva i fes-hi els dos ous ferrats, fins que la clara qualli. Pots tapar-la breument perquè es coguin per sobre.', 'Reserva una mica d’aigua de cocció i escorre els noodles. Barreja’ls amb la salsa; afegeix un raig més d’aigua si queda massa espessa.', 'Reparteix en dos bols i posa un ou ferrat damunt de cadascun. Si et ve de gust, acaba amb all en pols, gingebre en pols o bitxo: són opcionals.'],
        balanceNote: 'Plat de recurs amb noodles, salsa de cacauet i un ou ferrat per persona. Si en tens, completa’l amb verdura congelada o pastanaga; aquests extres no són obligatoris ni entren a la compra de la versió bàsica.',
        variations: ['Si tens llima o llimona, pots substituir el vinagre per una cullerada de suc i ajustar-ho al gust.', 'Amb congelador: bull uns pèsols o edamame amb els noodles seguint el temps del paquet.', 'Amb alguna cosa a la nevera: afegeix pastanaga ratllada o tofu.', 'Per a una persona: 70 g de noodles, 1 cullerada de crema de cacauet, 1/2 cullerada de soja, 1/2 culleradeta d’oli de sèsam, 1/2 cullerada de vinagre, 30 ml d’aigua, 1 ou i 1/2 culleradeta d’oli d’oliva per fregir-lo.'],
        batchNote: 'No necessita preparació prèvia. Guarda noodles, crema de cacauet, soja, oli de sèsam i vinagre d’arròs per tenir aquesta opció a mà; conserva cada producte segons l’etiqueta.',
        adaptationNote: 'Proposta personal de l’usuari, adaptada a dues racions a partir de Maryland Extension i The Kitchn, amb ou ferrat afegit per petició seva. Sense sucre ni mel afegits, amb oli mesurat i vinagre com a alternativa de rebost a la llima. Temps orientatiu; pendent de prova casolana.'
    }),
    seasonalRecipe({
        id: 101, title: 'Saag paneer fàcil amb espinacs', collection: 'mine', emoji: '🥬',
        description: 'La teva proposta índia: espinacs especiats i paneer, amb oli d’oliva i sense nata ni mantega.',
        totalMinutes: 30, activeMinutes: 20, equipment: ['Paella', 'Cassó'],
        tags: ['Vegetarià', 'Amb formatge'], sourceIds: ['saag'],
        ingredients: [['Espinacs', '500 g, frescos o congelats descongelats'], ['Paneer', '200 g'], ['Ceba', '1 petita'], ['All', '1 gra'], ['Gingebre', '1 tros d’1 cm'], ['Garam masala', '1 culleradeta'], ['Arròs basmati', '100 g en cru'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Llimona', '1/2 unitat'], ['Sal i pebre', 'Al gust']],
        steps: ['Bull l’arròs segons el paquet. Pica la ceba, l’all i el gingebre; talla el paneer a daus.', 'Daura el paneer amb una culleradeta d’oli durant 4 minuts i reserva’l. Cou la ceba amb l’oli restant i una mica d’aigua durant 7 minuts.', 'Afegeix all, gingebre i espècies; remena 30 segons. Incorpora els espinacs i cou-los 5–8 minuts, fins que perdin l’aigua.', 'Torna-hi el paneer, escalfa’l 2 minuts i acaba amb llimona. Serveix amb l’arròs.'],
        balanceNote: 'Verdura, proteïna del paneer i arròs. És l’excepció amb formatge de la teva selecció, no el patró de la resta de plats.',
        variations: ['Per reduir formatge, prova la proposta de saag amb tofu de Descobrir.', 'Els espinacs congelats són una opció pràctica; descongela’ls abans per respectar el temps indicat.'],
        batchNote: 'Pots avançar la base d’espinacs i afegir el paneer el dia de menjar.',
        adaptationNote: 'Versió amb racions pròpies, més espinacs i oli d’oliva en lloc de ghee. Arròs inclòs en ingredients i temps.'
    }),
    seasonalRecipe({
        id: 102, title: 'Sopa de verdures amb ou i cigrons', collection: 'mine', emoji: '🥣',
        description: 'Una olla senzilla amb porro, pastanaga i col. Els cigrons cuits la fan més completa.',
        totalMinutes: 25, activeMinutes: 12, equipment: ['Olla'],
        tags: ['Vegetarià', 'Una olla'], sourceIds: ['winterSoup'],
        ingredients: [['Ous', '4 unitats'], ['Cigrons cuits', '200 g escorreguts'], ['Porro', '1 unitat'], ['Pastanaga', '2 unitats'], ['Col', '200 g'], ['Aigua o brou de verdures baix en sal', '900 ml'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Pebre', 'Al gust']],
        steps: ['Renta i talla les verdures ben petites. Estova porro i pastanaga amb l’oli durant 4 minuts.', 'Afegeix la col i l’aigua calenta. Bull suaument 12 minuts, fins que la verdura sigui tendra.', 'Incorpora els cigrons i torna al bull. Bat els ous i aboca’ls en un fil mentre remenes; cou 2–3 minuts fins que quedin completament quallats.', 'Ajusta el brou i el pebre i reparteix-ho en dos bols.'],
        balanceNote: 'Les verdures aporten volum; ou i llegum completen un àpat de cullera sense haver de preparar un segon.',
        variations: ['Pots substituir la col per bledes.', 'Si prefereixes ou dur, cou-lo a part mentre es fa la sopa i afegeix-lo al final.'],
        batchNote: 'Avança o congela la sopa amb cigrons; incorpora l’ou quan la reescalfis.',
        adaptationNote: 'Adaptació de la teva sopa: base de verdures d’hivern inspirada en Good Food, amb cigrons cuits i ou en lloc de llentia seca.'
    }),
    seasonalRecipe({
        id: 103, title: 'Verdures al forn amb tofu i patata', collection: 'mine', emoji: '🥦',
        description: 'Una safata de bròquil, pastanaga i ceba amb tofu daurat. El forn fa gairebé tota la feina.',
        totalMinutes: 45, activeMinutes: 15, equipment: ['Forn'],
        tags: ['Vegetal', 'Safata al forn'], sourceIds: ['tofuOven'],
        ingredients: [['Tofu ferm', '350 g'], ['Bròquil', '300 g'], ['Pastanaga', '200 g'], ['Ceba', '1 petita'], ['Patata', '300 g'], ['Oli d’oliva verge extra', '1 cullerada'], ['Salsa de soja baixa en sal', '1 cullerada'], ['Pebre vermell dolç', '1 culleradeta']],
        steps: ['Preescalfa el forn a 210 °C. Asseca el tofu i talla’l a daus; fes la patata a daus d’1 cm i la verdura a peces petites.', 'Reparteix-ho en una safata ampla. Barreja oli, soja i pebre vermell i amaneix-ho.', 'Forneja 30–35 minuts, remenant a mitja cocció. Evita amuntegar les peces; fes servir dues safates si cal.', 'Comprova que la patata sigui tendra abans de servir.'],
        balanceNote: 'Plat únic amb tofu, verdures i patata; l’oli està mesurat per a tota la safata.',
        variations: ['Canvia el bròquil per coliflor.', 'Per més cruixent, posa el tofu en una segona safata i retira’l quan estigui daurat.'],
        batchNote: 'Fes una safata extra de verdura per reaprofitar-la en una sopa o amb ou.',
        adaptationNote: 'La teva combinació de safata i tofu, amb tècnica de tofu assecat al forn inspirada en Cookie and Kate. Inclou preescalfament.'
    }),
    seasonalRecipe({
        id: 104, title: 'Verdures al forn amb seitan i moniato', collection: 'mine', emoji: '🍠',
        description: 'La variant amb seitan: carbassa i moniato rostits, amb el seitan afegit al final perquè no s’assequi.',
        totalMinutes: 40, activeMinutes: 12, equipment: ['Forn'],
        tags: ['Vegetal', 'Amb gluten'], sourceIds: [],
        ingredients: [['Seitan cuit', '250 g'], ['Carbassa', '350 g'], ['Moniato', '250 g'], ['Ceba', '1 unitat'], ['Coliflor', '250 g'], ['Oli d’oliva verge extra', '1 cullerada'], ['Farigola', '1 culleradeta'], ['Llimona', '1/2 unitat']],
        steps: ['Preescalfa el forn a 210 °C. Talla carbassa i moniato a daus d’1 cm; separa floretes petites de coliflor i talla la ceba.', 'Amaneix les verdures amb oli i farigola i estén-les en una safata ampla. Forneja 25 minuts.', 'Afegeix el seitan a tires amb 2 cullerades d’aigua. Remena i forneja 5–8 minuts més.', 'Comprova que els daus siguin tendres i acaba amb llimona.'],
        balanceNote: 'Seitan com a proteïna, verdures i moniato. Tria seitan senzill i consulta l’etiqueta de sal.',
        variations: ['Pots fer el seitan 4 minuts a la paella mentre acaba la verdura.', 'Si no et ve de gust seitan, fes la safata de tofu de la teva col·lecció.'],
        batchNote: 'Reserva la verdura a part del seitan per combinar-la diferent un altre dia.',
        adaptationNote: 'Desenvolupament propi de la combinació que has proposat. Recepta pendent de la teva prova de cuina.'
    }),
    seasonalRecipe({
        id: 105, title: 'Lluç al forn amb patata, porro i xampinyons', collection: 'mine', emoji: '🐟', proteinVariety: 'lluc',
        description: 'Peix blanc i verdures en una safata. Avancem la patata al microones per reduir el temps de forn.',
        totalMinutes: 30, activeMinutes: 12, equipment: ['Forn', 'Microones'],
        tags: ['Peix', 'Safata al forn'], sourceIds: ['fish'],
        ingredients: [['Lluç descongelat', '2 filets de 160–180 g, sense espines'], ['Patata', '350 g'], ['Porro', '1 unitat'], ['Xampinyons', '250 g'], ['Oli d’oliva verge extra', '1 cullerada'], ['Llimona', '1/2 unitat'], ['Julivert', 'Al gust']],
        steps: ['Preescalfa el forn a 200 °C. Talla la patata a rodanxes fines i posa-la amb 2 cullerades d’aigua en un recipient de microones amb tapa ventilada. Cou-la 6–8 minuts, fins que sigui gairebé tendra.', 'Estén patata, porro ben fi i xampinyons en una safata. Afegeix oli i 3 cullerades d’aigua.', 'Posa el lluç a sobre i forneja 12–18 minuts, segons gruix, fins que la carn sigui opaca i se separi fàcilment.', 'Acaba amb llimona i julivert; comprova també que el porro sigui tendre.'],
        balanceNote: 'Verdures, patata i una ració de peix blanc per persona; no cal separar hidrats i proteïna.',
        variations: ['Pots utilitzar bacallà fresc o un altre peix blanc descongelat.', 'Sense microones, cou primer patata i porro al forn 25–30 minuts; el temps total augmentarà.'],
        batchNote: 'Prepara i conserva la guarnició a part; cuina el peix quan l’hagis de menjar.',
        adaptationNote: 'La teva proposta de peix al forn, amb el concepte de safata de Diabetes UK i una guarnició diferent.'
    }),
    seasonalRecipe({
        id: 106, title: 'Paellada de verdures d’hivern amb ou', collection: 'mine', emoji: '🍳',
        description: 'Xampinyons, bledes i porro amb els ous quallats a la mateixa paella. Sopar de poca feina.',
        totalMinutes: 25, activeMinutes: 18, equipment: ['Paella amb tapa'],
        tags: ['Vegetarià', 'Una paella'], sourceIds: ['omelette'],
        ingredients: [['Ous', '4 unitats'], ['Xampinyons', '250 g'], ['Bledes', '300 g'], ['Porro', '1 unitat'], ['Pa integral', '100 g'], ['Oli d’oliva verge extra', '2 culleradetes'], ['All', '1 gra'], ['Pebre', 'Al gust']],
        steps: ['Talla porro, xampinyons i bledes. Salta el porro amb oli 4 minuts i afegeix-hi els bolets 5 minuts.', 'Incorpora all, bledes i 2 cullerades d’aigua. Tapa 3 minuts.', 'Fes quatre espais i trenca-hi els ous. Tapa i cou 5–7 minuts, fins que clara i rovell hagin quallat.', 'Serveix amb pa integral per completar el plat.'],
        balanceNote: 'Ou i pa integral acompanyen una ració generosa de verdura; sense formatge ni embotits.',
        variations: ['Canvia les bledes per espinacs.', 'Si tens verdura ja cuita, afegeix-la al final i escalfa-la bé abans de posar-hi els ous.'],
        batchNote: 'La base de verdura es pot preparar abans. Els ous es fan al moment.',
        adaptationNote: 'La teva paellada, inspirada en la combinació de bolets i ou de Good Food; sense formatge i amb més verdura.'
    }),
    seasonalRecipe({
        id: 107, title: 'Salmó a la planxa amb patata ràpida i xampinyons', collection: 'mine', emoji: '🍽️', proteinVariety: 'salmo',
        description: 'La teva combinació de salmó i patata, amb xampinyons en lloc d’espàrrecs per a la tardor-hivern.',
        totalMinutes: 25, activeMinutes: 15, equipment: ['Paella', 'Microones'],
        tags: ['Peix', 'Sense forn'], sourceIds: [],
        ingredients: [['Salmó', '2 lloms de 150 g, sense espines'], ['Patata', '2 mitjanes, uns 350 g'], ['Xampinyons', '350 g'], ['Espinacs', '150 g'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Llimona', '1/2 unitat'], ['Pebre', 'Al gust']],
        steps: ['Punxa les patates rentades i cou-les al microones en un recipient adequat, amb tapa ventilada: 8–12 minuts, girant-les a mig temps. Comprova que el centre sigui tendre i deixa-les reposar 2 minuts.', 'Mentrestant, salta els xampinyons amb l’oli 7 minuts; incorpora espinacs 2 minuts i reserva.', 'Fes el salmó a la paella 3–5 minuts per costat segons gruix, fins que l’interior estigui cuit i se separi fàcilment.', 'Obre les patates i serveix amb salmó, verdura, llimona i pebre.'],
        balanceNote: 'Peix blau, patata amb pell i verdura; el salmó ja aporta greix i no cal afegir mantega.',
        variations: ['A la primavera pots recuperar els espàrrecs.', 'La patata al caliu de forn és una alternativa: calcula uns 50–70 minuts de cocció segons mida, a més del preescalfament.'],
        batchNote: 'Pots deixar bolets i espinacs nets i tallats; prepara el salmó al moment.',
        adaptationNote: 'Desenvolupament propi del teu plat. La versió ràpida utilitza microones: no és patata al caliu tradicional.'
    }),
    seasonalRecipe({
        id: 108, title: 'Patates d’air fryer amb tofu marinat i bròquil', collection: 'mine', emoji: '🥔',
        description: 'Les teves patates «fregides», amb tofu de soja, llimona i pebre vermell i bròquil al vapor.',
        totalMinutes: 40, activeMinutes: 15, equipment: ['Air fryer', 'Paella', 'Cassó'],
        tags: ['Vegetal', 'Air fryer'], sourceIds: ['chips', 'tofuAir'],
        ingredients: [['Patata', '350 g'], ['Tofu ferm', '350 g'], ['Bròquil', '500 g'], ['Salsa de soja baixa en sal', '1 cullerada'], ['Llimona', '1/2 unitat'], ['Oli d’oliva verge extra', '1 cullerada'], ['All en pols', '1/2 culleradeta'], ['Pebre vermell dolç', '1 culleradeta']],
        steps: ['Preescalfa l’air fryer si ho requereix. Talla la patata en bastons fins, esbandeix-los i asseca’ls. Asseca el tofu i barreja’l amb soja, llimona, all i pebre vermell; deixa’l agafar gust mentre es fan les patates.', 'Barreja les patates amb la meitat de l’oli. Cou-les a 190 °C durant 25–30 minuts, sacsejant el cistell dues vegades. Allarga uns minuts si encara són dures.', 'Durant els últims 12 minuts, daura el tofu en una paella amb l’oli restant i fes el bròquil al vapor 6–8 minuts.', 'Serveix-ho junt. El temps pressuposa que les patates caben en una sola tanda sense amuntegar-les.'],
        balanceNote: 'La verdura és una part principal del plat; tofu i patata completen l’àpat. L’oli indicat és per a les dues racions.',
        variations: ['Amb dos calaixos pots fer el tofu a 190 °C uns 12–15 minuts, comprovant-lo i girant-lo.', 'Amb un únic cistell, el tofu es fa a la paella per evitar dues tandes seguides.'],
        batchNote: 'Deixa el tofu marinat i refrigerat per avançar feina. La patata queda millor acabada de fer.',
        adaptationNote: 'Combinació pròpia basada en tècniques de patata i tofu d’air fryer. La versió principal fa el tofu a la paella per donar un temps realista.'
    }),
    seasonalRecipe({
        id: 201, title: 'Saag de tofu amb espinacs i arròs', collection: 'recommended', emoji: '🥬',
        description: 'L’alternativa al paneer amb tofu ferm i una salsa d’espinacs cremosa sense nata ni formatge.',
        totalMinutes: 25, activeMinutes: 18, equipment: ['Paella', 'Cassó'],
        tags: ['Vegetal', 'Alternativa al paneer'], sourceIds: ['saag'],
        ingredients: [['Tofu ferm', '350 g'], ['Espinacs', '500 g descongelats o frescos'], ['Ceba', '1 petita'], ['All', '1 gra'], ['Garam masala', '1 culleradeta'], ['Arròs basmati', '100 g en cru'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Llimona', '1/2 unitat']],
        steps: ['Posa l’arròs a bullir segons el paquet. Asseca el tofu, esmicola’l gros i daura’l amb la meitat de l’oli 5 minuts; reserva’l.', 'Cou la ceba picada amb l’oli restant i una mica d’aigua 6 minuts.', 'Afegeix l’all i el garam masala, després els espinacs; cou 6–8 minuts. Aixafa o tritura parcialment la salsa.', 'Barreja amb el tofu, escalfa 2 minuts i serveix amb arròs i llimona.'],
        balanceNote: 'Alternativa sense formatge que manté la proteïna i una ració abundant de verdura.',
        variations: ['Amb iogurt natural: afegeix-ne 2 cullerades fora del foc si et ve de gust.', 'Pots fer servir bledes picades en part dels espinacs.'],
        batchNote: 'La base de tofu i espinacs es pot congelar a part de l’arròs.',
        adaptationNote: 'Adaptació vegetal del saag paneer de referència; quantitats i passos propis.'
    }),
    seasonalRecipe({
        id: 202, title: 'Llenties ràpides amb carbassa i espinacs', collection: 'recommended', emoji: '🫘',
        description: 'Llenties de pot amb carbassa a daus petits. Una olla de tardor sense embotits ni sofregits llargs.',
        totalMinutes: 25, activeMinutes: 12, equipment: ['Olla'],
        tags: ['Vegetal', 'Llegum cuit', 'Una olla'], sourceIds: ['lentils'],
        ingredients: [['Llenties cuites', '400 g escorregudes'], ['Carbassa', '350 g'], ['Espinacs', '200 g'], ['Ceba', '1 petita'], ['All', '1 gra'], ['Aigua o brou de verdures baix en sal', '450 ml'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Curri', '1 culleradeta']],
        steps: ['Pica ceba i all i talla la carbassa a daus d’1 cm. Estova la ceba amb oli 4 minuts.', 'Afegeix all, curri, carbassa i brou calent. Tapa i cou 12 minuts, fins que la carbassa sigui tendra.', 'Incorpora llenties esbandides i espinacs. Cou 4 minuts més i ajusta la quantitat de brou.'],
        balanceNote: 'El llegum aporta proteïna vegetal i hidrats; no cal afegir carn per completar aquest guisat.',
        variations: ['Canvia curri per comí i pebre vermell.', 'Si tens més gana, acompanya amb una llesca de pa integral.'],
        batchNote: 'Fàcil de duplicar i congelar en racions; refreda i guarda sense deixar l’olla hores al marbre.',
        adaptationNote: 'Inspirada en la sopa especiada de llenties de Good Food; s’utilitzen llenties ja cuites i carbassa per escurçar el procés.'
    }),
    seasonalRecipe({
        id: 203, title: 'Cigrons amb espinacs i xampinyons', collection: 'recommended', emoji: '🍲',
        description: 'Un guisat curt de rebost, amb cigrons cuits, espinacs i bolets, que només necessita una paella fonda.',
        totalMinutes: 20, activeMinutes: 15, equipment: ['Paella fonda'],
        tags: ['Vegetal', 'Llegum cuit', 'Una paella'], sourceIds: ['chickpeas'],
        ingredients: [['Cigrons cuits', '400 g escorreguts'], ['Espinacs', '300 g'], ['Xampinyons', '250 g'], ['Tomàquet triturat', '200 g, sense sucre afegit'], ['All', '2 grans'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Comí', '1/2 culleradeta'], ['Pebre vermell dolç', '1/2 culleradeta']],
        steps: ['Lamina els xampinyons i pica l’all. Salta els bolets amb l’oli 6 minuts.', 'Afegeix all i espècies, remena breument i incorpora el tomàquet. Cou 5 minuts.', 'Afegeix cigrons, espinacs i 100 ml d’aigua. Tapa 5 minuts i serveix quan tot sigui ben calent.'],
        balanceNote: 'Llegum i dos tipus de verdura en un plat únic; permet aprofitar conserves senzilles.',
        variations: ['Pots substituir els espinacs per bledes.', 'Una mica de llimona al final canvia el gust sense afegir salsa.'],
        batchNote: 'Adequat per tàper o per congelar en racions.',
        adaptationNote: 'Inspirada en el guisat de cigrons i espinacs de Plant Powered Metro New York; amb bolets i preparació simplificada.'
    }),
    seasonalRecipe({
        id: 204, title: 'Sopa de porro, mongeta blanca i col', collection: 'recommended', emoji: '🥣',
        description: 'Textura cremosa triturant una part de les mongetes, sense nata i amb ingredients de rebost.',
        totalMinutes: 25, activeMinutes: 10, equipment: ['Olla', 'Batedora opcional'],
        tags: ['Vegetal', 'Llegum cuit', 'Una olla'], sourceIds: ['beans'],
        ingredients: [['Mongeta blanca cuita', '400 g escorreguda'], ['Porro', '2 unitats'], ['Col', '250 g'], ['Pastanaga', '1 unitat'], ['All', '1 gra'], ['Aigua o brou de verdures baix en sal', '700 ml'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Farigola', '1/2 culleradeta']],
        steps: ['Renta i talla el porro a rodanxes fines; pica pastanaga, all i col.', 'Estova porro i all amb l’oli 4 minuts. Afegeix la resta de verdura, farigola i brou calent; cou 12 minuts.', 'Incorpora les mongetes i cou 4 minuts. Aixafa’n una part amb forquilla o tritura un cullerot de sopa i torna’l a l’olla.'],
        balanceNote: 'Sopa amb suficient llegum per ser la base del dinar o sopar, no només una crema de verdura.',
        variations: ['Canvia col per kale, bledes o espinacs; aquests últims s’afegeixen al final.', 'Un raig de llimona o una cullerada de iogurt natural són opcionals.'],
        batchNote: 'Es pot duplicar i congelar. Guarda les racions quan s’hagin refredat, sense deixar-les a temperatura ambient durant hores.',
        adaptationNote: 'Adaptació de la sopa de California Olive Ranch amb menys oli, col i mongetes ja cuites.'
    }),
    seasonalRecipe({
        id: 205, title: 'Tofu amb bolets, bròquil i arròs', collection: 'recommended', emoji: '🥢',
        description: 'Saltat suau d’inspiració mapo, amb ingredients fàcils de trobar i sense necessitat de picant.',
        totalMinutes: 25, activeMinutes: 18, equipment: ['Paella', 'Cassó'],
        tags: ['Vegetal', 'Paella'], sourceIds: ['mapo'],
        ingredients: [['Tofu ferm', '350 g'], ['Xampinyons', '300 g'], ['Bròquil', '300 g'], ['Arròs basmati', '100 g en cru'], ['All', '1 gra'], ['Gingebre', '1 tros d’1 cm'], ['Salsa de soja baixa en sal', '1 cullerada'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Midó de blat de moro', '1 culleradeta']],
        steps: ['Cou l’arròs segons el paquet. Asseca i talla el tofu; separa floretes petites de bròquil i lamina els bolets.', 'Daura el tofu amb l’oli 5 minuts. Afegeix bolets, all i gingebre i salta 5 minuts.', 'Incorpora bròquil, soja i 150 ml d’aigua. Tapa 5–7 minuts. Dissol el midó en una cullerada d’aigua freda, afegeix-lo i cou 1 minut.', 'Serveix amb l’arròs. Afegeix pebre o bitxo només si et ve de gust.'],
        balanceNote: 'Tofu i arròs amb una quantitat generosa de bolets i bròquil; salsa curta i mesurada.',
        variations: ['Canvia el bròquil per coliflor tallada petita.', 'La salsa de soja pot contenir blat; consulta l’etiqueta si algun dia necessites evitar-lo.'],
        batchNote: 'Talla la verdura i deixa la salsa mesurada per cuinar el saltat el dia que el mengis.',
        adaptationNote: 'Inspiració en el mapo tofu vegetal de Ching-He Huang. No és una versió tradicional: sense alcohol ni pasta de bitxo, amb bròquil.'
    }),
    seasonalRecipe({
        id: 206, title: 'Truita de xampinyons i espinacs amb pa integral', collection: 'recommended', emoji: '🍳',
        description: 'Una alternativa a la paellada d’ous: truita prima, sense formatge i amb més verdura al costat.',
        totalMinutes: 25, activeMinutes: 23, equipment: ['Paella antiadherent'],
        tags: ['Vegetarià', 'Una paella'], sourceIds: ['omelette'],
        ingredients: [['Ous', '4 unitats'], ['Xampinyons', '300 g'], ['Espinacs', '250 g'], ['Pa integral', '100 g'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Julivert', 'Al gust'], ['Pebre', 'Al gust']],
        steps: ['Lamina i salta els bolets amb una culleradeta d’oli 6 minuts. Afegeix espinacs i cou-los 3 minuts; reserva la meitat de la verdura.', 'Bat els ous amb julivert i pebre. Barreja’ls amb la verdura restant.', 'Amb l’oli que queda, qualla dues truites fines 2–3 minuts per costat, fins que no hi hagi ou líquid.', 'Serveix amb la verdura reservada i el pa.'],
        balanceNote: 'La guarnició de verdura compta tant com el farcit; el pa forma part de la recepta.',
        variations: ['Canvia espinacs per bledes ja cuites.', 'Amb patata ja cuita pots substituir el pa per una guarnició de patata.'],
        batchNote: 'Deixa el saltat de bolets i espinacs preparat; qualla la truita al moment.',
        adaptationNote: 'Versió pròpia de la truita de bolets de Good Food: sense cheddar, més verdura i oli mesurat.'
    }),
    seasonalRecipe({
        id: 207, title: 'Peix blanc amb coliflor i llenties al forn', collection: 'recommended', emoji: '🐟',
        description: 'Una altra manera de fer peix al forn: llenties cuites en lloc de patata i coliflor de temporada.',
        totalMinutes: 35, activeMinutes: 12, equipment: ['Forn', 'Microones'],
        tags: ['Peix', 'Llegum cuit'], sourceIds: ['fish'],
        ingredients: [['Peix blanc descongelat', '2 filets de 160–180 g sense espines'], ['Coliflor', '500 g'], ['Llenties cuites', '300 g escorregudes'], ['Porro', '1 petit'], ['All', '1 gra'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Aigua o brou de verdures baix en sal', '100 ml'], ['Llimona', '1/2 unitat']],
        steps: ['Preescalfa el forn a 200 °C. Fes floretes petites de coliflor i avança-les al microones 5 minuts amb una mica d’aigua i tapa ventilada.', 'Barreja coliflor, porro tallat molt fi, llenties, all, oli i brou en una safata. Forneja 8 minuts.', 'Afegeix-hi el peix i forneja 12–18 minuts, fins que sigui opac i es desfaci fàcilment. Comprova que la coliflor sigui tendra.', 'Acaba amb llimona i serveix.'],
        balanceNote: 'Llenties i peix conviuen al mateix plat, amb coliflor abundant: sense restriccions de combinacions.',
        variations: ['Si no tens microones, rosteix primer la coliflor 20 minuts; calcula uns 45–50 minuts totals.', 'Lluç o bacallà fresc són alternatives; evita confondre’l amb bacallà salat sense dessalar.'],
        batchNote: 'Deixa coliflor i llenties preparades; incorpora i cuina el peix el dia de servir.',
        adaptationNote: 'Adaptació de la safata de Diabetes UK per a dues racions, amb porro i precocció de coliflor. No reutilitza els valors nutricionals de l’original.'
    }),
    seasonalRecipe({
        id: 208, title: 'Pollastre amb bròquil, pastanaga i arròs', collection: 'recommended', emoji: '🥕',
        description: 'L’opció puntual amb carn magra: més verdura que pollastre i una salsa senzilla de llimona i soja.',
        totalMinutes: 25, activeMinutes: 18, equipment: ['Paella', 'Cassó'],
        tags: ['Carn magra', 'Paella'], sourceIds: ['chicken'],
        ingredients: [['Pit de pollastre', '250 g'], ['Bròquil', '350 g'], ['Pastanaga', '200 g'], ['Ceba', '1 petita'], ['Arròs basmati', '100 g en cru'], ['Oli d’oliva verge extra', '2 culleradetes'], ['Salsa de soja baixa en sal', '1 cullerada'], ['Llimona', '1/2 unitat'], ['Gingebre', '1 tros d’1 cm']],
        steps: ['Cou l’arròs segons el paquet. Talla el pollastre a tires fines amb estris separats de la verdura llesta per menjar.', 'Talla la verdura petita. Salta ceba, pastanaga i gingebre amb oli 4 minuts.', 'Afegeix el pollastre i cou 5 minuts, remenant. Incorpora el bròquil i 4 cullerades d’aigua; tapa 5–7 minuts, fins que el pollastre estigui completament cuit.', 'Afegeix soja i llimona i serveix amb l’arròs.'],
        balanceNote: 'Alternativa de carn magra per quan en vulguis, sense convertir-la en la base del receptari.',
        variations: ['Canvia el pollastre per 350 g de tofu i daura’l abans de la verdura.', 'L’arròs integral també serveix; el temps total dependrà del paquet i sovint serà superior.'],
        batchNote: 'Pots deixar la verdura tallada i la salsa mesurada. Mantén el pollastre cru separat de la resta.',
        adaptationNote: 'Inspirada en el saltat de Sara Buenfeld, sense salsa de cacauet i amb una guarnició i racions pròpies.'
    }),
    seasonalRecipe({
        id: 302, sourceName: 'Recepta pròpia', title: 'Nyoquis cremosos amb bolets i cottage', collection: 'mine', testedByUser: true, emoji: '🍄',
        description: 'Nyoquis amb bolets congelats i una crema de cottage i parmesà. Dues racions, en uns 20–25 minuts.',
        totalMinutes: 25, activeMinutes: 20, equipment: ['Paella', 'Batedora'], sourceChecked: null,
        tags: ['Vegetarià', 'Amb formatge'], sourceIds: [],
        ingredients: [['Nyoquis', '200 g'], ['Cottage', '180 g'], ['Bolets congelats', '150 g'], ['Ceba', '1/2 unitat'], ['Parmesà', '10–15 g'], ['All', 'Al gust'], ['Julivert', 'Al gust'], ['Pebre negre', 'Al gust'], ['Nou moscada', 'Al gust'], ['Farigola', 'Al gust'], ['Caiena', 'Al gust'], ['Oli d’oliva', 'Una mica'], ['Sal', 'Al gust']],
        optionalIngredients: [{ item: 'Llimona', qty: 'Unes gotes' }, { item: 'Ous', qty: '2 unitats · 1 per ració' }],
        steps: [
            'Sofregeix la mitja ceba i l’all amb una mica d’oli.',
            'Afegeix els bolets congelats i deixa que alliberin l’aigua.',
            'Incorpora els nyoquis i cou-los 2–4 minuts, seguint també les indicacions del paquet. Afegeix una mica d’aigua si cal.',
            'Tritura el cottage amb el parmesà, la nou moscada i una mica del líquid dels bolets. Condimenta els nyoquis amb pebre, farigola, julivert i una mica de caiena.',
            'Apaga el foc i, al final de tot, aboca la salsa de cottage sobre els nyoquis ja cuits. Si tires els nyoquis calents dins la salsa, el contrast de temperatura la pot tallar. Si vols, serveix-los amb unes gotes de llimona i un ou cuit al teu gust per ració.'
        ],
        nutritionNote: 'Valors aproximats aportats per l’usuari, no verificats ni recalculats: 325–375 kcal i 16–18 g de proteïnes per ració. Amb un ou: 395–455 kcal i 22–25 g de proteïnes. Poden variar segons el producte i les quantitats.',
        balanceNote: 'Combina nyoquis, bolets i lactis. Pots acompanyar-ho amb més verdura si et ve de gust; no s’han calculat necessitats nutricionals personals.',
        variations: ['Llimona, altres verdures i ou són opcionals. No entren a la compra automàtica ni són necessaris per coincidir amb la nevera; afegeix-los a la compra si els vols.', 'Modera la caiena i evita que la salsa de cottage bulli. L’ou opcional augmenta l’aportació de proteïna.'],
        batchNote: 'Pots deixar la ceba i els bolets cuinats. Quan hagis de menjar, cou els nyoquis i aboca-hi la salsa de cottage al final, amb el foc apagat.',
        adaptationNote: 'Recepta pròpia, elaborada amb ChatGPT i ja provada per tu. Quantitats i estimacions transcrites de la teva proposta.'
    }),
    seasonalRecipe({
        id: 303, sourceName: 'MaydenFit', title: 'Crema densa al curri amb pollastre', collection: 'mine', testedByUser: true, emoji: '🥣',
        description: 'Crema espessa de patata, ceba i pastanaga, amb pollastre esmicolat i un ou escalfat per persona. Dues racions grans.',
        totalMinutes: 30, activeMinutes: 10, equipment: ['Olla', 'Batedora', 'Cassó'], sourceChecked: null,
        tags: ['Pollastre', 'Crema', 'Racions grans'], sourceIds: ['maydenCream'],
        ingredients: [['Pit de pollastre', '1 unitat sencera'], ['Patata', '500 g'], ['Ceba', '350 g'], ['Pastanaga', '2 unitats'], ['Ous', '2 unitats'], ['Aigua', 'Fins cobrir'], ['Curri o cúrcuma', 'Al gust'], ['Nou moscada', 'Al gust'], ['Pebre negre', 'Al gust'], ['Sal', 'Al gust']],
        steps: ['Pela i talla les verdures a trossos petits.', 'Posa-les en una olla amb el pit de pollastre.', 'Cobreix amb aigua, condimenta i cou uns 20 minuts, fins que les verdures siguin tendres i el pollastre estigui ben cuit també al centre; allarga la cocció si cal.', 'Retira el pollastre i tritura les verdures amb part del brou fins a obtenir una crema espessa. Reserva la resta de brou per ajustar la textura.', 'Esmicola el pollastre i incorpora’l a la crema.', 'Prepara els ous escalfats en un cassó i serveix-ne un per ració.'],
        nutritionNote: 'Valors per ració segons la font original indicada per l’usuari, no verificats: 501 kcal, 45 g de proteïnes, 66 g d’hidrats, 7 g de greixos i 10 g de fibra. No s’han recalculat i el pes del pit no està especificat.',
        balanceNote: 'Patata i verdures amb pollastre i ou. La fitxa correspon a dues racions grans; les quantitats es poden ajustar en passar-les a la compra.',
        variations: ['Ajusta l’aigua per aconseguir una textura densa.', 'Pots substituir l’aigua per brou casolà; afegeix-lo manualment a la compra si en necessites.'],
        batchNote: 'Prepara la crema amb el pollastre i guarda-la en racions. Fes l’ou al moment de servir.',
        adaptationNote: 'Recepta ja provada per tu i incorporada a «Les meves». Font indicada: MaydenFit, que es conserva a sota. Preparació i xifres transcrites de la teva proposta; els valors nutricionals no s’han verificat.'
    }),
    seasonalRecipe({
        id: 209, sourceName: 'MaydenFit', title: 'Truita de cigrons de MaydenFit', collection: 'recommended', testedByUser: false, emoji: '🍳',
        description: 'Per provar: cigrons cuits, ou i una mica de mozzarella en una truita de paella. Dues racions orientatives.',
        seasons: ['Hivern', 'Primavera', 'Estiu', 'Tardor'], totalMinutes: 15, activeMinutes: 8,
        equipment: ['Bol', 'Forquilla', 'Paella antiadherent', 'Plat per girar'], sourceChecked: '2026-11-07',
        tags: ['Llegums', 'Vegetarià', 'Amb ou', 'Per provar'], sourceIds: ['maydenChickpeaOmelette', 'chickpeaOmeletteSteps'],
        ingredients: [['Cigrons cuits', '400 g escorreguts'], ['Ous', '4 unitats'], ['Mozzarella ratllada', '30 g'], ['Sal', 'Al gust'], ['Pebre negre', 'Al gust'], ['Oli d’oliva verge extra en esprai', 'Una mica']],
        steps: ['Escorre i esbandeix els cigrons cuits. Aixafa’ls amb una forquilla juntament amb la mozzarella; no cal que quedi una pasta fina.', 'Incorpora els ous, sal i pebre i barreja-ho bé.', 'Escalfa una paella antiadherent amb una mica d’oli en esprai. Aboca-hi la barreja i cou-la a foc moderat uns 3–4 minuts, fins que la base tingui consistència per girar-la.', 'Gira-la amb l’ajuda d’un plat i cou l’altra cara uns 3–4 minuts més. Ajusta el temps segons el gruix i el foc, fins que l’ou quedi quallat al centre.'],
        nutritionNote: 'La descripció de MaydenFit publica 849 kcal, 54 g de proteïnes, 50 g d’hidrats, 18 g de fibra i 44 g de greixos, sense indicar-hi la ració. Valors no verificats ni recalculats: no es presenten com a valors per ració.',
        balanceNote: 'Cigrons i ou amb una petita quantitat de formatge. Pots acompanyar la truita amb amanida o verdura, que no s’inclou a la compra de la versió bàsica.',
        variations: ['La recepta original inclou mozzarella; si prefereixes canviar-la, la textura i els valors nutricionals variaran.', 'Els 15 minuts totals i les dues racions són una proposta orientativa per organitzar l’app, no dades especificades a la descripció del vídeo.'],
        batchNote: 'Pots deixar els cigrons escorreguts abans. Barreja i qualla la truita quan l’hagis de menjar.',
        adaptationNote: 'Recepta de MaydenFit per provar. Ingredients comprovats a la descripció del vídeo enllaçat. Passos resumits a partir de la versió publicada per HolyCook; no s’han pogut contrastar directament amb el vídeo. Racions i temps orientatius de l’app.'
    }),
    seasonalRecipe({
        id: 210, sourceName: 'Cookpad', title: 'Cassola de sípia guisada amb verdures', collection: 'recommended', testedByUser: false, emoji: '🦑',
        description: 'Sípia guisada amb carxofes, pèsols, pebrot i tomàquet. Un plat de cassola amb un toc de vi blanc i julivert.',
        servings: 4, totalMinutes: 30, seasons: ['Tardor', 'Hivern', 'Primavera'], sourceChecked: '2026-11-25',
        equipment: ['Cassola', 'Ganivet', 'Ratllador'], tags: ['Sípia', 'Guisat', 'Verdures'], sourceIds: ['cuttlefishStew'],
        ingredients: [
            ['Sípia', '500–600 g'], ['All', '4 grans'], ['Pebrot', '1 unitat'], ['Ceba', '1 unitat'],
            ['Carxofes', '4 unitats'], ['Pèsols', '200 g'], ['Tomàquets madurs', '3 unitats'], ['Vi blanc', '1 gotet'], ['Aigua', '1 got'],
            ['Oli d’oliva', 'Un raig'], ['Sal', 'Al gust'], ['Pebre mòlt', 'Al gust'], ['Julivert', 'Al gust']
        ],
        steps: [
            'Neteja la sípia, talla-la a trossos i reserva-la. Talla el pebrot i neteja i talla les carxofes a quarts.',
            'Escalfa un raig d’oli en una cassola i salta-hi el pebrot i les carxofes. Quan comencin a estovar-se, incorpora la ceba i l’all picats.',
            'Quan la ceba sigui transparent, afegeix-hi els pèsols i la sípia. Remena-ho i incorpora el tomàquet ratllat, la sal, el pebre i el julivert.',
            'Afegeix-hi el vi blanc i l’aigua. Deixa-ho coure fins que el líquid hagi reduït i la sípia i les verdures siguin tendres. Rectifica de sal i serveix.'
        ],
        dataNote: 'La font indica dues sípies mitjanes de 500–600 g en total, quatre racions i 30 minuts. En provar-la, anota el pes de la sípia neta i mesura la quantitat d’oli, aigua i vi.',
        variations: ['Hi pots posar pèsols congelats.'],
        adaptationNote: 'Recepta de Penchi Briones García publicada a Cookpad. Passos resumits en català.'
    })
];

// Les racions i les xifres nutricionals indiquen el rendiment declarat per la font.
const maydenRecipes = [
    {
        id: 501, title: 'Espaguetis asiàtics cremosos amb pollastre i verdures',
        description: 'Espaguetis amb pollastre, portobellos, carbassó i pèsols. La soja, la salsa d’ostres i el ssamjang donen sabor a la salsa, lligada amb un formatget.',
        kcal: 920, protein: 69, basis: 'total', base: 'Total del plat', carbs: 142, fiber: 19, fat: 8, video: 'gJFRNOxKGnk', servings: 2, time: '20 min',
        ingredients: [['Espaguetis', '120 g'], ['Espinacs congelats', '100 g'], ['Pèsols congelats', '100 g'], ['Carbassó', '120 g'],
            ['Xampinyons portobello', '75 g'], ['Ceba morada', '75 g'], ['Panotxa de blat de moro', '75 g'], ['Pit de pollastre', '150 g'],
            ['Salsa de soja', '20 ml'], ['Salsa d’ostres', '10 ml'], ['Ssamjang', '20 g'], ['Curri', 'Al gust'],
            ['Pebre vermell picant', 'Al gust'], ['Pebre negre', 'Al gust'], ['Aigua', '800 ml'], ['Formatget light per untar', '1 unitat']],
        preparation: '1. Talla el carbassó, els bolets, la ceba i el pollastre, i desgrana el blat de moro. Escalfa les verdures en una cassola ampla amb una mica de l’aigua.\n2. Afegeix-hi la soja, la salsa d’ostres, el ssamjang, el curri i els pebres. Aboca-hi la resta de l’aigua i porta-la a ebullició.\n3. Incorpora-hi els espaguetis i el pollastre a daus petits. Cou la pasta el temps indicat al paquet, remenant de tant en tant, i comprova que el pollastre arribi a 74 °C al centre.\n4. Afegeix el formatget al final i remena fins que es desfaci. Si queda massa líquid, destapa la cassola perquè la salsa redueixi.',
        dataNote: 'Les quantitats i els 20 minuts són de la font. MenjarReal proposa repartir el plat en dues racions i concreta els passos a partir del resum del vídeo.'
    },
    {
        id: 502, title: 'Entrepà de tonyina, ou i alvocat',
        description: 'Pa integral amb un farcit cremós de tonyina, ou dur, alvocat i formatge cottage, aixafats amb una forquilla.',
        kcal: 596, protein: 54, basis: 'total', base: 'Per un entrepà sencer', carbs: 39, fiber: 10, fat: 25, video: '26QAJ-sjIGo', proteinVariety: 'tonyina',
        servings: 1, time: '15 min', yieldLabel: 'Ingredients per a 1 entrepà',
        ingredients: [['Ous', '2 unitats'], ['Tonyina clara al natural', '2 llaunes'], ['Alvocat madur', '1/2 unitat'],
            ['Cottage 0% de greix', '30–40 g'], ['Pa de motlle integral', '2 llesques'], ['Sal', 'Al gust'], ['Pebre negre', 'Al gust']],
        preparation: '1. Bull els ous 7–8 minuts i pela’ls.\n2. Escorre bé la tonyina i treu la polpa del mig alvocat.\n3. Aixafa la tonyina, els ous, l’alvocat i el cottage amb una forquilla. Amaneix-ho amb sal i pebre, i reparteix la barreja entre les dues llesques.',
        dataNote: 'Temps total orientatiu de MenjarReal.'
    },
    {
        id: 503, title: 'Amanida de pollastre i pasta de cigrons',
        retryLabel: 'Torna-la a provar si vols',
        trialFeedback: 'Provada dues vegades amb variants, no la recepta original de MaydenFit. Primera prova: pasta de blat de moro, tonyina i ou en lloc de pollastre; salsa d’alvocat, iogurt, llimona i menta. Segona prova: variant amb rúcula i ceba morada en lloc d’espinacs. Cap de les dues versions ha agradat: no és un plat que vingui de gust a l’hivern. Potser donar-li una altra oportunitat a l’estiu.',
        description: 'Amanida freda de pasta de cigrons amb pollastre, enciam, espinacs i tomàquet. L’alvocat i el iogurt grec fan la salsa cremosa.',
        kcal: 481, protein: 43, carbs: 47, fiber: 14, fat: 12, video: 'wD0ORdko1Bk', servings: 1, time: '20 min',
        ingredients: [['Pasta de cigrons', '50 g'], ['Enciam', '1 grapat'], ['Tomàquet', '1 unitat'], ['Pollastre cuit', '100 g'],
            ['Iogurt grec lleuger', '100 g'], ['Alvocat', '1/2 unitat'], ['Espinacs', '1 grapat'], ['Ceba morada', '1/4 unitat'], ['Espècies', 'Al gust']],
        preparation: '1. Cou la pasta segons el paquet, escorre-la i deixa-la refredar. Talla el pollastre cuit a daus.\n2. Aixafa l’alvocat amb el iogurt i les espècies fins a fer una salsa.\n3. Talla l’enciam, els espinacs, el tomàquet i la ceba. Barreja-ho amb la pasta, el pollastre i la salsa.',
        dataNote: 'La font dona els pesos de la pasta, el pollastre i el iogurt, i indica mig alvocat. La resta de quantitats, la ració i el temps total són orientatius de MenjarReal.'
    },
    {
        id: 504, title: 'Quiche proteica d’espinacs i mozzarella',
        description: 'Una tortilla integral fa de base per als ous, els espinacs, els tomàquets cherry i el pernil cuit. Es cou amb mozzarella per sobre, al forn o a la fregidora d’aire.',
        kcal: 504, protein: 45, basis: 'total', base: 'Per la quiche sencera', carbs: 19, fat: 26, video: 'epC4h3q4PHs',
        servings: 2, time: '35 min', yieldLabel: 'Ingredients per a 1 quiche (2 racions orientatives)',
        ingredients: [['Tortilla de blat integral', '1 unitat'], ['Ous', '3 unitats'], ['Tomàquets cherry', '1 grapat'], ['Espinacs frescos', '1 grapat'],
            ['Pernil cuit extra (mín. 95% carn)', '60 g'], ['Mozzarella fresca', '60 g'], ['Sal', 'Al gust'], ['Pebre negre', 'Al gust'], ['Nou moscada', '1 pessic']],
        preparation: '1. Folra un motlle amb la tortilla integral.\n2. Bat-hi els ous amb la sal, el pebre i la nou moscada. Afegeix els tomàquets, els espinacs i el pernil tallats.\n3. Reparteix la mozzarella a sobre. Cou-ho a 180 °C: 20 minuts a la fregidora d’aire o 25 minuts al forn.',
        dataNote: 'La font indica els temps de cocció. MenjarReal estima 35 minuts totals i proposa repartir la quiche en dues racions.',
        variations: ['La font proposa tonyina al natural o pollastre en lloc de pernil, i cottage o ricotta en lloc de mozzarella.']
    },
    {
        id: 505, title: 'Boles de patata amb pernil i mozzarella', kcal: 706, protein: 45,
        description: 'Boles de patata aixafada amb pernil cuit i mozzarella, daurades a la fregidora d’aire i servides amb ous a la planxa.',
        video: 'CTmdd2IN0qE', sourceIds: ['maydenPotatoBalls'], carbs: 83, fiber: 7, fat: 22, servings: 2, time: '30 min',
        ingredients: [['Patates cuites de pot', '400 g'], ['Pernil cuit extra', '100 g'], ['Mozzarella ratllada', '30 g'],
            ['Ous', '2 unitats'], ['Oli d’oliva verge extra en esprai', 'Una mica'], ['Sal', 'Al gust'], ['Pebre negre', 'Al gust']],
        preparation: '1. Escorre les patates i aixafa-les a temperatura ambient amb el pernil picat, la mozzarella, sal i pebre.\n2. Forma les boles, ruixa-les amb una mica d’oli i cou-les a la fregidora d’aire a 180 °C durant 20 minuts.\n3. Mentrestant, cou els ous en una paella tapada fins que la clara qualli. Serveix-los amb les boles.',
        dataNote: 'Ingredients i cocció de la font. MenjarReal proposa dues racions i estima el temps total.'
    },
    {
        id: 506, title: 'Pasta cremosa amb vedella a l’all',
        description: 'Pasta amb vedella picada a l’all i una salsa cremosa de tomàquet i pebrot rostits, cottage i parmesà. La recepta dona per a cinc carmanyoles.',
        kcal: 775, protein: 67, basis: 'serving', base: 'Per ració o carmanyola', carbs: 84, fiber: 6, fat: 19, video: 'N5JwrY7llVg',
        servings: 5, time: '60 min', yieldLabel: 'Ingredients per a 5 carmanyoles',
        ingredients: [['Oli d’oliva verge extra en esprai', 'Sense quantitat indicada'], ['Tomàquet', '4 unitats'],
            ['Tomàquets cherry', '100 g'], ['Pebrot vermell', '2 unitats'], ['All', '1 cabeça'], ['Alfàbrega', 'Al gust'],
            ['Pebre vermell fumat', 'Al gust'], ['Cottage', '150 g'], ['Parmesà o Grana Padano', '70 g'], ['Sal', 'Al gust'],
            ['Pebre negre', 'Al gust'], ['Pasta', '500 g'], ['Vedella picada magra (5% de greix)', '1 kg'],
            ['Pebre vermell', 'Al gust'], ['All en pols', 'Al gust'], ['Ceba en pols', 'Al gust']],
        preparation: '1. Posa el tomàquet, els cherry, els pebrots i la cabeça d’all en una safata amb oli, alfàbrega i pebre vermell fumat. Rosteix-ho a 200 °C fins que el pebrot sigui tendre, uns 35–40 minuts.\n2. Mentrestant, cou la pasta segons el paquet i daura la vedella amb el pebre vermell, l’all i la ceba en pols, sal i pebre.\n3. Extreu la polpa de l’all rostit i tritura les verdures amb el cottage i el parmesà. Barreja la salsa amb la pasta i reparteix-la amb la vedella en cinc carmanyoles.',
        dataNote: 'La temperatura i el temps de forn són orientatius de MenjarReal. La font indica cinc carmanyoles i una hora de preparació total.',
        batchNote: 'La font reparteix les quantitats en cinc carmanyoles.'
    },
    {
        id: 507, title: 'Arròs negre amb marisc i verdures', kcal: 665, protein: 47, unit: 'kg', base: 'Per quilogram',
        description: 'Arròs rodó cuit amb fumet, pop, llagostins i calamar. Porta una base de tomàquet, ceba, carbassó i albergínia.',
        difficulty: 'Mitjana',
        video: 'LQOO0Y4v5SM', carbs: 110, fiber: 11, fat: 6, servings: 6, time: '55 min',
        yieldLabel: 'Ingredients per a uns 3 kg (6 racions orientatives)',
        ingredients: [['Arròs rodó', '300 g'], ['Fumet', '900 g'], ['Pop', '150 g'], ['Llagostins', '150 g'], ['Calamar a tires', '150 g'],
            ['Carbassó', '700 g'], ['Albergínia', '600 g'], ['Tomàquet triturat', '400 g'], ['Tomàquet', '150 g'], ['Ceba', '400 g'], ['Oli d’oliva verge extra', '5 g']],
        preparation: '1. Talla la ceba, el carbassó, l’albergínia i el tomàquet. Sofregeix la ceba amb l’oli en una cassola ampla, afegeix el carbassó i l’albergínia i deixa que s’estovin.\n2. Afegeix els tomàquets i redueix el sofregit. Incorpora-hi el calamar i el pop, i remena-hi l’arròs.\n3. Aboca-hi el fumet calent i cou l’arròs fins que sigui tendre, uns 17–20 minuts segons el gra. Afegeix els llagostins al tram final i cou-los fins que siguin opacs. Deixa reposar l’arròs uns minuts abans de servir.',
        dataNote: 'Ingredients i rendiment de la font. Les sis racions, el temps total i els passos són orientatius de MenjarReal. Les xifres de MaydenFit són per quilogram de plat cuinat.'
    },
    {
        id: 508, title: 'Pollastre cruixent estil KFC', kcal: 528, protein: 70.5,
        description: 'Pit de pollastre arrebossat amb flocs de blat de moro, cuit a la fregidora d’aire i acompanyat d’una salsa de iogurt i mostassa.',
        video: 'mg7fdw3vFZg', carbs: 42.5, fat: 4.6, servings: 2, time: '25 min',
        ingredients: [['Pit de pollastre', '300 g'], ['Flocs de blat de moro sense sucre', '50 g'], ['Iogurt grec lleuger', '125 g'],
            ['Espècies', 'Al gust'], ['Quètxup sense sucre', '1 cullerada'], ['Mostassa', '1 culleradeta'], ['Líquid dels cogombrets en vinagre', '1 culleradeta']],
        preparation: '1. Talla el pollastre a trossos de mida semblant i tritura els flocs de blat de moro a molles gruixudes.\n2. Reserva la meitat del iogurt per a la salsa. Barreja l’altra meitat amb les espècies, passa-hi el pollastre i arrebossa’l amb els flocs.\n3. Cou-lo en una sola capa a la fregidora d’aire a 190 °C. Gira els trossos a mitja cocció i comprova el punt a partir de 12 minuts. El centre del tros més gruixut ha d’arribar a 74 °C.\n4. Barreja el iogurt reservat amb el quètxup, la mostassa i el líquid dels cogombrets i serveix-lo amb el pollastre.',
        dataNote: 'La descripció del vídeo enumera els ingredients. Les quantitats, les dues racions i els temps són orientatius de MenjarReal. Les xifres nutricionals corresponen a la declaració de la font.'
    },
    {
        id: 509, title: 'Bol de moniato amb carn picada, cottage i alvocat', kcal: 789, protein: 67,
        description: 'Moniato rostit amb carn picada daurada, cottage i alvocat. Un fil de mel hi dona el toc final.',
        video: 'TZcfiO6c7Q0', carbs: 78, fiber: 16, fat: 24, servings: 2, time: '35 min',
        ingredients: [['Moniato cuit', '400 g'], ['Carn picada magra (5% de greix)', '200 g'], ['Formatge cottage', '125 g'], ['Alvocat', '50 g'], ['Mel', '5 g']],
        preparation: '1. Si parteixes de moniato cru, talla’l a daus i rosteix-lo a 200 °C uns 25–30 minuts, fins que sigui tendre. Pesa’n 400 g un cop cuit.\n2. Mentrestant, daura la carn picada en una paella, desfent els grumolls, fins que estigui cuita.\n3. Reparteix el moniato i la carn als bols. Afegeix-hi el cottage, l’alvocat i un fil de mel.',
        dataNote: 'El pes del moniato és un cop cuit. Les dues racions i el temps de forn són orientatius de MenjarReal.'
    },
    {
        id: 510, title: 'Cigrons amb ou i tres pebrots', kcal: 590, protein: 34,
        description: 'Cigrons guisats amb tomàquet, ceba i pebrots vermell, verd i groc, amb els ous quallats a sobre.',
        video: 'KR2ikrynag0', carbs: 69, fiber: 20, fat: 19, servings: 2, time: '25 min',
        ingredients: [['Ceba', '1 unitat'], ['Pebrot vermell', '1/2 unitat'], ['Pebrot verd', '1/2 unitat'], ['Pebrot groc', '1/2 unitat'],
            ['Cigrons cuits', '200 g'], ['Tomàquet triturat', '200 g'], ['Ous', '2 unitats'], ['Oli d’oliva verge extra en esprai', 'Una mica'], ['Sal', 'Al gust'], ['Espècies', 'Al gust']],
        preparation: '1. Talla la ceba i els pebrots a daus petits i sofregeix-los en una paella amb una mica d’oli.\n2. Incorpora-hi el tomàquet, la sal i les espècies. Quan la salsa hagi reduït una mica, afegeix els cigrons escorreguts i escalfa’ls.\n3. Fes dos clots i trenca-hi els ous. Tapa la paella i cou-los a foc suau fins que quallin.',
        dataNote: 'Ingredients de la descripció del vídeo. Les dues racions, el temps i la manera de quallar els ous són orientatius de MenjarReal.'
    }
].map(({ kcal, protein, unit, base, basis, carbs, fiber, fat, video, ingredients = [], preparation, ...recipe }) => ({
    ...recipe,
    image: `photos/recipe-${recipe.id}.jpg`,
    photoNote: 'Imatge de referència generada amb IA.',
    difficulty: 'Fàcil', mealTypes: ['Dinar', 'Sopar'],
    collection: 'recommended', sourceName: 'MaydenFit', seasons: ['Hivern', 'Primavera', 'Estiu', 'Tardor'],
    incomplete: !recipe.servings,
    ingredients: ingredients.map(([item, qty]) => ({ item, qty })),
    instructions: preparation,
    sourceUrl: video ? 'https://www.youtube.com/watch?v=' + video : '',
    declaredNutrition: { kcal, protein, unit, base, basis, carbs, fiber, fat }
}));
