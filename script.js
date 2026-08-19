/**
 * अस्सल चहाप्रेमी (Assal Chahapremi)
 * JavaScript Engine: Multilingual, Theme Switcher, Menu Rendering, Cart & WhatsApp Flow
 */

// ==========================================================================
// 1. DATA: Menu Items (Extracted from authentic menu board with extracted photos)
// ==========================================================================
const MENU_DATA = [
  // Hot Teas & Beverages
  {
    id: "chaha",
    name_mr: "अस्सल चहा (Special Chai)",
    name_hi: "अस्सल चाय (स्पेशल चाय)",
    name_en: "Assal Special Tea",
    desc_mr: "ताजा सुगंधी मसाला, वेलची आणि उत्कृष्ट चहा पावडरचा कडक संगम.",
    desc_hi: "ताज़ा इलायची, अदरक और सीक्रेट मसाले से बनी कड़क चाय।",
    desc_en: "Rich brewed cutting tea infused with cardamom, ginger & special Nagar spices.",
    category: "chai",
    icon: "🫖",
    image: "assets/menu/chaha.jpg",
    isDualPrice: true,
    variants: [
      { id: "chaha-half", label_mr: "हाफ (Half)", label_hi: "हाफ", label_en: "Half", price: 15 },
      { id: "chaha-full", label_mr: "फुल (Full)", label_hi: "फुल", label_en: "Full", price: 30 }
    ],
    bestseller: true
  },
  {
    id: "coffee",
    name_mr: "गरम कॉफी (Hot Coffee)",
    name_hi: "हॉट कॉफ़ी",
    name_en: "Hot Coffee",
    desc_mr: "दूध आणि प्रीमियम कॉफी बीन्सचा खमंग सुगंध आणि घट्ट फेस.",
    desc_hi: "गाढ़े दूध और बेहतरीन कॉफ़ी का ताजगी भरा स्वाद।",
    desc_en: "Aromatic frothy hot coffee brewed to energize your mind.",
    category: "chai",
    icon: "☕",
    image: "assets/menu/coffee.jpg",
    isDualPrice: true,
    variants: [
      { id: "coffee-half", label_mr: "हाफ (Half)", label_hi: "हाफ", label_en: "Half", price: 20 },
      { id: "coffee-full", label_mr: "फुल (Full)", label_hi: "फुल", label_en: "Full", price: 40 }
    ]
  },
  {
    id: "masala-doodh",
    name_mr: "मसाला दूध (Masala Doodh)",
    name_hi: "मसाला दूध",
    name_en: "Rich Masala Milk",
    desc_mr: "केसर, काजू, बदाम आणि वेलचीयुक्त उकळते पौष्टिक गरम दूध.",
    desc_hi: "केसर, काजू, बादाम और इलायची से भरपूर पौष्टिक गरम दूध।",
    desc_en: "Slow-boiled milk enriched with saffron, crushed almonds, pistachios & cardamom.",
    category: "chai",
    icon: "🥛",
    image: "assets/menu/masala_doodh.jpg",
    isDualPrice: true,
    variants: [
      { id: "masala-doodh-half", label_mr: "हाफ (Half)", label_hi: "हाफ", label_en: "Half", price: 20 },
      { id: "masala-doodh-full", label_mr: "फुल (Full)", label_hi: "फुल", label_en: "Full", price: 40 }
    ]
  },
  {
    id: "black-tea",
    name_mr: "ब्लॅक टी (Black Tea)",
    name_hi: "ब्लैक टी (काली चाय)",
    name_en: "Black Tea",
    desc_mr: "आरोग्यासाठी उत्तम आणि पचनास हलकी ब्लॅक टी.",
    desc_hi: "बिना दूध की स्वास्थ्यवर्धक और ताजगी देने वाली ब्लैक टी।",
    desc_en: "Pure brewed black tea leaves with a crisp, refreshing note.",
    category: "chai",
    icon: "🍵",
    image: "assets/menu/black_tea.jpg",
    isDualPrice: true,
    variants: [
      { id: "black-tea-half", label_mr: "हाफ (Half)", label_hi: "हाफ", label_en: "Half", price: 15 },
      { id: "black-tea-full", label_mr: "फुल (Full)", label_hi: "फुल", label_en: "Full", price: 30 }
    ]
  },
  {
    id: "lemon-tea",
    name_mr: "लेमन टी (Lemon Tea)",
    name_hi: "लेमन टी (नींबू चाय)",
    name_en: "Fresh Lemon Tea",
    desc_mr: "ताजा लिंबू रस आणि चहाचा उत्साहवर्धक खमंग स्वाद.",
    desc_hi: "ताज़ा नींबू का रस और चाय का हल्का खट्टा-मीठा स्वाद।",
    desc_en: "Refreshing tea squeezed with fresh lemon drops and herbs.",
    category: "chai",
    icon: "🍋",
    image: "assets/menu/lemon_tea.jpg",
    isDualPrice: true,
    variants: [
      { id: "lemon-tea-half", label_mr: "हाफ (Half)", label_hi: "हाफ", label_en: "Half", price: 15 },
      { id: "lemon-tea-full", label_mr: "फुल (Full)", label_hi: "फुल", label_en: "Full", price: 30 }
    ]
  },
  {
    id: "black-coffee",
    name_mr: "ब्लॅक कॉफी (Black Coffee)",
    name_hi: "ब्लैक कॉफ़ी",
    name_en: "Black Coffee",
    desc_mr: "कडक आणि एनर्जेटिक ब्लॅक कॉफी, कामाच्या थकव्यावर रामबाण.",
    desc_hi: "स्ट्रॉन्ग और एक्टिव करने वाली ताज़ा ब्लैक कॉफ़ी।",
    desc_en: "Strong, bold black roast coffee for quick energy boost.",
    category: "chai",
    icon: "☕",
    image: "assets/menu/black_coffee.jpg",
    isDualPrice: true,
    variants: [
      { id: "black-coffee-half", label_mr: "हाफ (Half)", label_hi: "हाफ", label_en: "Half", price: 15 },
      { id: "black-coffee-full", label_mr: "फुल (Full)", label_hi: "फुल", label_en: "Full", price: 30 }
    ]
  },

  // Bun Maska Specialities
  {
    id: "bun-maska",
    name_mr: "मक्खन बन मस्का (Bun Maska)",
    name_hi: "मक्खन बन मस्का",
    name_en: "Classic Makkhan Bun Maska",
    desc_mr: "मऊ लुसलुशीत ताज्या बनमध्ये भरपूर असली अमूल लोणी/मक्खन.",
    desc_hi: "मुलायम ताज़ा बन और ढेर सारा असली अमूल मक्खन।",
    desc_en: "Soft oven-fresh bun stuffed generously with creamy butter. Chai's best buddy!",
    category: "bun",
    icon: "🧈",
    image: "assets/menu/bun_maska.jpg",
    isDualPrice: false,
    price: 40,
    bestseller: true
  },
  {
    id: "bun-jelly-maska",
    name_mr: "मक्खन जेली बन मस्का",
    name_hi: "मक्खन जेली बन मस्का",
    name_en: "Makkhan Jelly Bun Maska",
    desc_mr: "मक्खन आणि गोड फ्रूट जेलीचे चविष्ट कॉम्बिनेशन.",
    desc_hi: "स्वादिष्ट मक्खन और फ्रूट जेली का मीठा-नमकीन स्वाद।",
    desc_en: "Fluffy bun layered with rich butter and sweet fruit jelly.",
    category: "bun",
    icon: "🍓",
    image: "assets/menu/bun_jelly_maska.jpg",
    isDualPrice: false,
    price: 50
  },
  {
    id: "bun-choco-maska",
    name_mr: "मक्खन चॉकलेट बन मस्का",
    name_hi: "मक्खन चॉकलेट बन मस्का",
    name_en: "Makkhan Chocolate Bun Maska",
    desc_mr: "मक्खन आणि चॉकलेट सिरपची मनमुराद रेलचेल.",
    desc_hi: "भरपूर मक्खन और गाढ़ा चॉकलेट सॉस, युवाओं की पसंद।",
    desc_en: "Decadent treat of pure butter and rich drizzled chocolate fudge in soft bun.",
    category: "bun",
    icon: "🍫",
    image: "assets/menu/bun_choco_maska.jpg",
    isDualPrice: false,
    price: 60,
    bestseller: true
  },

  // Breads & Sandwiches
  {
    id: "bread-butter",
    name_mr: "ब्रेड बटर (Bread Butter)",
    name_hi: "ब्रेड बटर",
    name_en: "Bread Butter",
    desc_mr: "ताज्या ब्रेड स्लाइसवर अस्सल लोणी.",
    desc_hi: "ताज़ा ब्रेड स्लाइस पर अमूल बटर।",
    desc_en: "Fresh sandwich bread generously slathered with pure butter.",
    category: "bread",
    icon: "🍞",
    image: "assets/menu/bread_butter.jpg",
    isDualPrice: false,
    price: 25
  },
  {
    id: "bread-jam-butter",
    name_mr: "ब्रेड जाम बटर",
    name_hi: "ब्रेड जैम बटर",
    name_en: "Bread Jam Butter",
    desc_mr: "मिक्स्ड फ्रूट जॅम आणि बटरचा क्लासिक नाश्ता.",
    desc_hi: "फ्रूट जैम और मक्खन का लोकप्रिय कॉम्बिनेशन।",
    desc_en: "Double slice loaded with mixed fruit jam and creamy butter.",
    category: "bread",
    icon: "🥪",
    image: "assets/menu/bread_jam_butter.jpg",
    isDualPrice: false,
    price: 25
  },
  {
    id: "bread-choco",
    name_mr: "ब्रेड चॉकलेट (Bread Chocolate)",
    name_hi: "ब्रेड चॉकलेट",
    name_en: "Bread Chocolate",
    desc_mr: "चॉकलेटी स्प्रेडने भरलेली ब्रेड स्लाइस.",
    desc_hi: "चॉकलेट स्प्रेड के साथ ताज़ा ब्रेड।",
    desc_en: "Sandwich bread coated in rich chocolate cream spread.",
    category: "bread",
    icon: "🍫",
    image: "assets/menu/bread_choco.jpg",
    isDualPrice: false,
    price: 30
  },
  {
    id: "aloo-sandwich",
    name_mr: "आलू सँडविच (Aloo Sandwich)",
    name_hi: "आलू सैंडविच (टोस्टेड/ग्रिल्ड)",
    name_en: "Spicy Aloo Sandwich",
    desc_mr: "चटपटीत बटाटा मसाला आणि कुरकुरीत भाजलेले सँडविच.",
    desc_hi: "मसालेदार आलू स्टफिंग और कुरकुरा सैंडविच।",
    desc_en: "Toasted sandwich packed with spiced potato filling and green chutney.",
    category: "bread",
    icon: "🥪",
    image: "assets/menu/aloo_sandwich.jpg",
    isDualPrice: false,
    price: 40,
    bestseller: true
  },

  // Snacks & Patties
  {
    id: "cream-roll",
    name_mr: "क्रिमरोल (Crispy Cream Roll)",
    name_hi: "क्रीम रोल",
    name_en: "Crispy Cream Roll",
    desc_mr: "खुसखुशीत रोलमध्ये गोड व्हॅनिला क्रीम, चहा सोबत अप्रतिम.",
    desc_hi: "क्रिस्पी पफ रोल में मीठी वैनिला क्रीम।",
    desc_en: "Crunchy flaky puff pastry cylinder stuffed with sweet whipped cream.",
    category: "snacks",
    icon: "🥐",
    image: "assets/menu/cream_roll.jpg",
    isDualPrice: true,
    variants: [
      { id: "cream-roll-reg", label_mr: "रेग्युलर (Regular)", label_hi: "रेगुलर", label_en: "Regular", price: 20 },
      { id: "cream-roll-spec", label_mr: "स्पेशल (Special)", label_hi: "स्पेशल", label_en: "Special", price: 25 }
    ]
  },
  {
    id: "patties",
    name_mr: "पॅटीस (Patties Aloo / Paneer)",
    name_hi: "पैटीस (आलू / पनीर)",
    name_en: "Hot Baked Patties (Aloo / Paneer)",
    desc_mr: "खमंग गरम बेक केलेले आलू किंवा पनीर पॅटीस.",
    desc_hi: "गरमागरम क्रिस्पी बेक्ड आलू या पनीर पैटीस।",
    desc_en: "Flaky golden baked puff pastry with choice of spicy aloo or soft paneer.",
    category: "snacks",
    icon: "🥟",
    image: "assets/menu/patties.jpg",
    isDualPrice: true,
    variants: [
      { id: "patties-aloo", label_mr: "आलू पॅटीस (Aloo)", label_hi: "आलू पैटीस", label_en: "Aloo Patties", price: 25 },
      { id: "patties-paneer", label_mr: "पनीर पॅटीस (Paneer)", label_hi: "पनीर पैटीस", label_en: "Paneer Patties", price: 30 }
    ],
    bestseller: true
  },

  // Cold Drinks
  {
    id: "cold-coffee",
    name_mr: "स्पेशल कोल्ड कॉफी (Thick Cold Coffee)",
    name_hi: "स्पेशल थिक कोल्ड कॉफ़ी",
    name_en: "Special Thick Cold Coffee",
    desc_mr: "घट्ट दूध, आईस्क्रीम आणि चॉकलेट ड्रिझलयुक्त प्रसिद्ध कोल्ड कॉफी.",
    desc_hi: "गाढ़ी, क्रीमी और चॉकलेट सिरप से सजी रिफ्रेशिंग कोल्ड कॉफ़ी।",
    desc_en: "Signature blended thick cold coffee topped with cocoa powder & chocolate drizzle.",
    category: "cold",
    icon: "🥤",
    image: "assets/menu/cold_coffee.jpg",
    isDualPrice: false,
    price: 50,
    bestseller: true
  }
];

