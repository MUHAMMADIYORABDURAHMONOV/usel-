/* ==========================================================================
   USEL — Asosiy JavaScript va jQuery mantiqi (script.js)
   20 ta kategoriya, 84 ta alohida mahsulot (har biriga mos rasm va qo'shimcha
   rasmlar), 3 til (UZ/EN/RU), Tun/Kun rejimi, Qidiruv/Filtr/Saralash,
   Savatcha, Sevimlilar, Buyurtma berish, Ro'yxatdan o'tish, Login, Profil,
   Mijozlar fikri, Blog va Aloqa formalari (localStorage demo)
   ========================================================================== */

   (function ($) {
    'use strict';
  
    const STORAGE_KEYS = {
      LANG: 'usel_lang_v1',
      THEME: 'usel_theme_v1',
      CART: 'usel_cart_v1',
      FAVORITES: 'usel_favorites_v1',
      ORDERS: 'usel_orders_v1',
      USERS: 'usel_demo_users_v1',
      SESSION: 'usel_demo_session_v1',
      MESSAGES: 'usel_demo_messages_v1'
    };
  
    /* ------------------------------------------------------------------------
       1. 20 TA MAHSULOT KATEGORIYASI
       ------------------------------------------------------------------------ */
    const CATEGORIES_LIST = [
      'Telefonlar',
      'Noutbuklar',
      'Kompyuterlar',
      'Planshetlar',
      'Televizorlar',
      'Quloqchinlar',
      'Smart soatlar',
      'Kiyimlar',
      'Oyoq kiyimlar',
      'Sumkalar',
      'Aksessuarlar',
      'Maishiy texnika',
      'Oshxona jihozlari',
      'Mebel',
      'Sport mahsulotlari',
      'Parfyumeriya',
      'Kosmetika',
      'Bolalar mahsulotlari',
      'Avtomobil aksessuarlari',
      "O'yin qurilmalari"
    ];
  
    /* ------------------------------------------------------------------------
       2. KATEGORIYALAR BO'YICHA SIFATLI RASM TO'PLAMLARI
       (Har bir mahsulotga o'ziga mos rasm va qo'shimcha rakurs rasmlari)
       ------------------------------------------------------------------------ */
    const CATEGORY_IMAGES = {
      Telefonlar: [
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1567581935884-334972355ca6?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=900&q=80'
      ],
      Noutbuklar: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80'
      ],
      Kompyuterlar: [
        'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80'
      ],
      Planshetlar: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1632882765546-1ee75f53becb?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=900&q=80'
      ],
      Televizorlar: [
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1509281373149-e957c6292163?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1571415060716-baff5f717c37?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=900&q=80'
      ],
      Quloqchinlar: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
      ],
      'Smart soatlar': [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80'
      ],
      Kiyimlar: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
      ],
      'Oyoq kiyimlar': [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80'
      ],
      Sumkalar: [
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80'
      ],
      Aksessuarlar: [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1509941986617-5a3636569ff7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?auto=format&fit=crop&w=900&q=80'
      ],
      'Maishiy texnika': [
        'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1626806782281-5439361139e8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80'
      ],
      'Oshxona jihozlari': [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1584990347449-a624aa8e1646?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=900&q=80'
      ],
      Mebel: [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80'
      ],
      'Sport mahsulotlari': [
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=900&q=80'
      ],
      Parfyumeriya: [
        'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1588405740880-d292c475fce1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1563170351-be82bc888aa4?auto=format&fit=crop&w=900&q=80'
      ],
      Kosmetika: [
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80'
      ],
      'Bolalar mahsulotlari': [
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=80'
      ],
      'Avtomobil aksessuarlari': [
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=80'
      ],
      "O'yin qurilmalari": [
        'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=80'
      ]
    };
  
    /* ------------------------------------------------------------------------
       3. 84 TA ALOHIDA MAHSULOT (BIRORTASI TAKRORLANMAYDI)
       ------------------------------------------------------------------------ */
    const RAW_PRODUCTS = [
      /* Telefonlar (9) */
      { id: 'p01', name: 'iPhone 17 Pro Max', category: 'Telefonlar', price: 1499, oldPrice: 1649, rating: 4.9, isNew: true, spec: 'A19 Pro • 256 GB • Titanium' },
      { id: 'p02', name: 'iPhone 17 Pro', category: 'Telefonlar', price: 1299, oldPrice: null, rating: 4.9, isNew: true, spec: 'A19 Pro • 128 GB • ProMotion' },
      { id: 'p03', name: 'iPhone 16 Pro Max', category: 'Telefonlar', price: 1199, oldPrice: 1349, rating: 4.8, isNew: false, spec: 'A18 Pro • 256 GB • 48MP Camera' },
      { id: 'p04', name: 'Samsung Galaxy S26 Ultra', category: 'Telefonlar', price: 1399, oldPrice: 1499, rating: 4.9, isNew: true, spec: 'Snapdragon • S-Pen • 200MP' },
      { id: 'p05', name: 'Samsung Galaxy S25 Ultra', category: 'Telefonlar', price: 1129, oldPrice: 1249, rating: 4.8, isNew: false, spec: 'AMOLED 120Hz • 512 GB • 5000 mAh' },
      { id: 'p06', name: 'Samsung Galaxy A56', category: 'Telefonlar', price: 449, oldPrice: 499, rating: 4.7, isNew: true, spec: 'Super AMOLED • 50MP OIS • 5G' },
      { id: 'p07', name: 'Redmi Note 14 Pro', category: 'Telefonlar', price: 329, oldPrice: 369, rating: 4.6, isNew: true, spec: '120Hz Display • 256 GB • Fast Charge' },
      { id: 'p08', name: 'Xiaomi 15', category: 'Telefonlar', price: 799, oldPrice: null, rating: 4.8, isNew: true, spec: 'Leica Optics • 12 GB RAM • 256 GB' },
      { id: 'p09', name: 'Google Pixel 10', category: 'Telefonlar', price: 899, oldPrice: 979, rating: 4.8, isNew: true, spec: 'Tensor AI • Clean Android • OLED' },
  
      /* Noutbuklar (8) */
      { id: 'p10', name: 'MacBook Pro', category: 'Noutbuklar', price: 2199, oldPrice: 2399, rating: 5.0, isNew: true, spec: '16-inch • 18 GB RAM • 512 GB SSD' },
      { id: 'p11', name: 'MacBook Air', category: 'Noutbuklar', price: 1149, oldPrice: 1249, rating: 4.9, isNew: true, spec: '13.6-inch • Silent Fanless • 18h Battery' },
      { id: 'p12', name: 'ASUS ROG', category: 'Noutbuklar', price: 1749, oldPrice: 1949, rating: 4.8, isNew: false, spec: '165Hz QHD • RTX GPU • 1 TB SSD' },
      { id: 'p13', name: 'ASUS VivoBook', category: 'Noutbuklar', price: 679, oldPrice: null, rating: 4.6, isNew: true, spec: 'Full HD IPS • 16 GB RAM • 512 GB' },
      { id: 'p14', name: 'Lenovo ThinkPad', category: 'Noutbuklar', price: 1299, oldPrice: 1429, rating: 4.8, isNew: false, spec: 'Business Series • Backlit KB • 1 TB' },
      { id: 'p15', name: 'HP Pavilion', category: 'Noutbuklar', price: 749, oldPrice: 829, rating: 4.6, isNew: false, spec: '15.6-inch • 16 GB RAM • 512 GB SSD' },
      { id: 'p16', name: 'Acer Nitro', category: 'Noutbuklar', price: 1099, oldPrice: 1219, rating: 4.7, isNew: true, spec: '144Hz Display • Dual Cooling • 512 GB' },
      { id: 'p17', name: 'Dell XPS', category: 'Noutbuklar', price: 1649, oldPrice: null, rating: 4.9, isNew: true, spec: 'InfinityEdge • CNC Aluminum • 1 TB' },
  
      /* Kompyuterlar (4) */
      { id: 'p18', name: 'iMac 24 Desktop', category: 'Kompyuterlar', price: 1499, oldPrice: 1599, rating: 4.9, isNew: true, spec: '4.5K Retina • 16 GB RAM • 512 GB' },
      { id: 'p19', name: 'Titan Gaming Tower PC', category: 'Kompyuterlar', price: 1899, oldPrice: 2099, rating: 4.8, isNew: false, spec: '32 GB DDR5 • 1 TB NVMe • Liquid Cool' },
      { id: 'p20', name: 'ProStudio Workstation', category: 'Kompyuterlar', price: 2299, oldPrice: null, rating: 4.9, isNew: true, spec: '64 GB RAM • 2 TB SSD • Multi-Display' },
      { id: 'p21', name: 'UltraSharp 27 Monitor', category: 'Kompyuterlar', price: 469, oldPrice: 529, rating: 4.7, isNew: false, spec: '27-inch IPS • USB-C Hub • Ergonomic' },
  
      /* Planshetlar (4) */
      { id: 'p22', name: 'iPad Pro 13', category: 'Planshetlar', price: 1299, oldPrice: 1399, rating: 4.9, isNew: true, spec: 'Ultra Retina XDR • Pencil Support' },
      { id: 'p23', name: 'iPad Air', category: 'Planshetlar', price: 699, oldPrice: null, rating: 4.8, isNew: true, spec: '11-inch Liquid Retina • Wi-Fi 6E' },
      { id: 'p24', name: 'Galaxy Tab S10 Ultra', category: 'Planshetlar', price: 1099, oldPrice: 1199, rating: 4.8, isNew: false, spec: '14.6-inch AMOLED • S-Pen Included' },
      { id: 'p25', name: 'Xiaomi Pad 7', category: 'Planshetlar', price: 429, oldPrice: 479, rating: 4.6, isNew: true, spec: '144Hz Display • Quad Speakers • 256 GB' },
  
      /* Televizorlar (4) */
      { id: 'p26', name: 'Samsung Smart TV', category: 'Televizorlar', price: 899, oldPrice: 999, rating: 4.8, isNew: true, spec: '55-inch 4K UHD • Tizen OS • HDR10+' },
      { id: 'p27', name: 'LG OLED TV', category: 'Televizorlar', price: 1549, oldPrice: 1749, rating: 4.9, isNew: true, spec: '65-inch Self-Lit OLED • Dolby Vision' },
      { id: 'p28', name: 'Sony Bravia', category: 'Televizorlar', price: 1349, oldPrice: null, rating: 4.8, isNew: false, spec: '55-inch XR Processor • Acoustic Audio' },
      { id: 'p29', name: 'Xiaomi TV', category: 'Televizorlar', price: 529, oldPrice: 599, rating: 4.6, isNew: false, spec: '50-inch 4K Smart • Chromecast Built-in' },
  
      /* Quloqchinlar (5) */
      { id: 'p30', name: 'AirPods Pro', category: 'Quloqchinlar', price: 249, oldPrice: 279, rating: 4.9, isNew: true, spec: 'Active Noise Cancellation • MagSafe' },
      { id: 'p31', name: 'AirPods 4', category: 'Quloqchinlar', price: 179, oldPrice: null, rating: 4.8, isNew: true, spec: 'Spatial Audio • USB-C Case • 30h' },
      { id: 'p32', name: 'Samsung Galaxy Buds', category: 'Quloqchinlar', price: 169, oldPrice: 199, rating: 4.7, isNew: false, spec: '360 Audio • IP57 Water Resistant' },
      { id: 'p33', name: 'Sony WH-1000XM', category: 'Quloqchinlar', price: 349, oldPrice: 399, rating: 4.9, isNew: false, spec: 'Over-Ear ANC • LDAC • 30h Battery' },
      { id: 'p34', name: 'JBL Tune', category: 'Quloqchinlar', price: 89, oldPrice: 109, rating: 4.6, isNew: false, spec: 'Pure Bass Sound • Lightweight • BT' },
  
      /* Smart soatlar (4) */
      { id: 'p35', name: 'Apple Watch', category: 'Smart soatlar', price: 429, oldPrice: 469, rating: 4.9, isNew: true, spec: 'Always-On Retina • Health Sensors' },
      { id: 'p36', name: 'Samsung Galaxy Watch', category: 'Smart soatlar', price: 329, oldPrice: 369, rating: 4.8, isNew: true, spec: 'Sapphire Crystal • Sleep & Fitness' },
      { id: 'p37', name: 'Xiaomi Smart Band', category: 'Smart soatlar', price: 54, oldPrice: 64, rating: 4.7, isNew: false, spec: 'AMOLED Band • 14-Day Battery • 5ATM' },
      { id: 'p38', name: 'Huawei Watch', category: 'Smart soatlar', price: 259, oldPrice: null, rating: 4.7, isNew: false, spec: 'Titanium Bezel • GPS • Dual-Band' },
  
      /* Kiyimlar (4) */
      { id: 'p39', name: 'Nike Hoodie', category: 'Kiyimlar', price: 79, oldPrice: 95, rating: 4.8, isNew: true, spec: 'Soft Fleece Cotton • Unisex Fit' },
      { id: 'p40', name: 'Adidas T-shirt', category: 'Kiyimlar', price: 39, oldPrice: 49, rating: 4.7, isNew: false, spec: 'Breathable Jersey • Classic Cut' },
      { id: 'p41', name: 'Erkaklar kurtkasi', category: 'Kiyimlar', price: 129, oldPrice: 159, rating: 4.8, isNew: true, spec: 'Windproof Shell • Warm Lining' },
      { id: 'p42', name: 'Ayollar ko‘ylagi', category: 'Kiyimlar', price: 89, oldPrice: null, rating: 4.8, isNew: true, spec: 'Elegant Cut • Soft Fabric • All-Season' },
  
      /* Oyoq kiyimlar (4) */
      { id: 'p43', name: 'Nike Air Max', category: 'Oyoq kiyimlar', price: 149, oldPrice: 179, rating: 4.9, isNew: true, spec: 'Air Cushioning • Breathable Mesh' },
      { id: 'p44', name: 'Adidas Originals', category: 'Oyoq kiyimlar', price: 119, oldPrice: 139, rating: 4.8, isNew: false, spec: 'Suede & Leather • Rubber Outsole' },
      { id: 'p45', name: 'Puma Sneakers', category: 'Oyoq kiyimlar', price: 94, oldPrice: null, rating: 4.7, isNew: true, spec: 'Everyday Comfort • Lightweight Sole' },
      { id: 'p46', name: 'Sport kiyimlari', category: 'Oyoq kiyimlar', price: 109, oldPrice: 129, rating: 4.7, isNew: false, spec: 'Training Set • Moisture-Wicking' },
  
      /* Sumkalar (4) */
      { id: 'p47', name: 'Urban Leather Backpack', category: 'Sumkalar', price: 99, oldPrice: 119, rating: 4.8, isNew: true, spec: '16-inch Laptop Pocket • Water Repellent' },
      { id: 'p48', name: 'Classic Crossbody Bag', category: 'Sumkalar', price: 64, oldPrice: 79, rating: 4.7, isNew: false, spec: 'Adjustable Strap • Compact Organizers' },
      { id: 'p49', name: 'Weekender Travel Duffel', category: 'Sumkalar', price: 119, oldPrice: null, rating: 4.8, isNew: true, spec: '40L Capacity • Reinforced Handles' },
      { id: 'p50', name: 'Structured Tote Bag', category: 'Sumkalar', price: 84, oldPrice: 99, rating: 4.7, isNew: false, spec: 'Everyday Office & City Style' },
  
      /* Aksessuarlar (4) */
      { id: 'p51', name: 'Polarized Aviator Sunglasses', category: 'Aksessuarlar', price: 59, oldPrice: 75, rating: 4.7, isNew: false, spec: 'UV400 Protection • Metal Frame' },
      { id: 'p52', name: 'MagSafe 20000mAh PowerBank', category: 'Aksessuarlar', price: 69, oldPrice: 84, rating: 4.8, isNew: true, spec: 'PD Fast Charge • LED Indicator' },
      { id: 'p53', name: 'Minimalist Chrono Watch', category: 'Aksessuarlar', price: 139, oldPrice: null, rating: 4.8, isNew: true, spec: 'Stainless Case • Scratch-Resistant Glass' },
      { id: 'p54', name: 'Braided USB-C Cable Kit', category: 'Aksessuarlar', price: 24, oldPrice: 32, rating: 4.6, isNew: false, spec: '100W Power Delivery • Nylon Weave' },
  
      /* Maishiy texnika (4) */
      { id: 'p55', name: 'Smart Robot Vacuum Pro', category: 'Maishiy texnika', price: 389, oldPrice: 449, rating: 4.8, isNew: true, spec: 'LiDAR Navigation • Auto Dock' },
      { id: 'p56', name: 'HEPA Air Purifier', category: 'Maishiy texnika', price: 199, oldPrice: 239, rating: 4.7, isNew: false, spec: 'True HEPA Filter • Quiet Night Mode' },
      { id: 'p57', name: 'Cordless Stick Vacuum', category: 'Maishiy texnika', price: 249, oldPrice: null, rating: 4.8, isNew: true, spec: 'High Suction • Detachable Battery' },
      { id: 'p58', name: 'Steam Garment Steamer', category: 'Maishiy texnika', price: 79, oldPrice: 95, rating: 4.6, isNew: false, spec: 'Fast Heat-Up • Wrinkle Care' },
  
      /* Oshxona jihozlari (4) */
      { id: 'p59', name: 'Digital Air Fryer XL', category: 'Oshxona jihozlari', price: 129, oldPrice: 154, rating: 4.8, isNew: true, spec: '6.5L Basket • Touch Presets' },
      { id: 'p60', name: 'Espresso Barista Maker', category: 'Oshxona jihozlari', price: 299, oldPrice: 349, rating: 4.9, isNew: true, spec: 'Steam Wand • Precision Pressure' },
      { id: 'p61', name: 'High-Speed Table Blender', category: 'Oshxona jihozlari', price: 89, oldPrice: null, rating: 4.7, isNew: false, spec: 'Stainless Blades • Smoothie & Ice' },
      { id: 'p62', name: 'Electric Kettle Pro', category: 'Oshxona jihozlari', price: 49, oldPrice: 59, rating: 4.7, isNew: false, spec: '1.7L Capacity • Auto Shut-Off' },
  
      /* Mebel (4) */
      { id: 'p63', name: 'Nordic 3-Seat Sofa', category: 'Mebel', price: 699, oldPrice: 799, rating: 4.8, isNew: true, spec: 'Soft Woven Fabric • Solid Frame' },
      { id: 'p64', name: 'Ergonomic Office Desk', category: 'Mebel', price: 279, oldPrice: 329, rating: 4.7, isNew: false, spec: 'Cable Tray • Spacious Surface' },
      { id: 'p65', name: 'Mesh Task Chair', category: 'Mebel', price: 189, oldPrice: null, rating: 4.8, isNew: true, spec: 'Lumbar Support • Tilt Lock' },
      { id: 'p66', name: 'Modern Bookshelf Unit', category: 'Mebel', price: 159, oldPrice: 189, rating: 4.6, isNew: false, spec: '5-Tier Shelving • Matte Finish' },
  
      /* Sport mahsulotlari (4) */
      { id: 'p67', name: 'Adjustable Dumbbell Set', category: 'Sport mahsulotlari', price: 179, oldPrice: 209, rating: 4.8, isNew: true, spec: 'Quick-Dial Weight • Non-Slip Grip' },
      { id: 'p68', name: 'Non-Slip Yoga Mat Pro', category: 'Sport mahsulotlari', price: 44, oldPrice: 54, rating: 4.7, isNew: false, spec: '6mm Cushion • Carry Strap Included' },
      { id: 'p69', name: 'Indoor Fitness Bike', category: 'Sport mahsulotlari', price: 459, oldPrice: null, rating: 4.8, isNew: true, spec: 'Magnetic Resistance • LCD Tracker' },
      { id: 'p70', name: 'Insulated Sports Bottle', category: 'Sport mahsulotlari', price: 29, oldPrice: 35, rating: 4.7, isNew: false, spec: '950ml • Leakproof Flip Cap' },
  
      /* Parfyumeriya (4) */
      { id: 'p71', name: 'Bleu Essence Eau de Parfum', category: 'Parfyumeriya', price: 129, oldPrice: 149, rating: 4.9, isNew: true, spec: '100ml • Woody Citrus Notes' },
      { id: 'p72', name: 'Velvet Oud Collector', category: 'Parfyumeriya', price: 159, oldPrice: null, rating: 4.8, isNew: true, spec: '100ml • Warm Amber & Spice' },
      { id: 'p73', name: 'Floral Bloom Eau de Toilette', category: 'Parfyumeriya', price: 94, oldPrice: 114, rating: 4.7, isNew: false, spec: '75ml • Fresh White Petals' },
      { id: 'p74', name: 'Aqua Breeze Fragrance', category: 'Parfyumeriya', price: 84, oldPrice: 99, rating: 4.7, isNew: false, spec: '100ml • Crisp Marine Accord' },
  
      /* Kosmetika (4) */
      { id: 'p75', name: 'Hydra Barrier Serum', category: 'Kosmetika', price: 48, oldPrice: 58, rating: 4.8, isNew: true, spec: '30ml • Daily Skin Hydration' },
      { id: 'p76', name: 'Velvet Matte Lip Tint Set', category: 'Kosmetika', price: 36, oldPrice: 45, rating: 4.7, isNew: false, spec: '3 Shades • Long-Wear Formula' },
      { id: 'p77', name: 'SPF50 Invisible Sun Cream', category: 'Kosmetika', price: 32, oldPrice: null, rating: 4.8, isNew: true, spec: '50ml • Lightweight No White Cast' },
      { id: 'p78', name: 'Gentle Cleansing Gel', category: 'Kosmetika', price: 27, oldPrice: 34, rating: 4.7, isNew: false, spec: '150ml • Balanced pH Care' },
  
      /* Bolalar mahsulotlari (2) */
      { id: 'p79', name: 'Compact Stroller Cabin', category: 'Bolalar mahsulotlari', price: 239, oldPrice: 279, rating: 4.8, isNew: true, spec: 'One-Hand Fold • Sun Canopy' },
      { id: 'p80', name: 'Wooden Montessori Toy Set', category: 'Bolalar mahsulotlari', price: 54, oldPrice: null, rating: 4.8, isNew: false, spec: 'Smooth Beechwood • Skill Play' },
  
      /* Avtomobil aksessuarlari (2) */
      { id: 'p81', name: '4K Dual Dashcam Recorder', category: 'Avtomobil aksessuarlari', price: 139, oldPrice: 169, rating: 4.8, isNew: true, spec: 'Night Vision • Loop Recording' },
      { id: 'p82', name: 'Wireless Car Charger Mount', category: 'Avtomobil aksessuarlari', price: 49, oldPrice: 59, rating: 4.7, isNew: false, spec: 'Auto-Clamp • Vent & Dash Mount' },
  
      /* O'yin qurilmalari (2) */
      { id: 'p83', name: 'NextGen Console Pro', category: 'O\'yin qurilmalari', price: 599, oldPrice: 649, rating: 4.9, isNew: true, spec: '4K 120Hz Output • 1 TB SSD' },
      { id: 'p84', name: 'Wireless Gaming Controller', category: 'O\'yin qurilmalari', price: 79, oldPrice: 94, rating: 4.8, isNew: false, spec: 'Low-Latency • Haptic Triggers' }
    ];
  
    function buildCatalog() {
      return RAW_PRODUCTS.map((item, idx) => {
        const catImgs = CATEGORY_IMAGES[item.category] || CATEGORY_IMAGES.Telefonlar;
        const rotated = catImgs.map((_, i) => catImgs[(i + idx) % catImgs.length]).slice(0, 4);
        const hasDiscount = typeof item.oldPrice === 'number' && item.oldPrice > item.price;
        const discountPercent = hasDiscount ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100) : 0;
  
        return {
          ...item,
          hasDiscount,
          discountPercent,
          images: rotated,
          description: {
            uz: `${item.name} (${item.category}) — ${item.spec}. Kundalik foydalanish uchun ishonchli va qulay tanlov.`,
            en: `${item.name} (${item.category}) — ${item.spec}. A dependable and practical choice for everyday use.`,
            ru: `${item.name} (${item.category}) — ${item.spec}. Надёжный и удобный выбор для повседневных задач.`
          }
        };
      });
    }
  
    /* ------------------------------------------------------------------------
       4. MIJOZLAR FIKRI (6 TA KARTOCHKA)
       ------------------------------------------------------------------------ */
    const TESTIMONIALS_DATA = [
      {
        name: 'Azizbek Karimov',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
        comment: {
          uz: 'Qidiruv va kategoriya filtrlaridan foydalanish juda oson. Kerakli smartfon va quloqchinni tez topdim.',
          en: 'Search and category filters work smoothly. I quickly found the phone and earbuds I needed.',
          ru: 'Удобный поиск и фильтры по категориям — быстро подобрал смартфон и наушники.'
        }
      },
      {
        name: 'Madina Rustamova',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
        comment: {
          uz: 'Chegirmalar bo‘limida eski va yangi narxlar aniq ko‘rinadi, savatcha ham qulay ishlaydi.',
          en: 'Discount badges show old and new prices clearly, and the cart experience is straightforward.',
          ru: 'В разделе скидок хорошо видны старые и новые цены, корзина работает чётко.'
        }
      },
      {
        name: 'Javohir Abdullayev',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        comment: {
          uz: 'Tungi rejim ko‘zni charchatmaydi, sahifa yangilanganda savatcha va sevimlilar saqlanib qoladi.',
          en: 'Dark mode is easy on the eyes, and cart items and favorites stay saved after reload.',
          ru: 'Тёмная тема комфортна для глаз, а избранное и корзина сохраняются после обновления.'
        }
      },
      {
        name: 'Nilufar Tursunova',
        rating: 4.9,
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=300&q=80',
        comment: {
          uz: 'Mahsulot tafsilotlarida qo‘shimcha rasmlar va xususiyatlar jamlangan. Tanlov qilish oson.',
          en: 'Extra gallery photos and specs inside the detail modal make comparing options simple.',
          ru: 'Дополнительные фото и характеристики в карточке товара помогают быстро определиться.'
        }
      },
      {
        name: 'Sardorbek Qodirov',
        rating: 4.8,
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
        comment: {
          uz: 'Telefonda ham, kompyuterda ham menyu va kartochkalar chiroyli joylashadi.',
          en: 'The layout adapts cleanly across mobile screens and wide desktop displays.',
          ru: 'Вёрстка аккуратно подстраивается и под смартфоны, и под широкие экраны.'
        }
      },
      {
        name: 'Zarina Alimova',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
        comment: {
          uz: '3 tilda ishlashi juda qulay. Kerakli mahsulotlarni sevimlilarga saqlab qo‘yish mumkin.',
          en: 'Three-language switching is helpful, and saving items to favorites keeps my shortlist organized.',
          ru: 'Переключение между тремя языками удобное, а избранное помогает хранить подборку.'
        }
      }
    ];
  
    /* ------------------------------------------------------------------------
       5. BLOG VA YANGILIKLAR (6 TA MAQOLA)
       ------------------------------------------------------------------------ */
    const BLOG_DATA = [
      {
        id: 'b1',
        title: {
          uz: 'Yangi smartfonlar: kamera, ekran va avtonomlik',
          en: 'New Smartphones: Cameras, Displays & Battery Life',
          ru: 'Новые смартфоны: камеры, экраны и автономность'
        },
        summary: {
          uz: 'Zamonaviy smartfon tanlashda ekran yangilanish chastotasi, kamera sifati va batareya sig‘imiga e’tibor bering.',
          en: 'Key factors when picking a modern phone: refresh rate, camera clarity, and battery endurance.',
          ru: 'На что обратить внимание при выборе смартфона: герцовка экрана, камеры и батарея.'
        },
        content: {
          uz: 'Smartfon tanlayotganda avvalo kundalik vazifalaringizni aniqlang: foto va video, o‘yinlar yoki ish. Ekran ravonligi, xotira hajmi va quvvatlash tezligi foydalanish tajribasini sezilarli darajada oshiradi.',
          en: 'Start with how you use your phone daily—photography, gaming, or work. Display smoothness, storage capacity, and charging speed shape everyday comfort.',
          ru: 'Сначала определите основные сценарии: фото и видео, игры или работа. Плавность экрана, объём памяти и скорость зарядки заметно влияют на комфорт.'
        },
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b2',
        title: {
          uz: 'Texnologiya yangiliklari: kundalik qurilmalardagi trendlar',
          en: 'Tech News: Trends Across Everyday Devices',
          ru: 'Новости технологий: тренды повседневных устройств'
        },
        summary: {
          uz: 'Yengil korpuslar, simsiz ulanish va energiya tejamkorligi zamonaviy gadjetlarning asosiy yo‘nalishiga aylandi.',
          en: 'Lightweight builds, wireless ecosystems, and power efficiency define modern consumer tech.',
          ru: 'Лёгкие корпуса, беспроводные экосистемы и энергоэффективность — главные тренды.'
        },
        content: {
          uz: 'Bugungi qurilmalar bir-biri bilan tez sinxronlashadi va kamroq energiya sarflaydi. Yangi gadjet xarid qilishda mos keluvchanlik va qulay boshqaruv muhim ahamiyatga ega.',
          en: 'Today’s devices sync seamlessly and consume less power. Check compatibility and ergonomics before adding new tech to your setup.',
          ru: 'Современные гаджеты быстрее синхронизируются и экономнее расходуют заряд. Важны совместимость и удобство управления.'
        },
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b3',
        title: {
          uz: 'Noutbuk tanlash bo‘yicha maslahatlar',
          en: 'Practical Tips for Choosing a Laptop',
          ru: 'Советы по выбору ноутбука'
        },
        summary: {
          uz: 'Ofis, o‘qish, dasturlash yoki dizayn uchun noutbuk tanlashda RAM, SSD va ekran sifatini solishtiring.',
          en: 'Compare RAM, SSD speed, and display quality based on study, office work, coding, or design.',
          ru: 'Сравнивайте объём ОЗУ, скорость SSD и качество экрана под учёбу, офис, код или дизайн.'
        },
        content: {
          uz: 'Ofis va o‘qish uchun yengil hamda avtonom model qulay, og‘ir grafik yoki kod yozish uchun esa kamida 16 GB tezkor xotira va tezkor SSD tavsiya etiladi.',
          en: 'Light, long-battery laptops fit travel and study well, while heavier workloads benefit from 16 GB+ memory and fast NVMe storage.',
          ru: 'Для поездок и учёбы подойдут лёгкие модели с хорошей автономностью, а для тяжёлых задач — от 16 ГБ ОЗУ и быстрый SSD.'
        },
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b4',
        title: {
          uz: 'Internet orqali xarid qilish: qulaylik va e’tiborli tanlov',
          en: 'Online Shopping: Convenience & Smart Choices',
          ru: 'Покупки онлайн: удобство и внимательный выбор'
        },
        summary: {
          uz: 'Onlayn do‘konda xarid qilishdan oldin tavsif, o‘lcham yoki texnik parametrlar va manzil ma’lumotlarini tekshiring.',
          en: 'Review descriptions, dimensions or specs, and delivery details before placing an online order.',
          ru: 'Перед оформлением заказа проверьте описание, характеристики или размер и адрес доставки.'
        },
        content: {
          uz: 'Onlayn xarid vaqtni tejaydi. Mahsulotni savatchaga qo‘shishdan avval uning xususiyatlari, miqdori va yetkazib berish usulini aniq belgilab oling.',
          en: 'Online shopping saves time. Double-check specifications, item quantity, and delivery method before confirming your order.',
          ru: 'Онлайн-покупки экономят время. Уточните характеристики, количество товара и способ доставки перед подтверждением.'
        },
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b5',
        title: {
          uz: 'Elektronika yangiliklari: audio, televizor va uy qurilmalari',
          en: 'Electronics News: Audio, TVs & Home Appliances',
          ru: 'Новости электроники: аудио, ТВ и бытовая техника'
        },
        summary: {
          uz: 'Uy kinoteatri, shovqinni bostiruvchi quloqchinlar va aqlli uy jihozlari kundalik qulaylikni oshiradi.',
          en: 'Home displays, noise-canceling headphones, and smart home gear elevate everyday comfort.',
          ru: 'Телевизоры, наушники с шумоподавлением и умная техника повышают комфорт дома.'
        },
        content: {
          uz: 'Zamonaviy televizor va audio qurilmalar xona o‘lchamiga mos tanlansa, film tomosha qilish va musiqa tinglash ancha yoqimli bo‘ladi.',
          en: 'Matching TV size and audio gear to your room dimensions makes movies and music noticeably more enjoyable.',
          ru: 'Подбор диагонали ТВ и аудио под размер комнаты делает просмотр фильмов и прослушивание музыки приятнее.'
        },
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'b6',
        title: {
          uz: 'Mahsulotlarni to‘g‘ri tanlash: byudjet va sifat balansi',
          en: 'Picking the Right Products: Balancing Budget & Quality',
          ru: 'Как выбрать товары: баланс бюджета и качества'
        },
        summary: {
          uz: 'Narx, reyting va haqiqiy ehtiyojni solishtirib, uzoq muddat xizmat qiladigan mahsulotni tanlang.',
          en: 'Compare price, ratings, and genuine needs to pick items that hold up over time.',
          ru: 'Сопоставляйте цену, рейтинг и реальные задачи, чтобы выбрать надёжный вариант.'
        },
        content: {
          uz: 'Eng qimmat yoki faqat eng arzon variant emas, balki sizning vazifangizga mos keladigan mahsulot eng to‘g‘ri tanlovdir.',
          en: 'The best choice isn’t automatically the priciest or cheapest—it’s the one that fits your real use case best.',
          ru: 'Лучший выбор — не обязательно самый дорогой или дешёвый, а тот, который точно подходит под ваши задачи.'
        },
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'
      }
    ];
  
    /* ------------------------------------------------------------------------
       6. 3 TA TIL LUG'ATI (UZ / EN / RU)
       ------------------------------------------------------------------------ */
    const I18N = {
      uz: {
        'nav.home': 'Bosh sahifa',
        'nav.products': 'Barcha mahsulotlar',
        'nav.categories': 'Kategoriyalar',
        'nav.discounts': 'Chegirmalar',
        'nav.newArrivals': 'Yangi mahsulotlar',
        'nav.about': 'Biz haqimizda',
        'nav.contact': 'Aloqa',
        'nav.langLabel': 'Tilni tanlang',
        'nav.favorites': 'Sevimlilar',
        'nav.cart': 'Savatcha',
        'nav.login': 'Kirish',
        'nav.register': 'Ro‘yxatdan o‘tish',
        'nav.profile': 'Profil',
        'nav.logout': 'Chiqish',
        'nav.blog': 'Blog',
        'nav.testimonials': 'Mijozlar fikri',
  
        'hero.badge': 'USEL • Onlayn savdo platformasi',
        'hero.title': 'USEL — xarid qilishning yangi usuli!',
        'hero.subtitle': 'Sevimli mahsulotlaringizni bir joyda toping. Sifatli mahsulotlar va qulay xarid tajribasi sizni kutmoqda.',
        'hero.btnStart': 'Xaridni boshlash',
        'hero.btnDiscounts': 'Chegirmalarni ko‘rish',
        'hero.metricProducts': 'Mahsulotlar',
        'hero.metricCategories': 'Kategoriyalar',
        'hero.metricCart': 'Savatcha',
        'hero.bannerKicker': 'Premium tanlov',
        'hero.bannerTitle': 'Tezkor filtr, chegirmalar va 1 bosishda savatcha',
  
        'categories.kicker': 'KATALOG YO‘NALISHLARI',
        'categories.title': 'Mahsulot kategoriyalari',
        'categories.desc': 'Kerakli kategoriyani tanlang — shu yo‘nalishdagi barcha mahsulotlar darhol ko‘rsatiladi.',
  
        'products.kicker': 'ONLINE KATALOG',
        'products.title': 'Barcha mahsulotlar',
        'products.desc': 'Nomi, kategoriyasi, narxi, reytingi, yangiligi yoki chegirmasi bo‘yicha qidiring va saralang.',
  
        'filter.search': 'Nomi bo‘yicha qidiruv',
        'filter.searchPlaceholder': 'Masalan: iPhone 17, MacBook, Nike...',
        'filter.category': 'Kategoriya',
        'filter.allCategories': 'Barcha kategoriyalar',
        'filter.minPrice': 'Min narx ($)',
        'filter.maxPrice': 'Max narx ($)',
        'filter.sort': 'Saralash',
        'filter.onlyNew': 'Yangi mahsulotlar',
        'filter.onlyDiscount': 'Chegirmadagi mahsulotlar',
        'filter.clear': 'Tozalash',
        'filter.countSuffix': 'ta mahsulot',
        'filter.demoNote': 'Demo katalog: mahsulotlar, savatcha va buyurtmalar brauzer localStorage’ida ishlaydi.',
        'filter.noMatchTitle': 'Filtr bo‘yicha mahsulot topilmadi',
        'filter.noMatchDesc': 'Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalang.',
  
        'sort.default': 'Standart',
        'sort.cheapest': 'Eng arzon',
        'sort.priciest': 'Eng qimmat',
        'sort.popular': 'Eng mashhur',
        'sort.newest': 'Eng yangi',
  
        'badge.new': 'YANGI',
        'product.addToCart': 'Savatchaga qo‘shish',
        'product.addToFav': 'Sevimlilar',
        'product.detail': 'Batafsil ko‘rish',
        'product.inStock': 'Mavjud (Sotuvda)',
        'product.specs': 'Texnik xususiyatlar',
        'product.quantity': 'Miqdori',
        'product.reviews': 'Reyting va izohlar',
  
        'discounts.kicker': 'MAXSUS TAKLIFLAR',
        'discounts.title': 'Chegirmalar va aksiyalar',
        'discounts.desc': 'Eski narxi, yangi narxi va chegirma foizi aniq ko‘rsatilgan foydali mahsulotlar.',
  
        'newArrivals.kicker': 'SO‘NGGI KELGANLAR',
        'newArrivals.title': 'Yangi mahsulotlar',
        'newArrivals.desc': 'Katalogimizga yaqinda qo‘shilgan eng dolzarb smartfon, noutbuk, gadjet va boshqa mahsulotlar.',
  
        'favorites.kicker': 'SAQLANGAN TANLOV',
        'favorites.title': 'Sevimlilar',
        'favorites.desc': 'Yurakcha tugmasi orqali saqlangan mahsulotlar (localStorage’da saqlanadi).',
        'favorites.clearAll': 'Sevimlilarni tozalash',
        'favorites.empty': 'Hozircha sevimli mahsulotlar qo‘shilmagan.',
  
        'about.kicker': 'BIZ HAQIMIZDA',
        'about.title': 'USEL — zamonaviy va qulay onlayn do‘kon',
        'about.desc': 'Biz foydalanuvchilarga turli kategoriyalardagi mahsulotlarni qulay qidirish, batafsil ko‘rish, savatchaga qo‘shish va tezkor buyurtma rasmiylashtirish imkonini yaratamiz.',
        'about.f1Title': 'Tezkor qidiruv',
        'about.f1Desc': '20 ta kategoriya, narx oralig‘i va reyting bo‘yicha qulay filtrlash.',
        'about.f2Title': 'Qulay savatcha',
        'about.f2Desc': 'Mahsulot sonini o‘zgartirish, umumiy summani hisoblash va buyurtma berish.',
        'about.f3Title': '3 ta til',
        'about.f3Desc': 'O‘zbek, English va Русский tillarida to‘liq interfeys va tarjimalar.',
        'about.f4Title': 'Barcha qurilmalarda',
        'about.f4Desc': 'Telefon, planshet, noutbuk va kompyuter ekranlariga mos dizayn.',
  
        'testimonials.kicker': 'SHARHLAR',
        'testimonials.title': 'Mijozlar fikri',
        'testimonials.desc': 'USEL xizmatlari va mahsulot tanlash qulayligi haqida xaridorlar fikrlari.',
  
        'blog.kicker': 'MAQOLALAR',
        'blog.title': 'Blog va yangiliklar',
        'blog.desc': 'Smartfonlar, noutbuklar, elektronika va onlayn xarid bo‘yicha foydali maqolalar.',
        'blog.readMore': 'Batafsil o‘qish',
  
        'contact.kicker': 'ALOQA MARKAZI',
        'contact.title': 'Biz bilan bog‘laning',
        'contact.desc': 'Savol yoki takliflaringiz bo‘lsa, aloqa ma’lumotlari yoki xabar yuborish formasi orqali bog‘laning.',
        'contact.infoTitle': 'Aloqa ma’lumotlari',
        'contact.phoneLabel': 'Telefon',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Manzil',
        'contact.addressDemo': 'Toshkent sh., Demo savdo markazi',
        'contact.socialTitle': 'Ijtimoiy tarmoqlar',
        'contact.formTitle': 'Xabar yuborish',
        'contact.name': 'Ism',
        'contact.email': 'Email',
        'contact.message': 'Xabar',
        'contact.sendBtn': 'Yuborish',
        'contact.sentDemo': 'Xabaringiz (demo) localStorage’ga saqlandi!',
  
        'footer.desc': 'USEL — zamonaviy onlayn do‘kon: qulay qidiruv, filtrlar, savatcha va tezkor buyurtma.',
        'footer.sections': 'Sayt bo‘limlari',
        'footer.categories': 'Mahsulot kategoriyalari',
        'footer.support': 'Mijozlarga yordam',
        'footer.helpDiscounts': 'Aksiya va chegirmalar',
        'footer.contacts': 'Aloqa ma’lumotlari',
        'footer.copyright': '© 2026 USEL. Barcha huquqlar himoyalangan.',
        'footer.demoNote': 'Demo rejim: savatcha, sevimlilar va buyurtmalar localStorage’da saqlanadi.',
  
        'modal.close': 'Yopish',
  
        'cart.title': 'Savatcha',
        'cart.empty': 'Savatchangiz hozircha bo‘sh.',
        'cart.total': 'Umumiy narx',
        'cart.clear': 'Savatchani tozalash',
        'cart.checkoutBtn': 'Buyurtma berish',
        'cart.remove': 'O‘chirish',
  
        'checkout.title': 'Buyurtma berish',
        'checkout.firstName': 'Ism',
        'checkout.lastName': 'Familiya',
        'checkout.phone': 'Telefon raqam',
        'checkout.email': 'Email',
        'checkout.region': 'Viloyat',
        'checkout.city': 'Shahar yoki tuman',
        'checkout.address': 'To‘liq manzil',
        'checkout.delivery': 'Yetkazib berish usuli',
        'checkout.payment': 'To‘lov usuli',
        'checkout.submitBtn': 'Buyurtmani tasdiqlash',
        'checkout.emptyError': 'Buyurtma berish uchun avval savatchaga mahsulot qo‘shing.',
        'checkout.successPrefix': 'Buyurtma (demo) qabul qilindi! Buyurtma raqami:',
  
        'delivery.courier': 'Kuryer orqali',
        'delivery.pickup': 'Topshirish punkti',
        'delivery.express': 'Tezkor yetkazish',
  
        'payment.cash': 'Naqd pul',
        'payment.card': 'Karta orqali',
        'payment.onDelivery': 'Yetkazib berishda to‘lash',
  
        'reg.title': 'Ro‘yxatdan o‘tish',
        'reg.firstName': 'Ism',
        'reg.lastName': 'Familiya',
        'reg.phone': 'Telefon raqam',
        'reg.email': 'Email',
        'reg.password': 'Parol',
        'reg.passwordConfirm': 'Parolni takrorlash',
        'reg.goLogin': 'Akkauntingiz bormi? Kirish',
        'reg.submitBtn': 'Ro‘yxatdan o‘tish',
        'reg.successDemo': 'Demo ro‘yxatdan o‘tish bajarildi (localStorage). Tizimga kirdingiz!',
  
        'login.title': 'Kirish',
        'login.identifier': 'Email yoki telefon',
        'login.password': 'Parol',
        'login.submitBtn': 'Kirish',
        'login.goRegister': 'Hisobingiz yo‘qmi? Ro‘yxatdan o‘tish',
        'login.successDemo': 'Demo tizimga kirdingiz!',
        'login.failDemo': 'Foydalanuvchi topilmadi. Avval ro‘yxatdan o‘ting yoki ma’lumotlarni tekshiring.',
  
        'profile.title': 'Shaxsiy kabinet',
        'profile.editTitle': 'Shaxsiy ma’lumotlarni tahrirlash',
        'profile.saveBtn': 'Saqlash',
        'profile.savedMsg': 'Ma’lumotlar (demo) yangilandi.',
        'profile.ordersTitle': 'Buyurtmalar tarixi',
        'profile.noOrders': 'Hozircha buyurtmalar tarixi bo‘sh.',
        'profile.favTitle': 'Sevimli mahsulotlar',
        'profile.notLoggedIn': 'Shaxsiy kabinetni ko‘rish uchun tizimga kiring.',
  
        'val.nameRequired': 'Ismni kiriting.',
        'val.firstNameRequired': 'Ismni kiriting.',
        'val.lastNameRequired': 'Familiyani kiriting.',
        'val.phoneInvalid': 'Telefon raqamni to‘g‘ri kiriting (kamida 9 ta raqam).',
        'val.emailInvalid': 'To‘g‘ri email kiriting.',
        'val.passwordMin': 'Parol kamida 6 belgidan iborat bo‘lsin.',
        'val.passwordMismatch': 'Parollar bir xil bo‘lishi kerak.',
        'val.identifierRequired': 'Email yoki telefonni kiriting.',
        'val.passwordRequired': 'Parolni kiriting.',
        'val.messageRequired': 'Xabar matnini kiriting.',
        'val.regionRequired': 'Viloyatni kiriting.',
        'val.cityRequired': 'Shahar yoki tumanni kiriting.',
        'val.addressRequired': 'To‘liq manzilni kiriting.'
      },
  
      en: {
        'nav.home': 'Home',
        'nav.products': 'All Products',
        'nav.categories': 'Categories',
        'nav.discounts': 'Discounts',
        'nav.newArrivals': 'New Arrivals',
        'nav.about': 'About Us',
        'nav.contact': 'Contact',
        'nav.langLabel': 'Select language',
        'nav.favorites': 'Favorites',
        'nav.cart': 'Cart',
        'nav.login': 'Login',
        'nav.register': 'Sign Up',
        'nav.profile': 'Profile',
        'nav.logout': 'Logout',
        'nav.blog': 'Blog',
        'nav.testimonials': 'Reviews',
  
        'hero.badge': 'USEL • Modern E-Commerce',
        'hero.title': 'USEL — a new way to shop!',
        'hero.subtitle': 'Find your favorite products in one place. Quality items and a smooth shopping experience await you.',
        'hero.btnStart': 'Start Shopping',
        'hero.btnDiscounts': 'View Discounts',
        'hero.metricProducts': 'Products',
        'hero.metricCategories': 'Categories',
        'hero.metricCart': 'Cart Total',
        'hero.bannerKicker': 'Curated Storefront',
        'hero.bannerTitle': 'Smart filters, discounts & one-click cart',
  
        'categories.kicker': 'BROWSE BY AISLE',
        'categories.title': 'Product Categories',
        'categories.desc': 'Select a category to filter products in that section immediately.',
  
        'products.kicker': 'CATALOG',
        'products.title': 'All Products',
        'products.desc': 'Search and sort by name, category, price, rating, new arrivals, or discounts.',
  
        'filter.search': 'Search by name',
        'filter.searchPlaceholder': 'e.g., iPhone 17, MacBook, Nike...',
        'filter.category': 'Category',
        'filter.allCategories': 'All categories',
        'filter.minPrice': 'Min price ($)',
        'filter.maxPrice': 'Max price ($)',
        'filter.sort': 'Sort by',
        'filter.onlyNew': 'New arrivals',
        'filter.onlyDiscount': 'Discounted items',
        'filter.clear': 'Clear',
        'filter.countSuffix': 'products',
        'filter.demoNote': 'Demo store: products, cart, and orders run in browser localStorage.',
        'filter.noMatchTitle': 'No matching products found',
        'filter.noMatchDesc': 'Adjust your search query or clear filters.',
  
        'sort.default': 'Default',
        'sort.cheapest': 'Lowest Price',
        'sort.priciest': 'Highest Price',
        'sort.popular': 'Most Popular',
        'sort.newest': 'Newest',
  
        'badge.new': 'NEW',
        'product.addToCart': 'Add to Cart',
        'product.addToFav': 'Favorites',
        'product.detail': 'View Details',
        'product.inStock': 'In Stock',
        'product.specs': 'Specifications',
        'product.quantity': 'Quantity',
        'product.reviews': 'Rating & Reviews',
  
        'discounts.kicker': 'SPECIAL OFFERS',
        'discounts.title': 'Discounts & Deals',
        'discounts.desc': 'Products showing original price, discounted price, and savings percentage.',
  
        'newArrivals.kicker': 'JUST ARRIVED',
        'newArrivals.title': 'New Arrivals',
        'newArrivals.desc': 'Recent phones, laptops, gadgets, and everyday items added to the catalog.',
  
        'favorites.kicker': 'SAVED ITEMS',
        'favorites.title': 'Favorites',
        'favorites.desc': 'Items saved with the heart button (persisted in localStorage).',
        'favorites.clearAll': 'Clear Favorites',
        'favorites.empty': 'No favorite products added yet.',
  
        'about.kicker': 'ABOUT US',
        'about.title': 'USEL — a modern and convenient online store',
        'about.desc': 'Built to help shoppers browse categories, inspect product details, manage their cart, and place orders easily.',
        'about.f1Title': 'Fast Search',
        'about.f1Desc': 'Filter across 20 categories, price bounds, and rating sort options.',
        'about.f2Title': 'Flexible Cart',
        'about.f2Desc': 'Adjust quantities, calculate totals automatically, and check out.',
        'about.f3Title': '3 Languages',
        'about.f3Desc': 'Full interface support in Uzbek, English, and Russian.',
        'about.f4Title': 'All Devices',
        'about.f4Desc': 'Responsive layout for phones, tablets, laptops, and desktops.',
  
        'testimonials.kicker': 'FEEDBACK',
        'testimonials.title': 'Customer Reviews',
        'testimonials.desc': 'What shoppers say about browsing and ordering on USEL.',
  
        'blog.kicker': 'ARTICLES',
        'blog.title': 'Blog & News',
        'blog.desc': 'Helpful guides on smartphones, laptops, electronics, and online shopping.',
        'blog.readMore': 'Read More',
  
        'contact.kicker': 'SUPPORT',
        'contact.title': 'Contact Us',
        'contact.desc': 'Have questions or feedback? Reach out using our contact info or message form.',
        'contact.infoTitle': 'Contact Details',
        'contact.phoneLabel': 'Phone',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Address',
        'contact.addressDemo': 'Tashkent, Demo Commerce Center',
        'contact.socialTitle': 'Social Media',
        'contact.formTitle': 'Send a Message',
        'contact.name': 'Name',
        'contact.email': 'Email',
        'contact.message': 'Message',
        'contact.sendBtn': 'Send',
        'contact.sentDemo': 'Your message (demo) has been saved to localStorage!',
  
        'footer.desc': 'USEL — modern online store with search, filters, cart, and order flow.',
        'footer.sections': 'Sections',
        'footer.categories': 'Product Categories',
        'footer.support': 'Customer Support',
        'footer.helpDiscounts': 'Discounts & Offers',
        'footer.contacts': 'Contact Info',
        'footer.copyright': '© 2026 USEL. All rights reserved.',
        'footer.demoNote': 'Demo mode: cart, favorites, and orders are saved in localStorage.',
  
        'modal.close': 'Close',
  
        'cart.title': 'Shopping Cart',
        'cart.empty': 'Your cart is currently empty.',
        'cart.total': 'Total Price',
        'cart.clear': 'Clear Cart',
        'cart.checkoutBtn': 'Proceed to Checkout',
        'cart.remove': 'Remove',
  
        'checkout.title': 'Checkout',
        'checkout.firstName': 'First Name',
        'checkout.lastName': 'Last Name',
        'checkout.phone': 'Phone Number',
        'checkout.email': 'Email',
        'checkout.region': 'Region / Province',
        'checkout.city': 'City or District',
        'checkout.address': 'Full Address',
        'checkout.delivery': 'Delivery Method',
        'checkout.payment': 'Payment Method',
        'checkout.submitBtn': 'Place Order',
        'checkout.emptyError': 'Add items to your cart before placing an order.',
        'checkout.successPrefix': 'Order (demo) placed! Order ID:',
  
        'delivery.courier': 'Courier Delivery',
        'delivery.pickup': 'Pickup Point',
        'delivery.express': 'Express Delivery',
  
        'payment.cash': 'Cash',
        'payment.card': 'Card',
        'payment.onDelivery': 'Pay on Delivery',
  
        'reg.title': 'Sign Up',
        'reg.firstName': 'First Name',
        'reg.lastName': 'Last Name',
        'reg.phone': 'Phone Number',
        'reg.email': 'Email',
        'reg.password': 'Password',
        'reg.passwordConfirm': 'Confirm Password',
        'reg.goLogin': 'Already have an account? Login',
        'reg.submitBtn': 'Sign Up',
        'reg.successDemo': 'Demo registration complete (localStorage). You are now signed in!',
  
        'login.title': 'Login',
        'login.identifier': 'Email or Phone',
        'login.password': 'Password',
        'login.submitBtn': 'Login',
        'login.goRegister': 'No account yet? Sign Up',
        'login.successDemo': 'Demo login successful!',
        'login.failDemo': 'User not found. Please sign up first or check your credentials.',
  
        'profile.title': 'Personal Account',
        'profile.editTitle': 'Edit Personal Info',
        'profile.saveBtn': 'Save Changes',
        'profile.savedMsg': 'Profile info (demo) updated.',
        'profile.ordersTitle': 'Order History',
        'profile.noOrders': 'No orders placed yet.',
        'profile.favTitle': 'Favorite Products',
        'profile.notLoggedIn': 'Please log in to view your personal account.',
  
        'val.nameRequired': 'Please enter your name.',
        'val.firstNameRequired': 'First name is required.',
        'val.lastNameRequired': 'Last name is required.',
        'val.phoneInvalid': 'Enter a valid phone number (at least 9 digits).',
        'val.emailInvalid': 'Enter a valid email address.',
        'val.passwordMin': 'Password must be at least 6 characters.',
        'val.passwordMismatch': 'Passwords do not match.',
        'val.identifierRequired': 'Enter email or phone.',
        'val.passwordRequired': 'Password is required.',
        'val.messageRequired': 'Please enter a message.',
        'val.regionRequired': 'Enter region.',
        'val.cityRequired': 'Enter city or district.',
        'val.addressRequired': 'Enter full address.'
      },
  
      ru: {
        'nav.home': 'Главная',
        'nav.products': 'Все товары',
        'nav.categories': 'Категории',
        'nav.discounts': 'Скидки',
        'nav.newArrivals': 'Новинки',
        'nav.about': 'О нас',
        'nav.contact': 'Контакты',
        'nav.langLabel': 'Выберите язык',
        'nav.favorites': 'Избранное',
        'nav.cart': 'Корзина',
        'nav.login': 'Войти',
        'nav.register': 'Регистрация',
        'nav.profile': 'Профиль',
        'nav.logout': 'Выйти',
        'nav.blog': 'Блог',
        'nav.testimonials': 'Отзывы',
  
        'hero.badge': 'USEL • Онлайн-магазин',
        'hero.title': 'USEL — новый способ покупать!',
        'hero.subtitle': 'Находите любимые товары в одном месте. Качественный ассортимент и удобный заказ уже ждут вас.',
        'hero.btnStart': 'Начать покупки',
        'hero.btnDiscounts': 'Смотреть скидки',
        'hero.metricProducts': 'Товаров',
        'hero.metricCategories': 'Категорий',
        'hero.metricCart': 'Корзина',
        'hero.bannerKicker': 'Витрина USEL',
        'hero.bannerTitle': 'Фильтры, скидки и быстрое добавление в корзину',
  
        'categories.kicker': 'ПО РАЗДЕЛАМ',
        'categories.title': 'Категории товаров',
        'categories.desc': 'Выберите категорию, чтобы сразу показать товары этого раздела.',
  
        'products.kicker': 'КАТАЛОГ',
        'products.title': 'Все товары',
        'products.desc': 'Поиск и сортировка по названию, категории, цене, рейтингу, новинкам и скидкам.',
  
        'filter.search': 'Поиск по названию',
        'filter.searchPlaceholder': 'Например: iPhone 17, MacBook, Nike...',
        'filter.category': 'Категория',
        'filter.allCategories': 'Все категории',
        'filter.minPrice': 'Мин. цена ($)',
        'filter.maxPrice': 'Макс. цена ($)',
        'filter.sort': 'Сортировка',
        'filter.onlyNew': 'Новые товары',
        'filter.onlyDiscount': 'Товары со скидкой',
        'filter.clear': 'Сбросить',
        'filter.countSuffix': 'товаров',
        'filter.demoNote': 'Демо-каталог: товары, корзина и заказы сохраняются в localStorage.',
        'filter.noMatchTitle': 'Товары по фильтру не найдены',
        'filter.noMatchDesc': 'Измените запрос или сбросьте фильтры.',
  
        'sort.default': 'По умолчанию',
        'sort.cheapest': 'Сначала дешевле',
        'sort.priciest': 'Сначала дороже',
        'sort.popular': 'Самые популярные',
        'sort.newest': 'Новинки',
  
        'badge.new': 'NEW',
        'product.addToCart': 'В корзину',
        'product.addToFav': 'В избранное',
        'product.detail': 'Подробнее',
        'product.inStock': 'В наличии',
        'product.specs': 'Характеристики',
        'product.quantity': 'Количество',
        'product.reviews': 'Рейтинг и отзывы',
  
        'discounts.kicker': 'ВЫГОДНО',
        'discounts.title': 'Скидки и акции',
        'discounts.desc': 'Товары со старой ценой, новой ценой и процентом скидки.',
  
        'newArrivals.kicker': 'НОВЫЕ ПОСТУПЛЕНИЯ',
        'newArrivals.title': 'Новые товары',
        'newArrivals.desc': 'Свежие смартфоны, ноутбуки, гаджеты и другие позиции каталога.',
  
        'favorites.kicker': 'СОХРАНЁННОЕ',
        'favorites.title': 'Избранное',
        'favorites.desc': 'Товары, отмеченные сердечком (сохраняются в localStorage).',
        'favorites.clearAll': 'Очистить избранное',
        'favorites.empty': 'В избранном пока нет товаров.',
  
        'about.kicker': 'О НАС',
        'about.title': 'USEL — удобный современный интернет-магазин',
        'about.desc': 'Создан для быстрого поиска товаров, просмотра деталей, управления корзиной и оформления заказов.',
        'about.f1Title': 'Быстрый поиск',
        'about.f1Desc': '20 категорий, диапазон цен и сортировка по рейтингу.',
        'about.f2Title': 'Удобная корзина',
        'about.f2Desc': 'Изменение количества, подсчёт суммы и оформление заказа.',
        'about.f3Title': '3 языка',
        'about.f3Desc': 'Полная поддержка узбекского, английского и русского языков.',
        'about.f4Title': 'Любые экраны',
        'about.f4Desc': 'Адаптивный дизайн для телефонов, планшетов, ноутбуков и ПК.',
  
        'testimonials.kicker': 'ОТЗЫВЫ',
        'testimonials.title': 'Отзывы покупателей',
        'testimonials.desc': 'Мнения пользователей о поиске и заказах на USEL.',
  
        'blog.kicker': 'СТАТЬИ',
        'blog.title': 'Блог и новости',
        'blog.desc': 'Полезные материалы о смартфонах, ноутбуках, электронике и покупках.',
        'blog.readMore': 'Читать подробнее',
  
        'contact.kicker': 'ПОДДЕРЖКА',
        'contact.title': 'Контакты',
        'contact.desc': 'Есть вопросы или предложения? Напишите нам через форму или по контактам.',
        'contact.infoTitle': 'Контактные данные',
        'contact.phoneLabel': 'Телефон',
        'contact.emailLabel': 'Email',
        'contact.addressLabel': 'Адрес',
        'contact.addressDemo': 'г. Ташкент, демо-офис USEL',
        'contact.socialTitle': 'Соцсети',
        'contact.formTitle': 'Отправить сообщение',
        'contact.name': 'Имя',
        'contact.email': 'Email',
        'contact.message': 'Сообщение',
        'contact.sendBtn': 'Отправить',
        'contact.sentDemo': 'Сообщение (демо) сохранено в localStorage!',
  
        'footer.desc': 'USEL — современный интернет-магазин: поиск, фильтры, корзина и заказы.',
        'footer.sections': 'Разделы',
        'footer.categories': 'Категории товаров',
        'footer.support': 'Помощь покупателям',
        'footer.helpDiscounts': 'Скидки и акции',
        'footer.contacts': 'Контакты',
        'footer.copyright': '© 2026 USEL. Все права защищены.',
        'footer.demoNote': 'Демо-режим: корзина, избранное и заказы хранятся в localStorage.',
  
        'modal.close': 'Закрыть',
  
        'cart.title': 'Корзина',
        'cart.empty': 'Ваша корзина пока пуста.',
        'cart.total': 'Итого',
        'cart.clear': 'Очистить корзину',
        'cart.checkoutBtn': 'Оформить заказ',
        'cart.remove': 'Удалить',
  
        'checkout.title': 'Оформление заказа',
        'checkout.firstName': 'Имя',
        'checkout.lastName': 'Фамилия',
        'checkout.phone': 'Номер телефона',
        'checkout.email': 'Email',
        'checkout.region': 'Область / регион',
        'checkout.city': 'Город или район',
        'checkout.address': 'Полный адрес',
        'checkout.delivery': 'Способ доставки',
        'checkout.payment': 'Способ оплаты',
        'checkout.submitBtn': 'Подтвердить заказ',
        'checkout.emptyError': 'Сначала добавьте товары в корзину.',
        'checkout.successPrefix': 'Заказ (демо) оформлен! Номер заказа:',
  
        'delivery.courier': 'Курьером',
        'delivery.pickup': 'Пункт выдачи',
        'delivery.express': 'Экспресс-доставка',
  
        'payment.cash': 'Наличными',
        'payment.card': 'Картой',
        'payment.onDelivery': 'Оплата при получении',
  
        'reg.title': 'Регистрация',
        'reg.firstName': 'Имя',
        'reg.lastName': 'Фамилия',
        'reg.phone': 'Номер телефона',
        'reg.email': 'Email',
        'reg.password': 'Пароль',
        'reg.passwordConfirm': 'Повторите пароль',
        'reg.goLogin': 'Уже есть аккаунт? Войти',
        'reg.submitBtn': 'Зарегистрироваться',
        'reg.successDemo': 'Демо-регистрация выполнена (localStorage). Вы вошли в аккаунт!',
  
        'login.title': 'Вход',
        'login.identifier': 'Email или телефон',
        'login.password': 'Пароль',
        'login.submitBtn': 'Войти',
        'login.goRegister': 'Нет аккаунта? Регистрация',
        'login.successDemo': 'Демо-вход выполнен!',
        'login.failDemo': 'Пользователь не найден. Зарегистрируйтесь или проверьте данные.',
  
        'profile.title': 'Личный кабинет',
        'profile.editTitle': 'Редактировать данные',
        'profile.saveBtn': 'Сохранить',
        'profile.savedMsg': 'Данные профиля (демо) обновлены.',
        'profile.ordersTitle': 'История заказов',
        'profile.noOrders': 'Заказов пока нет.',
        'profile.favTitle': 'Избранные товары',
        'profile.notLoggedIn': 'Войдите в аккаунт, чтобы открыть личный кабинет.',
  
        'val.nameRequired': 'Введите имя.',
        'val.firstNameRequired': 'Введите имя.',
        'val.lastNameRequired': 'Введите фамилию.',
        'val.phoneInvalid': 'Введите корректный номер телефона (минимум 9 цифр).',
        'val.emailInvalid': 'Введите корректный email.',
        'val.passwordMin': 'Пароль должен содержать минимум 6 символов.',
        'val.passwordMismatch': 'Пароли должны совпадать.',
        'val.identifierRequired': 'Введите email или телефон.',
        'val.passwordRequired': 'Введите пароль.',
        'val.messageRequired': 'Введите сообщение.',
        'val.regionRequired': 'Укажите регион.',
        'val.cityRequired': 'Укажите город или район.',
        'val.addressRequired': 'Укажите полный адрес.'
      }
    };
  
    /* ------------------------------------------------------------------------
       7. HOLAT (STATE) VA LOCALSTORAGE YORDAMCHILARI
       ------------------------------------------------------------------------ */
    let catalogProducts = [];
    let cartItems = [];
    let favoriteIds = [];
  
    function readStorage(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    }
  
    function writeStorage(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        // ignore storage quota errors
      }
    }
  
    function getLang() {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return I18N[saved] ? saved : 'uz';
    }
  
    function tr(key) {
      const lang = getLang();
      return (I18N[lang] && I18N[lang][key]) || I18N.uz[key] || key;
    }
  
    function escapeHtml(val) {
      return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }
  
    function formatUsd(amount) {
      return `$${Number(amount || 0).toLocaleString('en-US')}`;
    }
  
    function getCartTotalAmount() {
      return cartItems.reduce((sum, item) => {
        const prod = catalogProducts.find((p) => p.id === item.productId);
        return sum + (prod ? prod.price * item.qty : 0);
      }, 0);
    }
  
    function getCartTotalCount() {
      return cartItems.reduce((sum, item) => sum + Number(item.qty || 0), 0);
    }
  
    function loadState() {
      catalogProducts = buildCatalog();
      cartItems = readStorage(STORAGE_KEYS.CART, []);
      favoriteIds = readStorage(STORAGE_KEYS.FAVORITES, []);
    }
  
    /* ------------------------------------------------------------------------
       8. RASM FALLBACK
       ------------------------------------------------------------------------ */
    function initImageFallback() {
      $(document).on('error', 'img', function () {
        const $img = $(this);
        if ($img.data('fallbackDone')) return;
        $img.data('fallbackDone', true);
  
        const fb = $img.attr('data-fallback');
        if (fb) {
          $img.attr('src', fb);
        } else {
          const label = encodeURIComponent($img.attr('alt') || 'USEL');
          $img.attr(
            'src',
            `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%25" stop-color="%232563eb"/><stop offset="100%25" stop-color="%230f172a"/></linearGradient></defs><rect width="800" height="500" fill="url(%23b)"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="24" font-weight="bold">${label}</text></svg>`
          );
        }
      });
    }
  
    /* ------------------------------------------------------------------------
       9. TUN / KUN REJIMI (DARK / LIGHT MODE + localStorage)
       ------------------------------------------------------------------------ */
    function setTheme(mode) {
      const valid = mode === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', valid);
      localStorage.setItem(STORAGE_KEYS.THEME, valid);
  
      const $icon = $('#themeToggleIcon');
      if (valid === 'dark') {
        $icon.removeClass('bi-moon-stars-fill').addClass('bi-sun-fill');
      } else {
        $icon.removeClass('bi-sun-fill').addClass('bi-moon-stars-fill');
      }
    }
  
    function initTheme() {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
      setTheme(saved);
  
      $('#themeToggleBtn').on('click', function () {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        setTheme(current === 'dark' ? 'light' : 'dark');
      });
    }
  
    /* ------------------------------------------------------------------------
       10. 3 TA TIL (UZ / EN / RU + localStorage)
       ------------------------------------------------------------------------ */
    function populateCategorySelect() {
      const currentVal = $('#filterCategory').val() || 'all';
      const html =
        `<option value="all">${escapeHtml(tr('filter.allCategories'))}</option>` +
        CATEGORIES_LIST.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('');
      $('#filterCategory').html(html).val(currentVal);
    }
  
    function applyLanguage(lang) {
      const valid = I18N[lang] ? lang : 'uz';
      localStorage.setItem(STORAGE_KEYS.LANG, valid);
      document.documentElement.setAttribute('lang', valid);
      $('#langSelect').val(valid);
  
      $('[data-i18n]').each(function () {
        const key = $(this).attr('data-i18n');
        $(this).text(tr(key));
      });
  
      $('[data-i18n-placeholder]').each(function () {
        const key = $(this).attr('data-i18n-placeholder');
        $(this).attr('placeholder', tr(key));
      });
  
      populateCategorySelect();
      renderCategories();
      renderFooterCategories();
      renderProducts();
      renderDiscountsSection();
      renderNewArrivalsSection();
      renderFavoritesSection();
      renderTestimonials();
      renderBlog();
      renderCartModal();
      renderAuthNavState();
      updateHeaderAndHeroCounters();
    }
  
    function initLanguage() {
      $('#langSelect').val(getLang());
      $('#langSelect').on('change', function () {
        applyLanguage($(this).val());
      });
    }
  
    /* ------------------------------------------------------------------------
       11. HISOBLAGICHLAR VA KATEGORIYALAR
       ------------------------------------------------------------------------ */
    function updateHeaderAndHeroCounters() {
      const totalCount = getCartTotalCount();
      const totalSum = getCartTotalAmount();
  
      $('#navCartCount').text(totalCount);
      $('#navFavCount').text(favoriteIds.length);
      $('#heroTotalProductsCount').text(catalogProducts.length);
      $('#heroCartTotalUsd').text(formatUsd(totalSum));
    }
  
    function renderCategories() {
      const selectedCat = $('#filterCategory').val() || 'all';
      const html = CATEGORIES_LIST.map((cat) => {
        const count = catalogProducts.filter((p) => p.category === cat).length;
        const isSelected = selectedCat === cat ? 'is-selected' : '';
        return `
          <div class="col-6 col-sm-4 col-md-3 col-lg-2">
            <button type="button" class="category-tile-card ${isSelected}" data-category="${escapeHtml(cat)}">
              <span class="category-tile-title">${escapeHtml(cat)}</span>
              <span class="category-tile-badge">${count}</span>
            </button>
          </div>
        `;
      }).join('');
  
      $('#categoriesGrid').html(html);
    }
  
    function renderFooterCategories() {
      const topSix = CATEGORIES_LIST.slice(0, 6);
      const html = topSix
        .map(
          (cat) =>
            `<li><a href="#products" class="footer-cat-link" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</a></li>`
        )
        .join('');
      $('#footerCategoryLinks').html(html);
    }
  
    /* ------------------------------------------------------------------------
       12. MAHSULOT KARTOCHKASI, QIDIRUV, FILTR VA SARALASH
       ------------------------------------------------------------------------ */
    function buildProductCardHtml(prod) {
      const lang = getLang();
      const isFav = favoriteIds.includes(prod.id);
      const shortDesc = prod.spec;
      const fallbackImg = (CATEGORY_IMAGES[prod.category] && CATEGORY_IMAGES[prod.category][0]) || CATEGORY_IMAGES.Telefonlar[0];
  
      return `
        <div class="col-sm-6 col-lg-4 col-xl-3">
          <article class="product-card" data-product-id="${escapeHtml(prod.id)}">
            <div class="product-img-wrap">
              <img
                src="${escapeHtml(prod.images[0])}"
                alt="${escapeHtml(prod.name)}"
                data-fallback="${escapeHtml(fallbackImg)}"
                loading="lazy"
              />
              <div class="product-badges-top">
                ${prod.hasDiscount ? `<span class="discount-chip">-${prod.discountPercent}%</span>` : ''}
                ${prod.isNew ? `<span class="new-chip">${escapeHtml(tr('badge.new'))}</span>` : ''}
              </div>
              <button
                type="button"
                class="product-fav-btn toggle-fav-btn ${isFav ? 'is-fav' : ''}"
                data-product-id="${escapeHtml(prod.id)}"
                title="${escapeHtml(tr('product.addToFav'))}"
                aria-label="${escapeHtml(tr('product.addToFav'))}"
              >
                <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
              </button>
            </div>
  
            <div class="product-card-body">
              <div class="product-cat-label">${escapeHtml(prod.category)}</div>
              <h3 class="product-title">${escapeHtml(prod.name)}</h3>
              <div class="product-rating-row">
                <i class="bi bi-star-fill me-1"></i>${escapeHtml(prod.rating.toFixed(1))}
              </div>
              <p class="product-desc">${escapeHtml(shortDesc)}</p>
  
              <div class="product-price-box mt-auto">
                <span class="product-current-price">${escapeHtml(formatUsd(prod.price))}</span>
                ${prod.hasDiscount ? `<span class="product-old-price">${escapeHtml(formatUsd(prod.oldPrice))}</span>` : ''}
              </div>
  
              <div class="d-grid gap-2">
                <button
                  type="button"
                  class="btn btn-sm btn-primary-usel add-to-cart-btn"
                  data-product-id="${escapeHtml(prod.id)}"
                >
                  <i class="bi bi-cart-plus me-1"></i>${escapeHtml(tr('product.addToCart'))}
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-usel open-product-detail-btn"
                  data-product-id="${escapeHtml(prod.id)}"
                >
                  ${escapeHtml(tr('product.detail'))}
                </button>
              </div>
            </div>
          </article>
        </div>
      `;
    }
  
    function getFilteredProducts() {
      const query = ($('#searchInput').val() || '').trim().toLowerCase();
      const category = $('#filterCategory').val() || 'all';
      const minPrice = parseFloat($('#filterMinPrice').val());
      const maxPrice = parseFloat($('#filterMaxPrice').val());
      const onlyNew = $('#filterOnlyNew').is(':checked');
      const onlyDiscount = $('#filterOnlyDiscount').is(':checked');
      const sortBy = $('#sortProductsSelect').val() || 'default';
  
      const list = catalogProducts.filter((p) => {
        if (query && !p.name.toLowerCase().includes(query) && !p.category.toLowerCase().includes(query) && !p.spec.toLowerCase().includes(query)) {
          return false;
        }
        if (category !== 'all' && p.category !== category) return false;
        if (!Number.isNaN(minPrice) && p.price < minPrice) return false;
        if (!Number.isNaN(maxPrice) && p.price > maxPrice) return false;
        if (onlyNew && !p.isNew) return false;
        if (onlyDiscount && !p.hasDiscount) return false;
        return true;
      });
  
      if (sortBy === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating-desc') {
        list.sort((a, b) => b.rating - a.rating);
      } else if (sortBy === 'newest') {
        list.sort((a, b) => (b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1));
      }
  
      return list;
    }
  
    function renderProducts() {
      const list = getFilteredProducts();
      const $grid = $('#productsGrid');
      const $empty = $('#noProductsFound');
  
      $('#productsCountLabel').text(`${list.length} ${tr('filter.countSuffix')}`);
  
      if (list.length === 0) {
        $grid.empty();
        $empty.removeClass('d-none');
        return;
      }
  
      $empty.addClass('d-none');
      $grid.html(list.map(buildProductCardHtml).join(''));
    }
  
    function renderDiscountsSection() {
      const discounted = catalogProducts.filter((p) => p.hasDiscount).slice(0, 8);
      $('#discountsGrid').html(discounted.map(buildProductCardHtml).join(''));
    }
  
    function renderNewArrivalsSection() {
      const newest = catalogProducts.filter((p) => p.isNew).slice(0, 8);
      $('#newArrivalsGrid').html(newest.map(buildProductCardHtml).join(''));
    }
  
    function renderFavoritesSection() {
      const favList = favoriteIds
        .map((id) => catalogProducts.find((p) => p.id === id))
        .filter(Boolean);
  
      const $grid = $('#favoritesGrid');
      const $empty = $('#emptyFavoritesBox');
  
      if (favList.length === 0) {
        $grid.empty();
        $empty.removeClass('d-none');
      } else {
        $empty.addClass('d-none');
        $grid.html(favList.map(buildProductCardHtml).join(''));
      }
    }
  
    function resetAllFilters() {
      $('#searchInput').val('');
      $('#filterCategory').val('all');
      $('#filterMinPrice').val('');
      $('#filterMaxPrice').val('');
      $('#filterOnlyNew').prop('checked', false);
      $('#filterOnlyDiscount').prop('checked', false);
      $('#sortProductsSelect').val('default');
      renderCategories();
      renderProducts();
    }
  
    /* ------------------------------------------------------------------------
       13. SAVATCHA VA SEVIMLILAR MANTIQI
       ------------------------------------------------------------------------ */
    function addToCart(productId, qtyToAdd = 1) {
      const prod = catalogProducts.find((p) => p.id === productId);
      if (!prod) return;
  
      const existing = cartItems.find((i) => i.productId === productId);
      if (existing) {
        existing.qty += qtyToAdd;
      } else {
        cartItems.push({ productId, qty: qtyToAdd });
      }
  
      writeStorage(STORAGE_KEYS.CART, cartItems);
      updateHeaderAndHeroCounters();
      renderCartModal();
    }
  
    function changeCartQty(productId, delta) {
      const idx = cartItems.findIndex((i) => i.productId === productId);
      if (idx < 0) return;
  
      const nextQty = cartItems[idx].qty + delta;
      if (nextQty <= 0) {
        cartItems.splice(idx, 1);
      } else {
        cartItems[idx].qty = nextQty;
      }
  
      writeStorage(STORAGE_KEYS.CART, cartItems);
      updateHeaderAndHeroCounters();
      renderCartModal();
    }
  
    function removeCartItem(productId) {
      cartItems = cartItems.filter((i) => i.productId !== productId);
      writeStorage(STORAGE_KEYS.CART, cartItems);
      updateHeaderAndHeroCounters();
      renderCartModal();
    }
  
    function clearCart() {
      cartItems = [];
      writeStorage(STORAGE_KEYS.CART, cartItems);
      updateHeaderAndHeroCounters();
      renderCartModal();
    }
  
    function renderCartModal() {
      const $body = $('#cartModalBody');
      if (cartItems.length === 0) {
        $body.html(`
          <div class="text-center py-4 opacity-80">
            <i class="bi bi-cart-x fs-1 d-block mb-2"></i>
            <p class="mb-0">${escapeHtml(tr('cart.empty'))}</p>
          </div>
        `);
        return;
      }
  
      const rowsHtml = cartItems
        .map((item) => {
          const prod = catalogProducts.find((p) => p.id === item.productId);
          if (!prod) return '';
          const lineSum = prod.price * item.qty;
          const fallbackImg = (CATEGORY_IMAGES[prod.category] && CATEGORY_IMAGES[prod.category][0]) || CATEGORY_IMAGES.Telefonlar[0];
  
          return `
            <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 p-3 rounded-3 border mb-2">
              <div class="d-flex align-items-center gap-3">
                <img src="${escapeHtml(prod.images[0])}" alt="${escapeHtml(prod.name)}" class="cart-item-thumb" data-fallback="${escapeHtml(fallbackImg)}" />
                <div>
                  <div class="fw-bold">${escapeHtml(prod.name)}</div>
                  <div class="small opacity-75">${escapeHtml(formatUsd(prod.price))} × ${item.qty} = <strong>${escapeHtml(formatUsd(lineSum))}</strong></div>
                </div>
              </div>
  
              <div class="d-flex align-items-center gap-2">
                <button type="button" class="btn btn-sm btn-outline-usel cart-dec-btn" data-product-id="${escapeHtml(prod.id)}" aria-label="Decrease quantity">-</button>
                <span class="fw-bold px-2">${item.qty}</span>
                <button type="button" class="btn btn-sm btn-outline-usel cart-inc-btn" data-product-id="${escapeHtml(prod.id)}" aria-label="Increase quantity">+</button>
                <button type="button" class="btn btn-sm btn-outline-usel cart-del-btn" data-product-id="${escapeHtml(prod.id)}">
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </div>
          `;
        })
        .join('');
  
      $body.html(`
        <div>${rowsHtml}</div>
        <div class="d-flex justify-content-between align-items-center p-3 rounded-3 border mt-3">
          <span class="fw-bold fs-6">${escapeHtml(tr('cart.total'))}:</span>
          <span class="fw-extrabold fs-5 text-primary">${escapeHtml(formatUsd(getCartTotalAmount()))}</span>
        </div>
      `);
    }
  
    function initProductAndCartEvents() {
      $(document).on('click', '.add-to-cart-btn', function () {
        const id = $(this).attr('data-product-id');
        if (id) addToCart(id, 1);
      });
  
      $(document).on('click', '.toggle-fav-btn', function () {
        const id = $(this).attr('data-product-id');
        if (!id) return;
  
        const idx = favoriteIds.indexOf(id);
        if (idx >= 0) {
          favoriteIds.splice(idx, 1);
        } else {
          favoriteIds.push(id);
        }
  
        writeStorage(STORAGE_KEYS.FAVORITES, favoriteIds);
        updateHeaderAndHeroCounters();
        renderProducts();
        renderDiscountsSection();
        renderNewArrivalsSection();
        renderFavoritesSection();
      });
  
      $('#clearFavoritesBtn').on('click', function () {
        favoriteIds = [];
        writeStorage(STORAGE_KEYS.FAVORITES, favoriteIds);
        updateHeaderAndHeroCounters();
        renderProducts();
        renderDiscountsSection();
        renderNewArrivalsSection();
        renderFavoritesSection();
      });
  
      $(document).on('click', '.cart-inc-btn', function () {
        changeCartQty($(this).attr('data-product-id'), 1);
      });
  
      $(document).on('click', '.cart-dec-btn', function () {
        changeCartQty($(this).attr('data-product-id'), -1);
      });
  
      $(document).on('click', '.cart-del-btn', function () {
        removeCartItem($(this).attr('data-product-id'));
      });
  
      $('#clearCartBtn').on('click', clearCart);
  
      /* Kategoriya kartochkasi va footer kategoriya havolasi */
      $(document).on('click', '.category-tile-card, .footer-cat-link', function () {
        const cat = $(this).attr('data-category') || 'all';
        $('#filterCategory').val(cat);
        renderCategories();
        renderProducts();
        const target = document.getElementById('products');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
  
      /* Filtr va qidiruv */
      $('#searchInput, #filterMinPrice, #filterMaxPrice').on('input', renderProducts);
      $('#filterCategory, #sortProductsSelect, #filterOnlyNew, #filterOnlyDiscount').on('change', function () {
        renderCategories();
        renderProducts();
      });
  
      $('#resetFiltersBtn, #emptyResetFiltersBtn').on('click', resetAllFilters);
  
      $('#navSearchFocusBtn').on('click', function () {
        const target = document.getElementById('products');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          $('#searchInput').trigger('focus');
        }, 300);
      });
    }
  
    /* ------------------------------------------------------------------------
       14. MAHSULOT BATAFSIL MODAL (KATTA RASM + QO'SHIMCHA RASMLAR + MIQDOR)
       ------------------------------------------------------------------------ */
    function initProductDetailModal() {
      $(document).on('click', '.open-product-detail-btn', function () {
        const id = $(this).attr('data-product-id');
        const prod = catalogProducts.find((p) => p.id === id);
        if (!prod) return;
  
        const lang = getLang();
        const desc = (prod.description && (prod.description[lang] || prod.description.uz)) || prod.spec;
        const fallbackImg = (CATEGORY_IMAGES[prod.category] && CATEGORY_IMAGES[prod.category][0]) || CATEGORY_IMAGES.Telefonlar[0];
  
        $('#productDetailModalLabel').text(prod.name);
  
        const thumbsHtml = prod.images
          .map(
            (src, idx) => `
              <button
                type="button"
                class="detail-thumb-item ${idx === 0 ? 'active' : ''}"
                data-detail-img="${escapeHtml(src)}"
                aria-label="Image ${idx + 1}"
              >
                <img src="${escapeHtml(src)}" alt="${escapeHtml(prod.name)} ${idx + 1}" data-fallback="${escapeHtml(fallbackImg)}" />
              </button>
            `
          )
          .join('');
  
        $('#productDetailModalBody').html(`
          <div class="row g-4">
            <div class="col-lg-6">
              <img
                id="detailModalMainImg"
                src="${escapeHtml(prod.images[0])}"
                alt="${escapeHtml(prod.name)}"
                class="detail-main-img"
                data-fallback="${escapeHtml(fallbackImg)}"
              />
              <div class="detail-thumbs-row">${thumbsHtml}</div>
            </div>
  
            <div class="col-lg-6">
              <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
                <span class="badge text-bg-primary">${escapeHtml(prod.category)}</span>
                <span class="badge text-bg-success">${escapeHtml(tr('product.inStock'))}</span>
                ${prod.hasDiscount ? `<span class="badge text-bg-info">-${prod.discountPercent}%</span>` : ''}
              </div>
  
              <h3 class="h4 fw-bold mb-2">${escapeHtml(prod.name)}</h3>
  
              <div class="mb-2 text-warning fw-semibold">
                <i class="bi bi-star-fill me-1"></i>${escapeHtml(prod.rating.toFixed(1))} / 5.0
              </div>
  
              <div class="d-flex align-items-baseline gap-2 mb-3">
                <span class="fs-4 fw-extrabold text-primary">${escapeHtml(formatUsd(prod.price))}</span>
                ${prod.hasDiscount ? `<span class="text-decoration-line-through opacity-65">${escapeHtml(formatUsd(prod.oldPrice))}</span>` : ''}
              </div>
  
              <p class="small opacity-85 mb-3">${escapeHtml(desc)}</p>
  
              <div class="p-3 rounded-3 border mb-3 small">
                <div class="fw-bold mb-1">${escapeHtml(tr('product.specs'))}:</div>
                <div>${escapeHtml(prod.spec)}</div>
              </div>
  
              <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
                <label for="detailQtyInput" class="form-label mb-0 fw-semibold">${escapeHtml(tr('product.quantity'))}:</label>
                <input type="number" id="detailQtyInput" class="form-control usel-input" style="width: 96px;" min="1" max="50" value="1" />
              </div>
  
              <button
                type="button"
                id="detailModalAddCartBtn"
                class="btn btn-primary-usel px-4 py-2"
                data-product-id="${escapeHtml(prod.id)}"
              >
                <i class="bi bi-cart-plus me-1"></i>${escapeHtml(tr('product.addToCart'))}
              </button>
            </div>
          </div>
        `);
  
        bootstrap.Modal.getOrCreateInstance(document.getElementById('productDetailModal')).show();
      });
  
      $(document).on('click', '.detail-thumb-item', function () {
        const src = $(this).attr('data-detail-img');
        if (!src) return;
        $('#detailModalMainImg').attr('src', src);
        $('.detail-thumb-item').removeClass('active');
        $(this).addClass('active');
      });
  
      $(document).on('click', '#detailModalAddCartBtn', function () {
        const prodId = $(this).attr('data-product-id');
        const qty = Math.max(1, parseInt($('#detailQtyInput').val(), 10) || 1);
        if (prodId) {
          addToCart(prodId, qty);
        }
      });
    }
  
    /* ------------------------------------------------------------------------
       15. BUYURTMA BERISH (CHECKOUT MODAL + LOCALSTORAGE)
       ------------------------------------------------------------------------ */
    function isValidEmail(val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
    }
  
    function isValidPhone(val) {
      return String(val || '').replace(/\D/g, '').length >= 9;
    }
  
    function renderCheckoutSummary() {
      if (cartItems.length === 0) {
        $('#checkoutSummaryBox').html(`<div class="text-danger fw-semibold">${escapeHtml(tr('checkout.emptyError'))}</div>`);
        return;
      }
  
      const lines = cartItems
        .map((item) => {
          const prod = catalogProducts.find((p) => p.id === item.productId);
          if (!prod) return '';
          return `<div class="d-flex justify-content-between"><span>${escapeHtml(prod.name)} × ${item.qty}</span><strong>${escapeHtml(formatUsd(prod.price * item.qty))}</strong></div>`;
        })
        .join('');
  
      $('#checkoutSummaryBox').html(`
        ${lines}
        <hr class="my-2" />
        <div class="d-flex justify-content-between fw-bold">
          <span>${escapeHtml(tr('cart.total'))}:</span>
          <span class="text-primary">${escapeHtml(formatUsd(getCartTotalAmount()))}</span>
        </div>
      `);
    }
  
    function initCheckoutModal() {
      $('#openCheckoutBtn').on('click', function () {
        if (cartItems.length === 0) {
          alert(tr('checkout.emptyError'));
          return;
        }
  
        const session = readStorage(STORAGE_KEYS.SESSION, null);
        if (session) {
          if (!$('#orderFirstName').val()) $('#orderFirstName').val(session.firstName || '');
          if (!$('#orderLastName').val()) $('#orderLastName').val(session.lastName || '');
          if (!$('#orderPhone').val()) $('#orderPhone').val(session.phone || '');
          if (!$('#orderEmail').val()) $('#orderEmail').val(session.email || '');
        }
  
        $('#checkoutAlert').addClass('d-none').removeClass('alert-success alert-danger');
        renderCheckoutSummary();
  
        bootstrap.Modal.getInstance(document.getElementById('cartModal'))?.hide();
        bootstrap.Modal.getOrCreateInstance(document.getElementById('checkoutModal')).show();
      });
  
      $('#checkoutForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#checkoutAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        if (cartItems.length === 0) {
          $alert.addClass('alert-danger').text(tr('checkout.emptyError')).removeClass('d-none');
          return;
        }
  
        const firstName = ($('#orderFirstName').val() || '').trim();
        const lastName = ($('#orderLastName').val() || '').trim();
        const phone = ($('#orderPhone').val() || '').trim();
        const email = ($('#orderEmail').val() || '').trim();
        const region = ($('#orderRegion').val() || '').trim();
        const city = ($('#orderCity').val() || '').trim();
        const address = ($('#orderAddress').val() || '').trim();
        const delivery = $('#orderDelivery').val() || '';
        const payment = $('#orderPayment').val() || '';
  
        const errors = [];
        if (!firstName) errors.push(tr('val.firstNameRequired'));
        if (!lastName) errors.push(tr('val.lastNameRequired'));
        if (!isValidPhone(phone)) errors.push(tr('val.phoneInvalid'));
        if (!isValidEmail(email)) errors.push(tr('val.emailInvalid'));
        if (!region) errors.push(tr('val.regionRequired'));
        if (!city) errors.push(tr('val.cityRequired'));
        if (!address) errors.push(tr('val.addressRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const orderId = `USL-${Date.now().toString().slice(-6)}`;
        const totalAmount = getCartTotalAmount();
        const itemsSnapshot = cartItems.map((i) => {
          const prod = catalogProducts.find((p) => p.id === i.productId);
          return {
            productId: i.productId,
            name: prod ? prod.name : i.productId,
            price: prod ? prod.price : 0,
            qty: i.qty
          };
        });
  
        const orderRecord = {
          id: orderId,
          firstName,
          lastName,
          phone,
          email,
          region,
          city,
          address,
          delivery,
          payment,
          total: totalAmount,
          items: itemsSnapshot,
          createdAt: new Date().toLocaleString()
        };
  
        const orders = readStorage(STORAGE_KEYS.ORDERS, []);
        orders.unshift(orderRecord);
        writeStorage(STORAGE_KEYS.ORDERS, orders);
  
        clearCart();
        renderCheckoutSummary();
        $form.removeClass('was-validated')[0].reset();
        $alert
          .addClass('alert-success')
          .text(`${tr('checkout.successPrefix')} ${orderId} (${formatUsd(totalAmount)})`)
          .removeClass('d-none');
      });
    }
  
    /* ------------------------------------------------------------------------
       16. RO'YXATDAN O'TISH, KIRISH, PROFIL VA ALOQA FORMALARI
       ------------------------------------------------------------------------ */
    function renderAuthNavState() {
      const session = readStorage(STORAGE_KEYS.SESSION, null);
      if (session && session.firstName) {
        $('#guestAuthButtons').addClass('d-none').removeClass('d-flex');
        $('#loggedInAuthButtons').removeClass('d-none').addClass('d-flex');
        $('#navProfileName').text(`${session.firstName} ${session.lastName || ''}`.trim());
      } else {
        $('#loggedInAuthButtons').addClass('d-none').removeClass('d-flex');
        $('#guestAuthButtons').removeClass('d-none').addClass('d-flex');
      }
    }
  
    function renderProfileModal() {
      const session = readStorage(STORAGE_KEYS.SESSION, null);
      const $body = $('#profileModalBody');
  
      if (!session) {
        $body.html(`<div class="alert alert-info mb-0">${escapeHtml(tr('profile.notLoggedIn'))}</div>`);
        return;
      }
  
      const orders = readStorage(STORAGE_KEYS.ORDERS, []);
      const favProducts = favoriteIds
        .map((id) => catalogProducts.find((p) => p.id === id))
        .filter(Boolean);
  
      const ordersHtml =
        orders.length === 0
          ? `<p class="small opacity-75 mb-0">${escapeHtml(tr('profile.noOrders'))}</p>`
          : orders
              .map(
                (ord) => `
                  <div class="p-3 rounded-3 border mb-2 small">
                    <div class="d-flex justify-content-between fw-bold">
                      <span>#${escapeHtml(ord.id)}</span>
                      <span class="text-primary">${escapeHtml(formatUsd(ord.total))}</span>
                    </div>
                    <div class="opacity-75">${escapeHtml(ord.createdAt)} • ${escapeHtml(ord.delivery)} • ${escapeHtml(ord.payment)}</div>
                    <div class="mt-1">${ord.items.map((it) => `${escapeHtml(it.name)} (×${it.qty})`).join(', ')}</div>
                  </div>
                `
              )
              .join('');
  
      const favHtml =
        favProducts.length === 0
          ? `<p class="small opacity-75 mb-0">${escapeHtml(tr('favorites.empty'))}</p>`
          : `<div class="d-flex flex-wrap gap-2">${favProducts
              .map((fp) => `<span class="badge text-bg-primary p-2">${escapeHtml(fp.name)} — ${escapeHtml(formatUsd(fp.price))}</span>`)
              .join('')}</div>`;
  
      $body.html(`
        <div class="row g-4">
          <div class="col-lg-5">
            <div class="p-3 rounded-3 border">
              <h6 class="fw-bold mb-3">${escapeHtml(tr('profile.editTitle'))}</h6>
              <form id="profileEditForm">
                <div class="mb-2">
                  <label class="form-label small">${escapeHtml(tr('reg.firstName'))}</label>
                  <input type="text" id="profFirstName" class="form-control usel-input" value="${escapeHtml(session.firstName || '')}" required />
                </div>
                <div class="mb-2">
                  <label class="form-label small">${escapeHtml(tr('reg.lastName'))}</label>
                  <input type="text" id="profLastName" class="form-control usel-input" value="${escapeHtml(session.lastName || '')}" required />
                </div>
                <div class="mb-2">
                  <label class="form-label small">${escapeHtml(tr('reg.phone'))}</label>
                  <input type="tel" id="profPhone" class="form-control usel-input" value="${escapeHtml(session.phone || '')}" required />
                </div>
                <div class="mb-3">
                  <label class="form-label small">${escapeHtml(tr('reg.email'))}</label>
                  <input type="email" id="profEmail" class="form-control usel-input" value="${escapeHtml(session.email || '')}" required />
                </div>
                <button type="submit" class="btn btn-sm btn-primary-usel">${escapeHtml(tr('profile.saveBtn'))}</button>
                <div id="profileSavedAlert" class="alert alert-success small mt-2 d-none mb-0">${escapeHtml(tr('profile.savedMsg'))}</div>
              </form>
            </div>
          </div>
  
          <div class="col-lg-7">
            <div class="p-3 rounded-3 border mb-3">
              <h6 class="fw-bold mb-2">${escapeHtml(tr('profile.ordersTitle'))} (${orders.length})</h6>
              ${ordersHtml}
            </div>
            <div class="p-3 rounded-3 border">
              <h6 class="fw-bold mb-2">${escapeHtml(tr('profile.favTitle'))} (${favProducts.length})</h6>
              ${favHtml}
            </div>
          </div>
        </div>
      `);
    }
  
    function logoutUser() {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      renderAuthNavState();
      bootstrap.Modal.getInstance(document.getElementById('profileModal'))?.hide();
    }
  
    function initAuthAndContact() {
      $('#switchToLoginBtn').on('click', function () {
        bootstrap.Modal.getInstance(document.getElementById('registerModal'))?.hide();
        $('#loginAlert').addClass('d-none');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('loginModal')).show();
      });
  
      $('#switchToRegisterBtn').on('click', function () {
        bootstrap.Modal.getInstance(document.getElementById('loginModal'))?.hide();
        $('#registerAlert').addClass('d-none');
        bootstrap.Modal.getOrCreateInstance(document.getElementById('registerModal')).show();
      });
  
      $('#toggleLoginPasswordBtn').on('click', function () {
        const $inp = $('#loginPassword');
        const $ico = $('#toggleLoginPasswordIcon');
        const isPass = $inp.attr('type') === 'password';
        $inp.attr('type', isPass ? 'text' : 'password');
        $ico.toggleClass('bi-eye bi-eye-slash');
      });
  
      /* RO'YXATDAN O'TISH */
      $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#registerAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const firstName = ($('#regFirstName').val() || '').trim();
        const lastName = ($('#regLastName').val() || '').trim();
        const phone = ($('#regPhone').val() || '').trim();
        const email = ($('#regEmail').val() || '').trim();
        const password = $('#regPassword').val() || '';
        const passwordConfirm = $('#regPasswordConfirm').val() || '';
  
        const errors = [];
        if (!firstName) errors.push(tr('val.firstNameRequired'));
        if (!lastName) errors.push(tr('val.lastNameRequired'));
        if (!isValidPhone(phone)) errors.push(tr('val.phoneInvalid'));
        if (!isValidEmail(email)) errors.push(tr('val.emailInvalid'));
        if (password.length < 6) errors.push(tr('val.passwordMin'));
        if (password !== passwordConfirm) errors.push(tr('val.passwordMismatch'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const users = readStorage(STORAGE_KEYS.USERS, []);
        users.push({ firstName, lastName, phone, email, password });
        writeStorage(STORAGE_KEYS.USERS, users);
        writeStorage(STORAGE_KEYS.SESSION, { firstName, lastName, phone, email });
  
        renderAuthNavState();
        $alert.addClass('alert-success').text(tr('reg.successDemo')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* KIRISH / LOGIN */
      $('#loginForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#loginAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const identifier = ($('#loginIdentifier').val() || '').trim().toLowerCase();
        const password = $('#loginPassword').val() || '';
  
        const errors = [];
        if (!identifier) errors.push(tr('val.identifierRequired'));
        if (!password) errors.push(tr('val.passwordRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const users = readStorage(STORAGE_KEYS.USERS, []);
        const cleanDigits = identifier.replace(/\D/g, '');
        const found = users.find((u) => {
          const matchEmail = (u.email || '').toLowerCase() === identifier;
          const matchPhone = cleanDigits.length >= 9 && (u.phone || '').replace(/\D/g, '') === cleanDigits;
          return (matchEmail || matchPhone) && u.password === password;
        });
  
        if (!found) {
          $alert.addClass('alert-danger').text(tr('login.failDemo')).removeClass('d-none');
          return;
        }
  
        writeStorage(STORAGE_KEYS.SESSION, {
          firstName: found.firstName,
          lastName: found.lastName,
          phone: found.phone,
          email: found.email
        });
  
        renderAuthNavState();
        $alert.addClass('alert-success').text(`${tr('login.successDemo')} ${found.firstName}!`).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
  
      /* PROFIL MODALNI OCHISH VA TAHRIRLASH */
      document.getElementById('profileModal').addEventListener('show.bs.modal', function () {
        renderProfileModal();
      });
  
      $(document).on('submit', '#profileEditForm', function (e) {
        e.preventDefault();
        const updated = {
          firstName: ($('#profFirstName').val() || '').trim(),
          lastName: ($('#profLastName').val() || '').trim(),
          phone: ($('#profPhone').val() || '').trim(),
          email: ($('#profEmail').val() || '').trim()
        };
        if (!updated.firstName || !updated.lastName) return;
        writeStorage(STORAGE_KEYS.SESSION, updated);
        renderAuthNavState();
        $('#profileSavedAlert').removeClass('d-none');
      });
  
      $('#logoutBtn, #modalLogoutBtn').on('click', logoutUser);
  
      /* ALOQA FORMASI */
      $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        const $form = $(this);
        const $alert = $('#contactFormAlert');
        $alert.addClass('d-none').removeClass('alert-success alert-danger');
  
        const name = ($('#contactName').val() || '').trim();
        const email = ($('#contactEmail').val() || '').trim();
        const message = ($('#contactMessage').val() || '').trim();
  
        const errors = [];
        if (!name) errors.push(tr('val.nameRequired'));
        if (!isValidEmail(email)) errors.push(tr('val.emailInvalid'));
        if (!message) errors.push(tr('val.messageRequired'));
  
        $form.addClass('was-validated');
        if (errors.length > 0) {
          $alert.addClass('alert-danger').text(errors.join(' ')).removeClass('d-none');
          return;
        }
  
        const msgs = readStorage(STORAGE_KEYS.MESSAGES, []);
        msgs.push({ name, email, message, createdAt: new Date().toISOString() });
        writeStorage(STORAGE_KEYS.MESSAGES, msgs);
  
        $alert.addClass('alert-success').text(tr('contact.sentDemo')).removeClass('d-none');
        $form.removeClass('was-validated')[0].reset();
      });
    }
  
    /* ------------------------------------------------------------------------
       17. MIJOZLAR FIKRI VA BLOG RENDER
       ------------------------------------------------------------------------ */
    function renderTestimonials() {
      const lang = getLang();
      const html = TESTIMONIALS_DATA.map((item) => {
        const text = item.comment[lang] || item.comment.uz;
        return `
          <div class="col-md-6 col-lg-4">
            <article class="review-card p-4">
              <div class="d-flex align-items-center gap-3 mb-3">
                <img src="${escapeHtml(item.avatar)}" alt="${escapeHtml(item.name)}" class="review-avatar" loading="lazy" />
                <div>
                  <h3 class="h6 fw-bold mb-1">${escapeHtml(item.name)}</h3>
                  <div class="text-warning small fw-semibold"><i class="bi bi-star-fill me-1"></i>${escapeHtml(item.rating.toFixed(1))}</div>
                </div>
              </div>
              <p class="small opacity-85 mb-0">${escapeHtml(text)}</p>
            </article>
          </div>
        `;
      }).join('');
  
      $('#testimonialsGrid').html(html);
    }
  
    function renderBlog() {
      const lang = getLang();
      const html = BLOG_DATA.map((post) => {
        const title = post.title[lang] || post.title.uz;
        const summary = post.summary[lang] || post.summary.uz;
        return `
          <div class="col-md-6 col-lg-4">
            <article class="blog-card">
              <div class="blog-img-box">
                <img src="${escapeHtml(post.image)}" alt="${escapeHtml(title)}" loading="lazy" />
              </div>
              <div class="p-4 d-flex flex-column flex-grow-1">
                <h3 class="h6 fw-bold mb-2">${escapeHtml(title)}</h3>
                <p class="small opacity-80 mb-3 flex-grow-1">${escapeHtml(summary)}</p>
                <button type="button" class="btn btn-sm btn-outline-usel open-blog-btn align-self-start" data-blog-id="${escapeHtml(post.id)}">
                  ${escapeHtml(tr('blog.readMore'))}
                </button>
              </div>
            </article>
          </div>
        `;
      }).join('');
  
      $('#blogGrid').html(html);
    }
  
    function initBlogModal() {
      $(document).on('click', '.open-blog-btn', function () {
        const id = $(this).attr('data-blog-id');
        const post = BLOG_DATA.find((b) => b.id === id);
        if (!post) return;
  
        const lang = getLang();
        const title = post.title[lang] || post.title.uz;
        const bodyText = post.content[lang] || post.content.uz;
  
        $('#blogDetailModalLabel').text(title);
        $('#blogDetailModalBody').html(`
          <div class="rounded-3 overflow-hidden mb-3" style="max-height: 290px;">
            <img src="${escapeHtml(post.image)}" alt="${escapeHtml(title)}" class="w-100 h-100 object-fit-cover" />
          </div>
          <p class="mb-0" style="line-height: 1.75;">${escapeHtml(bodyText)}</p>
        `);
  
        bootstrap.Modal.getOrCreateInstance(document.getElementById('blogDetailModal')).show();
      });
    }
  
    /* ------------------------------------------------------------------------
       18. NAVBAR SCROLL VA MOBIL MENYU
       ------------------------------------------------------------------------ */
    function initNavigation() {
      $('.usel-nav-link').on('click', function () {
        $('.usel-nav-link').removeClass('active');
        $(this).addClass('active');
  
        const $collapse = $('#uselNavbarCollapse');
        if ($collapse.hasClass('show')) {
          bootstrap.Collapse.getOrCreateInstance($collapse[0]).hide();
        }
      });
  
      $(window).on('scroll', function () {
        const scrollPos = $(window).scrollTop() + 130;
        $('section[id]').each(function () {
          const $sec = $(this);
          const top = $sec.offset().top;
          const bottom = top + $sec.outerHeight();
          const id = $sec.attr('id');
  
          if (scrollPos >= top && scrollPos < bottom) {
            $('.usel-nav-link').removeClass('active');
            $(`.usel-nav-link[href="#${id}"]`).addClass('active');
          }
        });
      });
    }
  
    /* ------------------------------------------------------------------------
       19. BOSHLASH
       ------------------------------------------------------------------------ */
    $(document).ready(function () {
      loadState();
      initImageFallback();
      initTheme();
      initLanguage();
      initProductAndCartEvents();
      initProductDetailModal();
      initCheckoutModal();
      initAuthAndContact();
      initBlogModal();
      initNavigation();
      applyLanguage(getLang());
    });
  })(jQuery);