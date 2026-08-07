export const categories = [
  { id: 1, name: 'Sữa Đậu Nành & Sữa Bắp Mix', description: 'Các món sữa hạt đặc trưng và best seller' },
  { id: 2, name: 'Đồ Uống Khác', description: 'Trà, trà sữa và các loại thức uống giải khát' },
  { id: 3, name: 'Đồ Ăn Healthy', description: 'Các set cơm gạo lức, rau củ quả tốt cho sức khỏe' },
  { id: 4, name: 'Đồ Ăn Vặt & Đặc Sản', description: 'Cơm cháy, khoai tây, nem chua và đồ ăn vặt đóng gói' },
  { id: 5, name: 'Xiên Que & Combo Nước', description: 'Các loại viên chiên và combo tiện lợi' }
];

export const products = [
  {
    id: 1,
    categoryId: 1,
    name: 'Sữa Đậu Nành Truyền Thống Nguyên Chất',
    originalPrice: 16000,
    salePrice: 8000,
    description: 'Không pha bột, thơm ngon, béo mát tự nhiên từ đậu nành tươi.',
    image: '/images/suadaunanh.webp',
    isBestSeller: true
  },
  {
    id: 2,
    categoryId: 1,
    name: 'Sữa Bắp Nguyên Chất',
    originalPrice: 24000,
    salePrice: 12000,
    description: 'Vị ngọt tự nhiên, thơm ngon.',
    image: '/images/suabap.webp',
    isBestSeller: true
  },
  {
    id: 3,
    categoryId: 1,
    name: 'Sữa Đậu Nành Kem Muối (Size L)',
    originalPrice: 24000,
    salePrice: null,
    description: '(Best seller) Truyền thống thêm kem muối mát lành, tự nhiên.',
    image: '/images/suadaunanhKemmuoiL.webp',
    isBestSeller: true
  },
  {
    id: 4,
    categoryId: 1,
    name: 'Sữa Đậu Nành Sương Sáo',
    originalPrice: 24000,
    salePrice: null,
    description: 'Sương sáo mát lạnh hòa quyện cùng sữa đậu nành thơm ngon.',
    image: '/images/suadaunanhsuongsao.webp'
  },
  {
    id: 5,
    categoryId: 1,
    name: 'Sữa Bắp Thạch Sương Sáo',
    originalPrice: 29000,
    salePrice: null,
    description: 'Sữa béo ngậy hòa quyện cùng thạch sương sáo mát lạnh, thơm ngon.',
    image: '/images/suabapsuongsao.webp'
  },
  {
    id: 7,
    categoryId: 1,
    name: 'Sữa Đậu Nành Matcha',
    originalPrice: 24000,
    salePrice: null,
    description: 'Sữa đậu nành thơm mát hòa quyện vị matcha tự nhiên.',
    image: '/images/suadaunanhMatcha.webp'
  },
  {
    id: 8,
    categoryId: 1,
    name: 'Nành Matcha Kem Muối',
    originalPrice: 29000,
    salePrice: null,
    description: 'Hương vị matcha đậm đà, kem muối mằn mặn, thêm phần thơm ngon độc đáo.',
    image: '/images/suadaunanhMatchaKemmuoi.webp'
  },
  {
    id: 9,
    categoryId: 1,
    name: 'Sữa Đậu Nành Kem Muối Sương Sáo',
    originalPrice: 29000,
    salePrice: null,
    description: 'Sữa đậu nành thơm ngon, kết hợp sương sáo mát lạnh.',
    image: '/images/suadaunanhkemmuoisuongsao.webp'
  },
  {
    id: 10,
    categoryId: 1,
    name: 'Sữa Đậu Nành Bạc Hà Size L',
    originalPrice: 24000,
    salePrice: null,
    description: 'Sữa đậu nành mát lạnh hòa quyện bạc hà thơm mát.',
    image: '/images/suadaunanhbachaL.webp'
  },
  {
    id: 11,
    categoryId: 1,
    name: 'Sữa Nành Bò Size L',
    originalPrice: 24000,
    salePrice: null,
    description: 'Hòa quyện sữa đậu nành và sữa bò thơm ngon, mát lành.',
    image: '/images/suaNanhBo.webp'
  },
  
  // Đồ Uống Khác
  {
    id: 14,
    categoryId: 2,
    name: 'Hồng Trà Size L + Trân Châu',
    originalPrice: 20000,
    salePrice: null,
    description: 'Trà Hồng thơm ngon, trân châu giòn, giải nhiệt ngày hè.',
    image: '/images/HongTraLTranChau.webp'
  },
  {
    id: 15,
    categoryId: 2,
    name: 'Hồng Trà Tắc Xí Muội Size L + Thạch + Trân Châu',
    originalPrice: 29000,
    salePrice: null,
    description: 'Hồng trà thơm trà tắc, giải khát mát lạnh. Ly lớn 700ml bao gồm tắc chưng.',
    image: '/images/HongTraLTacXiMuoi.webp'
  },
  {
    id: 22,
    categoryId: 2,
    name: 'Cacao Latte Size L',
    originalPrice: 39000,
    salePrice: null,
    description: 'Cacao latte mịn màng, vị đậm đà, thơm béo ngọt ngào, ly 700ml.',
    image: '/images/cacaolatteL.webp'
  },
  
  // Đồ Ăn Healthy
  {
    id: 25,
    categoryId: 3,
    name: 'Cơm Gạo Lức Ức Gà Áp Chảo',
    originalPrice: 48000,
    salePrice: null,
    description: 'Rau củ quả shop sẽ mix mỗi ngày khác nhau nhé khách.',
    image: '/images/ComGaoLucUcGaApChao.webp',
    isBestSeller: true
  },
  {
    id: 26,
    categoryId: 3,
    name: 'Set Trứng Rau Củ Quả Healthy',
    originalPrice: 33000,
    salePrice: null,
    description: 'Rau củ quả shop mix tùy ngày mỗi ngày mỗi khác nhé khách.',
    image: '/images/setTrungRauCuHealthy.webp',
    isBestSeller: true
  },
  {
    id: 27,
    categoryId: 3,
    name: 'Cơm Gạo Lức + Trứng + Củ Quả',
    originalPrice: 33000,
    salePrice: null,
    description: 'Củ quả shop mix theo tùy ngày nhé!',
    image: '/images/ComTrungCuQua.webp'
  },
  {
    id: 28,
    categoryId: 3,
    name: 'Cơm Gạo Lức Muối Mè',
    originalPrice: 16000,
    salePrice: null,
    description: 'Gạo lức đen thơm ngon hòa quyện vị muối mè đậm đà.',
    image: '/images/ComGaoLucMuoiMe.webp'
  },

  // Đồ Ăn Vặt & Đặc Sản (mock 1 item for best sellers)
  {
    id: 29,
    categoryId: 4,
    name: 'Cơm Cháy Chà Bông Nhà Làm Hộp Lớn',
    originalPrice: 55000,
    salePrice: null,
    description: 'Hộp lớn (4 miếng), chiên nóng tại chỗ, làm từ sấy cơm đến tự chiên, không chất bảo quản.',
    image: '/images/logo.jpg', // Placeholder since no image
    isBestSeller: true
  },
  {
    id: 34,
    categoryId: 4,
    name: 'Khoai tây chiên',
    originalPrice: 29000,
    salePrice: null,
    description: 'Khoai tây chiên giòn rụm, chấm tương ớt thơm ngon.',
    image: '/images/logo.jpg'
  },
  
  // Xiên Que
  {
    id: 50,
    categoryId: 5,
    name: 'Combo cá viên lộn xộn size L',
    originalPrice: 119000,
    salePrice: null,
    description: '1 lạp xưởng, 12 cá lớn, 12 bò, 12 tôm, 4 hồ lô, 3 ốc nhồi, 3 phô mai, 3 cốm hồng.',
    image: '/images/logo.jpg',
    isBestSeller: true
  }
];