// ==========================================================================
// 2. I18N DICTIONARY (Marathi / Hindi / English)
// ==========================================================================
const I18N = {
  mr: {
    announcement_text: "अस्सल चहाप्रेमी शाखा नं. १८ - डी.वाय. पाटील चौक, लोहगाव, पुणे | चहा म्हटलं कि आम्हीच!",
    announcement_call: "फ्रँचायझी चौकशी: +91 9156 700 803",
    announcement_timing: "वेळ: सकाळी ६:०० ते रात्री ११:३०",
    nagar_famous: "नगर चे सुप्रसिद्ध...",
    bun_maska_tag: "असली मक्खन बन मस्का...",
    nav_home: "मुखपृष्ठ",
    nav_menu: "मेनू कार्ड 📋",
    nav_specialities: "खासियती ✨",
    nav_vibes: "कट्टा & कोट्स ☕",
    nav_franchise: "फ्रँचायझी 🤝",
    nav_location: "पत्ता & नकाशे 📍",
    branch_badge: "शाखा नं. १८ • डी.वाय. पाटील चौक, लोहगाव, पुणे",
    hero_slogan_lead: "चहा म्हटलं कि",
    hero_slogan_main: "आम्हीच! ☕",
    hero_description: "अहमदनगरची सुप्रसिद्ध अस्सल चहा आणि अस्सल चवीचा मक्खन बन मस्का आता लोहगाव, पुणे येथे! कॉलेज कट्टा, मित्रांच्या गप्पा आणि गरमागरम चहाचा घोट.",
    hero_quote: "जेवण नसेल तरी चालेल, चहा मात्र हवाच!",
    cta_view_menu: "📋 मेनू कार्ड पहा (View Menu)",
    cta_directions: "📍 गुगल मॅप दिशा (Get Directions)",
    feat_1_title: "अस्सल चहा चव",
    feat_1_sub: "खास नगरचा सिक्रेट मसाला",
    feat_2_title: "असली मक्खन बन मस्का",
    feat_2_sub: "मऊ लुसलुशीत ताज्या बनमध्ये",
    feat_3_title: "विद्यार्थी कट्टा",
    feat_3_sub: "DY पाटील कॉलेज समोर",
    rating_text: "५०००+ समाधानी चहाप्रेमी",
    service_text: "Pay First • Self Service",
    spec_sub: "आमची खास वैशिष्ट्ये",
    spec_title: "अस्सल चहाप्रेमी स्पेशल पदार्थ",
    spec_desc: "प्रत्येक घोटात आणि घासात नगरची पारंपरिक अस्सल चव आणि ताजेपणा.",
    tag_bestseller: "सर्वाधिक पसंती",
    tag_special: "असली मक्खन",
    tag_youth_fav: "युवकांची पसंती",
    tag_healthy: "पौष्टिक & चवदार",
    item_tea_name: "अस्सल चहा (Special Chai)",
    item_tea_desc: "उत्कृष्ट चहा पावडर, वेलची, आले आणि पारंपरिक खमंग मसाल्यांचा संगम. घोट घेताच उत्साह!",
    item_bun_name: "मक्खन बन मस्का (Bun Maska)",
    item_bun_desc: "मऊ आणि ताजा बन, त्यावर भरपूर असली अमूल लोणी/मक्खन. चहात बुडवून खाण्याचा अस्सल आनंद!",
    item_coldcoffee_name: "स्पेशल कोल्ड कॉफी (Cold Coffee)",
    item_coldcoffee_desc: "घट्ट, क्रीमी आणि चॉकलेटी फ्लेवरने भरलेली थंडगार कोल्ड कॉफी. कॉलेज तरुणांची पहिली पसंती.",
    item_masaladoodh_name: "मसाला दूध (Masala Doodh)",
    item_masaladoodh_desc: "केसर, काजू, बदाम आणि वेलचीयुक्त सुगंधी उकळते गरम दूध. आरोग्य आणि स्वादाचा मिलाफ.",
    add_to_cart: "ऑर्डरमध्ये जोडा",
    menu_subtitle: "नगर चे सुप्रसिद्ध दरपत्रक",
    menu_title: "डिजिटल मेनू कार्ड (Menu Card)",
    menu_desc: "आमच्या दुकानातील सर्व गरमागरम चहा, नाश्ता आणि अस्सल बन मस्काचे दर. थेट कार्टमध्ये जोडून WhatsApp वर ऑर्डर करा!",
    menu_search_placeholder: "पदार्थ शोधा... (उदा. चहा, बन मस्का, पॅटीस)",
    cat_all: "सर्व मेनू (All)",
    cat_chai: "चहा & हॉट ड्रिंक्स",
    cat_bun: "असली मक्खन बन मस्का",
    cat_bread: "ब्रेड & सँडविच",
    cat_snacks: "खमंग स्नॅक्स & पॅटीस",
    cat_cold: "कोल्ड कॉफी",
    no_item_found: "हा पदार्थ सापडला नाही!",
    no_item_desc: "कृपया इतर नाव शोधून पहा किंवा सर्व मेनू तपासा.",
    show_all_menu: "सर्व मेनू पहा",
    heritage_sub: "आमची परंपरा आणि चव",
    heritage_title: "नगरची चव, पुण्याची शान!\nअस्सल चहाप्रेमी",
    heritage_p1: "२०१८ पासून अहमदनगरच्या सुप्रसिद्ध चहा परंपरेला जपत, अस्सल चहाप्रेमी आज हजारो चहा रसिकांच्या मनावर अधिराज्य गाजवत आहे.",
    heritage_p2: "शाखा नं. १८ – डी.वाय. पाटील कॉलेज चौक, लोहगाव येथे आम्ही घेऊन आलो आहोत अस्सल कडक चहा, ताज्या लोण्याने भरलेला मक्खन बन मस्का, क्रिमरोल आणि झणझणीत पॅटीस. कॉलेज कट्टा असो किंवा ऑफिसचा ब्रेक, आमचा चहा मनाला नवचैतन्य देतो!",
    stat_est: "स्थापना वर्ष",
    stat_branches: "यशस्वी शाखा",
    stat_cups: "रोजचे चहा कप",
    stat_pure: "अस्सल मक्खन",
    reviews_sub: "चहाप्रेमींचे अनुभव",
    reviews_title: "ग्राहकांचे मनोगत & रेटिंग्स ⭐ 4.9",
    reviews_desc: "डी.वाय. पाटील कॉलेजचे विद्यार्थी आणि लोहगावातील स्थानिकांचे अस्सल चहाप्रेमीबद्दल काय मत आहे?",
    franchise_head: "अस्सल चहाप्रेमी फ्रँचायझी सुरू करा!",
    franchise_desc: "कमी गुंतवणुकीत भरघोस नफा आणि महाराष्ट्रातील वेगाने वाढणारा सुप्रसिद्ध चहा ब्रँड. आपल्या शहरात किंवा भागात आजच स्वतःची अस्सल चहाप्रेमी शाखा उघडा!",
    franchise_contact_label: "थेट फ्रँचायझी चौकशी नंबर:",
    franchise_form_title: "फ्रँचायझी फॉर्म भरा",
    franchise_form_sub: "आमची टीम २४ तासांत आपल्याशी संपर्क करेल.",
    label_name: "आपले नाव (Full Name)",
    label_phone: "मोबाईल नंबर (Phone Number)",
    label_city: "गाव / शहर (City / Location)",
    label_budget: "अपेक्षित गुंतवणूक (Budget)",
    btn_submit_franchise: "फ्रँचायझी माहिती पाठवा (WhatsApp)",
    loc_sub: "आम्हाला भेट द्या",
    loc_title: "पत्ता आणि गुगल मॅप लोकेशन (Store Location)",
    loc_desc: "डी.वाय. पाटील कॉलेज चौक, लोहगाव, पुणे. सहज पोहोचण्यासाठी खालील गुगल मॅप आणि दिशा बटण वापरा.",
    full_address: "डी.वाय. पाटील कॉलेज चौक (D.Y. Patil College Chowk), लोहगाव (Lohegaon), पुणे (Pune), महाराष्ट्र - ४११०४७",
    timings_val: "सकाळी ०६:०० ते रात्री ११:३० (दररोज सुरू)",
    btn_maps_direct: "Google Maps वर दिशा मिळवा",
    btn_call_store: "थेट कॉल करा",
    btn_share: "लोकेशन शेअर करा",
    cart_items_selected: "पदार्थ निवडले",
    cart_total_label: "एकूण:",
    cart_clear: "रिकामे करा",
    cart_drawer_title: "आपली चहा & नाश्ता ऑर्डर",
    cart_empty_title: "ऑर्डर कार्ट रिकामी आहे!",
    cart_empty_desc: "मेनू कार्डमधून तुमचे आवडते चहा, बन मस्का आणि स्नॅक्स निवडा.",
    cart_go_menu: "मेनू कार्ड पहा",
    bill_subtotal: "उपएकूण (Subtotal):",
    bill_total: "एकूण बिल (Total):",
    order_note_placeholder: "विशेष सूचना (उदा. पार्सल हवंय, कमी साखर...)",
    self_service_note: "⚡ Pay First & Self Service at Store Counter",
    footer_about: "अस्सल चहाप्रेमी - जिथे चहाची प्रत्येक घोट आठवण बनते! अस्सल चव, अस्सल मक्खन आणि अस्सल मैत्रीचा कट्टा.",
    footer_quick_links: "द्रुत दुवे (Quick Links)",
    footer_menu_highlights: "लोकप्रिय मेनू (Popular)",
    footer_contact_title: "संपर्क & शाखा (Contact)"
  },
  hi: {
    announcement_text: "अस्सल चहाप्रेमी शाखा नं. १८ - डी.वाय. पाटिल चौक, लोहगांव, पुणे | चाय मतलब हम ही!",
    announcement_call: "फ़्रैंचाइज़ी पूछताछ: +91 9156 700 803",
    announcement_timing: "समय: सुबह ६:०० से रात ११:३० तक",
    nagar_famous: "अहमदनगर की मशहूर...",
    bun_maska_tag: "असली मक्खन बन मस्का...",
    nav_home: "मुख्य पृष्ठ",
    nav_menu: "मेन्यू कार्ड 📋",
    nav_specialities: "ख़ासियतें ✨",
    nav_vibes: "चाय अड्डा & कोट्स ☕",
    nav_franchise: "फ़्रैंचाइज़ी 🤝",
    nav_location: "पता & मैप्स 📍",
    branch_badge: "शाखा नं. १८ • डी.वाय. पाटिल चौक, लोहगांव, पुणे",
    hero_slogan_lead: "चाय की बात हो तो",
    hero_slogan_main: "सिर्फ हम ही! ☕",
    hero_description: "अहमदनगर की प्रसिद्ध कड़क चाय और असली मक्खन बन मस्का अब लोहगांव, पुणे में! कॉलेज अड्डा, दोस्तों की महफ़िल और गरमागरम चाय की चुस्की।",
    hero_quote: "खाना न भी हो तो चलेगा, लेकिन चाय तो चाहिए ही!",
    cta_view_menu: "📋 मेन्यू कार्ड देखें (View Menu)",
    cta_directions: "📍 गूगल मैप दिशा (Get Directions)",
    feat_1_title: "असली चाय का स्वाद",
    feat_1_sub: "खास नगर का सीक्रेट मसाला",
    feat_2_title: "असली मक्खन बन मस्का",
    feat_2_sub: "नरम ताज़ा बन में भरपूर मक्खन",
    feat_3_title: "स्टूडेंट अड्डा",
    feat_3_sub: "DY पाटिल कॉलेज के ठीक सामने",
    rating_text: "५०००+ संतुष्ट चाय प्रेमी",
    service_text: "Pay First • Self Service",
    spec_sub: "हमारी विशेषताएँ",
    spec_title: "अस्सल चहाप्रेमी स्पेशल आयटम्स",
    spec_desc: "हर घूंट और निवाले में नगर का पारंपरिक असली स्वाद और ताज़गी।",
    tag_bestseller: "सबसे लोकप्रिय",
    tag_special: "असली मक्खन",
    tag_youth_fav: "युवाओं की पहली पसंद",
    tag_healthy: "पौष्टिक & स्वादिष्ट",
    item_tea_name: "अस्सल चाय (Special Chai)",
    item_tea_desc: "उत्कृष्ट चाय पत्ती, इलायची, अदरक और पारंपरिक मसालों का लाजवाब संगम।",
    item_bun_name: "मक्खन बन मस्का (Bun Maska)",
    item_bun_desc: "मुलायम और ताज़ा बन, उस पर ढेर सारा अमूल मक्खन। चाय में डुबोकर खाने का असली मज़ा!",
    item_coldcoffee_name: "स्पेशल कोल्ड कॉफ़ी (Cold Coffee)",
    item_coldcoffee_desc: "गाढ़ी, क्रीमी और चॉकलेट फ्लेवर से भरपूर ठंडी कोल्ड कॉफ़ी।",
    item_masaladoodh_name: "मसाला दूध (Masala Doodh)",
    item_masaladoodh_desc: "केसर, काजू, बादाम और इलायची युक्त खुशबूदार उबलता गरम दूध।",
    add_to_cart: "ऑर्डर में जोड़ें",
    menu_subtitle: "नगर का सुप्रसिद्ध रेट कार्ड",
    menu_title: "डिजिटल मेन्यू कार्ड (Menu Card)",
    menu_desc: "हमारी दुकान की गरमागरम चाय, नाश्ता और असली बन मस्का के रेट्स। तुरंत कार्ट में जोड़कर WhatsApp पर ऑर्डर करें!",
    menu_search_placeholder: "आयटम खोजें... (उदा. चाय, बन मस्का, पैटीस)",
    cat_all: "सभी मेन्यू (All)",
    cat_chai: "चाय & हॉट ड्रिंक्स",
    cat_bun: "असली मक्खन बन मस्का",
    cat_bread: "ब्रेड & सैंडविच",
    cat_snacks: "स्नैक्स & पैटीस",
    cat_cold: "कोल्ड कॉफ़ी",
    no_item_found: "यह आयटम नहीं मिला!",
    no_item_desc: "कृपया अन्य नाम खोजें या पूरा मेन्यू देखें।",
    show_all_menu: "पूरा मेन्यू देखें",
    heritage_sub: "हमारी परंपरा और स्वाद",
    heritage_title: "नगर का स्वाद, पुणे की शान!\nअस्सल चहाप्रेमी",
    heritage_p1: "२०१८ से अहमदनगर की मशहूर चाय परंपरा को निभाते हुए, अस्सल चहाप्रेमी आज हज़ारों चाय प्रेमियों की पहली पसंद बन चुका है।",
    heritage_p2: "शाखा नं. १८ – डी.वाय. पाटिल कॉलेज चौक, लोहगांव में हम लाए हैं असली कड़क चाय, ताज़े मक्खन से भरपूर बन मस्का, क्रीम रोल और कुरकुरी पैटीस। कॉलेज ब्रेक हो या शाम की गपशप, हमारी चाय में है पूरा सुकून!",
    stat_est: "स्थापना वर्ष",
    stat_branches: "सफल शाखाएं",
    stat_cups: "रोज़ाना चाय कप",
    stat_pure: "असली मक्खन",
    reviews_sub: "ग्राहकों के अनुभव",
    reviews_title: "कस्टमर रिव्यूज़ & रेटिंग्स ⭐ 4.9",
    reviews_desc: "डी.वाय. पाटिल कॉलेज के छात्रों और लोहगांव के निवासियों की सच्ची राय:",
    franchise_head: "अस्सल चहाप्रेमी फ़्रैंचाइज़ी शुरू करें!",
    franchise_desc: "कम लागत में बेहतरीन मुनाफ़ा और महाराष्ट्र का तेजी से बढ़ता हुआ चाय ब्रांड। अपने शहर या इलाके में आज ही अपनी शाखा खोलें!",
    franchise_contact_label: "डायरेक्ट फ़्रैंचाइज़ी संपर्क नंबर:",
    franchise_form_title: "फ़्रैंचाइज़ी फॉर्म भरें",
    franchise_form_sub: "हमारी टीम २४ घंटे के भीतर आपसे संपर्क करेगी।",
    label_name: "आपका नाम (Full Name)",
    label_phone: "मोबाइल नंबर (Phone Number)",
    label_city: "गांव / शहर (City / Location)",
    label_budget: "बजट / निवेश (Budget)",
    btn_submit_franchise: "फ़्रैंचाइज़ी जानकारी भेजें (WhatsApp)",
    loc_sub: "हमसे मिलें",
    loc_title: "पता और गूगल मैप लोकेशन (Store Location)",
    loc_desc: "डी.वाय. पाटिल कॉलेज चौक, लोहगांव, पुणे। आसानी से पहुँचने के लिए नीचे दिए गूगल मैप का उपयोग करें।",
    full_address: "डी.वाय. पाटिल कॉलेज चौक (D.Y. Patil College Chowk), लोहगांव (Lohegaon), पुणे (Pune), महाराष्ट्र - ४११०४७",
    timings_val: "सुबह ०६:०० से रात ११:३० तक (प्रतिदिन खुला)",
    btn_maps_direct: "Google Maps पर दिशा देखें",
    btn_call_store: "सीधा कॉल करें",
    btn_share: "लोकेशन शेयर करें",
    cart_items_selected: "आयटम चुने गए",
    cart_total_label: "कुल:",
    cart_clear: "साफ़ करें",
    cart_drawer_title: "आपकी चाय & नाश्ता ऑर्डर",
    cart_empty_title: "ऑर्डर कार्ट खाली है!",
    cart_empty_desc: "मेन्यू कार्ड से अपनी पसंद की चाय, बन मस्का और स्नैक्स चुनें।",
    cart_go_menu: "मेन्यू कार्ड देखें",
    bill_subtotal: "सबटोटल (Subtotal):",
    bill_total: "कुल बिल (Total):",
    order_note_placeholder: "विशेष नोट (उदा. पार्सल चाहिए, कम शक्कर...)",
    self_service_note: "⚡ Pay First & Self Service at Store Counter",
    footer_about: "अस्सल चहाप्रेमी - जहाँ चाय का हर घूंट यादगार बनता है! असली स्वाद, असली मक्खन और पक्की दोस्ती का अड्डा।",
    footer_quick_links: "त्वरित लिंक (Quick Links)",
    footer_menu_highlights: "लोकप्रिय मेन्यू (Popular)",
    footer_contact_title: "संपर्क & शाखा (Contact)"
  },
  en: {
    announcement_text: "Assal Chahapremi Branch No. 18 - D.Y. Patil Chowk, Lohegaon, Pune | When it comes to Tea, It's Us!",
    announcement_call: "Franchise Inquiry: +91 9156 700 803",
    announcement_timing: "Timing: 6:00 AM to 11:30 PM",
    nagar_famous: "Nagar's Famous...",
    bun_maska_tag: "Asli Makkhan Bun Maska...",
    nav_home: "Home",
    nav_menu: "Menu Card 📋",
    nav_specialities: "Specialities ✨",
    nav_vibes: "Chai Vibes ☕",
    nav_franchise: "Franchise 🤝",
    nav_location: "Location & Map 📍",
    branch_badge: "Branch No. 18 • D.Y. Patil Chowk, Lohegaon, Pune",
    hero_slogan_lead: "When It's About Chai",
    hero_slogan_main: "It's Only Us! ☕",
    hero_description: "Ahmednagar's renowned authentic kadak chai and pure butter bun maska now at Lohegaon, Pune! The ultimate college hangout, deep chats & steaming hot tea.",
    hero_quote: "Meal or no meal, Chai is an absolute must!",
    cta_view_menu: "📋 View Menu Card",
    cta_directions: "📍 Get Directions (Google Maps)",
    feat_1_title: "Authentic Chai Taste",
    feat_1_sub: "Secret blend of Nagar spices",
    feat_2_title: "Pure Makkhan Bun Maska",
    feat_2_sub: "Soft fresh bun with loaded butter",
    feat_3_title: "Student Hangout",
    feat_3_sub: "Right opposite DY Patil College",
    rating_text: "5000+ Happy Chai Lovers",
    service_text: "Pay First • Self Service",
    spec_sub: "Our Highlights",
    spec_title: "Assal Chahapremi Specialities",
    spec_desc: "Every sip and bite brings the traditional, authentic flavor of Ahmednagar.",
    tag_bestseller: "Most Popular",
    tag_special: "Pure Butter",
    tag_youth_fav: "Student Favorite",
    tag_healthy: "Nutritious & Tasty",
    item_tea_name: "Assal Special Tea",
    item_tea_desc: "High-grade tea leaves, cardamom, fresh ginger and signature secret spices. Instant energy!",
    item_bun_name: "Makkhan Bun Maska",
    item_bun_desc: "Soft oven-fresh bun slathered with pure Amul butter. Dip in hot tea and enjoy bliss!",
    item_coldcoffee_name: "Thick Cold Coffee",
    item_coldcoffee_desc: "Rich, creamy, blended cold coffee with chocolate drizzle. Top choice for youth.",
    item_masaladoodh_name: "Rich Masala Milk",
    item_masaladoodh_desc: "Slow-simmered aromatic milk loaded with saffron, almonds, pistachios and cardamom.",
    add_to_cart: "Add to Order",
    menu_subtitle: "Official Price Card",
    menu_title: "Digital Menu Card",
    menu_desc: "Browse our hot teas, bakery snacks and authentic bun maska. Add to order & send directly on WhatsApp!",
    menu_search_placeholder: "Search item... (e.g. Chai, Bun Maska, Patties)",
    cat_all: "All Menu",
    cat_chai: "Tea & Hot Drinks",
    cat_bun: "Bun Maska Special",
    cat_bread: "Bread & Sandwich",
    cat_snacks: "Snacks & Patties",
    cat_cold: "Cold Coffee",
    no_item_found: "No matching item found!",
    no_item_desc: "Please search with a different keyword or view the full menu.",
    show_all_menu: "View All Menu",
    heritage_sub: "Our Heritage & Taste",
    heritage_title: "Nagar's Taste, Pune's Pride!\nAssal Chahapremi",
    heritage_p1: "Serving authentic tea traditions since 2018, Assal Chahapremi has won the hearts of thousands of tea connoisseurs across Maharashtra.",
    heritage_p2: "At Branch No. 18 (D.Y. Patil College Chowk, Lohegaon), we serve pure kadak chai, fresh butter bun maska, crispy cream rolls, and oven-baked spicy patties. Whether a college lecture break or evening chill, our chai brings pure joy!",
    stat_est: "Est. Year",
    stat_branches: "Active Branches",
    stat_cups: "Daily Cups Served",
    stat_pure: "Pure Butter",
    reviews_sub: "Customer Testimonials",
    reviews_title: "Ratings & Reviews ⭐ 4.9",
    reviews_desc: "What D.Y. Patil college students and Lohegaon residents say about us:",
    franchise_head: "Own an Assal Chahapremi Franchise!",
    franchise_desc: "High profit margins with low initial investment in Maharashtra's fastest-growing tea brand. Start your own branch in your city today!",
    franchise_contact_label: "Direct Franchise Helpline:",
    franchise_form_title: "Franchise Inquiry Form",
    franchise_form_sub: "Our business team will contact you within 24 hours.",
    label_name: "Full Name",
    label_phone: "Phone Number",
    label_city: "City / Preferred Location",
    label_budget: "Estimated Budget",
    btn_submit_franchise: "Send Inquiry via WhatsApp",
    loc_sub: "Visit Our Shop",
    loc_title: "Store Location & Google Maps",
    loc_desc: "D.Y. Patil College Chowk, Lohegaon, Pune. Use the embedded map and navigation buttons below.",
    full_address: "D.Y. Patil College Chowk, Lohegaon, Pune, Maharashtra - 411047",
    timings_val: "6:00 AM to 11:30 PM (Open Daily)",
    btn_maps_direct: "Get Directions on Google Maps",
    btn_call_store: "Call Store Directly",
    btn_share: "Share Location",
    cart_items_selected: "Items Selected",
    cart_total_label: "Total:",
    cart_clear: "Clear All",
    cart_drawer_title: "Your Chai & Snacks Order",
    cart_empty_title: "Your Order Cart is Empty!",
    cart_empty_desc: "Select your favorite chai, bun maska, and snacks from the menu card.",
    cart_go_menu: "Browse Menu",
    bill_subtotal: "Subtotal:",
    bill_total: "Total Bill:",
    order_note_placeholder: "Special instructions (e.g., takeaway/parcel, less sugar...)",
    self_service_note: "⚡ Pay First & Self Service at Store Counter",
    footer_about: "Assal Chahapremi - Where every sip becomes a memory! Authentic taste, pure butter, and the beloved friendship hangout.",
    footer_quick_links: "Quick Links",
    footer_menu_highlights: "Popular Menu",
    footer_contact_title: "Contact & Branch"
  }
};

