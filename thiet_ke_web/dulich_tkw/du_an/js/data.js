/* LẠC VIỆT TRAVEL — Dữ liệu 15 Tour 3 Miền, Voucher, Vùng Miền & Lịch Sử Du Lịch */
'use strict';

window.TOUR_DATA = (() => {
  const AUDIO_TRACKS = {
    vi: { file: 'assets/audio/bgm-vi.m4a', title: { vi: 'Chào Việt Nam', en: 'Chao Viet Nam (Vietnamese)', zh: '你好越南 (越南语版)' } },
    en: { file: 'assets/audio/bgm-en.m4a', title: { vi: 'Hello Vietnam (Tiếng Anh)', en: 'Hello Vietnam (English)', zh: '你好越南 (英文版)' } },
    zh: { file: 'assets/audio/bgm-zh.m4a', title: { vi: 'Một Vòng Việt Nam (Tiếng Trung)', en: 'Around Vietnam (Chinese Cover)', zh: '环游越南 (中文版)' } },
    bac: { file: 'assets/audio/bgm-bac.m4a', title: { vi: 'Cò Lả – Giao hưởng dân ca Bắc Bộ', en: 'Co La – Northern Folk Orchestra', zh: '白鹭飞 – 越北交响民歌' } },
    trung: { file: 'assets/audio/bgm-trung.m4a', title: { vi: 'Lý Kéo Chài – Giao hưởng Miền Trung', en: 'Ly Keo Chai – Central Folk Orchestra', zh: '拉网调 – 越中交响民歌' } },
    nam: { file: 'assets/audio/bgm-nam.m4a', title: { vi: 'Lý Ngựa Ô – Giao hưởng Nam Bộ', en: 'Ly Ngua O – Southern Folk Orchestra', zh: '黑马调 – 越南南部交响民歌' } },
    history: { file: 'assets/audio/bgm-lich-su.m4a', title: { vi: 'Trống Cơm – Giao hưởng Di sản', en: 'Trong Com – Heritage Folk Orchestra', zh: '饭鼓调 – 文化遗产交响乐' } }
  };

  const REGIONS = {
    bac: {
      id: 'bac',
      page: 'mien-bac.html',
      banner: 'assets/images/banner-bac.jpg',
      audioKey: 'bac',
      name: { vi: 'Miền Bắc', en: 'Northern Vietnam', zh: '越南北部' },
      tagline: {
        vi: 'Ngàn năm văn hiến, núi non hùng vĩ và bản sắc vùng cao Đông – Tây Bắc',
        en: 'Millennial heritage, dramatic limestone peaks, and misty highland loops',
        zh: '千年文脉、壮丽喀斯特群山与神秘西北高原风情'
      },
      climate: { vi: 'Đẹp nhất: Tháng 9 – Tháng 4', en: 'Best season: Sep – Apr', zh: '最佳季节：9月 – 次年4月' },
      musicTag: { vi: 'Nhạc vùng: Cò Lả Giao Hưởng', en: 'Folk BGM: Co La Orchestra', zh: '区域音乐：《白鹭飞》交响民歌' }
    },
    trung: {
      id: 'trung',
      page: 'mien-trung.html',
      banner: 'assets/images/banner-trung.webp',
      audioKey: 'trung',
      name: { vi: 'Miền Trung & Tây Nguyên', en: 'Central & Highlands', zh: '越南中部与西原' },
      tagline: {
        vi: 'Kỳ quan hang động Quảng Bình, vịnh biển xanh Nha Trang đến cao nguyên hoa Đà Lạt & đại ngàn cà phê',
        en: 'Magnificent caves, turquoise coastal bays, flower highlands, and volcanic plateaus',
        zh: '广平溶洞奇观、芽庄碧海蓝湾、大叻花城与咖啡高原'
      },
      climate: { vi: 'Đẹp nhất: Tháng 2 – Tháng 9', en: 'Best season: Feb – Sep', zh: '最佳季节：2月 – 9月' },
      musicTag: { vi: 'Nhạc vùng: Lý Kéo Chài Giao Hưởng', en: 'Folk BGM: Ly Keo Chai Orchestra', zh: '区域音乐：《拉网调》交响民歌' }
    },
    nam: {
      id: 'nam',
      page: 'mien-nam.html',
      banner: 'assets/images/banner-nam.webp',
      audioKey: 'nam',
      name: { vi: 'Miền Nam', en: 'Southern Vietnam', zh: '越南南部' },
      tagline: {
        vi: 'Nhịp sống sôi động Sài Gòn, nóc nhà Nam Bộ Tây Ninh, biển Vũng Tàu và miệt vườn sông nước Cửu Long',
        en: 'Vibrant Saigon skyline, sacred Ba Den peak, coastal breezes, and Mekong floating markets',
        zh: '活力西贡都市、黑婆山云海、头顿海岸与湄公河水乡'
      },
      climate: { vi: 'Nắng ấm quanh năm', en: 'Warm sunshine year-round', zh: '四季温暖晴朗' },
      musicTag: { vi: 'Nhạc vùng: Lý Ngựa Ô Giao Hưởng', en: 'Folk BGM: Ly Ngua O Orchestra', zh: '区域音乐：《黑马调》交响民歌' }
    }
  };

  const VOUCHERS = [
    {
      code: 'CHAOMUNG5',
      type: 'percent',
      value: 5,
      maxDiscountVnd: 500000,
      minSubtotalVnd: 0,
      requireChild: false,
      title: { vi: 'Giảm 5% cho mọi đơn tour', en: '5% off any tour booking', zh: '全场任意订单立减 5%' },
      desc: { vi: 'Không giới hạn giá trị tối thiểu (tối đa 500.000 ₫)', en: 'No minimum spend (up to $20)', zh: '无消费门槛（最高抵扣 ¥142.86）' }
    },
    {
      code: 'VIETNAM10',
      type: 'percent',
      value: 10,
      maxDiscountVnd: 1000000,
      minSubtotalVnd: 2500000,
      requireChild: false,
      title: { vi: 'Giảm 10% hành trình di sản', en: '10% off heritage routes', zh: '文化遗产路线享 9 折' },
      desc: { vi: 'Áp dụng đơn từ 2.500.000 ₫ (giảm tối đa 1.000.000 ₫)', en: 'Orders from $100 (max $40 off)', zh: '满 ¥714.29 可用（最高减 ¥285.71）' }
    },
    {
      code: 'GIAODINH300',
      type: 'fixed',
      value: 300000,
      maxDiscountVnd: 300000,
      minSubtotalVnd: 1500000,
      requireChild: true,
      title: { vi: 'Ưu đãi Gia Đình – Giảm thẳng 300K', en: 'Family Bonus – Flat $12 Off', zh: '亲子家庭专享 – 立减 ¥85.71' },
      desc: { vi: 'Dành riêng cho đơn có ít nhất 1 vé trẻ em', en: 'Exclusive for bookings with ≥ 1 child ticket', zh: '订单含至少 1 张儿童票即可使用' }
    },
    {
      code: 'BAMIEN15',
      type: 'percent',
      value: 15,
      maxDiscountVnd: 1800000,
      minSubtotalVnd: 6000000,
      requireChild: false,
      title: { vi: 'Giảm 15% cho nhóm & liên tuyến', en: '15% off group & multi-tour bookings', zh: '多人/联游大单享 85 折' },
      desc: { vi: 'Áp dụng đơn từ 6.000.000 ₫ (tối đa 1.800.000 ₫)', en: 'Orders from $240 (max $72 off)', zh: '满 ¥1,714.29 可用（最高减 ¥514.29）' }
    }
  ];

  // 15 Tours (5 Bắc + 5 Trung + 5 Nam) — mỗi tour có giá vé trẻ em tùy biến riêng!
  const TOURS = [
    // ================= MIỀN BẮC (5 TOURS) =================
    {
      id: 'tour-bac-01',
      slug: 'tour-01-ha-noi',
      pageUrl: 'tours/tour-01-ha-noi.html',
      region: 'bac',
      featured: true,
      image: 'assets/images/tour-bac-01.jpg',
      gallery: ['assets/images/tour-bac-01.jpg', 'assets/images/tour-bac-01-g1.jpg', 'assets/images/tour-bac-01-g2.jpg'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 3850000,
      childPriceVnd: 2490000, // ~64.7%
      rating: 4.9,
      reviewsCount: 148,
      departureHub: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
      departures: ['2026-12-06', '2026-12-13', '2026-12-20', '2026-12-28', '2027-01-09', '2027-01-23', '2027-02-06'],
      name: {
        vi: 'Hà Nội Ngàn Năm Văn Hiến & Phố Cổ 36 Phố Phường',
        en: 'Hanoi Millennial Heritage & Old Quarter Discovery',
        zh: '河内千年文脉与三十六古街深度游'
      },
      location: { vi: 'Hà Nội · Hồ Hoàn Kiếm · Văn Miếu', en: 'Hanoi · Hoan Kiem · Temple of Literature', zh: '河内 · 还剑湖 · 文庙' },
      summary: {
        vi: 'Dạo bước quanh Hồ Gươm, thăm Lăng Bác, Văn Miếu Quốc Tử Giám, xem múa rối nước và thưởng thức tinh hoa ẩm thực phố cổ.',
        en: 'Stroll around Hoan Kiem Lake, visit the Temple of Literature, watch water puppetry, and savor authentic Old Quarter cuisine.',
        zh: '漫步还剑湖畔，探访文庙国子监与老街风情，欣赏水上木偶戏并品尝地道河内美食。'
      },
      highlights: {
        vi: ['Tham quan Văn Miếu Quốc Tử Giám & Hoàng Thành Thăng Long', 'Trải nghiệm xích lô 36 phố phường & cà phê trứng trứ danh', 'Xem show múa rối nước Thăng Long hàng ghế VIP', 'Làng gốm Bát Tràng tự tay chuốt gốm làm kỷ niệm'],
        en: ['Visit Temple of Literature & Thang Long Imperial Citadel', 'Cyclo ride through 36 Old Quarter streets & egg coffee tasting', 'VIP seats at Thang Long Water Puppet Theatre', 'Hands-on pottery workshop at Bat Trang Ceramic Village'],
        zh: ['游览文庙国子监与升龙皇城遗址', '人力三轮车畅游三十六古街并品尝招牌鸡蛋咖啡', '升龙水上木偶剧院贵宾席观演', '巴庄陶瓷村亲手体验拉坯制陶']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Đón khách – Hồ Hoàn Kiếm – Phố cổ & Múa rối nước', desc: 'Nhận phòng khách sạn phố cổ, tham quan Đền Ngọc Sơn, cầu Thê Húc, dạo xích lô và xem múa rối nước buổi tối.' },
          { day: 'Ngày 2', title: 'Lăng Bác – Văn Miếu – Hoàng Thành – Hồ Tây', desc: 'Khám phá quần thể Ba Đình, chùa Một Cột, Văn Miếu Quốc Tử Giám, ngắm hoàng hôn Hồ Tây và chùa Trấn Quốc.' },
          { day: 'Ngày 3', title: 'Làng gốm Bát Tràng – Ẩm thực bún chả – Tiễn đoàn', desc: 'Trải nghiệm nghề gốm truyền thống ven sông Hồng, thưởng thức bún chả Hà Nội và mua đặc sản ô mai, cốm làng Vòng.' }
        ],
        en: [
          { day: 'Day 1', title: 'Arrival – Hoan Kiem Lake – Old Quarter & Water Puppets', desc: 'Check in at a boutique Old Quarter hotel, explore Ngoc Son Temple, take a cyclo tour, and enjoy evening water puppetry.' },
          { day: 'Day 2', title: 'Ba Dinh Square – Temple of Literature – West Lake Sunset', desc: 'Visit Ho Chi Minh Complex, One Pillar Pagoda, Imperial Citadel, and Tran Quoc Pagoda at sunset.' },
          { day: 'Day 3', title: 'Bat Trang Pottery Village – Local Street Food – Farewell', desc: 'Craft your own ceramic souvenir by the Red River, enjoy Hanoi Bun Cha, and pick up local delicacies.' }
        ],
        zh: [
          { day: '第1天', title: '抵达河内 – 还剑湖 – 老街三轮车与水上木偶', desc: '入住古街精品酒店，游览玉山祠与栖旭桥，傍晚乘坐三轮车并观赏传统水上木偶戏。' },
          { day: '第2天', title: '巴亭广场 – 文庙 – 升龙皇城 – 西湖日落', desc: '参观胡志明陵外景、独柱寺、文庙与升龙皇城，傍晚于镇国寺欣赏西湖晚霞。' },
          { day: '第3天', title: '巴庄陶瓷村 – 地道烤肉米线 – 返程', desc: '在红河畔古村亲手体验制陶，品尝河内招牌烤肉米线并选购手信。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao trung tâm phố cổ (2 đêm)', 'Xe du lịch đời mới & hướng dẫn viên bản địa', 'Vé tham quan toàn tuyến & vé múa rối nước', '05 bữa ăn chính đặc sản Hà Nội + bảo hiểm du lịch'],
        en: ['2 nights at 4-star Old Quarter hotel', 'Air-conditioned transport & local heritage guide', 'All entrance tickets & water puppet VIP seats', '5 authentic Hanoi meals + full travel insurance'],
        zh: ['河内古街四星级酒店2晚住宿', '全程空调旅游车与专业多语导游', '行程所列全部景点门票及木偶戏门票', '5顿特色正餐及旅游意外险']
      }
    },
    {
      id: 'tour-bac-02',
      slug: 'tour-02-ha-giang',
      pageUrl: 'tours/tour-02-ha-giang.html',
      region: 'bac',
      featured: false,
      image: 'assets/images/tour-bac-02.jpg',
      gallery: ['assets/images/tour-bac-02.jpg', 'assets/images/tour-bac-02-g1.jpg', 'assets/images/tour-bac-02-g2.jpg', 'assets/images/tour-bac-02-g3.jpg'],
      durationDays: 4,
      durationLabel: { vi: '4 ngày 3 đêm', en: '4 Days 3 Nights', zh: '4天3晚' },
      adultPriceVnd: 5600000,
      childPriceVnd: 3920000, // 70.0%
      rating: 4.9,
      reviewsCount: 214,
      departureHub: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
      departures: ['2026-12-08', '2026-12-15', '2026-12-22', '2026-12-30', '2027-01-12', '2027-01-26', '2027-02-12'],
      name: {
        vi: 'Hà Giang – Cao Nguyên Đá Đồng Văn & Đèo Mã Pí Lèng',
        en: 'Ha Giang – Dong Van Karst Plateau & Ma Pi Leng Pass',
        zh: '河江同文岩石高原与马皮岭天险之旅'
      },
      location: { vi: 'Hà Giang · Quản Bạ · Đồng Văn · Mèo Vạc', en: 'Ha Giang · Quan Ba · Dong Van · Meo Vac', zh: '河江 · 管簿 · 同文 · 苗旺' },
      summary: {
        vi: 'Chinh phục tứ đại đỉnh đèo Mã Pí Lèng, du thuyền hẻm Tu Sản trên sông Nho Quế xanh ngọc và chạm cột cờ Lũng Cú cực Bắc.',
        en: 'Conquer iconic Ma Pi Leng Pass, cruise emerald Nho Que River through Tu San Canyon, and stand at Lung Cu Flag Tower.',
        zh: '驰骋越南四大险关马皮岭，乘船穿行儒桂河图产峡谷，登顶越南最北端龙鼓旗台。'
      },
      highlights: {
        vi: ['Du thuyền sông Nho Quế ngắm hẻm vực Tu Sản hùng vĩ', 'Chinh phục Cột Cờ Lũng Cú & Dinh thự Vua Mèo', 'Ngắm bình minh phố cổ Đồng Văn & chợ phiên vùng cao', 'Thưởng thức lẩu gà đen, thắng cố và bánh tam giác mạch'],
        en: ['Boat cruise on emerald Nho Que River in Tu San Gorge', 'Lung Cu Northernmost Flag Tower & Hmong King Palace', 'Dong Van Old Town sunrise & ethnic highland market', 'Taste black-bone chicken hotpot & buckwheat cakes'],
        zh: ['乘船畅游儒桂河与壮美图产大峡谷', '登龙鼓旗台并探访苗王府百年建筑', '打卡同文古镇晨景与少数民族集市', '品尝高原乌鸡火锅与荞麦特色小吃']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Hà Nội – TP. Hà Giang – Cổng Trời Quản Bạ', desc: 'Khởi hành theo cao tốc lên Hà Giang, check-in Km0, ngắm Núi Đôi Cô Tiên và nghỉ đêm tại Yên Minh.' },
          { day: 'Ngày 2', title: 'Dốc Thẩm Mã – Dinh Vua Mèo – Lũng Cú – Đồng Văn', desc: 'Ghé làng văn hóa Lũng Cẩm (Nhà của Pao), thăm Dinh thự họ Vương, chinh phục Cột cờ Lũng Cú và dạo phố cổ Đồng Văn.' },
          { day: 'Ngày 3', title: 'Đèo Mã Pí Lèng – Du thuyền Sông Nho Quế – Hẻm Tu Sản', desc: 'Đi qua con đường Hạnh Phúc huyền thoại, xuống thuyền khám phá hẻm Tu Sản sâu nhất Đông Nam Á.' },
          { day: 'Ngày 4', title: 'Chợ phiên Đồng Văn – Mua đặc sản – Trở về Hà Nội', desc: 'Trải nghiệm phiên chợ rực rỡ sắc màu của đồng bào Mông, Dao, Lô Lô trước khi khởi hành về lại Hà Nội.' }
        ],
        en: [
          { day: 'Day 1', title: 'Hanoi – Ha Giang Km0 – Quan Ba Heaven Gate', desc: 'Drive north into the mountains, stop at Twin Fairy Hills, and rest in Yen Minh pine valley.' },
          { day: 'Day 2', title: 'Tham Ma Slope – Hmong King Palace – Lung Cu – Dong Van', desc: 'Explore Lung Cam ethnic village, historic Vuong Mansion, Lung Cu Flag Tower, and Dong Van Old Quarter.' },
          { day: 'Day 3', title: 'Ma Pi Leng Pass – Nho Que River Boat – Tu San Canyon', desc: 'Travel Happiness Road and glide by boat beneath towering limestone cliffs of Tu San Gorge.' },
          { day: 'Day 4', title: 'Highland Morning Market – Return to Hanoi', desc: 'Experience vibrant ethnic highland textiles and coffee before returning comfortably to Hanoi.' }
        ],
        zh: [
          { day: '第1天', title: '河内 – 河江零公里碑 – 管簿天门', desc: '乘车前往河江，打卡双峰山观景台，夜宿安明松林谷地。' },
          { day: '第2天', title: '审马坡 – 苗王府 – 龙鼓旗台 – 同文古镇', desc: '探访传统土屋村寨与百年苗王府，登顶最北端龙鼓旗台，夜游同文古街。' },
          { day: '第3天', title: '马皮岭山口 – 儒桂河游船 – 图产峡谷', desc: '沿传奇幸福之路俯瞰群峰，乘舟深入东南亚最深峡谷图产峡谷。' },
          { day: '第4天', title: '高原特色集市 – 返程河内', desc: '逛少数民族传统早市，选购蜂蜜与干茶后乘车返回河内。' }
        ]
      },
      includes: {
        vi: ['Xe Limousine/16 chỗ chuyên tuyến đường đèo', 'Khách sạn/Homestay chuẩn 3–4 sao tại Yên Minh & Đồng Văn', 'Vé du thuyền sông Nho Quế & tất cả điểm tham quan', '07 bữa chính đặc sản vùng cao + nước uống suốt tuyến'],
        en: ['Mountain-grade Limousine/van with experienced driver', '3–4 star boutique stays in Yen Minh & Dong Van', 'Nho Que River cruise ticket & all heritage fees', '7 highland specialty meals + bottled water'],
        zh: ['山地专用商务车及资深高原司机', '安明与同文精选精品酒店3晚', '儒桂河游船票及全程景点门票', '7顿高原特色餐食与全程饮用水']
      }
    },
    {
      id: 'tour-bac-03',
      slug: 'tour-03-sapa-fansipan',
      pageUrl: 'tours/tour-03-sapa-fansipan.html',
      region: 'bac',
      featured: false,
      image: 'assets/images/tour-bac-03.png',
      gallery: ['assets/images/tour-bac-03.png', 'assets/images/tour-bac-03-g1.jpg', 'assets/images/tour-bac-03-g2.jpg', 'assets/images/tour-bac-03-g3.jpg'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 4950000,
      childPriceVnd: 3220000, // ~65.1%
      rating: 4.8,
      reviewsCount: 192,
      departureHub: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
      departures: ['2026-12-05', '2026-12-12', '2026-12-19', '2026-12-26', '2027-01-08', '2027-01-22', '2027-02-14'],
      name: {
        vi: 'Lào Cai – Sa Pa Săn Mây, Bản Cát Cát & Đỉnh Fansipan',
        en: 'Sa Pa Cloud Hunting, Cat Cat Village & Fansipan Peak',
        zh: '老街沙巴云海梯田、吉吉村与番西邦峰'
      },
      location: { vi: 'Lào Cai · Sa Pa · Đỉnh Fansipan 3.143m', en: 'Lao Cai · Sa Pa · Fansipan 3,143m', zh: '老街 · 沙巴 · 番西邦峰 3143米' },
      summary: {
        vi: 'Trải nghiệm cáp treo chạm nóc nhà Đông Dương Fansipan 3.143m, dạo bước ruộng bậc thang Mường Hoa và bản Cát Cát mờ sương.',
        en: 'Ride the cable car to the Roof of Indochina at 3,143m, walk Muong Hoa terraced valleys, and discover misty Cat Cat Village.',
        zh: '搭乘缆车登顶中南半岛最高峰番西邦峰，漫步芒花梯田与薄雾缭绕的吉吉苗寨。'
      },
      highlights: {
        vi: ['Chinh phục đỉnh Fansipan 3.143m bằng cáp treo 3 dây hiện đại', 'Check-in Bản Cát Cát, thác Tiên Sa & guồng nước gỗ', 'Thung lũng Mường Hoa & cầu Kính Rồng Mây ngoạn mục', 'Tiệc lẩu cá hồi Sa Pa & thắng cố bản địa ấm lòng'],
        en: ['Fansipan 3,143m summit via record-breaking cable car', 'Cat Cat Hmong village, waterfall & traditional looms', 'Muong Hoa Valley terraced rice vistas', 'Warm Sa Pa fresh salmon hotpot dinner'],
        zh: ['乘坐三索缆车直达3143米番西邦峰顶', '探访吉吉古寨、瀑布与传统蜡染工艺', '饱览芒花山谷层叠梯田盛景', '品尝沙巴高山冷水三文鱼火锅']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Hà Nội – Sa Pa – Bản Cát Cát – Nhà Thờ Đá', desc: 'Di chuyển theo cao tốc Nội Bài – Lào Cai, chiều dạo bản Cát Cát, tối khám phá chợ đêm & nhà thờ Đá Sa Pa.' },
          { day: 'Ngày 2', title: 'Cáp treo Fansipan – Quần thể tâm linh – Sun Plaza', desc: 'Lên đỉnh Fansipan săn mây trên độ cao 3.143m, chiều tự do thưởng thức cà phê ngắm dãy Hoàng Liên Sơn.' },
          { day: 'Ngày 3', title: 'Núi Hàm Rồng / Đèo Ô Quy Hồ – Trở về Hà Nội', desc: 'Ngắm toàn cảnh thị trấn trong sương từ đèo Ô Quy Hồ, mua thảo dược & thịt trâu gác bếp trước khi về Hà Nội.' }
        ],
        en: [
          { day: 'Day 1', title: 'Hanoi – Sa Pa – Cat Cat Village – Stone Church', desc: 'Expressway transfer to Sa Pa, afternoon walk through Cat Cat terraces, and evening local night market.' },
          { day: 'Day 2', title: 'Fansipan Cable Car – Summit Pagodas – Cloud Café', desc: 'Ascend to 3,143m to admire panoramic cloud seas above Hoang Lien Son range.' },
          { day: 'Day 3', title: 'O Quy Ho Pass – Local Crafts – Return to Hanoi', desc: 'Panoramic views from O Quy Ho Pass, highland tea tasting, and return to Hanoi.' }
        ],
        zh: [
          { day: '第1天', title: '河内 – 沙巴 – 吉吉村 – 百年石教堂', desc: '沿高速抵达雾城沙巴，下午漫游吉吉村瀑布，晚间逛石教堂夜市。' },
          { day: '第2天', title: '番西邦缆车登顶 – 云海佛像群 – 山景下午茶', desc: '登上海拔3143米云端观景台，午后悠享黄连山脉咖啡时光。' },
          { day: '第3天', title: '乌归胡山口观云 – 特产采购 – 返回河内', desc: '打卡雄伟乌归胡山口，选购高山红茶后返程河内。' }
        ]
      },
      includes: {
        vi: ['Xe giường nằm VIP/Limousine khứ hồi Hà Nội – Sa Pa', 'Khách sạn 4 sao view núi trung tâm Sa Pa (2 đêm)', 'Vé cáp treo Fansipan khứ hồi + vé bản Cát Cát', '05 bữa ăn chính (có 1 bữa lẩu cá hồi Sa Pa)'],
        en: ['Round-trip VIP Limousine Hanoi – Sa Pa', '2 nights at 4-star mountain-view hotel', 'Round-trip Fansipan cable car + Cat Cat admission', '5 main meals including fresh Sa Pa salmon hotpot'],
        zh: ['河内往返沙巴豪华商务车接送', '沙巴四星山景酒店2晚含早', '番西邦往返缆车票与吉吉村门票', '5顿特色正餐（含高山三文鱼火锅）']
      }
    },
    {
      id: 'tour-bac-04',
      slug: 'tour-04-ninh-binh',
      pageUrl: 'tours/tour-04-ninh-binh.html',
      region: 'bac',
      featured: false,
      image: 'assets/images/tour-bac-04.jpg',
      gallery: ['assets/images/tour-bac-04.jpg', 'assets/images/tour-bac-04-g1.webp', 'assets/images/tour-bac-04-g2.jpg'],
      durationDays: 2,
      durationLabel: { vi: '2 ngày 1 đêm', en: '2 Days 1 Night', zh: '2天1晚' },
      adultPriceVnd: 2450000,
      childPriceVnd: 1390000, // ~56.7% — family friendly!
      rating: 4.9,
      reviewsCount: 176,
      departureHub: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
      departures: ['2026-12-05', '2026-12-10', '2026-12-17', '2026-12-24', '2027-01-03', '2027-01-17', '2027-02-07'],
      name: {
        vi: 'Ninh Bình – Di Sản Tràng An, Hang Múa & Cố Đô Hoa Lư',
        en: 'Ninh Binh – Trang An UNESCO Boats, Mua Cave & Hoa Lu',
        zh: '宁平长安世界遗产游船、舞洞与华闾古都'
      },
      location: { vi: 'Ninh Bình · Tràng An · Hoa Lư · Tam Cốc', en: 'Ninh Binh · Trang An · Hoa Lu · Tam Coc', zh: '宁平 · 长安 · 华闾 · 三谷' },
      summary: {
        vi: 'Ngồi thuyền nan len lỏi qua hệ thống hang động xuyên thủy Tràng An, chinh phục 500 bậc đá Hang Múa và thăm Cố đô Hoa Lư.',
        en: 'Glide by sampan boat through Trang An’s limestone grottoes, climb 500 steps to Mua Peak, and explore ancient Hoa Lu Capital.',
        zh: '乘手摇小舟穿行长安山水溶洞，登500级石阶俯瞰三谷全景，探访千年华闾古都。'
      },
      highlights: {
        vi: ['Ngồi đò khám phá Di sản Thế giới kép Tràng An', 'Leo đỉnh Ngọa Long – Hang Múa ngắm toàn cảnh Tam Cốc', 'Thăm Đền Vua Đinh – Vua Lê tại Cố đô Hoa Lư', 'Đạp xe qua cánh đồng lúa & thưởng thức dê núi cơm cháy'],
        en: ['Rowboat journey across Trang An UNESCO Dual Heritage', 'Ngoa Long Dragon Peak panorama at Mua Cave', 'Ancient temples of King Dinh & King Le in Hoa Lu', 'Countryside cycling & Ninh Binh crispy rice specialty'],
        zh: ['乘舟畅游世界自然与文化双遗产长安名胜群', '登卧龙峰舞洞饱览陆龙湾全景', '瞻仰华闾古都丁王庙与黎王庙', '田园骑行并品尝宁平山羊肉与锅巴美食']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Hà Nội – Cố đô Hoa Lư – Tràng An – Nghỉ bungalow Tam Cốc', desc: 'Tham quan kinh đô Đại Cồ Việt thế kỷ X, chiều ngồi thuyền khám phá 9 hang động Tràng An, tối nghỉ dưỡng sinh thái.' },
          { day: 'Ngày 2', title: 'Đạp xe đồng quê – Chinh phục Hang Múa – Chùa Bái Đính', desc: 'Đạp xe đón gió sớm, leo đỉnh Hang Múa chụp ảnh tượng rồng đá, viếng chùa Bái Đính rồi trở về Hà Nội.' }
        ],
        en: [
          { day: 'Day 1', title: 'Hanoi – Hoa Lu Ancient Capital – Trang An Sampan', desc: 'Explore 10th-century royal shrines, take a 2.5-hour Trang An boat excursion, and stay in a serene eco-bungalow.' },
          { day: 'Day 2', title: 'Village Cycling – Mua Cave Peak – Bai Dinh Pagoda', desc: 'Morning bike ride along karst valleys, climb Mua Cave viewpoint, visit Bai Dinh Pagoda, and return to Hanoi.' }
        ],
        zh: [
          { day: '第1天', title: '河内 – 华闾古都 – 长安手摇船 – 三谷生态度假村', desc: '探访十世纪古都遗迹，午后乘船穿行九大天然水洞，入住山水生态木屋。' },
          { day: '第2天', title: '田园骑行 – 舞洞卧龙峰 – 拜订寺 – 返程河内', desc: '晨间骑行穿梭稻田喀斯特，登顶舞洞拍全景，参拜宏伟拜订寺后返程。' }
        ]
      },
      includes: {
        vi: ['Xe du lịch đưa đón khứ hồi Hà Nội – Ninh Bình', '01 đêm resort/bungalow sinh thái ven núi đá vôi', 'Vé đò Tràng An, vé Hoa Lư, Hang Múa & xe đạp miễn phí', '03 bữa ăn chính đặc sản Ninh Bình + hướng dẫn viên'],
        en: ['Round-trip shuttle Hanoi – Ninh Binh', '1 night karst-view eco bungalow stay', 'Trang An boat ticket, Hoa Lu, Mua Cave & bicycle', '3 local specialty meals + tour guide'],
        zh: ['河内往返宁平专车接送', '喀斯特山景生态度假木屋1晚', '长安游船、华闾古都、舞洞门票及免费自行车', '3顿地道风味正餐与中文/英文导游']
      }
    },
    {
      id: 'tour-bac-05',
      slug: 'tour-05-tay-bac-dien-bien',
      pageUrl: 'tours/tour-05-tay-bac-dien-bien.html',
      region: 'bac',
      featured: false,
      image: 'assets/images/tour-bac-05.jpg',
      gallery: ['assets/images/tour-bac-05.jpg', 'assets/images/tour-bac-05-g1.jpg', 'assets/images/tour-bac-05-g2.jpg', 'assets/images/tour-bac-05-g3.jpg'],
      durationDays: 4,
      durationLabel: { vi: '4 ngày 3 đêm', en: '4 Days 3 Nights', zh: '4天3晚' },
      adultPriceVnd: 5250000,
      childPriceVnd: 3465000, // 66.0%
      rating: 4.8,
      reviewsCount: 118,
      departureHub: { vi: 'Hà Nội', en: 'Hanoi', zh: '河内' },
      departures: ['2026-12-11', '2026-12-18', '2026-12-27', '2027-01-15', '2027-01-29', '2027-02-19'],
      name: {
        vi: 'Tây Bắc Hào Hùng – Mộc Châu, Sơn La & Điện Biên Phủ',
        en: 'Northwest Trail – Moc Chau Tea Hills, Son La & Dien Bien Phu',
        zh: '西北壮游 – 木州茶山、山萝与奠边府历史之路'
      },
      location: { vi: 'Mộc Châu · Sơn La · Đèo Pha Đin · Điện Biên', en: 'Moc Chau · Son La · Pha Din Pass · Dien Bien', zh: '木州 · 山萝 · 帕丁关 · 奠边府' },
      summary: {
        vi: 'Băng qua đồi chè Mộc Châu xanh ngát, chinh phục đèo Pha Đin huyền thoại và tìm về quần thể di tích lịch sử Điện Biên Phủ.',
        en: 'Journey across Moc Chau’s emerald tea hills, traverse legendary Pha Din Pass, and walk the historic sites of Dien Bien Phu.',
        zh: '穿越青翠木州茶园与传奇帕丁山口，走进气势恢宏的奠边府历史遗址群。'
      },
      highlights: {
        vi: ['Đồi chè trái tim Mộc Châu & rừng thông Bản Áng', 'Chinh phục Đèo Pha Đin – một trong Tứ Đại Đỉnh Đèo', 'Tham quan Đồi A1, Hầm Đờ Cát & Bảo tàng Chiến thắng Điện Biên Phủ', 'Giao lưu múa xòe Thái & thưởng thức ẩm thực Tây Bắc'],
        en: ['Moc Chau Heart Tea Plantation & Ban Ang Pine Forest', 'Drive across majestic Pha Din Mountain Pass', 'A1 Hill, De Castries Bunker & Dien Bien Phu Panorama Museum', 'Traditional Thai Xoe dance & Northwest banquet'],
        zh: ['打卡木州心形茶山与安村松林湖畔', '翻越越南四大险关之一帕丁山口', '参观A1高地、司令部地堡与全景历史博物馆', '体验泰族摆手舞晚会与西北风味晚宴']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Hà Nội – Đèo Thung Khe – Cao nguyên Mộc Châu', desc: 'Tham quan thác Dải Yếm, đồi chè trái tim, nông trại bò sữa và thưởng thức bê chao Mộc Châu.' },
          { day: 'Ngày 2', title: 'Mộc Châu – Nhà tù Sơn La – Đèo Pha Đin – Điện Biên', desc: 'Thăm di tích Nhà tù Sơn La – Cây đào Tô Hiệu, vượt đèo Pha Đin huyền thoại tiến vào lòng chảo Mường Thanh.' },
          { day: 'Ngày 3', title: 'Quần thể di tích Điện Biên Phủ – Bản văn hóa người Thái', desc: 'Tham quan Bảo tàng Chiến thắng với bức tranh Panorama 360°, Đồi A1, Cầu Mường Thanh và giao lưu văn nghệ.' },
          { day: 'Ngày 4', title: 'Chợ trung tâm Điện Biên – Đèo Đá Trắng – Về Hà Nội', desc: 'Mua gạo Điện Biên, mắc khén, chẩm chéo làm quà và khởi hành trở về Hà Nội.' }
        ],
        en: [
          { day: 'Day 1', title: 'Hanoi – Thung Khe Pass – Moc Chau Plateau', desc: 'Visit Dai Yem Waterfall, Heart-shaped Tea Hills, and taste signature Moc Chau veal.' },
          { day: 'Day 2', title: 'Moc Chau – Son La Heritage – Pha Din Pass – Dien Bien', desc: 'Visit historic Son La site, cross dramatic Pha Din Pass, and arrive in Muong Thanh Valley.' },
          { day: 'Day 3', title: 'Dien Bien Phu Historic Complex – Thai Cultural Evening', desc: 'Explore the 360° Panorama Victory Museum, A1 Hill, Muong Thanh Bridge, and enjoy Xoe folk dance.' },
          { day: 'Day 4', title: 'Local Market – Scenic Mountain Return to Hanoi', desc: 'Shop for fragrant Dien Bien rice and forest spices before returning to Hanoi.' }
        ],
        zh: [
          { day: '第1天', title: '河内 – 白石山口 – 木州高原茶园', desc: '游览丝带瀑布与心形茶山，晚间品尝木州嫩煎小牛肉。' },
          { day: '第2天', title: '木州 – 山萝古迹 – 翻越帕丁关 – 奠边府', desc: '探访山萝历史遗址，翻越壮观帕丁山口抵达芒清盆地。' },
          { day: '第3天', title: '奠边府历史遗址全景 – 泰族文化之夜', desc: '参观震撼的360度全景博物馆、A1高地与铁桥，晚间参与泰族民俗歌舞。' },
          { day: '第4天', title: '奠边特产早市 – 启程返回河内', desc: '选购闻名遐迩的奠边香米与山野香料，乘车返回河内。' }
        ]
      },
      includes: {
        vi: ['Xe du lịch 29 chỗ đời mới chuyên tuyến Tây Bắc', '03 đêm khách sạn 3–4 sao tại Mộc Châu & TP. Điện Biên', 'Vé tham quan toàn bộ khu di tích & bảo tàng Panorama', '07 bữa chính đậm đà hương vị Tây Bắc'],
        en: ['Modern 29-seat coach suited for highland passes', '3 nights at 3–4 star hotels in Moc Chau & Dien Bien', 'All museum & heritage site admission tickets', '7 Northwest Vietnamese regional meals'],
        zh: ['全程舒适旅游大巴与资深山区驾驶员', '木州与奠边府精选酒店3晚住宿', '全景博物馆及所有历史景点门票', '7顿西北风味特色正餐']
      }
    },

    // ================= MIỀN TRUNG & TÂY NGUYÊN (5 TOURS) =================
    {
      id: 'tour-trung-01',
      slug: 'tour-06-quang-binh',
      pageUrl: 'tours/tour-06-quang-binh.html',
      region: 'trung',
      featured: true,
      image: 'assets/images/tour-trung-01.jpg',
      gallery: ['assets/images/tour-trung-01.jpg', 'assets/images/tour-trung-01-g1.jpg', 'assets/images/tour-trung-01-g2.webp', 'assets/images/tour-trung-01-g3.jpg'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 4600000,
      childPriceVnd: 2850000, // ~62.0%
      rating: 4.9,
      reviewsCount: 164,
      departureHub: { vi: 'Đồng Hới / Đà Nẵng', en: 'Dong Hoi / Da Nang', zh: '洞海 / 岘港' },
      departures: ['2026-12-07', '2026-12-14', '2026-12-21', '2026-12-29', '2027-01-11', '2027-01-25', '2027-02-08'],
      name: {
        vi: 'Quảng Bình – Vương Quốc Hang Động Phong Nha & Thiên Đường',
        en: 'Quang Binh – Phong Nha & Paradise Cave Kingdom',
        zh: '广平风芽格邦溶洞王国与天堂洞探奇'
      },
      location: { vi: 'Quảng Bình · Phong Nha · Động Thiên Đường · Suối Moọc', en: 'Quang Binh · Phong Nha · Paradise Cave', zh: '广平 · 风芽洞 · 天堂洞 · 莫克泉' },
      summary: {
        vi: 'Chiêm ngưỡng thạch nhũ triệu năm tại Động Thiên Đường, du thuyền sông Son vào Động Phong Nha và chèo kayak suối Nước Moọc.',
        en: 'Marvel at million-year stalactites in Paradise Cave, boat along Son River into Phong Nha Cave, and kayak emerald Mooc Spring.',
        zh: '惊叹天堂洞百万年钟乳奇景，乘舟沿山河驶入风芽水洞，畅玩碧绿莫克泉皮划艇。'
      },
      highlights: {
        vi: ['Khám phá Động Thiên Đường – hoàng cung trong lòng đất dài 31km', 'Ngồi thuyền sông Son chinh phục Động Phong Nha kỳ ảo', 'Chèo kayak, tắm suối xanh ngọc tại Suối Nước Moọc', 'Trượt cát Đồi Cát Quang Phú & thưởng thức hải sản Nhật Lệ'],
        en: ['Explore Paradise Cave’s cathedral-like limestone chambers', 'Boat cruise on Son River directly into Phong Nha Cave', 'Kayaking & swimming in turquoise Nuoc Mooc Eco-Spring', 'Sandboarding at Quang Phu Dunes & Nhat Le seafood'],
        zh: ['探秘被誉为“地下皇宫”的天堂洞', '乘船泛舟山河深入风芽天然水洞', '碧翠莫克泉体验皮划艇与生态戏水', '光富沙丘滑沙与日丽海滩海鲜盛宴']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Đón Đồng Hới – Đồi Cát Quang Phú – Biển Nhật Lệ', desc: 'Đón khách tại sân bay/ga Đồng Hới, trượt cát đón hoàng hôn tại Quang Phú và thưởng thức hải sản tươi sống.' },
          { day: 'Ngày 2', title: 'Động Thiên Đường – Suối Nước Moọc – Zipline nhẹ', desc: 'Đi xe điện dưới tán rừng nguyên sinh khám phá 1km sàn gỗ Động Thiên Đường, chiều vui chơi giải nhiệt tại Suối Moọc.' },
          { day: 'Ngày 3', title: 'Du thuyền Động Phong Nha – Chợ Đồng Hới – Tiễn khách', desc: 'Ngồi thuyền rồng dọc sông Son ngắm hang nước Phong Nha, mua mực khô & khoai deo Quảng Bình.' }
        ],
        en: [
          { day: 'Day 1', title: 'Dong Hoi Arrival – Quang Phu Dunes – Nhat Le Beach', desc: 'Airport/station pickup, sunset sand dunes fun, and fresh coastal seafood dinner.' },
          { day: 'Day 2', title: 'Paradise Cave – Nuoc Mooc Emerald Spring', desc: 'Buggy ride through primal forest to Paradise Cave, followed by kayaking and jungle lunch at Mooc Spring.' },
          { day: 'Day 3', title: 'Phong Nha River Cave Cruise – Local Market – Departure', desc: 'Cruise Son River into dramatic Phong Nha grottos and pick up Central specialties before transfer.' }
        ],
        zh: [
          { day: '第1天', title: '抵达洞海 – 光富沙丘 – 日丽海滨', desc: '接机/接站后入住海滨酒店，傍晚光富沙丘滑沙观落日，晚间海鲜大餐。' },
          { day: '第2天', title: '天堂洞奇观 – 莫克碧泉生态戏水', desc: '乘电瓶车穿行原始雨林探访天堂洞，下午于莫克泉划皮划艇并享丛林风味午餐。' },
          { day: '第3天', title: '风芽水洞游船 – 洞海集市 – 返程', desc: '乘游船穿行山河风芽水洞，选购广平干海产与特产后送站。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao sát biển Nhật Lệ (2 đêm)', 'Vé tham quan Động Thiên Đường, xe điện, thuyền Phong Nha & Suối Moọc', 'Xe đưa đón đời mới & HDV am hiểu địa chất hang động', '05 bữa ăn chính (có gà nướng chấm muối cheo đặc sản)'],
        en: ['2 nights at 4-star Nhat Le beachfront hotel', 'Paradise Cave buggy, Phong Nha boat & Mooc Spring passes', 'Private transport & karst geology guide', '5 main meals including Phong Nha grilled chicken platter'],
        zh: ['日丽海滨四星级酒店2晚住宿', '天堂洞电瓶车、风芽游船及莫克泉全套门票', '全程空调专车与专业地质文化导游', '5顿特色正餐（含风芽烤鸡拼盘）']
      }
    },
    {
      id: 'tour-trung-02',
      slug: 'tour-07-nha-trang',
      pageUrl: 'tours/tour-07-nha-trang.html',
      region: 'trung',
      featured: false,
      image: 'assets/images/tour-trung-02.jpg',
      gallery: ['assets/images/tour-trung-02.jpg', 'assets/images/tour-trung-02-g1.jpg', 'assets/images/tour-trung-02-g2.jpg'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 4400000,
      childPriceVnd: 2420000, // 55.0% — beach resort family discount!
      rating: 4.8,
      reviewsCount: 231,
      departureHub: { vi: 'Nha Trang / Cam Ranh', en: 'Nha Trang / Cam Ranh', zh: '芽庄 / 金兰' },
      departures: ['2026-12-06', '2026-12-13', '2026-12-20', '2026-12-27', '2027-01-10', '2027-01-24', '2027-02-15'],
      name: {
        vi: 'Nha Trang – Thiên Đường Biển Đảo, Vịnh San Hô & Tháp Bà Ponagar',
        en: 'Nha Trang – Coral Bay Island Hopping & Ponagar Towers',
        zh: '芽庄碧海跳岛浮潜、珊瑚湾与婆那加占婆塔'
      },
      location: { vi: 'Khánh Hòa · Vịnh Nha Trang · Hòn Mun · Tháp Bà', en: 'Khanh Hoa · Nha Trang Bay · Hon Mun', zh: '庆和 · 芽庄湾 · 黑岛 · 占婆塔' },
      summary: {
        vi: 'Cano cao tốc du ngoạn vịnh biển đẹp hàng đầu thế giới, lặn ngắm san hô tự nhiên, tắm bùn khoáng nóng và khám phá văn hóa Chăm Pa.',
        en: 'Speedboat across one of the world’s finest bays, snorkel vibrant coral reefs, unwind in mineral mud baths, and visit Cham towers.',
        zh: '乘快艇畅游世界最美海湾之一，浮潜观赏天然珊瑚礁，体验矿泥浴与千年占婆文化。'
      },
      highlights: {
        vi: ['Cano cao tốc khám phá Vịnh San Hô – Làng Chài – Hòn Tằm', 'Lặn ống thở ngắm rạn san hô & đàn cá sắc màu', 'Trải nghiệm tắm bùn khoáng nóng phục hồi sức khỏe', 'Tham quan Tháp Bà Ponagar cổ kính & thưởng thức nem nướng Ninh Hòa'],
        en: ['Speedboat hopping: Coral Bay, Floating Fishing Village & Hon Tam', 'Snorkeling over vivid coral gardens', 'Rejuvenating mineral mud bath spa experience', 'Historic Ponagar Cham Towers & grilled pork rolls'],
        zh: ['快艇畅游珊瑚湾、海上渔村与蚕岛', '清澈海域浮潜近距离观赏五彩珊瑚与热带鱼', '舒享芽庄招牌热矿泥浆浴疗愈体验', '探访婆那加占婆古塔并品尝宁和烤肉卷']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Đón Cam Ranh – Tháp Bà Ponagar – Tắm bùn khoáng', desc: 'Nhận phòng khách sạn đường Trần Phú, tham quan Tháp Bà Ponagar thế kỷ VIII và thư giãn tắm bùn khoáng nóng.' },
          { day: 'Ngày 2', title: 'Cano 3 đảo Vịnh Nha Trang – Lặn ngắm san hô – BBQ hải sản', desc: 'Du ngoạn Vịnh San Hô, lặn biển, dùng bữa trưa hải sản trên bè nổi Làng Chài và nghỉ dưỡng bãi biển Hòn Tằm.' },
          { day: 'Ngày 3', title: 'Chùa Long Sơn – Nhà Yến Khánh Hòa – Tiễn khách', desc: 'Viếng tượng Phật Trắng chùa Long Sơn, tham quan quy trình nuôi yến sào và mua đặc sản biển.' }
        ],
        en: [
          { day: 'Day 1', title: 'Cam Ranh Arrival – Ponagar Towers – Mud Bath Spa', desc: 'Check in along Tran Phu Beachfront, explore ancient Cham temples, and soak in warm mineral mud.' },
          { day: 'Day 2', title: '3-Island Speedboat – Coral Snorkeling – Floating Seafood Lunch', desc: 'Snorkel clear bay waters, savor fresh seafood on a local raft, and relax at Hon Tam resort beach.' },
          { day: 'Day 3', title: 'Long Son Pagoda – Bird’s Nest House – Departure', desc: 'Visit Long Son White Buddha statue, learn about Khanh Hoa swiftlet nests, and transfer to airport.' }
        ],
        zh: [
          { day: '第1天', title: '抵达金兰 – 婆那加占婆塔 – 矿泥温泉浴', desc: '入住陈富滨海大道酒店，参观八世纪占婆古塔，傍晚体验热矿泥SPA。' },
          { day: '第2天', title: '快艇三岛出海 – 珊瑚浮潜 – 海上渔排海鲜餐', desc: '畅游黑岛珊瑚区浮潜，渔排现烹海鲜午餐，午后蚕岛沙滩休闲。' },
          { day: '第3天', title: '龙山寺白佛 – 庆和燕窝文化馆 – 送机', desc: '瞻仰龙山寺巨型白色坐佛，了解越南顶级燕窝工艺后送机返程。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao mặt biển Trần Phú (2 đêm)', 'Cano cao tốc + kính lặn ống thở + vé tắm bùn khoáng', 'Vé tham quan Tháp Bà Ponagar & bãi biển Hòn Tằm', '05 bữa ăn chính (có 1 tiệc hải sản Làng Chài)'],
        en: ['2 nights at 4-star Tran Phu sea-view hotel', 'Speedboat, snorkeling gear & mineral mud bath pass', 'Ponagar Towers & Hon Tam island admission', '5 main meals including Floating Village seafood feast'],
        zh: ['芽庄陈富路海景四星酒店2晚', '出海快艇、浮潜装备及矿泥浴体验券', '婆那加占婆塔与蚕岛登岛门票', '5顿特色正餐（含海上渔排海鲜大餐）']
      }
    },
    {
      id: 'tour-trung-03',
      slug: 'tour-08-da-lat',
      pageUrl: 'tours/tour-08-da-lat.html',
      region: 'trung',
      featured: false,
      image: 'assets/images/tour-trung-03.jpg',
      gallery: ['assets/images/tour-trung-03.jpg', 'assets/images/tour-trung-03-g1.webp', 'assets/images/tour-trung-03-g2.png', 'assets/images/tour-trung-03-g3.png'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 3900000,
      childPriceVnd: 2260000, // ~57.9%
      rating: 4.9,
      reviewsCount: 289,
      departureHub: { vi: 'TP.HCM / Liên Khương', en: 'HCMC / Lien Khuong', zh: '胡志明市 / 联姜' },
      departures: ['2026-12-04', '2026-12-11', '2026-12-18', '2026-12-25', '2027-01-02', '2027-01-16', '2027-02-05'],
      name: {
        vi: 'Đà Lạt – Thành Phố Ngàn Hoa, Đồi Chè Cầu Đất & Săn Mây',
        en: 'Da Lat – City of Flowers, Cau Dat Tea Hills & Cloud Hunting',
        zh: '大叻千花之城、求达茶山与浪漫追云之旅'
      },
      location: { vi: 'Lâm Đồng · Đà Lạt · Hồ Tuyền Lâm · Cầu Đất', en: 'Lam Dong · Da Lat · Tuyen Lam Lake', zh: '林同 · 大叻 · 泉林湖 · 求达茶山' },
      summary: {
        vi: 'Đón bình minh săn mây Cầu Đất, thăm Thiền viện Trúc Lâm ven hồ Tuyền Lâm, kiến trúc Pháp cổ và thưởng thức lẩu gà lá é.',
        en: 'Chase sunrise clouds over Cau Dat tea hills, visit Truc Lam Zen Monastery by Tuyen Lam Lake, and enjoy crisp highland air.',
        zh: '赴求达茶山迎接梦幻日出云海，游览泉林湖竹林禅院、法式古建，品尝大叻罗勒叶鸡火锅。'
      },
      highlights: {
        vi: ['Săn mây sáng sớm tại Đồi Chè Cầu Đất & cối xay gió', 'Chèo SUP/dạo thuyền Hồ Tuyền Lâm & Thiền Viện Trúc Lâm', 'Tham quan Ga Đà Lạt cổ, Dinh Bảo Đại & Quảng trường Lâm Viên', 'Thưởng thức buffet rau không giới hạn & lẩu gà lá é Đà Lạt'],
        en: ['Early sunrise cloud hunting at Cau Dat Tea Farm', 'Tuyen Lam Lake pine forest & Truc Lam Zen Monastery', 'Historic Da Lat Railway Station & Bao Dai Summer Palace', 'Unlimited fresh highland veggie hotpot & basil chicken'],
        zh: ['清晨求达茶园观风车云海日出', '泛舟泉林湖畔松林与竹林禅院', '打卡百年大叻火车站、保大行宫与春香湖', '畅享高原有机蔬菜自助与大叻特色鸡锅']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Đến Đà Lạt – Hồ Xuân Hương – Ga Cổ – Chợ Đêm', desc: 'Check-in Quảng trường Lâm Viên, tham quan Ga Đà Lạt cổ nhất Đông Dương và dạo chợ đêm thưởng thức sữa đậu nành nóng.' },
          { day: 'Ngày 2', title: 'Săn mây Cầu Đất – Vườn Dâu Công Nghệ Cao – Hồ Tuyền Lâm', desc: 'Đón biển mây sớm mai, thưởng thức cà phê Arabica Cầu Đất, hái dâu tây chín mọng và vãn cảnh Thiền viện Trúc Lâm.' },
          { day: 'Ngày 3', title: 'Thác Datanla – Làng Hoa Vạn Thành – Chia tay Đà Lạt', desc: 'Trải nghiệm máng trượt xuyên rừng thông tại Datanla, tham quan vườn hoa và mua mứt đặc sản trước khi rời cao nguyên.' }
        ],
        en: [
          { day: 'Day 1', title: 'Da Lat Arrival – Old Railway Station – Night Market', desc: 'Visit Lam Vien Square, Indochina’s oldest cog railway station, and sip warm soy milk at the night market.' },
          { day: 'Day 2', title: 'Cau Dat Cloud Hunting – Strawberry Farm – Tuyen Lam Lake', desc: 'Catch sunrise clouds over tea ridges, brew highland Arabica, pick strawberries, and visit Truc Lam Monastery.' },
          { day: 'Day 3', title: 'Datanla Waterfall – Van Thanh Flower Village – Departure', desc: 'Ride the alpine coaster through pine trees, stroll flower greenhouses, and head home.' }
        ],
        zh: [
          { day: '第1天', title: '抵达大叻 – 百年火车站 – 大叻夜市', desc: '打卡林园广场与法式老火车站，夜晚逛大叻夜市喝热豆浆吃烤米纸。' },
          { day: '第2天', title: '求达茶山追云 – 高山草莓园 – 泉林湖', desc: '清晨追云海品阿拉比卡现磨咖啡，体验采摘高山草莓并漫游泉林湖。' },
          { day: '第3天', title: '达坦拉瀑布 – 万成花村 – 返程', desc: '体验穿梭松林的森林过山车，游览缤纷花海后满载而归。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao trung tâm gần Hồ Xuân Hương (2 đêm)', 'Xe du lịch đưa đón + xe chuyên dụng săn mây Cầu Đất', 'Vé tham quan toàn tuyến & 01 lượt máng trượt Datanla', '05 bữa ăn chính (buffet rau + lẩu gà lá é)'],
        en: ['2 nights at 4-star central hotel near Xuan Huong Lake', 'Coach transport + early-morning Cau Dat cloud-hunting van', 'All entrance fees + 1 Datanla alpine coaster ride', '5 main meals (highland veggie buffet + basil chicken hotpot)'],
        zh: ['春香湖畔四星级酒店2晚含早', '全程专车及求达茶山追云接驳车', '所有景点门票及达坦拉森林过山车体验1次', '5顿特色餐（含高原蔬菜火锅与罗勒鸡锅）']
      }
    },
    {
      id: 'tour-trung-04',
      slug: 'tour-09-buon-ma-thuot',
      pageUrl: 'tours/tour-09-buon-ma-thuot.html',
      region: 'trung',
      featured: false,
      image: 'assets/images/tour-trung-04.png',
      gallery: ['assets/images/tour-trung-04.png', 'assets/images/tour-trung-04-g1.png', 'assets/images/tour-trung-04-g2.png'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 4150000,
      childPriceVnd: 2610000, // ~62.9%
      rating: 4.8,
      reviewsCount: 109,
      departureHub: { vi: 'Buôn Ma Thuột / TP.HCM', en: 'Buon Ma Thuot / HCMC', zh: '邦美蜀 / 胡志明市' },
      departures: ['2026-12-09', '2026-12-16', '2026-12-23', '2027-01-06', '2027-01-20', '2027-02-10'],
      name: {
        vi: 'Buôn Ma Thuột – Thủ Phủ Cà Phê, Thác Dray Nur & Hồ Lắk',
        en: 'Buon Ma Thuot – Coffee Capital, Dray Nur Waterfall & Lak Lake',
        zh: '邦美蜀咖啡之都、德雷努尔瀑布与拉克湖文化游'
      },
      location: { vi: 'Đắk Lắk · Buôn Ma Thuột · Buôn Đôn · Hồ Lắk', en: 'Dak Lak · Buon Ma Thuot · Lak Lake', zh: '得乐 · 邦美蜀 · 本敦 · 拉克湖' },
      summary: {
        vi: 'Khám phá Bảo tàng Thế giới Cà phê kiến trúc nhà dài, chiêm ngưỡng thác Dray Nur hùng vĩ và giao lưu cồng chiêng Tây Nguyên.',
        en: 'Explore the World Coffee Museum, stand before roaring Dray Nur Waterfall, cruise Lak Lake, and experience UNESCO Gong heritage.',
        zh: '打卡独具长屋美学的世界咖啡博物馆，震撼观瞻德雷努尔大瀑布，聆听世界非遗西原铜锣乐。'
      },
      highlights: {
        vi: ['Check-in Bảo tàng Thế giới Cà phê & thưởng thức cà phê Robusta nguyên bản', 'Chinh phục cụm thác Dray Nur – Dray Sáp hùng vĩ nhất Tây Nguyên', 'Thăm Buôn Đôn cầu treo sông Sêrêpốk & nhà sàn cổ 130 năm', 'Đêm lửa trại cồng chiêng, rượu cần & gà nướng cơm lam'],
        en: ['World Coffee Museum architecture & specialty Robusta tasting', 'Majestic Dray Nur Waterfall mist walk', 'Buon Don suspension bridge & 130-year traditional stilt house', 'UNESCO Central Highlands Gong evening & bamboo-tube rice'],
        zh: ['世界咖啡博物馆建筑打卡与精品罗布斯塔咖啡品鉴', '近距离感受西原最壮观的德雷努尔大瀑布', '游览本敦吊桥与130年历史传统高脚长屋', '非遗铜锣篝火晚会、竹筒饭与炭烤山鸡']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Buôn Ma Thuột – Bảo tàng Thế giới Cà phê – Buôn Ako Dhong', desc: 'Tham quan không gian kiến trúc cà phê đẳng cấp, dạo buôn làng Ê Đê giàu bản sắc giữa lòng phố núi.' },
          { day: 'Ngày 2', title: 'Thác Dray Nur – Khu du lịch Buôn Đôn – Đêm Cồng Chiêng', desc: 'Chiêm ngưỡng màn nước trắng xóa tại Dray Nur, vượt cầu treo sông Sêrêpốk và hòa nhịp cồng chiêng bên ánh lửa.' },
          { day: 'Ngày 3', title: 'Hồ Lắk – Chèo thuyền độc mộc – Chùa Sắc Tứ Khải Đoan', desc: 'Ngắm bình minh Hồ Lắk mênh mông, viếng ngôi chùa lớn nhất Đắk Lắk và mua cà phê rang mộc trước khi tiễn đoàn.' }
        ],
        en: [
          { day: 'Day 1', title: 'Arrival – World Coffee Museum – Ako Dhong Ede Village', desc: 'Discover global coffee heritage and walk among preserved Ede longhouses inside Buon Ma Thuot.' },
          { day: 'Day 2', title: 'Dray Nur Waterfall – Buon Don – Gong Cultural Night', desc: 'Feel the roar of Dray Nur Falls, cross Serepok River suspension bridges, and join evening Gong music.' },
          { day: 'Day 3', title: 'Lak Lake Sunrise – Khai Doan Pagoda – Farewell', desc: 'Peaceful morning by Lak Lake, visit Khai Doan imperial pagoda, and shop for roasted highland beans.' }
        ],
        zh: [
          { day: '第1天', title: '抵达邦美蜀 – 世界咖啡博物馆 – 埃德族古村', desc: '探访世界咖啡文化展馆，漫步保存完好的埃德族长屋村落。' },
          { day: '第2天', title: '德雷努尔瀑布 – 本敦吊桥 – 铜锣篝火之夜', desc: '观览气势磅礴的瀑布奇观，走过河上吊桥，夜晚围炉欣赏传统铜锣演奏。' },
          { day: '第3天', title: '拉克湖晨景 – 启端古寺 – 采购咖啡返程', desc: '欣赏高原最大天然湖拉克湖日出，参拜古寺并选购现烘咖啡豆。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao trung tâm Buôn Ma Thuột (2 đêm)', 'Vé Bảo tàng Thế giới Cà phê, thác Dray Nur, Buôn Đôn & Hồ Lắk', 'Chương trình giao lưu Cồng Chiêng Tây Nguyên', '05 bữa ăn chính (có gà nướng bản Đôn & cơm lam)'],
        en: ['2 nights at 4-star central Buon Ma Thuot hotel', 'World Coffee Museum, Dray Nur, Buon Don & Lak Lake tickets', 'UNESCO Highland Gong cultural performance', '5 main meals including bamboo rice & roasted village chicken'],
        zh: ['邦美蜀市中心四星酒店2晚', '世界咖啡博物馆、大瀑布、本敦及拉克湖门票', '西原非遗铜锣文化晚会体验', '5顿特色正餐（含本敦烤鸡与竹筒饭）']
      }
    },
    {
      id: 'tour-trung-05',
      slug: 'tour-10-pleiku-kon-tum',
      pageUrl: 'tours/tour-10-pleiku-kon-tum.html',
      region: 'trung',
      featured: false,
      image: 'assets/images/tour-trung-05.png',
      gallery: ['assets/images/tour-trung-05.png', 'assets/images/tour-trung-05-g1.jpg', 'assets/images/tour-trung-05-g2.jpg'],
      durationDays: 4,
      durationLabel: { vi: '4 ngày 3 đêm', en: '4 Days 3 Nights', zh: '4天3晚' },
      adultPriceVnd: 5100000,
      childPriceVnd: 3420000, // ~67.1%
      rating: 4.8,
      reviewsCount: 87,
      departureHub: { vi: 'Pleiku / Đà Nẵng', en: 'Pleiku / Da Nang', zh: '波来古 / 岘港' },
      departures: ['2026-12-12', '2026-12-20', '2027-01-04', '2027-01-18', '2027-02-01', '2027-02-22'],
      name: {
        vi: 'Bắc Tây Nguyên – Biển Hồ Pleiku, Nhà Thờ Gỗ Kon Tum & Măng Đen',
        en: 'Northern Highlands – Pleiku Crater Lake, Kon Tum Wooden Church & Mang Den',
        zh: '北西原秘境 – 波来古火山湖、昆嵩木教堂与芒登森林'
      },
      location: { vi: 'Gia Lai · Kon Tum · Biển Hồ T’Nưng · Măng Đen', en: 'Gia Lai · Kon Tum · Bien Ho · Mang Den', zh: '嘉莱 · 昆嵩 · 德嫩火山湖 · 芒登' },
      summary: {
        vi: 'Ngắm "đôi mắt Pleiku" Biển Hồ T’Nưng xanh thẳm, thăm Nhà thờ Gỗ Kon Tum hơn 110 năm tuổi và hít thở khí trời se lạnh Măng Đen.',
        en: 'Gaze into volcanic Bien Ho Crater Lake, admire Kon Tum’s 110-year rosewood church, and unwind in misty Mang Den pine sanctuary.',
        zh: '探访清澈火山口湖波来古海湖、百年全木结构昆嵩大教堂，并沉醉于凉爽静谧的芒登松林。'
      },
      highlights: {
        vi: ['Biển Hồ T’Nưng (mắt ngọc Pleiku) & Hàng thông trăm tuổi', 'Nhà Thờ Gỗ Kon Tum hơn 110 năm tuổi & Cầu treo Kon Klor', 'Khám phá "Đà Lạt thứ hai" Măng Đen – Thác Pa Sỹ & Hồ Đăk Ke', 'Thưởng thức phở khô hai tô Gia Lai & gỏi lá Kon Tum 40 loại lá rừng'],
        en: ['Bien Ho Volcanic Lake & Century-Old Pine Avenue', '110-year Kon Tum Wooden Church & Kon Klor Bridge', 'Cool Mang Den pine paradise, Pa Sy Waterfall & Dak Ke Lake', 'Signature two-bowl Gia Lai dry pho & 40-herb forest salad'],
        zh: ['波来古德嫩火山湖与百年茶园松林大道', '110年历史昆嵩红木教堂与巴拿族高大荣屋', '探访“第二大叻”芒登松林、帕西瀑布与达克湖', '品尝嘉莱双碗干捞河粉与40种山野香草卷']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Đón Pleiku – Biển Hồ T’Nưng – Biển Hồ Chè – Chùa Minh Thành', desc: 'Tham quan hồ miệng núi lửa tuyệt đẹp, đồi chè cổ thụ trăm năm và ngôi chùa kiến trúc Á Đông tinh xảo.' },
          { day: 'Ngày 2', title: 'Pleiku – Nhà Thờ Gỗ Kon Tum – Nhà Rông Kon Klor – Măng Đen', desc: 'Chiêm ngưỡng Nhà Thờ Gỗ cà chít độc bản, thăm làng Ba Na rồi lên cao nguyên sinh thái Măng Đen.' },
          { day: 'Ngày 3', title: 'Măng Đen – Thác Pa Sỹ – Hồ Đăk Ke – Vườn Nông Nghiệp Sạch', desc: 'Dạo bước giữa rừng thông xanh mát, thăm thác Pa Sỹ và thưởng thức lẩu xuyên tiêu ấm áp.' },
          { day: 'Ngày 4', title: 'Măng Đen – Thưởng thức Phở Khô Gia Lai – Tiễn sân bay Pleiku', desc: 'Tận hưởng sáng se lạnh đại ngàn, thưởng thức phở khô hai tô trứ danh trước khi ra sân bay.' }
        ],
        en: [
          { day: 'Day 1', title: 'Pleiku Arrival – Bien Ho Lake – Tea Avenue – Minh Thanh Pagoda', desc: 'Explore Pleiku’s serene volcanic crater lake, century-old tea pines, and ornate Minh Thanh Pagoda.' },
          { day: 'Day 2', title: 'Kon Tum Wooden Church – Bahnar Rong House – Mang Den', desc: 'Visit the 1913 wooden cathedral and Kon Klor village before ascending into Mang Den forest town.' },
          { day: 'Day 3', title: 'Mang Den Pine Trails – Pa Sy Waterfall – Dak Ke Lake', desc: 'Stroll misty pine trails, visit Pa Sy Falls, and savor warm highland herbal hotpot.' },
          { day: 'Day 4', title: 'Morning Coffee – Gia Lai Dry Pho – Pleiku Departure', desc: 'Savor Gia Lai’s iconic two-bowl dry pho before smooth airport transfer.' }
        ],
        zh: [
          { day: '第1天', title: '抵达波来古 – 火山湖 – 百年茶林 – 明成寺', desc: '游览碧蓝火山湖与茶山松林，参观建筑精美的明成古寺。' },
          { day: '第2天', title: '昆嵩百年木教堂 – 巴拿族荣屋 – 前往芒登', desc: '欣赏1913年全木结构教堂与吊桥，午后乘车前往避暑胜地芒登。' },
          { day: '第3天', title: '芒登松林漫步 – 帕西瀑布 – 达克湖', desc: '呼吸清冽森林负氧离子，游览帕西瀑布与生态农场。' },
          { day: '第4天', title: '高原清晨咖啡 – 嘉莱双碗干粉 – 波来古送机', desc: '品尝地道嘉莱双碗干捞粉，随后送往机场结束旅程。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 3–4 sao tại Pleiku & resort sinh thái Măng Đen (3 đêm)', 'Xe du lịch đưa đón toàn tuyến Bắc Tây Nguyên', 'Vé tham quan toàn bộ điểm đến + HDV bản địa am hiểu văn hóa', '07 bữa chính đặc sản Gia Lai – Kon Tum'],
        en: ['3 nights in Pleiku hotel & Mang Den pine eco-resort', 'Private transport across Gia Lai & Kon Tum', 'All sightseeing tickets + cultural highland guide', '7 authentic Central Highlands main meals'],
        zh: ['波来古精品酒店与芒登松林度假村3晚住宿', '北西原全程空调专车接送', '全部景点门票及当地文化导游', '7顿嘉莱与昆嵩特色正餐']
      }
    },

    // ================= MIỀN NAM (5 TOURS) =================
    {
      id: 'tour-nam-01',
      slug: 'tour-11-sai-gon',
      pageUrl: 'tours/tour-11-sai-gon.html',
      region: 'nam',
      featured: true,
      image: 'assets/images/tour-nam-01.jpg',
      gallery: ['assets/images/tour-nam-01.jpg', 'assets/images/tour-nam-01-g1.jpg', 'assets/images/tour-nam-01-g2.jpg', 'assets/images/tour-nam-01-g3.webp'],
      durationDays: 2,
      durationLabel: { vi: '2 ngày 1 đêm', en: '2 Days 1 Night', zh: '2天1晚' },
      adultPriceVnd: 2290000,
      childPriceVnd: 1190000, // ~52.0% — urban family-friendly soft fare!
      rating: 4.8,
      reviewsCount: 205,
      departureHub: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', zh: '胡志明市' },
      departures: ['2026-12-05', '2026-12-12', '2026-12-19', '2026-12-26', '2027-01-03', '2027-01-17', '2027-02-07'],
      name: {
        vi: 'Sài Gòn Di Sản Đô Thị, Địa Đạo Củ Chi & Du Thuyền Sông Bạch Đằng',
        en: 'Saigon Urban Heritage, Cu Chi Tunnels & River Dinner Cruise',
        zh: '西贡城市遗产、古芝地道与西贡河夜景游轮'
      },
      location: { vi: 'TP. Hồ Chí Minh · Quận 1 · Củ Chi · Sông Sài Gòn', en: 'Ho Chi Minh City · District 1 · Cu Chi', zh: '胡志明市 · 第一郡 · 古芝 · 西贡河' },
      summary: {
        vi: 'Kết hợp nhịp sống năng động của TP.HCM với chiều sâu lịch sử Dinh Độc Lập, Địa đạo Củ Chi và bữa tối lung linh trên du thuyền sông Sài Gòn.',
        en: 'Pair Saigon’s iconic colonial landmarks and historic Cu Chi Tunnels with a sparkling evening dinner cruise along the Saigon River.',
        zh: '串联统一宫、百年邮局与传奇古芝地道，夜晚搭乘西贡河游轮在璀璨天际线下享用晚宴。'
      },
      highlights: {
        vi: ['Tham quan Dinh Độc Lập, Bưu điện Trung tâm & Nhà thờ Đức Bà', 'Khám phá hệ thống Địa đạo Củ Chi huyền thoại dưới lòng đất', 'Tiệc tối du thuyền 5 sao ngắm Landmark 81 & cầu Ba Son về đêm', 'Xe buýt 2 tầng mui trần dạo phố Sài Gòn rực rỡ'],
        en: ['Independence Palace, Central Post Office & Opera House', 'Explore historic underground network of Cu Chi Tunnels', 'Evening river dinner cruise overlooking Saigon’s glittering skyline', 'Open-top double-decker city sightseeing ride'],
        zh: ['参观统一宫、中央邮局与红教堂建筑群', '深入传奇地下工程古芝地道体验历史', '西贡河夜景游轮晚宴远眺地标81与巴山大桥', '敞篷双层观光巴士畅游西贡繁华街景']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'Di sản Quận 1 – Xe buýt 2 tầng – Du thuyền sông Sài Gòn', desc: 'Tham quan Dinh Độc Lập, Bưu điện Thành phố, Đường Sách Nguyễn Văn Bình; buổi tối lên du thuyền thưởng thức ẩm thực & nhạc sống.' },
          { day: 'Ngày 2', title: 'Địa đạo Củ Chi – Thưởng thức khoai mì muối mè – Chợ Bến Thành', desc: 'Khám phá đường hầm lịch sử Bến Dược, nếm khoai mì hấp nóng, chiều mua sắm đặc sản tại Chợ Bến Thành.' }
        ],
        en: [
          { day: 'Day 1', title: 'District 1 Landmarks – Double-Decker Bus – River Dinner Cruise', desc: 'Tour Independence Palace, Central Post Office, and Nguyen Van Binh Book Street before an illuminated Saigon River cruise.' },
          { day: 'Day 2', title: 'Cu Chi Tunnels – Steamed Cassava – Ben Thanh Market', desc: 'Explore Ben Duoc historic tunnels, sample wartime cassava & pandan tea, and browse Ben Thanh Market.' }
        ],
        zh: [
          { day: '第1天', title: '第一郡地标建筑 – 双层观光巴士 – 西贡河游轮晚宴', desc: '游览统一宫、百年邮局与书街，傍晚乘双层巴士并登船享西贡河璀璨夜宴。' },
          { day: '第2天', title: '古芝地道探秘 – 品尝木薯芝麻 – 滨城市场', desc: '探索神奇地下隧道群，品尝特色蒸木薯，午后于滨城市场自由选购伴手礼。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao trung tâm Quận 1 (1 đêm)', 'Vé du thuyền ăn tối sông Sài Gòn + vé xe buýt 2 tầng', 'Vé Dinh Độc Lập & khu di tích Địa đạo Củ Chi', '03 bữa ăn chính (có 1 tiệc tối du thuyền)'],
        en: ['1 night at 4-star District 1 central hotel', 'Saigon River dinner cruise + open-top city bus ticket', 'Independence Palace & Cu Chi Tunnels admission', '3 main meals including river cruise dinner'],
        zh: ['胡志明市第一郡四星级酒店1晚', '西贡河晚宴游轮票与双层观光巴士票', '统一宫与古芝地道门票', '3顿特色正餐（含游轮晚宴）']
      }
    },
    {
      id: 'tour-nam-02',
      slug: 'tour-12-tay-ninh',
      pageUrl: 'tours/tour-12-tay-ninh.html',
      region: 'nam',
      featured: false,
      image: 'assets/images/tour-nam-02.jpg',
      gallery: ['assets/images/tour-nam-02.jpg', 'assets/images/tour-nam-02-g1.webp', 'assets/images/tour-nam-02-g2.webp', 'assets/images/tour-nam-02-g3.jpg'],
      durationDays: 2,
      durationLabel: { vi: '2 ngày 1 đêm', en: '2 Days 1 Night', zh: '2天1晚' },
      adultPriceVnd: 2150000,
      childPriceVnd: 1290000, // 60.0%
      rating: 4.8,
      reviewsCount: 156,
      departureHub: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', zh: '胡志明市' },
      departures: ['2026-12-06', '2026-12-13', '2026-12-20', '2026-12-27', '2027-01-09', '2027-01-23', '2027-02-13'],
      name: {
        vi: 'Tây Ninh – Chinh Phục Nóc Nhà Nam Bộ Núi Bà Đen & Tòa Thánh',
        en: 'Tay Ninh – Ba Den Mountain Cloud Peak & Cao Dai Holy See',
        zh: '西宁黑婆山云顶缆车与高台教圣殿之旅'
      },
      location: { vi: 'Tây Ninh · Núi Bà Đen 986m · Tòa Thánh Cao Đài', en: 'Tay Ninh · Ba Den Peak 986m · Holy See', zh: '西宁 · 黑婆山986米 · 高台教圣殿' },
      summary: {
        vi: 'Đi cáp treo săn mây đỉnh Núi Bà Đen 986m chiêm bái tượng Phật Bà Tây Bổ Đà Sơn, thăm Tòa Thánh Tây Ninh và thưởng thức bánh tráng phơi sương.',
        en: 'Ascend Southern Vietnam’s highest peak by cable car, admire the monumental bronze Buddha, visit the colorful Cao Dai Holy See, and savor Tay Ninh specialties.',
        zh: '乘缆车登顶越南南部第一高峰黑婆山追云祈福，探访色彩斑斓的高台教圣殿，品尝西宁烤牛肉与露水米纸卷。'
      },
      highlights: {
        vi: ['Cáp treo hiện đại lên đỉnh Vân Sơn (986m) & Chùa Bà Đen', 'Chiêm bái Tượng Phật Bà bằng đồng cao nhất châu Á giữa biển mây', 'Tham quan kiến trúc kỳ vĩ Tòa Thánh Tây Ninh dự lễ Ngọ', 'Đặc sản bánh tráng phơi sương Trảng Bàng & bò tơ Tây Ninh'],
        en: ['Modern cable car to Van Son 986m cloud summit & Ba Den Pagoda', 'Asia’s tallest bronze Lady Buddha statue above the clouds', 'Ornate Cao Dai Holy See midday ceremony visit', 'Trang Bang dew-wetted rice paper & tender young beef'],
        zh: ['双线缆车畅游986米云山峰顶与灵山黑婆古寺', '瞻仰亚洲最高云端青铜佛母圣像', '探访建筑瑰丽的高台教大圣殿并观礼', '品尝壮旁露水米纸卷与西宁嫩烤小牛肉']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'TP.HCM – Tòa Thánh Tây Ninh – Vườn Nho Rừng – Bò Tơ', desc: 'Khởi hành sớm đến Tây Ninh dự lễ Ngọ tại Tòa Thánh, check-in vườn nho và thưởng thức đặc sản bò tơ nướng than hồng.' },
          { day: 'Ngày 2', title: 'Cáp treo Đỉnh Núi Bà Đen – Tượng Phật Di Lặc – Bánh tráng phơi sương', desc: 'Lên đỉnh Vân Sơn ngắm vườn hoa tulip/mây trắng, dùng buffet trên đỉnh núi và mua muối tôm, mãng cầu trước khi về TP.HCM.' }
        ],
        en: [
          { day: 'Day 1', title: 'HCMC – Cao Dai Holy See – Local Vineyard – Tay Ninh Beef', desc: 'Witness the midday ceremony at the Holy See, explore local orchards, and enjoy grilled young beef dinner.' },
          { day: 'Day 2', title: 'Ba Den Mountain Cable Car – Summit Buffet – Return', desc: 'Glide above the plains to 986m summit gardens, enjoy panoramic lunch, and return to HCMC.' }
        ],
        zh: [
          { day: '第1天', title: '胡志明市 – 高台教圣殿 – 田园果园 – 西宁烤牛肉', desc: '抵达西宁参观宏伟高台教圣殿，午后探访果园，晚餐享炭烤西宁嫩牛肉。' },
          { day: '第2天', title: '黑婆山缆车登顶 – 山顶云端自助餐 – 返程', desc: '乘缆车直达云端花海与佛像广场，享山顶自助餐，选购西宁虾盐后返回胡志明市。' }
        ]
      },
      includes: {
        vi: ['Xe du lịch đời mới khứ hồi TP.HCM – Tây Ninh', 'Khách sạn 4 sao trung tâm TP. Tây Ninh (1 đêm)', 'Vé cáp treo combo Đỉnh Vân Sơn + Chùa Hang khứ hồi', '03 bữa chính (có 1 bữa buffet trên đỉnh Núi Bà Đen)'],
        en: ['Round-trip modern coach HCMC – Tay Ninh', '1 night at 4-star Tay Ninh city hotel', 'Combo round-trip cable car (Summit + Pagoda)', '3 main meals including mountaintop buffet'],
        zh: ['胡志明市往返西宁空调旅游专车', '西宁市中心四星级酒店1晚', '黑婆山山顶+古寺往返套票缆车', '3顿特色正餐（含云顶自助午餐）']
      }
    },
    {
      id: 'tour-nam-03',
      slug: 'tour-13-vung-tau',
      pageUrl: 'tours/tour-13-vung-tau.html',
      region: 'nam',
      featured: false,
      image: 'assets/images/tour-nam-03.jpg',
      gallery: ['assets/images/tour-nam-03.jpg', 'assets/images/tour-nam-03-g1.jpg', 'assets/images/tour-nam-03-g2.jpg'],
      durationDays: 2,
      durationLabel: { vi: '2 ngày 1 đêm', en: '2 Days 1 Night', zh: '2天1晚' },
      adultPriceVnd: 1980000,
      childPriceVnd: 1050000, // ~53.0% — softest weekend beach rate!
      rating: 4.7,
      reviewsCount: 198,
      departureHub: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', zh: '胡志明市' },
      departures: ['2026-12-05', '2026-12-12', '2026-12-19', '2026-12-26', '2027-01-02', '2027-01-16', '2027-02-06'],
      name: {
        vi: 'Vũng Tàu – Nghỉ Dưỡng Biển Xanh, Hải Đăng Cổ & Mũi Nghinh Phong',
        en: 'Vung Tau – Coastal Retreat, Historic Lighthouse & Nghinh Phong Cape',
        zh: '头顿碧海休闲度假、百年灯塔与迎风角观海'
      },
      location: { vi: 'Bà Rịa – Vũng Tàu · Bãi Sau · Mũi Nghinh Phong', en: 'Ba Ria – Vung Tau · Back Beach · Lighthouse', zh: '巴地头顿 · 后滩 · 百年灯塔 · 迎风角' },
      summary: {
        vi: 'Kỳ nghỉ cuối tuần nhẹ nhàng chỉ cách Sài Gòn 2 giờ di chuyển: tắm biển Bãi Sau, ngắm hoàng hôn Mũi Nghinh Phong và thưởng thức bánh khọt trứ danh.',
        en: 'An effortless weekend seaside escape just 2 hours from Saigon: Back Beach swims, Nghinh Phong Cape breezes, and crispy Banh Khot.',
        zh: '距西贡仅两小时车程的惬意周末海滨度假：后滩踏浪、百年灯塔观日落与地道海鲜煎饼。'
      },
      highlights: {
        vi: ['Nghỉ dưỡng khách sạn sát biển Bãi Sau có hồ bơi vô cực', 'Check-in Cổng Trời Mũi Nghinh Phong & Tượng Chúa Kitô Vua', 'Lên Ngọn Hải Đăng cổ ngắm toàn cảnh thành phố biển lúc hoàng hôn', 'Thưởng thức bánh khọt Vũng Tàu, lẩu cá đuối & hải sản chợ đêm'],
        en: ['Beachfront stay on Back Beach with infinity pool', 'Nghinh Phong Sky Gate & Christ the King panoramic viewpoint', 'Sunset views from the 1862 Vung Tau Lighthouse', 'Crispy Banh Khot pancakes & fresh coastal seafood'],
        zh: ['入住后滩一线海景无边泳池酒店', '打卡迎风角天门与耶稣山全景地标', '登1862年百年灯塔俯瞰头顿海湾落日', '品尝招牌头顿鲜虾米饼与生猛海鲜火锅']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'TP.HCM – Đồi Cừu Suối Nghệ – Tắm biển Bãi Sau – Chợ đêm', desc: 'Ghé chụp ảnh đồi cừu dễ thương, nhận phòng sát biển, tự do tắm biển và thưởng thức lẩu cá đuối buổi tối.' },
          { day: 'Ngày 2', title: 'Mũi Nghinh Phong – Hải Đăng Vũng Tàu – Bạch Dinh – Về TP.HCM', desc: 'Đón gió biển buổi sáng, tham quan di tích Bạch Dinh trăm tuổi, ăn bánh khọt nóng giòn rồi khởi hành về Sài Gòn.' }
        ],
        en: [
          { day: 'Day 1', title: 'HCMC – Suoi Nghe Meadow – Back Beach – Night Seafood', desc: 'Stop at Suoi Nghe countryside, check into beachfront hotel, swim at Back Beach, and enjoy fresh seafood.' },
          { day: 'Day 2', title: 'Nghinh Phong Cape – Old Lighthouse – White Palace – Return', desc: 'Morning coastal views, explore colonial White Palace, taste crispy Banh Khot, and return to HCMC.' }
        ],
        zh: [
          { day: '第1天', title: '胡志明市 – 牧羊草场 – 后滩踏浪 – 海鲜夜市', desc: '沿途打卡田园牧羊场，午后海滩游泳戏水，晚间品尝头顿魔鬼鱼酸辣火锅。' },
          { day: '第2天', title: '迎风角 – 百年灯塔 – 白宫遗址 – 返回胡志明市', desc: '清晨登灯塔观海，参观百年法式白宫，品尝现煎脆米饼后返程。' }
        ]
      },
      includes: {
        vi: ['Xe Limousine/du lịch khứ hồi cao tốc Long Thành – Vũng Tàu', 'Khách sạn 4 sao sát biển Bãi Sau (1 đêm)', 'Vé tham quan Bạch Dinh & Đồi Cừu Suối Nghệ', '03 bữa ăn chính (có 1 bữa hải sản & bánh khọt đặc sản)'],
        en: ['Round-trip expressway coach HCMC – Vung Tau', '1 night at 4-star Back Beach hotel', 'White Palace & scenic stop admission tickets', '3 main meals including seafood dinner & Banh Khot'],
        zh: ['胡志明市往返头顿高速豪华旅游车', '后滩海景四星酒店1晚含早', '白宫遗址及沿途景点门票', '3顿特色正餐（含海鲜餐与招牌虾饼）']
      }
    },
    {
      id: 'tour-nam-04',
      slug: 'tour-14-mien-tay-can-tho',
      pageUrl: 'tours/tour-14-mien-tay-can-tho.html',
      region: 'nam',
      featured: false,
      image: 'assets/images/tour-nam-04.jpg',
      gallery: ['assets/images/tour-nam-04.jpg', 'assets/images/tour-nam-04-g1.jpg', 'assets/images/tour-nam-04-g2.jpg'],
      durationDays: 3,
      durationLabel: { vi: '3 ngày 2 đêm', en: '3 Days 2 Nights', zh: '3天2晚' },
      adultPriceVnd: 3250000,
      childPriceVnd: 1885000, // 58.0%
      rating: 4.9,
      reviewsCount: 243,
      departureHub: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', zh: '胡志明市' },
      departures: ['2026-12-06', '2026-12-13', '2026-12-20', '2026-12-28', '2027-01-10', '2027-01-24', '2027-02-14'],
      name: {
        vi: 'Miền Tây Sông Nước – Mỹ Tho, Bến Tre & Chợ Nổi Cái Răng Cần Thơ',
        en: 'Mekong Delta – My Tho, Ben Tre Coconut Canals & Cai Rang Floating Market',
        zh: '湄公河水乡 – 美托、槟椥椰林与芹苴丐冷水上市场'
      },
      location: { vi: 'Tiền Giang · Bến Tre · Cần Thơ · Chợ Nổi Cái Răng', en: 'Tien Giang · Ben Tre · Can Tho', zh: '前江 · 槟椥 · 芹苴 · 丐冷水上市场' },
      summary: {
        vi: 'Xuôi dòng sông Tiền chèo xuồng ba lá dưới rặng dừa nước Bến Tre, nghe đờn ca tài tử và đón bình minh nhộn nhịp tại Chợ nổi Cái Răng.',
        en: 'Paddle wooden sampans beneath Ben Tre coconut palms, listen to UNESCO southern folk music, and wake up at vibrant Cai Rang Floating Market.',
        zh: '乘手摇三板舟穿梭槟椥椰林水道，聆听南部才子弹唱，清晨探访热闹非凡的丐冷水上集市。'
      },
      highlights: {
        vi: ['Chèo xuồng ba lá xuyên rạch dừa nước xanh mát tại Bến Tre', 'Thưởng thức trái cây miệt vườn, mật ong hoa nhãn & Đờn Ca Tài Tử', 'Đón bình minh và ăn hủ tiếu lắc trên ghe tại Chợ Nổi Cái Răng', 'Tham quan Nhà cổ Bình Thủy & vườn ca cao sinh thái Cần Thơ'],
        en: ['Wooden sampan ride through shaded Ben Tre coconut canals', 'Orchard tropical fruits, honey tea & live Don Ca Tai Tu music', 'Sunrise boat excursion & noodle soup at Cai Rang Floating Market', 'Historic Binh Thuy Ancient House & Mekong eco-orchards'],
        zh: ['乘手摇小舟穿梭槟椥清幽水椰水道', '品尝热带果园鲜果、龙眼蜜茶并聆听南部才子弹唱', '清晨乘船逛丐冷水上市场品尝船上热汤粉', '探访百年平水古宅与有机可可园']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'TP.HCM – Chùa Vĩnh Tràng – Cồn Thới Sơn – Bến Tre – Cần Thơ', desc: 'Thăm ngôi chùa cổ Tiền Giang, đi thuyền sông Tiền qua cù lao, thăm lò kẹo dừa Bến Tre rồi tiến về Tây Đô Cần Thơ.' },
          { day: 'Ngày 2', title: 'Chợ Nổi Cái Răng – Lò hủ tiếu truyền thống – Cồn Sơn miệt vườn', desc: '5h30 khởi hành ngắm chợ nổi nhộn nhịp, tham quan cá lóc bay Cồn Sơn, làm bánh dân gian Nam Bộ và du thuyền Bến Ninh Kiều.' },
          { day: 'Ngày 3', title: 'Nhà cổ Bình Thủy – Thiền viện Trúc Lâm Phương Nam – Về TP.HCM', desc: 'Tham quan nhà cổ kiến trúc Đông Tây giao hòa, mua bánh pía & trái cây tươi về làm quà.' }
        ],
        en: [
          { day: 'Day 1', title: 'HCMC – Vinh Trang Pagoda – Ben Tre Canals – Can Tho', desc: 'Visit ornate Vinh Trang Pagoda, cruise Tien River islets, watch coconut candy crafting, and arrive in Can Tho.' },
          { day: 'Day 2', title: 'Cai Rang Floating Market – Con Son Eco Islet – Ninh Kieu Wharf', desc: 'Early sunrise floating market cruise, witness flying snakehead fish, bake traditional cakes, and enjoy Ninh Kieu night river.' },
          { day: 'Day 3', title: 'Binh Thuy Ancient House – Phuong Nam Monastery – Return', desc: 'Explore the 1870 Indochine mansion and tranquil southern monastery before returning to HCMC.' }
        ],
        zh: [
          { day: '第1天', title: '胡志明市 – 永长古寺 – 槟椥椰林 – 芹苴', desc: '参观前江永长寺，泛舟泰山岛品尝椰子糖与时令鲜果，傍晚抵达湄公河中心芹苴。' },
          { day: '第2天', title: '丐冷水上市场 – 昆山生态岛 – 宁桥码头夜市', desc: '清晨5:30泛舟水上集市喝咖啡吃河粉，午后登昆山岛体验做传统糕点，夜游宁桥码头。' },
          { day: '第3天', title: '平水百年古宅 – 南方竹林禅院 – 返回胡志明市', desc: '探访中西合璧古宅与宏伟禅院，采购热带水果与手信后返回胡志明市。' }
        ]
      },
      includes: {
        vi: ['Khách sạn 4 sao gần Bến Ninh Kiều Cần Thơ (2 đêm)', 'Thuyền máy sông Tiền, xuồng ba lá Bến Tre & tàu Chợ Nổi Cái Răng', 'Vé tham quan Cồn Sơn, Nhà cổ Bình Thủy & chương trình Đờn ca tài tử', '05 bữa ăn chính (có cá tai tượng chiên xù & lẩu mắm miền Tây)'],
        en: ['2 nights at 4-star hotel near Ninh Kieu Wharf', 'Tien River boat, Ben Tre sampan & Cai Rang morning boat', 'Con Son Islet, Binh Thuy House & folk music performance', '5 Mekong specialty meals including crispy elephant-ear fish'],
        zh: ['芹苴宁桥码头旁四星级酒店2晚', '前江游船、槟椥三板舟及丐冷水上市场早船', '昆山岛、平水古宅门票及才子弹唱欣赏', '5顿地道湄公河风味正餐（含脆炸象耳鱼）']
      }
    },
    {
      id: 'tour-nam-05',
      slug: 'tour-15-an-giang-bac-lieu',
      pageUrl: 'tours/tour-15-an-giang-bac-lieu.html',
      region: 'nam',
      featured: false,
      image: 'assets/images/tour-nam-05.jpg',
      gallery: ['assets/images/tour-nam-05.jpg', 'assets/images/tour-nam-05-g1.jpg', 'assets/images/tour-nam-05-g2.jpg', 'assets/images/tour-nam-05-g3.png'],
      durationDays: 4,
      durationLabel: { vi: '4 ngày 3 đêm', en: '4 Days 3 Nights', zh: '4天3晚' },
      adultPriceVnd: 4350000,
      childPriceVnd: 2740000, // ~63.0%
      rating: 4.8,
      reviewsCount: 132,
      departureHub: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', zh: '胡志明市' },
      departures: ['2026-12-10', '2026-12-17', '2026-12-26', '2027-01-08', '2027-01-22', '2027-02-11'],
      name: {
        vi: 'Hành Trình Cực Nam – Rừng Tràm An Giang, Chùa Khmer Sóc Trăng & Bạc Liêu',
        en: 'Deep Mekong Loop – An Giang Cajuput Forest, Soc Trang & Bac Lieu',
        zh: '越南极南风情 – 安江茶师森林、朔庄高棉古寺与薄寮风电海'
      },
      location: { vi: 'An Giang · Châu Đốc · Sóc Trăng · Bạc Liêu', en: 'An Giang · Chau Doc · Soc Trang · Bac Lieu', zh: '安江 · 朱笃 · 朔庄 · 薄寮' },
      summary: {
        vi: 'Trải nghiệm vùng đất giao thoa văn hóa Kinh – Khmer – Hoa – Chăm: đi tắc ráng xuyên rừng tràm Trà Sư, viếng chùa Som Rong và check-in điện gió Bạc Liêu.',
        en: 'Discover the rich cultural tapestry of Southern Vietnam: glide through Tra Su emerald cajuput forest, marvel at Khmer temples in Soc Trang, and visit Bac Lieu’s coastal wind farm.',
        zh: '深度感受京、高棉、华、占多元文化交融：穿行翠绿茶师白千层林湿地、探访朔庄高棉金寺并打卡薄寮海上风车阵。'
      },
      highlights: {
        vi: ['Đi tắc ráng & xuồng chèo xuyên thảm bèo xanh Rừng Tràm Trà Sư', 'Viếng Miếu Bà Chúa Xứ Núi Sam & chùa Hang Châu Đốc', 'Chiêm ngưỡng Chùa Som Rong, Chùa Chén Kiểu kiến trúc Khmer độc đáo', 'Thăm Nhà Công Tử Bạc Liêu & cánh đồng Điện Gió ven biển'],
        en: ['Motorboat & sampan glide through Tra Su duckweed cajuput sanctuary', 'Sam Mountain Lady Xu Temple & Chau Doc heritage', 'Stunning Khmer architecture at Som Rong & Chen Kieu Pagodas', 'Bac Lieu Prince Mansion & offshore Wind Turbine Field'],
        zh: ['乘船深入如绿毯般的茶师白千层生态湿地', '参拜安江山母庙并感受朱笃边境风情', '惊叹朔庄高棉风格的松荣大卧佛寺与瓷碗寺', '探访薄寮公子百年豪宅与壮观海上风电走廊']
      },
      itinerary: {
        vi: [
          { day: 'Ngày 1', title: 'TP.HCM – Châu Đốc – Núi Sam – Miếu Bà Chúa Xứ', desc: 'Khởi hành về miền biên giới Tây Nam, ngắm hoàng hôn trên đỉnh Núi Sam và viếng Miếu Bà Chúa Xứ linh thiêng.' },
          { day: 'Ngày 2', title: 'Rừng Tràm Trà Sư – Cầu tre vạn bước – Tiến về Sóc Trăng', desc: 'Ngồi xuồng lướt nhẹ trên thảm bèo xanh mướt ngắm chim trời, ăn trưa cá lóc nướng trui rồi di chuyển sang Sóc Trăng.' },
          { day: 'Ngày 3', title: 'Chùa Som Rong – Chùa Chén Kiểu – Nhà Công Tử & Điện Gió Bạc Liêu', desc: 'Chiêm ngưỡng tượng Phật Thích Ca nhập Niết Bàn dài 63m, ghé thăm Bạc Liêu check-in cánh đồng quạt gió trên biển.' },
          { day: 'Ngày 4', title: 'Khu lưu niệm Nhạc sĩ Cao Văn Lầu – Mua bánh Pía – Về TP.HCM', desc: 'Tìm hiểu cội nguồn bản Dạ Cổ Hoài Lang, ghé lò bánh Pía Sóc Trăng chính gốc trước khi trở về Sài Gòn.' }
        ],
        en: [
          { day: 'Day 1', title: 'HCMC – Chau Doc – Sam Mountain Sunset', desc: 'Drive to An Giang borderland, enjoy golden sunset over rice paddies from Sam Mountain, and visit Ba Chua Xu Shrine.' },
          { day: 'Day 2', title: 'Tra Su Cajuput Forest – Bamboo Bridge – Soc Trang', desc: 'Glide across emerald duckweed canals among nesting herons, enjoy grilled snakehead fish, and continue to Soc Trang.' },
          { day: 'Day 3', title: 'Khmer Temples – Bac Lieu Prince House & Coastal Wind Farm', desc: 'Admire the 63m reclining Buddha at Som Rong, visit porcelain-tiled Chen Kieu Pagoda, and stroll Bac Lieu’s seaside wind turbines.' },
          { day: 'Day 4', title: 'Cao Van Lau Memorial – Pia Cake Workshop – Return to HCMC', desc: 'Learn the story of Southern Cai Luong opera and bring home freshly baked Soc Trang Pia pastries.' }
        ],
        zh: [
          { day: '第1天', title: '胡志明市 – 朱笃 – 参山日落与圣母庙', desc: '前往西南边境安江，登参山俯瞰金色稻海落日并参观香火鼎盛的山母庙。' },
          { day: '第2天', title: '茶师湿地泛舟 – 万步竹桥 – 前往朔庄', desc: '乘舟穿行满目翠绿的浮萍湿地观水鸟，享特色烤黑鱼后赴朔庄。' },
          { day: '第3天', title: '松荣寺大卧佛 – 瓷碗寺 – 薄寮公子府与海上风电', desc: '朝圣63米宏伟卧佛与碎瓷镶嵌古寺，傍晚打卡薄寮海上白色风车长廊。' },
          { day: '第4天', title: '高文楼音乐纪念园 – 榴莲酥饼工坊 – 返回胡志明市', desc: '了解越南改良剧发源历史，采购新鲜出炉的朔庄榴莲饼后返程。' }
        ]
      },
      includes: {
        vi: ['Xe du lịch 29 chỗ đời mới suốt hành trình 4 tỉnh miền Tây', '03 đêm khách sạn 3–4 sao tại Châu Đốc, Sóc Trăng & Bạc Liêu', 'Vé tắc ráng + xuồng chèo Trà Sư, Nhà Công Tử & Điện Gió Bạc Liêu', '07 bữa ăn chính đặc sản bún nước lèo, lẩu cá linh bông điên điển'],
        en: ['Modern coach across 4 Mekong Delta provinces', '3 nights at 3–4 star hotels in Chau Doc, Soc Trang & Bac Lieu', 'Tra Su boat & sampan, Prince Mansion & Wind Farm tickets', '7 signature regional meals including Soc Trang noodle soup'],
        zh: ['全程舒适旅游大巴畅游湄公河四省', '朱笃、朔庄、薄寮精选酒店3晚住宿', '茶师湿地船票、公子府及海上风电观光门票', '7顿地道水乡正餐（含朔庄招牌鱼汤粉）']
      }
    }
  ];

  // 5 giai đoạn lịch sử du lịch Việt Nam cho trang lich-su.html
  const HISTORY_TIMELINE = [
    {
      era: '1900 – 1954',
      tag: { vi: 'Khởi nguồn', en: 'Origins', zh: '启蒙萌芽' },
      image: 'assets/images/history-01.jpg',
      title: {
        vi: 'Những tuyến tàu xuyên Việt & khu nghỉ dưỡng cao nguyên đầu tiên',
        en: 'Early Trans-Vietnam Railways & First Mountain Retreats',
        zh: '纵贯铁路贯通与首批高原避暑胜地诞生'
      },
      desc: {
        vi: 'Đầu thế kỷ XX, các tuyến đường sắt Bắc – Nam cùng những đô thị nghỉ dưỡng khí hậu mát mẻ như Sa Pa, Đà Lạt, Bà Nà và bãi biển Vũng Tàu được hình thành, đặt nền móng cho khái niệm du lịch nghỉ dưỡng và tham quan cảnh sắc tại Việt Nam.',
        en: 'In the early 20th century, the completion of the North–South railway alongside cool highland stations such as Sa Pa and Da Lat and coastal resorts like Vung Tau introduced organized leisure travel across Vietnam.',
        zh: '二十世纪初，南北纵贯铁路陆续贯通，沙巴、大叻等清凉高原避暑小镇与头顿海岸度假区相继兴建，奠定了越南现代观光与休闲旅游的雏形。'
      }
    },
    {
      era: '1960 – 1985',
      tag: { vi: 'Đặt nền móng', en: 'Foundation', zh: '行业奠基' },
      image: 'assets/images/history-02.webp',
      title: {
        vi: 'Thành lập ngành Du lịch Việt Nam & những hành trình về nguồn',
        en: 'Birth of Vietnam’s Tourism Sector & Heritage Journeys',
        zh: '越南旅游行业正式确立与红色文化之旅'
      },
      desc: {
        vi: 'Ngày 09/07/1960 đánh dấu sự ra đời của Công ty Du lịch Việt Nam. Sau ngày đất nước thống nhất 1975, những chuyến du lịch kết nối ba miền Bắc – Trung – Nam dần mở rộng, đưa du khách đến với di tích Điện Biên Phủ, cố đô, biển xanh và đồng bằng sông nước.',
        en: 'July 9, 1960 marked the official founding of Vietnam’s tourism industry. Following reunification in 1975, domestic routes uniting North, Central, and South expanded to honor historic sites and natural landscapes.',
        zh: '1960年7月9日越南旅游公司成立，标志国家旅游业正式启航。1975年南北统一后，串联北中南三地的国内探访与文化寻根路线迅速发展。'
      }
    },
    {
      era: '1986 – 2005',
      tag: { vi: 'Mở cửa & Di sản', en: 'UNESCO Era', zh: '开放与申遗' },
      image: 'assets/images/tour-bac-04.jpg',
      title: {
        vi: 'Đổi Mới hội nhập & tỏa sáng trên bản đồ Di sản UNESCO',
        en: 'Doi Moi Opening & Global UNESCO Heritage Recognition',
        zh: '革新开放与越南世界遗产惊艳全球'
      },
      desc: {
        vi: 'Công cuộc Đổi Mới mở cánh cửa đón bạn bè năm châu. Hàng loạt kỳ quan như Vịnh Hạ Long, Cố đô Huế, Hội An, Mỹ Sơn và Vườn Quốc gia Phong Nha – Kẻ Bàng liên tiếp được UNESCO vinh danh, đưa Việt Nam trở thành điểm đến văn hóa – thiên nhiên hấp dẫn hàng đầu châu Á.',
        en: 'Economic reforms welcomed international travelers while UNESCO recognized Ha Long Bay, Hue, Hoi An, and Phong Nha–Ke Bang, propelling Vietnam onto the global cultural travel map.',
        zh: '革新开放吸引全球旅人慕名而来，下龙湾、顺化古都、会安与风芽格邦接连入选世界遗产，使越南跃升为亚洲最具魅力的文化旅游目的地。'
      }
    },
    {
      era: '2006 – 2019',
      tag: { vi: 'Bứt phá hạ tầng', en: 'Modern Boom', zh: '设施腾飞' },
      image: 'assets/images/history-03.jpg',
      title: {
        vi: 'Kỷ nguyên cáp treo, du lịch trải nghiệm & khám phá vùng cao',
        en: 'Highland Adventures, Cable Cars & Experiential Tours',
        zh: '高原探险热潮与现代化文旅设施飞跃'
      },
      desc: {
        vi: 'Hạ tầng cao tốc, sân bay và những công trình biểu tượng như cáp treo Fansipan, Núi Bà Đen hay tuyến du lịch cộng đồng Hà Giang, Tây Nguyên giúp việc chạm tới đỉnh mây và tìm hiểu văn hóa bản địa trở nên an toàn, gần gũi với mọi gia đình.',
        en: 'Expressways, regional airports, iconic cable cars to Fansipan and Ba Den Peak, and community-led homestays in Ha Giang and the Central Highlands opened remote wonders to families worldwide.',
        zh: '高速公路、区域机场及番西邦、黑婆山等世界级缆车落成，加上河江与西原的特色民宿，让家庭游客也能轻松安全地深入云端秘境。'
      }
    },
    {
      era: '2020 – Nay',
      tag: { vi: 'Bền vững & Số hóa', en: 'Smart & Green', zh: '智慧与可持续' },
      image: 'assets/images/history-04.jpg',
      title: {
        vi: 'Du lịch xanh, đa ngôn ngữ & cá nhân hóa trải nghiệm',
        en: 'Sustainable Heritage, Multilingual Access & Digital Booking',
        zh: '绿色生态、多语种服务与数字化个性定制'
      },
      desc: {
        vi: 'Hôm nay, du lịch Việt Nam hướng tới phát triển xanh, tôn trọng văn hóa bản địa và ứng dụng công nghệ đặt tour trực tuyến đa ngôn ngữ, đa tiền tệ — giúp du khách trong nước và quốc tế dễ dàng thiết kế hành trình ba miền trọn vẹn chỉ trong vài cú chạm.',
        en: 'Today, Vietnamese tourism champions eco-conscious heritage preservation paired with seamless multilingual, multi-currency digital booking—bringing authentic three-region journeys to travelers everywhere.',
        zh: '如今，越南旅游全面迈向生态保护与数字化升级，通过多语言、多币种在线预订平台，让海内外游客一键规划专属于自己的越南三地深度文化之旅。'
      }
    }
  ];

  // Helper: phần trăm giá trẻ em riêng của từng tour
  function childPercent(tour) {
    if (!tour || !tour.adultPriceVnd) return 60;
    return Math.round((tour.childPriceVnd / tour.adultPriceVnd) * 100);
  }

  function findTour(id) {
    return TOURS.find(t => t.id === id) || null;
  }

  function toursByRegion(regionId) {
    return TOURS.filter(t => t.region === regionId);
  }

  return { AUDIO_TRACKS, REGIONS, VOUCHERS, TOURS, HISTORY_TIMELINE, childPercent, findTour, toursByRegion };
})();