// ==========================================================================
// 3. APPLICATION STATE
// ==========================================================================
let currentLang = "mr";
let activeCategory = "all";
let searchKeyword = "";
let cart = {}; // key: variantId or itemId -> { id, name, variantLabel, price, qty, icon, image }

// Phone & WhatsApp Target Number
const STORE_PHONE = "919156700803";

// ==========================================================================
// 4. DOM INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initLanguage();
  renderMenu();
  setupEventListeners();
  setupPhotoModalListeners();
  updateCartUI();
});

// ==========================================================================
// 5. THEME SWITCHER
// ==========================================================================
function initTheme() {
  const savedTheme = localStorage.getItem("chaha_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const toggleBtn = document.getElementById("themeToggleBtn");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("chaha_theme", next);
      showToast(next === "dark" ? "🌙 डार्क थीम सुरू झाली" : "☀️ लाईट थीम सुरू झाली");
    });
  }
}

// ==========================================================================
// 6. LANGUAGE SWITCHER
// ==========================================================================
function initLanguage() {
  const savedLang = localStorage.getItem("chaha_lang") || "mr";
  setLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const lang = e.target.getAttribute("data-lang");
      setLanguage(lang);
    });
  });
}

function setLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem("chaha_lang", lang);
  document.documentElement.lang = lang;

  // Update button active state
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  // Update i18n text nodes
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (I18N[lang][key]) {
      el.placeholder = I18N[lang][key];
    }
  });

  // Re-render dynamic menu with localized names
  renderMenu();
  renderCartDrawer();
}

// ==========================================================================
// 7. MENU RENDERING & FILTERING
// ==========================================================================
function renderMenu() {
  const menuGrid = document.getElementById("menuGrid");
  const noResultsBox = document.getElementById("noResultsBox");
  if (!menuGrid) return;

  const filtered = MENU_DATA.filter(item => {
    const matchesCategory = (activeCategory === "all" || item.category === activeCategory);
    
    const nameMatch = (
      (item.name_mr && item.name_mr.toLowerCase().includes(searchKeyword.toLowerCase())) ||
      (item.name_hi && item.name_hi.toLowerCase().includes(searchKeyword.toLowerCase())) ||
      (item.name_en && item.name_en.toLowerCase().includes(searchKeyword.toLowerCase())) ||
      (item.desc_mr && item.desc_mr.toLowerCase().includes(searchKeyword.toLowerCase()))
    );

    return matchesCategory && (searchKeyword === "" || nameMatch);
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = "";
    noResultsBox.style.display = "block";
    return;
  }

  noResultsBox.style.display = "none";
  menuGrid.innerHTML = filtered.map(item => createMenuItemHTML(item)).join("");

  // Attach dynamic event listeners to menu item controls
  attachMenuButtonListeners();
}

function createMenuItemHTML(item) {
  const name = item[`name_${currentLang}`] || item.name_mr;
  const desc = item[`desc_${currentLang}`] || item.desc_mr;
  const safeName = name.replace(/'/g, "\\'");
  
  let priceAndActionHTML = "";

  if (item.isDualPrice && item.variants) {
    // Dual pricing (e.g. Half / Full)
    priceAndActionHTML = `
      <div class="variants-row" style="display:flex; flex-direction:column; gap:0.5rem; width:100%;">
        ${item.variants.map(v => {
          const vLabel = v[`label_${currentLang}`] || v.label_mr;
          const currentQty = cart[v.id] ? cart[v.id].qty : 0;
          return `
            <div style="display:flex; align-items:center; justify-content:space-between; width:100%; padding:0.2rem 0;">
              <span style="font-size:0.85rem; font-weight:600;">${vLabel} - <strong style="color:var(--accent-gold);">₹${v.price}</strong></span>
              ${currentQty > 0 ? `
                <div class="menu-qty-ctrl">
                  <button class="qty-btn dec-btn" data-cart-id="${v.id}">-</button>
                  <span class="qty-count">${currentQty}</span>
                  <button class="qty-btn inc-btn" data-cart-id="${v.id}">+</button>
                </div>
              ` : `
                <button class="btn btn-sm btn-outline-primary add-item-btn" 
                  data-item-id="${item.id}" 
                  data-variant-id="${v.id}" 
                  data-variant-name="${name} (${vLabel})" 
                  data-price="${v.price}"
                  data-icon="${item.icon}"
                  data-image="${item.image}">
                  + ${I18N[currentLang].add_to_cart || "जोडा"}
                </button>
              `}
            </div>
          `;
        }).join("")}
      </div>
    `;
  } else {
    // Single pricing
    const currentQty = cart[item.id] ? cart[item.id].qty : 0;
    priceAndActionHTML = `
      <div class="price-options-wrap">
        <span class="price-display-main">₹${item.price}</span>
      </div>
      <div>
        ${currentQty > 0 ? `
          <div class="menu-qty-ctrl">
            <button class="qty-btn dec-btn" data-cart-id="${item.id}">-</button>
            <span class="qty-count">${currentQty}</span>
            <button class="qty-btn inc-btn" data-cart-id="${item.id}">+</button>
          </div>
        ` : `
          <button class="btn btn-sm btn-outline-primary add-item-btn" 
            data-item-id="${item.id}" 
            data-variant-id="${item.id}" 
            data-variant-name="${name}" 
            data-price="${item.price}"
            data-icon="${item.icon}"
            data-image="${item.image}">
            + ${I18N[currentLang].add_to_cart || "जोडा"}
          </button>
        `}
      </div>
    `;
  }

  return `
    <div class="menu-item-card" data-category="${item.category}">
      ${item.bestseller ? `<span class="spec-tag menu-bestseller-tag">⭐ ${I18N[currentLang].tag_bestseller || "सुप्रसिद्ध"}</span>` : ""}
      
      <div class="menu-item-media" onclick="openPhotoModal('${item.image}', '${safeName}')">
        <img src="${item.image}" alt="${name}" class="menu-item-photo" loading="lazy" onerror="handleImgError(this)">
        <span class="veg-badge item-veg-overlay"><span class="veg-dot"></span> 100% Pure Veg</span>
        <div class="photo-expand-hint">🔍 टॅप करून फोटो पहा</div>
      </div>

      <div class="menu-item-body">
        <div class="menu-item-header">
          <h3 class="menu-item-name">${name}</h3>
        </div>
        <p class="menu-item-desc">${desc}</p>
        
        <div class="menu-item-bottom">
          ${priceAndActionHTML}
        </div>
      </div>
    </div>
  `;
}

function attachMenuButtonListeners() {
  // Add item buttons
  document.querySelectorAll(".add-item-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const b = e.currentTarget;
      const id = b.getAttribute("data-variant-id");
      const name = b.getAttribute("data-variant-name");
      const price = parseInt(b.getAttribute("data-price"), 10);
      const icon = b.getAttribute("data-icon") || "☕";
      const image = b.getAttribute("data-image") || "";

      addToCart(id, name, price, icon, image);
    });
  });

  // Quantity increase
  document.querySelectorAll(".inc-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-cart-id");
      incrementCart(id);
    });
  });

  // Quantity decrease
  document.querySelectorAll(".dec-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-cart-id");
      decrementCart(id);
    });
  });
}

// Direct add buttons in specialities section
function setupSpecialityDirectButtons() {
  document.querySelectorAll(".add-direct-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const targetId = e.currentTarget.getAttribute("data-id");
      
      if (targetId === "chaha-half") {
        addToCart("chaha-half", "अस्सल चहा (Half)", 15, "🫖", "assets/menu/chaha.jpg");
      } else if (targetId === "bun-maska") {
        addToCart("bun-maska", "मक्खन बन मस्का", 40, "🧈", "assets/menu/bun_maska.jpg");
      } else if (targetId === "cold-coffee") {
        addToCart("cold-coffee", "स्पेशल कोल्ड कॉफी", 50, "🥤", "assets/menu/cold_coffee.jpg");
      } else if (targetId === "masala-doodh-half") {
        addToCart("masala-doodh-half", "मसाला दूध (Half)", 20, "🥛", "assets/menu/masala_doodh.jpg");
      }
    });
  });
}

// ==========================================================================
// 8. CART & ORDER LOGIC
// ==========================================================================
function addToCart(id, name, price, icon, image) {
  if (cart[id]) {
    cart[id].qty += 1;
  } else {
    cart[id] = { id, name, price, qty: 1, icon, image };
  }
  showToast(`✅ "${name}" ऑर्डरमध्ये जोडले!`);
  updateCartUI();
  renderMenu();
}

function incrementCart(id) {
  if (cart[id]) {
    cart[id].qty += 1;
    updateCartUI();
    renderMenu();
    renderCartDrawer();
  }
}

function decrementCart(id) {
  if (cart[id]) {
    cart[id].qty -= 1;
    if (cart[id].qty <= 0) {
      delete cart[id];
    }
    updateCartUI();
    renderMenu();
    renderCartDrawer();
  }
}

function clearCart() {
  cart = {};
  updateCartUI();
  renderMenu();
  renderCartDrawer();
  showToast("🗑️ ऑर्डर कार्ट रिकामी केली.");
}

function getCartMetrics() {
  let count = 0;
  let total = 0;
  for (let key in cart) {
    count += cart[key].qty;
    total += cart[key].qty * cart[key].price;
  }
  return { count, total };
}

function updateCartUI() {
  const { count, total } = getCartMetrics();

  // Header badge
  const cartBadge = document.getElementById("cartBadge");
  if (cartBadge) cartBadge.textContent = count;

  // Sticky bottom bar
  const stickyBar = document.getElementById("stickyCartBar");
  const cartItemCount = document.getElementById("cartItemCount");
  const cartTotalPrice = document.getElementById("cartTotalPrice");

  if (stickyBar && cartItemCount && cartTotalPrice) {
    cartItemCount.textContent = count;
    cartTotalPrice.textContent = total;

    if (count > 0) {
      stickyBar.classList.add("visible");
    } else {
      stickyBar.classList.remove("visible");
    }
  }

  // Cart Drawer subtotals
  const billSubtotal = document.getElementById("billSubtotal");
  const billTotal = document.getElementById("billTotal");
  if (billSubtotal) billSubtotal.textContent = total;
  if (billTotal) billTotal.textContent = total;
}

function renderCartDrawer() {
  const list = document.getElementById("cartItemsList");
  const emptyState = document.getElementById("cartEmptyState");
  const footer = document.getElementById("cartDrawerFooter");
  if (!list || !emptyState || !footer) return;

  const { count, total } = getCartMetrics();

  if (count === 0) {
    list.innerHTML = "";
    emptyState.style.display = "block";
    footer.style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  footer.style.display = "block";

  list.innerHTML = Object.values(cart).map(item => `
    <div class="cart-item-row">
      <div class="cart-item-left">
        <span class="cart-item-name">${item.icon} ${item.name}</span>
        <span class="cart-item-unit-price">₹${item.price} प्रति नग</span>
      </div>
      <div class="cart-item-ctrl">
        <div class="menu-qty-ctrl">
          <button class="qty-btn" onclick="decrementCart('${item.id}')">-</button>
          <span class="qty-count">${item.qty}</span>
          <button class="qty-btn" onclick="incrementCart('${item.id}')">+</button>
        </div>
        <span class="cart-item-total">₹${item.qty * item.price}</span>
      </div>
    </div>
  `).join("");
}

// ==========================================================================
// 9. PHOTO LIGHTBOX MODAL
// ==========================================================================
function openPhotoModal(imgSrc, title) {
  const modal = document.getElementById("photoModalOverlay");
  const img = document.getElementById("photoModalImg");
  const caption = document.getElementById("photoModalTitle");
  if (!modal || !img || !caption) return;

  img.onerror = function() { handleImgError(this); };
  img.src = imgSrc;
  caption.textContent = title;
  modal.classList.add("active");
}

// Global Image Error Handler for Vercel / GitHub Path Case & Extension Fallback
function handleImgError(img) {
  if (img.dataset.fallbackTried) return;
  img.dataset.fallbackTried = "true";

  const rawSrc = img.getAttribute("src") || img.src;
  
  if (rawSrc.endsWith(".jpg")) {
    img.src = rawSrc.replace(/\.jpg$/, ".png");
  } else if (rawSrc.endsWith(".png")) {
    img.src = rawSrc.replace(/\.png$/, ".jpg");
  } else if (rawSrc.endsWith(".jpeg")) {
    img.src = rawSrc.replace(/\.jpeg$/, ".png");
  } else if (rawSrc.endsWith(".JPG")) {
    img.src = rawSrc.replace(/\.JPG$/, ".png");
  } else if (rawSrc.endsWith(".PNG")) {
    img.src = rawSrc.replace(/\.PNG$/, ".jpg");
  }
}

function setupPhotoModalListeners() {
  const modal = document.getElementById("photoModalOverlay");
  const closeBtn = document.getElementById("photoModalCloseBtn");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  }
}

// ==========================================================================
// 10. WHATSAPP ORDER GENERATION
// ==========================================================================
function sendOrderToWhatsApp() {
  const { count, total } = getCartMetrics();
  if (count === 0) {
    showToast("⚠️ कृपया आधी मेनू कार्डमधून पदार्थ निवडा!");
    return;
  }

  const specialNote = document.getElementById("orderSpecialNote") ? document.getElementById("orderSpecialNote").value.trim() : "";

  let msg = `*नमस्कार अस्सल चहाप्रेमी! (Assal Chahapremi - शाखा नं. १८, DY पाटील चौक, लोहगाव)* ☕\n\n`;
  msg += `मला खालील पदार्थांची ऑर्डर द्यायची आहे:\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;

  Object.values(cart).forEach((item, index) => {
    msg += `${index + 1}. ${item.name} x ${item.qty} = ₹${item.qty * item.price}\n`;
  });

  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `*एकूण रक्कम (Total Bill): ₹${total}*\n`;
  
  if (specialNote) {
    msg += `*विशेष सूचना (Note):* ${specialNote}\n`;
  }
  msg += `\n📍 *पिकअप/टेकअवे शाखा:* डी.वाय. पाटील कॉलेज चौक, लोहगाव, पुणे`;

  const encoded = encodeURIComponent(msg);
  const waURL = `https://wa.me/${STORE_PHONE}?text=${encoded}`;

  window.open(waURL, "_blank");
}

// ==========================================================================
// 11. EVENT LISTENERS & NAVIGATION
// ==========================================================================
function setupEventListeners() {
  // Category filter tabs
  document.querySelectorAll(".cat-pill").forEach(pill => {
    pill.addEventListener("click", (e) => {
      document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
      const btn = e.currentTarget;
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-category");
      renderMenu();
    });
  });

  // Search input
  const searchInput = document.getElementById("menuSearchInput");
  const clearBtn = document.getElementById("searchClearBtn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchKeyword = e.target.value.trim();
      if (clearBtn) clearBtn.style.display = searchKeyword ? "block" : "none";
      renderMenu();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchKeyword = "";
      clearBtn.style.display = "none";
      renderMenu();
    });
  }

  const resetSearchBtn = document.getElementById("resetSearchBtn");
  if (resetSearchBtn) {
    resetSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchKeyword = "";
      if (clearBtn) clearBtn.style.display = "none";
      activeCategory = "all";
      document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
      document.querySelector('.cat-pill[data-category="all"]').classList.add("active");
      renderMenu();
    });
  }

  // Cart Drawer open/close
  const cartTriggerBtn = document.getElementById("cartTriggerBtn");
  const drawerOverlay = document.getElementById("cartDrawerOverlay");
  const drawerCloseBtn = document.getElementById("cartDrawerCloseBtn");
  const closeAndGoMenuBtn = document.getElementById("closeAndGoMenuBtn");

  if (cartTriggerBtn && drawerOverlay) {
    cartTriggerBtn.addEventListener("click", () => {
      renderCartDrawer();
      drawerOverlay.classList.add("active");
    });
  }

  if (drawerCloseBtn && drawerOverlay) {
    drawerCloseBtn.addEventListener("click", () => {
      drawerOverlay.classList.remove("active");
    });
  }

  if (closeAndGoMenuBtn && drawerOverlay) {
    closeAndGoMenuBtn.addEventListener("click", () => {
      drawerOverlay.classList.remove("active");
    });
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener("click", (e) => {
      if (e.target === drawerOverlay) {
        drawerOverlay.classList.remove("active");
      }
    });
  }

  // Cart action buttons
  const cartClearBtn = document.getElementById("cartClearBtn");
  if (cartClearBtn) {
    cartClearBtn.addEventListener("click", clearCart);
  }

  const cartWhatsAppOrderBtn = document.getElementById("cartWhatsAppOrderBtn");
  if (cartWhatsAppOrderBtn) {
    cartWhatsAppOrderBtn.addEventListener("click", sendOrderToWhatsApp);
  }

  const drawerWhatsAppBtn = document.getElementById("drawerWhatsAppBtn");
  if (drawerWhatsAppBtn) {
    drawerWhatsAppBtn.addEventListener("click", sendOrderToWhatsApp);
  }

  // Franchise Form Submit
  const franchiseForm = document.getElementById("franchiseForm");
  if (franchiseForm) {
    franchiseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fName").value.trim();
      const phone = document.getElementById("fPhone").value.trim();
      const city = document.getElementById("fCity").value.trim();
      const budget = document.getElementById("fInvestment").value;

      let waMsg = `*अस्सल चहाप्रेमी फ्रँचायझी चौकशी (Franchise Inquiry)* 🤝\n\n`;
      waMsg += `*नाव:* ${name}\n`;
      waMsg += `*मोबाईल:* ${phone}\n`;
      waMsg += `*शहर/गाव:* ${city}\n`;
      waMsg += `*अपेक्षित बजेट:* ${budget}\n\n`;
      waMsg += `मला अस्सल चहाप्रेमी फ्रँचायझी संदर्भात माहिती हवी आहे.`;

      const waURL = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(waMsg)}`;
      window.open(waURL, "_blank");
      showToast("🚀 फ्रँचायझी माहिती WhatsApp वर पाठवली जात आहे!");
      franchiseForm.reset();
    });
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mainNav = document.getElementById("mainNav");
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener("click", () => {
      mainNav.classList.toggle("open");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
      });
    });
  }

  // Share Location button
  const shareBtn = document.getElementById("shareLocationBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const shareData = {
        title: "अस्सल चहाप्रेमी - डी.वाय. पाटील चौक, लोहगाव, पुणे",
        text: "अहमदनगरची सुप्रसिद्ध अस्सल चहा आणि मक्खन बन मस्का आता लोहगाव, पुणे येथे! नक्की भेट द्या.",
        url: window.location.href
      };

      if (navigator.share) {
        navigator.share(shareData).catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href);
        showToast("🔗 लिंक कॉपी झाली! मित्रांना शेअर करा.");
      }
    });
  }

  setupSpecialityDirectButtons();
}

// ==========================================================================
// 12. TOAST NOTIFICATION HELPER
// ==========================================================================
function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentElement) {
      toast.parentElement.removeChild(toast);
    }
  }, 3000);
}
