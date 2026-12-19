import automatedPosts from "@/content/seo/published.json";
import { Locale, site } from "@/lib/site";

export type BlogPost = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  eyebrow: string;
  date: string;
  modifiedDate?: string;
  readTime: string;
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string }[];
  alternateGroup?: string;
  faq?: { question: string; answer: string }[];
  keywords: string[];
  intro: string;
  sections: { heading: string; body: string }[];
  cta: string;
  relatedLinks?: { label: string; href: string }[];
};

const sharedDate = "2026-05-20";
const seoExpansionDate = "2026-06-10";
const contentClusterDate = "2026-06-11";
const storeGuideDate = "2026-06-20";
const doyaCoinDate = "2026-06-21";
const luggageStorageDate = "2026-07-24";
const veganMenuDate = "2026-07-24";
const rainyDayJjambbongDate = "2026-07-25";
const coldNoodlesDate = "2026-07-27";
const koreanChineseRestaurantDate = "2026-07-27";
const deliveryClusterDate = "2026-07-27";
const district1BestRestaurantDate = "2026-07-28";
const vietnameseBlackBeanNoodlesDate = "2026-07-28";
const champongSeoClusterDate = "2026-07-28";
const doyaJjambbongDifferenceDate = "2026-07-28";
const koreanRestaurantHoChiMinhDate = "2026-07-29";
const koreanColdNoodlesVietnameseDate = "2026-07-29";
const koreanSpicyNoodlesVietnameseDate = "2026-07-29";
const koreanFoodNearMeDate = "2026-07-29";
const chineseFoodNearMeDate = "2026-07-29";
const lateNightWhatToEatVietnameseDate = "2026-07-29";
const spicyNoodleClusterDate = "2026-07-29";
const chineseJajangmyeonChamponDate = "2026-08-06";
const karaokeAfterHangoverFoodDate = "2026-08-15";

export const blogPosts: BlogPost[] = [
  ...(automatedPosts as BlogPost[]),
  {
    locale: "ko",
    slug: "ho-chi-minh-karaoke-after-hangover-jjambbong-district-1",
    title: "호치민 가라오케 이후 가기 좋은 해장집: 1군 도야짬뽕 야식 가이드",
    description:
      `호치민 가라오케 후 해장, 야식, 뜨거운 국물, 짬뽕을 찾는 분들을 위한 1군 해장 맛집 가이드. 도야짬뽕은 ${site.openingHoursText.ko} 운영하며 짬뽕, 짜장면, 탕수육을 제공합니다.`,
    eyebrow: "호치민 가라오케 후 해장",
    date: karaokeAfterHangoverFoodDate,
    modifiedDate: "2026-12-18",
    readTime: "5분",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "호치민 가라오케 후 해장하기 좋은 도야짬뽕 1군 야식 매장",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "호치민 가라오케 후 먹기 좋은 해물짬뽕" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "가라오케 후 맵지 않게 먹기 좋은 도야 짜장면" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "호치민 1군 야식으로 나눠 먹기 좋은 탕수육" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "호치민 1군 도야짬뽕 외관" }
    ],
    alternateGroup: "karaoke-after-hangover-food",
    keywords: [
      "호치민 가라오케",
      "호치민 가라오케 후",
      "호치민 가라오케 해장",
      "호치민 해장 맛집",
      "호치민 1군 야식",
      "호치민 짬뽕",
      "부이비엔 해장",
      "호치민 새벽 식당",
      "호치민 한식당",
      "도야짬뽕"
    ],
    intro:
      "호치민에서 가라오케, 술자리, 늦은 모임 이후에는 결국 따뜻한 국물이나 든든한 야식이 생각납니다. 1군 중심에 있는 도야짬뽕은 짬뽕, 짜장면, 탕수육, 군만두처럼 함께 먹기 좋은 한국식 중화요리를 제공해 가라오케 이후 해장집이나 야식집을 찾는 손님에게 잘 맞습니다.",
    sections: [
      {
        heading: "1. 가라오케 이후에는 뜨거운 국물이 먼저 생각납니다",
        body:
          "늦은 시간까지 노래하고 이동하다 보면 자극적인 안주보다 따뜻한 국물이 편하게 느껴질 때가 많습니다. 도야짬뽕의 짬뽕은 빨간 국물, 면, 채소, 고기와 해산물 풍미가 있어 해장 메뉴를 찾는 검색 의도와 잘 맞습니다."
      },
      {
        heading: "2. 매운 메뉴와 안 매운 메뉴를 같이 고를 수 있습니다",
        body:
          "일행 모두가 같은 매운맛을 원하는 것은 아닙니다. 매운 국물이 필요하면 도야짬뽕이나 해물짬뽕, 맵지 않은 메뉴가 필요하면 짜장면, 볶음밥, 탕수육, 군만두를 함께 주문할 수 있습니다."
      },
      {
        heading: "3. 1군 중심 위치라 이동이 쉽습니다",
        body:
          "도야짬뽕은 77i Bùi Thị Xuân, District 1에 있어 부이비엔, 팜응우라오, 벤탄시장, 1군 호텔가에서 접근하기 좋습니다. 호치민 가라오케 후 식당, 호치민 1군 야식, 부이비엔 근처 해장 검색과 연결하기 좋은 위치입니다."
      },
      {
        heading: "4. 새벽까지 운영하는 늦은 식사 선택지",
        body:
          `사이트 최신 매장 정보 기준 도야짬뽕은 ${site.openingHoursText.ko} 운영합니다. 늦은 시간 방문 전에는 전화 또는 Zalo 084 337 7788로 좌석과 주문 가능 여부를 확인하면 더 편합니다.`
      },
      {
        heading: "5. 포장과 배달 문의도 가능합니다",
        body:
          "밖에 더 이동하기 싫다면 전화 또는 Zalo로 포장과 배달을 문의할 수 있습니다. 매장 반경 약 5km 이내 무료 배달 가능 여부는 시간, 위치, 주문 상황에 따라 확인이 필요합니다."
      }
    ],
    faq: [
      {
        question: "호치민 가라오케 후 해장하기 좋은 메뉴는 무엇인가요?",
        answer:
          "뜨거운 국물을 원하면 짬뽕이나 해물짬뽕이 잘 맞고, 맵지 않은 메뉴가 필요하면 짜장면, 볶음밥, 탕수육, 군만두를 고를 수 있습니다."
      },
      {
        question: "도야짬뽕은 몇 시까지 하나요?",
        answer:
          `사이트 최신 정보 기준 ${site.openingHoursText.ko} 운영합니다. 늦은 시간에는 전화 또는 Zalo 084 337 7788로 확인하는 것이 좋습니다.`
      },
      {
        question: "부이비엔이나 1군 호텔가에서 가까운가요?",
        answer:
          "네. 도야짬뽕은 77i Bùi Thị Xuân, District 1에 있어 부이비엔, 팜응우라오, 벤탄시장, 1군 호텔가에서 이동하기 좋습니다."
      },
      {
        question: "가라오케 후 배달도 가능한가요?",
        answer:
          "전화 또는 Zalo 084 337 7788로 포장과 배달을 문의할 수 있습니다. 약 5km 이내 무료 배달 가능 여부는 상황에 따라 확인됩니다."
      }
    ],
    cta:
      "호치민 가라오케 이후 해장 짬뽕이나 야식이 필요하다면 도야짬뽕 1군 매장으로 오시거나 전화/Zalo 084 337 7788로 문의하세요."
  },
  {
    locale: "vi",
    slug: "sau-karaoke-o-ho-chi-minh-an-gi-mi-cay-doya",
    title: "Sau karaoke ở Hồ Chí Minh ăn gì? Mì cay, món nóng và giải rượu tại DOYA",
    description:
      "Tìm quán ăn sau karaoke ở Hồ Chí Minh, ăn khuya Quận 1, món nóng sau khi uống hoặc mì cay Hàn Quốc? DOYA JJAMBBONG gần Bùi Viện phục vụ jjambbong, mì tương đen, tangsuyuk và giao hàng.",
    eyebrow: "Sau karaoke ăn gì",
    date: karaokeAfterHangoverFoodDate,
    modifiedDate: "2026-12-18",
    readTime: "5 phút",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "Sau karaoke ở Hồ Chí Minh ăn mì cay Hàn Quốc tại DOYA JJAMBBONG Quận 1",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Mì cay Hàn Quốc nóng sau karaoke ở Quận 1" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Mì tương đen không cay cho bữa khuya sau karaoke" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk món chia sẻ sau karaoke ở Hồ Chí Minh" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG 77i Bùi Thị Xuân Quận 1" }
    ],
    alternateGroup: "karaoke-after-hangover-food",
    keywords: [
      "karaoke Hồ Chí Minh",
      "sau karaoke ăn gì",
      "ăn sau karaoke Quận 1",
      "ăn khuya sau karaoke",
      "món giải rượu Hàn Quốc",
      "mì cay Hàn Quốc Quận 1",
      "ăn khuya Quận 1",
      "quán ăn khuya gần Bùi Viện",
      "món nóng sau khi uống",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Sau karaoke hoặc một buổi tối đi chơi ở Quận 1, nhiều người muốn tìm món nóng, dễ ăn và đủ no. DOYA JJAMBBONG tại 77i Bùi Thị Xuân phục vụ món Hàn-Trung như mì cay jjambbong, mì tương đen, tangsuyuk và mandu, phù hợp cho khách tìm quán ăn sau karaoke, ăn khuya hoặc món nóng sau khi uống.",
    sections: [
      {
        heading: "1. Mì cay nóng hợp sau karaoke",
        body:
          "Jjambbong là món mì cay Hàn Quốc có nước dùng đỏ, rau, mì và vị hải sản. Món này phù hợp khi bạn muốn một bữa nóng, no và rõ vị sau khi hát karaoke hoặc đi chơi khuya."
      },
      {
        heading: "2. Có lựa chọn không cay cho cả nhóm",
        body:
          "Nếu trong nhóm có người không ăn cay, mì tương đen jajangmyeon, cơm chiên, mandu hoặc tangsuyuk là lựa chọn dễ gọi hơn. Một bàn có thể gọi cả món cay và không cay để chia sẻ."
      },
      {
        heading: "3. Gần Bùi Viện, Phạm Ngũ Lão và Bến Thành",
        body:
          "Vị trí Quận 1 giúp DOYA phù hợp với các tìm kiếm như ăn sau karaoke Quận 1, ăn khuya gần Bùi Viện, món Hàn gần Bến Thành hoặc quán ăn khuya Hồ Chí Minh."
      },
      {
        heading: `4. ${site.openingHoursText.vi}`,
        body:
          `Theo thông tin mới nhất trên website, DOYA mở cửa ${site.openingHoursText.vi}. Nếu đến muộn, bạn nên gọi hoặc nhắn Zalo 084 337 7788 để xác nhận bàn và món còn phục vụ.`
      },
      {
        heading: "5. Có thể hỏi takeaway và giao hàng",
        body:
          "Nếu không muốn di chuyển thêm sau karaoke, bạn có thể gọi hoặc nhắn Zalo để hỏi takeaway và giao hàng. Giao miễn phí trong bán kính khoảng 5km có thể áp dụng tùy thời điểm, vị trí và đơn hàng."
      }
    ],
    faq: [
      {
        question: "Sau karaoke ở Quận 1 nên ăn gì?",
        answer:
          "Bạn có thể chọn mì cay Hàn Quốc jjambbong, mì tương đen, tangsuyuk, mandu hoặc cơm chiên nếu muốn món nóng và no bụng."
      },
      {
        question: "DOYA mở đến mấy giờ?",
        answer:
          `Theo thông tin trên website, DOYA mở cửa ${site.openingHoursText.vi}. Nên gọi hoặc nhắn Zalo 084 337 7788 khi đến muộn.`
      },
      {
        question: "DOYA có gần Bùi Viện không?",
        answer:
          "DOYA ở 77i Bùi Thị Xuân, Quận 1, thuận tiện từ Bùi Viện, Phạm Ngũ Lão, Bến Thành và khu khách sạn trung tâm."
      },
      {
        question: "Có giao hàng sau karaoke không?",
        answer:
          "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway và giao hàng trong bán kính khoảng 5km nếu phù hợp."
      }
    ],
    cta:
      "Sau karaoke chưa biết ăn gì ở Quận 1? Ghé DOYA JJAMBBONG hoặc gọi/Zalo 084 337 7788 để hỏi mì cay, món nóng, takeaway và giao hàng."
  },
  {
    locale: "en",
    slug: "after-karaoke-ho-chi-minh-hangover-food-district-1",
    title: "After karaoke in Ho Chi Minh City: late-night Korean hangover food in District 1",
    description:
      "Looking for food after karaoke in Ho Chi Minh City? DOYA JJAMBBONG in District 1 serves Korean spicy noodles, jjambbong, jajangmyeon, tangsuyuk, takeaway, and delivery questions near Bui Vien and Ben Thanh.",
    eyebrow: "After karaoke food",
    date: karaokeAfterHangoverFoodDate,
    modifiedDate: "2026-12-18",
    readTime: "5 min",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "After karaoke in Ho Chi Minh City late night Korean hangover food at DOYA JJAMBBONG",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Korean spicy seafood noodles after karaoke in District 1" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Jajangmyeon Korean black bean noodles for late night food" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk Korean sweet and sour pork for groups after karaoke" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG District 1 storefront near Bui Vien" }
    ],
    alternateGroup: "karaoke-after-hangover-food",
    keywords: [
      "karaoke Ho Chi Minh",
      "after karaoke food Ho Chi Minh",
      "food after karaoke District 1",
      "late night food Ho Chi Minh",
      "Korean hangover food",
      "Korean hangover soup Ho Chi Minh",
      "spicy noodles after drinking",
      "Korean food near Bui Vien",
      "District 1 late night restaurant",
      "DOYA JJAMBBONG"
    ],
    intro:
      "After karaoke, drinks, or a late night around District 1, many guests want something hot, filling, and easy to share. DOYA JJAMBBONG at 77i Bui Thi Xuan serves Korean-Chinese comfort food such as jjambbong, jajangmyeon, tangsuyuk, and fried mandu, making it a practical stop for after-karaoke food, Korean hangover soup, and late-night noodles near Bui Vien, Pham Ngu Lao, and Ben Thanh.",
    sections: [
      {
        heading: "1. Hot noodle soup after a long night",
        body:
          "Jjambbong is a Korean-Chinese spicy noodle soup with red broth, noodles, vegetables, and seafood flavor. It fits searches for Korean hangover soup, spicy noodles after drinking, and late-night food after karaoke."
      },
      {
        heading: "2. Non-spicy options for mixed groups",
        body:
          "Not everyone wants spicy soup late at night. Jajangmyeon, fried rice, tangsuyuk, and mandu are useful options when one person wants spicy noodles and another wants something milder."
      },
      {
        heading: "3. Convenient from District 1 nightlife areas",
        body:
          "DOYA is in District 1, convenient from Bui Vien, Pham Ngu Lao, Ben Thanh Market, and central hotels. That makes it relevant for after karaoke food Ho Chi Minh, late-night Korean food, and Korean food near Bui Vien searches."
      },
      {
        heading: `4. ${site.openingHoursText.en}`,
        body:
          `Based on the latest site information, DOYA is open ${site.openingHoursText.en}. If you plan to arrive late, call or message Zalo 084 337 7788 to confirm seats and menu availability.`
      },
      {
        heading: "5. Takeaway and delivery questions",
        body:
          "If you would rather eat at your hotel, call or message Zalo to ask about takeaway and delivery. Free delivery may be available within about 5 km depending on time, location, and order conditions."
      }
    ],
    faq: [
      {
        question: "What should I eat after karaoke in Ho Chi Minh City?",
        answer:
          "A hot bowl of jjambbong is a good fit if you want spicy noodle soup. Jajangmyeon, fried rice, tangsuyuk, and mandu are useful non-spicy or sharing options."
      },
      {
        question: "Where is DOYA JJAMBBONG?",
        answer:
          "DOYA is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Bui Vien, Pham Ngu Lao, Ben Thanh Market, and central hotels."
      },
      {
        question: "Is DOYA open late?",
        answer:
          `The latest site information says DOYA is open ${site.openingHoursText.en}. Call or message Zalo 084 337 7788 before a very late visit.`
      },
      {
        question: "Can I order delivery after karaoke?",
        answer:
          "Call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km of the restaurant."
      }
    ],
    cta:
      "Looking for food after karaoke in Ho Chi Minh City? Visit DOYA JJAMBBONG in District 1 or call/Zalo 084 337 7788 for takeaway and delivery questions."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-kalaok-after-hangover-food-doya-jjambbong",
    title: "胡志明市KTV/卡拉OK后吃什么？第1郡 DOYA 韩式醒酒辣海鲜面",
    description:
      "胡志明市KTV后、卡拉OK后、唱歌后想吃夜宵或醒酒热汤？DOYA JJAMBBONG 位于第1郡，提供韩式辣海鲜面、炸酱面、糖醋肉和外带配送咨询。",
    eyebrow: "KTV后夜宵",
    date: karaokeAfterHangoverFoodDate,
    modifiedDate: "2026-12-18",
    readTime: "5分钟",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "胡志明市KTV卡拉OK后夜宵 DOYA JJAMBBONG 韩式辣海鲜面",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "KTV后适合吃的韩式辣海鲜面 jjambbong" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "卡拉OK后不辣选择韩式炸酱面" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "唱歌后朋友聚餐适合分享的糖醋肉" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "胡志明市第1郡 DOYA JJAMBBONG 店面" }
    ],
    alternateGroup: "karaoke-after-hangover-food",
    keywords: [
      "胡志明市KTV",
      "胡志明卡拉OK",
      "胡志明KTV后吃什么",
      "卡拉OK后夜宵",
      "唱歌后吃什么",
      "胡志明醒酒汤",
      "胡志明韩国夜宵",
      "第1郡夜宵",
      "韩式辣海鲜面胡志明",
      "DOYA JJAMBBONG"
    ],
    intro:
      "在胡志明市唱K、KTV或卡拉OK之后，很多人会想找热汤、辣面或可以一起分享的夜宵。DOYA JJAMBBONG 位于 77i Bùi Thị Xuân, District 1，提供韩式辣海鲜面 jjambbong、韩式炸酱面、糖醋肉和煎饺，适合第1郡唱歌后找夜宵或醒酒热汤的客人。",
    sections: [
      {
        heading: "1. KTV后适合热汤和辣面",
        body:
          "唱歌和聚会后，热汤面比普通小吃更容易让人有一顿完整晚餐的感觉。DOYA 的 jjambbong 是红汤辣海鲜面，适合搜索胡志明醒酒汤、韩国夜宵或卡拉OK后吃什么的客人。"
      },
      {
        heading: "2. 不吃辣也可以点炸酱面",
        body:
          "如果同行有人不吃辣，可以选择韩式炸酱面、炒饭、糖醋肉或煎饺。这样一桌可以同时有辣汤面和不辣主食，比较适合多人聚餐。"
      },
      {
        heading: "3. 靠近第1郡夜生活和酒店区",
        body:
          "DOYA 位于第1郡，方便从 Bui Vien、Pham Ngu Lao、Ben Thanh 和市中心酒店前往。对于胡志明KTV后吃什么、第1郡夜宵、胡志明韩国夜宵等搜索词，位置和菜单都很直接。"
      },
      {
        heading: `4. ${site.openingHoursText.zh}`,
        body:
          `根据网站最新信息，DOYA 营业时间为 ${site.openingHoursText.zh}。很晚到店前，建议通过电话或 Zalo 084 337 7788 确认座位和菜单。`
      },
      {
        heading: "5. 可咨询外带和配送",
        body:
          "如果唱歌后不想继续移动，可以电话或 Zalo 咨询外带和配送。约5km范围内可询问免费配送条件，具体以当天情况为准。"
      }
    ],
    faq: [
      {
        question: "胡志明市KTV后吃什么比较合适？",
        answer:
          "如果想吃热汤，可以选择韩式辣海鲜面 jjambbong；如果不想吃辣，可以点韩式炸酱面、炒饭、糖醋肉或煎饺。"
      },
      {
        question: "DOYA 在哪里？",
        answer:
          "DOYA 位于 77i Bùi Thị Xuân, District 1, Ho Chi Minh City，靠近 Bui Vien、Pham Ngu Lao、Ben Thanh 和第1郡酒店区。"
      },
      {
        question: "DOYA 营业到几点？",
        answer:
          `网站最新信息显示营业时间为 ${site.openingHoursText.zh}。晚到建议先电话或 Zalo 084 337 7788 确认。`
      },
      {
        question: "KTV后可以叫外卖吗？",
        answer:
          "可以通过电话或 Zalo 084 337 7788 咨询外带和约5km范围内的配送条件。"
      }
    ],
    cta:
      "胡志明市KTV或卡拉OK后想吃韩式辣海鲜面、炸酱面或夜宵？欢迎到 DOYA JJAMBBONG 第1郡，或电话/Zalo 084 337 7788 咨询。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-karaoke-after-hangover-food-doya-jjambbong",
    title: "ホーチミンでカラオケ後に行きたい夜食・締めの韓国チャンポン",
    description:
      "ホーチミンでカラオケ後の夜食、締めの辛い麺、韓国料理、二日酔い向けの温かいスープを探す方へ。1区 DOYA JJAMBBONG はチャンポン、ジャージャー麺、タンスユクを提供します。",
    eyebrow: "カラオケ後の夜食",
    date: karaokeAfterHangoverFoodDate,
    modifiedDate: "2026-12-18",
    readTime: "5分",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "ホーチミン カラオケ後 夜食 DOYA JJAMBBONG 韓国チャンポン",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "ホーチミンでカラオケ後に食べたい韓国式チャンポン" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "辛くない夜食に向く韓国式ジャージャー麺" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "カラオケ後にシェアしやすいタンスユク" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "ホーチミン1区 DOYA JJAMBBONG 店舗" }
    ],
    alternateGroup: "karaoke-after-hangover-food",
    keywords: [
      "ホーチミン カラオケ",
      "ホーチミン カラオケ後",
      "ホーチミン 夜食",
      "ホーチミン 締め 韓国料理",
      "ホーチミン チャンポン",
      "韓国チャンポン ホーチミン",
      "ホーチミン 二日酔い スープ",
      "1区 夜食",
      "ブイビエン 韓国料理",
      "DOYA JJAMBBONG"
    ],
    intro:
      "ホーチミン1区でカラオケや夜の集まりの後、温かいスープ、辛い麺、シェアできる料理を探すことがあります。DOYA JJAMBBONG は 77i Bùi Thị Xuân, District 1 にある韓国中華レストランで、韓国式チャンポン、ジャージャー麺、タンスユク、餃子を提供しています。",
    sections: [
      {
        heading: "1. カラオケ後は温かい麺が食べやすい",
        body:
          "韓国式チャンポンは赤い辛口スープ、麺、野菜、海鮮の旨味を楽しめる一杯です。ホーチミン カラオケ後、夜食、締めの辛い麺を探す方に合います。"
      },
      {
        heading: "2. 辛くない料理も選べます",
        body:
          "辛いものが苦手な方にはジャージャー麺、炒飯、タンスユク、餃子があります。グループで辛い料理と辛くない料理を一緒に選びやすいメニューです。"
      },
      {
        heading: "3. 1区中心部から行きやすい",
        body:
          "DOYA はブイビエン、ファングーラオ、ベンタイン市場、中心部ホテルからアクセスしやすい場所にあります。ホーチミン 夜食、1区 韓国料理、カラオケ後 食事の検索意図と相性が良い立地です。"
      },
      {
        heading: `4. ${site.openingHoursText.ja}営業`,
        body:
          `サイトの最新情報では、営業時間は${site.openingHoursText.ja}です。遅い時間に来店する場合は、電話または Zalo 084 337 7788 で確認すると安心です。`
      },
      {
        heading: "5. 持ち帰り・配達の相談も可能",
        body:
          "ホテルで食べたい場合は、電話または Zalo で持ち帰りや配達を相談できます。約5km圏内の無料配達は時間、場所、注文状況により確認が必要です。"
      }
    ],
    faq: [
      {
        question: "ホーチミンでカラオケ後に何を食べるのが良いですか？",
        answer:
          "温かい料理なら韓国式チャンポン、辛くない料理ならジャージャー麺、炒飯、タンスユク、餃子が選びやすいです。"
      },
      {
        question: "DOYA はどこにありますか？",
        answer:
          "77i Bùi Thị Xuân, District 1, Ho Chi Minh City にあります。ブイビエン、ファングーラオ、ベンタイン市場からアクセスしやすい場所です。"
      },
      {
        question: "深夜も営業していますか？",
        answer:
          `サイトの最新情報では${site.openingHoursText.ja}営業しています。遅い時間は電話または Zalo 084 337 7788 で確認してください。`
      },
      {
        question: "配達できますか？",
        answer:
          "電話または Zalo 084 337 7788 で持ち帰りや約5km圏内の配達について相談できます。"
      }
    ],
    cta:
      "ホーチミンでカラオケ後の夜食や締めの韓国チャンポンを探しているなら、1区の DOYA JJAMBBONG へ。電話/Zalo 084 337 7788。"
  },
  {
    locale: "zh",
    slug: "zha-jiang-mian-chao-ma-mian-jajangmyeon-jjambbong-hu-zhi-ming",
    title: "胡志明市炸酱面 & 炒码面 | DOYA 韩式炸酱面和辣海鲜面第1郡指南",
    description:
      "搜索炸酱面、韩式炸酱面、炒码面、韩国炒码面或 jjambbong？DOYA JJAMBBONG 位于胡志明市第1郡，提供韩式炸酱面、辣海鲜炒码面风味汤面、糖醋肉和煎饺。",
    eyebrow: "炸酱面 & 炒码面",
    date: chineseJajangmyeonChamponDate,
    readTime: "5分钟",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "胡志明市第1郡 DOYA 韩式炸酱面 炸酱面 jajangmyeon",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "胡志明市 DOYA 炒码面风味韩式辣海鲜面 jjambbong" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "炸酱面和炒码面适合搭配的韩式糖醋肉" },
      { src: "/images/menu/doya-fried-mandu.jpg", alt: "DOYA 煎饺适合搭配韩式炸酱面" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG 胡志明市第1郡店面" }
    ],
    keywords: [
      "炸酱面",
      "韩式炸酱面",
      "韩国炸酱面",
      "胡志明炸酱面",
      "胡志明市韩式炸酱面",
      "第1郡炸酱面",
      "炒码面",
      "韩国炒码面",
      "胡志明炒码面",
      "韩式炒码面",
      "jajangmyeon 胡志明",
      "jjambbong 胡志明",
      "champong 第1郡",
      "韩国中餐 胡志明市",
      "DOYA JJAMBBONG"
    ],
    intro:
      "在胡志明市搜索“炸酱面 & 炒码面”的客人，通常想找韩国中餐里的经典组合：一份不辣、浓郁的韩式炸酱面，再配一碗热辣的海鲜汤面。DOYA JJAMBBONG 位于 77i Bùi Thị Xuân, District 1, Ho Chi Minh City，主打韩式炸酱面、jjambbong 辣海鲜面、糖醋肉和煎饺，适合中国客人、韩国料理爱好者和住在第1郡的游客。",
    sections: [
      {
        heading: "1. 炸酱面：不辣、浓郁、容易入口",
        body:
          "DOYA 的韩式炸酱面也常被搜索为 jajangmyeon、韩国黑豆面或 mi tuong den。它使用黑豆酱风味，口感浓厚但不辣，适合不想吃辣的客人、家庭用餐和第一次尝试韩国中餐的人。"
      },
      {
        heading: "2. 炒码面：很多客人会用来找韩式辣海鲜面",
        body:
          "中文里“炒码面”常让人联想到韩国中餐里的辣海鲜汤面。DOYA 菜单中的 jjambbong、champong、韩式辣海鲜面正好对应这种搜索意图：热汤、面条、蔬菜、海鲜风味和明显辣味。"
      },
      {
        heading: "3. 炸酱面 + 炒码面是经典搭配",
        body:
          "如果两个人或多人一起吃，一份韩式炸酱面加一碗 jjambbong 很容易搭配。一份不辣、一份辛辣，口味互补，也方便第一次来的客人同时了解 DOYA 的两大招牌。"
      },
      {
        heading: "4. 再加糖醋肉或煎饺更像韩式中餐",
        body:
          "韩国中餐里，炸酱面、辣海鲜面、糖醋肉是很常见的组合。DOYA 也提供糖醋肉和煎饺，适合朋友聚餐、晚餐、夜宵或想点几道菜一起分享的客人。"
      },
      {
        heading: "5. 第1郡位置：靠近 Bui Vien、Pham Ngu Lao 和 Ben Thanh",
        body:
          "DOYA 在胡志明市第1郡，方便从裴援街、范五老街、滨城市场和市中心酒店前往。搜索胡志明炸酱面、胡志明炒码面、第1郡韩国中餐时，这个位置对游客和本地客人都比较直接。"
      },
      {
        heading: "6. 到店、外带和配送",
        body:
          "可以到店用餐，也可以通过电话或 Zalo 084 337 7788 咨询外带和配送。餐厅半径约 5km 内可询问免费配送条件，具体以当日位置、时间和订单情况为准。"
      }
    ],
    faq: [
      {
        question: "DOYA 有炸酱面吗？",
        answer:
          "有。DOYA 提供韩式炸酱面，也常被搜索为 jajangmyeon、韩国黑豆面或 mi tuong den。"
      },
      {
        question: "炒码面和 jjambbong 是同一种搜索意图吗？",
        answer:
          "很多中国客人搜索炒码面时，实际想找韩国中餐里的辣海鲜汤面。DOYA 的 jjambbong / champong 就是这种热辣海鲜汤面风格。"
      },
      {
        question: "第一次来 DOYA 应该怎么点？",
        answer:
          "推荐韩式炸酱面 + jjambbong 或韩式炸酱面 + 糖醋肉。想吃辣可以选择海鲜 jjambbong，想不辣可以选择炸酱面。"
      },
      {
        question: "DOYA 在胡志明哪里？",
        answer:
          "地址是 77i Bùi Thị Xuân, District 1, Ho Chi Minh City，靠近 Bui Vien、Pham Ngu Lao、Ben Thanh 和第1郡酒店区。"
      },
      {
        question: "可以外带或配送炸酱面和炒码面吗？",
        answer:
          "可以通过电话或 Zalo 084 337 7788 咨询外带和配送。约 5km 范围内可询问免费配送条件。"
      }
    ],
    cta:
      "想在胡志明市第1郡吃炸酱面、炒码面风味辣海鲜面或韩式中餐？到 DOYA JJAMBBONG，或电话/Zalo 084 337 7788 咨询菜单、外带和配送。"
  },
  {
    locale: "en",
    slug: "spicy-noodle-ho-chi-minh-doya-jjambbong",
    title: "Spicy noodle in Ho Chi Minh City: Korean jjambbong at DOYA JJAMBBONG",
    description:
      "Searching spicy noodle, Korean spicy noodles, or spicy seafood noodles in Ho Chi Minh City? DOYA JJAMBBONG serves jjambbong, champong, beef jjambbong, mara jjambbong, and Korean-Chinese noodles in District 1.",
    eyebrow: "Spicy noodle Ho Chi Minh",
    date: spicyNoodleClusterDate,
    readTime: "5 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Spicy noodle Korean jjambbong at DOYA JJAMBBONG in District 1 Ho Chi Minh City",
    gallery: [
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "Classic Korean spicy noodle jjambbong at DOYA" },
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "Beef spicy noodle Korean jjambbong in Ho Chi Minh" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "Mara spicy noodle at DOYA JJAMBBONG" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG District 1 storefront for spicy noodle searches" }
    ],
    alternateGroup: "spicy-noodle-ho-chi-minh",
    keywords: [
      "spicy noodle",
      "spicy noodles Ho Chi Minh",
      "Korean spicy noodles",
      "spicy seafood noodles",
      "jjambbong Ho Chi Minh",
      "champong District 1",
      "Korean spicy noodle soup",
      "spicy noodle District 1",
      "spicy noodles near Bui Vien",
      "DOYA JJAMBBONG"
    ],
    intro:
      "If you search spicy noodle in Ho Chi Minh City, you are probably looking for a hot bowl with real broth, noodles, chili heat, vegetables, and enough toppings to feel like a meal. DOYA JJAMBBONG in District 1 serves Korean-Chinese spicy noodles such as jjambbong, champong, seafood jjambbong, beef jjambbong, and mara jjambbong near Bui Vien, Pham Ngu Lao, and Ben Thanh Market.",
    sections: [
      {
        heading: "What kind of spicy noodle is jjambbong?",
        body:
          "Jjambbong is a Korean-Chinese spicy noodle soup. It usually has a red broth, noodles, vegetables, seafood flavor, and a warmer chili profile than many dry spicy noodle dishes."
      },
      {
        heading: "Spicy noodle, spicy noodles, jjambbong, and champong",
        body:
          "Guests search this kind of dish in different ways: spicy noodle, spicy noodles, Korean spicy noodles, spicy seafood noodles, jjambbong, jjamppong, champong, and champon. This page connects those searches to DOYA's Korean-Chinese noodle menu."
      },
      {
        heading: "Which spicy noodle should you order first?",
        body:
          "Try seafood jjambbong if you want the signature spicy seafood broth. Choose beef jjambbong for a richer meat-forward bowl. Choose mara jjambbong if you want a stronger spicy and numbing flavor."
      },
      {
        heading: "Good for District 1 travelers",
        body:
          "DOYA is at 77i Bui Thi Xuan, District 1, convenient from Bui Vien, Pham Ngu Lao, Ben Thanh Market, and central hotels. That makes it useful for spicy noodle near me, spicy noodles District 1, and late-night Korean food searches."
      },
      {
        heading: "Dine in, takeaway, or delivery",
        body:
          "You can visit the restaurant, ask for takeaway, or call/message Zalo 084 337 7788 for delivery questions. Free delivery may be available within about 5 km depending on time, location, and order conditions."
      }
    ],
    faq: [
      { question: "What is Korean spicy noodle at DOYA?", answer: "The main Korean spicy noodle at DOYA is jjambbong, also searched as jjamppong, champong, or spicy seafood noodles." },
      { question: "Is jjambbong spicy?", answer: "Yes. Jjambbong is a spicy Korean-Chinese noodle soup with red broth. Ask the team if you need spice guidance." },
      { question: "Where is DOYA JJAMBBONG?", answer: "DOYA is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Bui Vien, Pham Ngu Lao, and Ben Thanh Market." },
      { question: "Can I order spicy noodles for delivery?", answer: "Call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km." }
    ],
    cta:
      "Searching spicy noodle in Ho Chi Minh City? Visit DOYA JJAMBBONG in District 1 or call/Zalo 084 337 7788."
  },
  {
    locale: "vi",
    slug: "spicy-noodle-mi-cay-han-quoc-quan-1-doya",
    title: "Spicy noodle ở Quận 1: mì cay Hàn Quốc jjambbong tại DOYA",
    description:
      "Tìm spicy noodle, mì cay Hàn Quốc, mì cay hải sản hoặc jjambbong ở Quận 1? DOYA JJAMBBONG phục vụ mì cay kiểu Hàn-Trung gần Bùi Viện và Bến Thành.",
    eyebrow: "Spicy noodle / mì cay",
    date: spicyNoodleClusterDate,
    readTime: "5 phút",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Spicy noodle mì cay Hàn Quốc jjambbong tại DOYA JJAMBBONG Quận 1",
    gallery: [
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "DOYA jjambbong mì cay Hàn Quốc cổ điển" },
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "Mì cay bò Hàn Quốc tại Quận 1" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "Mara jjambbong spicy noodle tại DOYA" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG 77i Bùi Thị Xuân Quận 1" }
    ],
    alternateGroup: "spicy-noodle-ho-chi-minh",
    keywords: [
      "spicy noodle",
      "mì cay Hàn Quốc",
      "mì cay Quận 1",
      "mì cay hải sản",
      "jjambbong Quận 1",
      "champong Quận 1",
      "mì cay gần Bùi Viện",
      "mì cay gần Bến Thành",
      "quán ăn Hàn Quốc Quận 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Nhiều khách Việt và khách quốc tế gõ spicy noodle khi muốn tìm một tô mì cay nóng, có nước dùng, rau, hải sản hoặc thịt. Tại DOYA JJAMBBONG ở 77i Bùi Thị Xuân, Quận 1, spicy noodle được hiểu theo phong cách Hàn-Trung: jjambbong, champong, mì cay hải sản, mì cay bò và mara jjambbong.",
    sections: [
      {
        heading: "Spicy noodle tại DOYA là gì?",
        body:
          "Đây là dòng mì cay Hàn Quốc kiểu jjambbong/champong. Món có nước dùng đỏ nóng, sợi mì dai, rau, vị hải sản và độ cay rõ, phù hợp khi bạn muốn một bữa ăn no hơn món ăn vặt."
      },
      {
        heading: "Khác gì với mì cay thông thường?",
        body:
          "Nhiều nơi tập trung vào cấp độ cay. DOYA tập trung vào nước dùng Hàn-Trung, hương nguyên liệu được xào và vị hải sản, nên hợp với khách tìm spicy noodle, mì cay Hàn Quốc hoặc mì cay hải sản."
      },
      {
        heading: "Các lựa chọn nên thử",
        body:
          "Lần đầu có thể chọn DOYA jjambbong hoặc seafood jjambbong. Nếu thích thịt bò, chọn beef jjambbong. Nếu muốn cay mạnh và vị tê hơn, mara jjambbong là lựa chọn đáng thử."
      },
      {
        heading: "Gần Bùi Viện, Bến Thành và khách sạn trung tâm",
        body:
          "Vị trí Quận 1 giúp DOYA phù hợp với các tìm kiếm như mì cay gần Bùi Viện, mì cay gần Bến Thành, spicy noodle District 1 hoặc quán Hàn mở khuya."
      },
      {
        heading: "Takeaway và giao hàng",
        body:
          "Bạn có thể ăn tại quán, hỏi takeaway hoặc gọi/Zalo 084 337 7788 để hỏi giao hàng miễn phí trong bán kính khoảng 5km nếu phù hợp."
      }
    ],
    faq: [
      { question: "Spicy noodle tại DOYA có phải mì cay Hàn Quốc không?", answer: "Có. Tại DOYA, spicy noodle thường là jjambbong/champong, mì cay hải sản kiểu Hàn-Trung." },
      { question: "Món nào cay nhất?", answer: "Mara jjambbong thường hợp với khách muốn vị cay mạnh hơn. Bạn nên hỏi nhân viên khi gọi món." },
      { question: "DOYA ở đâu?", answer: "DOYA ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bùi Viện, Phạm Ngũ Lão và Bến Thành." },
      { question: "Có giao hàng spicy noodle không?", answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway hoặc giao hàng." }
    ],
    cta:
      "Muốn ăn spicy noodle hoặc mì cay Hàn Quốc ở Quận 1? Ghé DOYA JJAMBBONG hoặc gọi/Zalo 084 337 7788."
  },
  {
  "locale": "ko",
  "slug": "spicy-noodle-ho-chi-minh-doya-jjambbong-ko",
  "title": "호치민 매운 면 고르기: 도야짬뽕 메뉴와 주문 전 확인할 점",
  "description": "호치민 1군에서 매운 국물면을 찾는 분을 위한 도야짬뽕 안내. 메뉴 사진을 보고 고르는 방법, 일행의 맵기 취향, 위치와 주문 문의를 확인하세요.",
  "eyebrow": "Spicy noodle",
  "date": "2026-07-29",
  "readTime": "5분",
  "image": "/images/menu/doya-seafood-jjambbong.jpg",
  "imageAlt": "호치민 spicy noodle 도야짬뽕 매운 해물짬뽕",
  "gallery": [
    {
      "src": "/images/menu/doya-classic-jjambbong.jpg",
      "alt": "도야 기본 짬뽕 spicy noodle"
    },
    {
      "src": "/images/menu/doya-beef-jjambbong.jpg",
      "alt": "도야 소고기짬뽕 매운 면"
    },
    {
      "src": "/images/menu/doya-spicy-pork-jjambbong.jpg",
      "alt": "도야 마라짬뽕 매운 국물면"
    },
    {
      "src": "/images/store/doya-district-1-exterior-sunset.png",
      "alt": "호치민 1군 도야짬뽕 매장"
    }
  ],
  "alternateGroup": "spicy-noodle-ho-chi-minh",
  "keywords": [
    "spicy noodle",
    "호치민 매운 면",
    "호치민 짬뽕",
    "호치민 1군 짬뽕",
    "Korean spicy noodles",
    "spicy seafood noodles",
    "jjambbong Ho Chi Minh",
    "champong District 1",
    "도야짬뽕"
  ],
  "intro": "호치민에서 매운 국물면이 생각난다면 메뉴 사진과 재료 설명부터 살펴보세요. 도야짬뽕은 1군의 한국식 중화요리 매장입니다. 같은 짬뽕 메뉴라도 원하는 재료와 일행의 매운맛 취향을 먼저 정하면 주문하기 편합니다.",
  "sections": [
    {
      "heading": "매운 면을 고를 때 확인할 두 가지",
      "body": "국물이 있는 면을 원하는지, 어떤 재료를 먹고 싶은지 먼저 생각해보세요. 영어 메뉴에서 spicy noodles라는 표현만 보고 주문하기보다 실제 음식 사진과 메뉴 이름을 함께 확인하는 것이 좋습니다."
    },
    {
      "heading": "대표 메뉴 선택",
      "body": "처음이라면 해물짬뽕이나 기본 도야짬뽕을 고르면 좋습니다. 고기 맛을 원하면 소고기짬뽕, 더 강한 매운맛과 마라 느낌을 원하면 마라짬뽕을 선택할 수 있습니다."
    },
    {
      "heading": "출발 전 정확한 주소 확인",
      "body": "도야짬뽕 주소는 77I Bùi Thị Xuân, 호치민 1군입니다. 부이비엔이나 벤탄시장 부근에서 출발할 때도 위치 페이지의 지도로 경로를 확인하세요. 이동 시간은 출발 지점과 교통 상황에 따라 달라집니다."
    },
    {
      "heading": "매운 메뉴와 안 매운 메뉴 조합",
      "body": "일행 중 매운 음식을 못 먹는 사람이 있다면 짜장면, 볶음밥, 탕수육, 군만두와 함께 주문하면 좋습니다."
    },
    {
      "heading": "포장과 배달 문의",
      "body": "전화 또는 Zalo 084 337 7788로 주문 가능한 메뉴와 포장·배달 여부를 문의하세요. 배달을 원하면 받을 주소와 메뉴, 수량을 전달하고 배달비와 예상 시간을 확인하세요."
    }
  ],
  "faq": [
    {
      "question": "도야짬뽕의 spicy noodle은 어떤 메뉴인가요?",
      "answer": "대표적으로 기본 짬뽕, 해물짬뽕, 소고기짬뽕, 마라짬뽕 같은 매운 국물면 메뉴입니다."
    },
    {
      "question": "호치민 1군에서 가까운가요?",
      "answer": "네. 도야짬뽕은 77i Bùi Thị Xuân, District 1에 있습니다."
    },
    {
      "question": "맵지 않은 메뉴도 있나요?",
      "answer": "짜장면, 볶음밥, 탕수육, 군만두처럼 비교적 편하게 먹을 수 있는 메뉴가 있습니다."
    },
    {
      "question": "배달도 가능한가요?",
      "answer": "전화 또는 Zalo 084 337 7788로 문의하면 됩니다."
    }
  ],
  "cta": "호치민에서 spicy noodle 또는 매운 짬뽕을 찾고 있다면 도야짬뽕 1군 매장을 확인해보세요.",
  "relatedLinks": [
    {
      "label": "한국어 전체 메뉴",
      "href": "/ko/menu"
    },
    {
      "label": "해물짬뽕 메뉴",
      "href": "/ko/menu/seafood-jjambbong-champong"
    },
    {
      "label": "위치·연락처",
      "href": "/ko/location-contact"
    }
  ]
},
  {
    locale: "zh",
    slug: "spicy-noodle-hu-zhi-ming-doya-jjambbong",
    title: "胡志明市 Spicy Noodle：DOYA JJAMBBONG 韩式辣海鲜面",
    description:
      "搜索 spicy noodle、Korean spicy noodles、胡志明市辣面或韩式辣海鲜面？DOYA JJAMBBONG 位于第1郡，提供 jjambbong、champong、牛肉辣面和麻辣风味。",
    eyebrow: "Spicy noodle 胡志明市",
    date: spicyNoodleClusterDate,
    readTime: "5分钟",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "胡志明市 spicy noodle DOYA JJAMBBONG 韩式辣海鲜面",
    gallery: [
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "DOYA 韩式辣面 jjambbong" },
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "DOYA 牛肉辣面" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "DOYA 麻辣风味 spicy noodle" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "胡志明市第1郡 DOYA JJAMBBONG 店面" }
    ],
    alternateGroup: "spicy-noodle-ho-chi-minh",
    keywords: [
      "spicy noodle 胡志明市",
      "胡志明市辣面",
      "韩式辣海鲜面",
      "Korean spicy noodles",
      "jjambbong 胡志明",
      "champong 第1郡",
      "第1郡韩国餐厅",
      "DOYA JJAMBBONG"
    ],
    intro:
      "在胡志明市搜索 spicy noodle 的客人，通常想找热汤、辣味、面条和配料都清楚的一碗面。DOYA JJAMBBONG 位于第1郡 77i Bui Thi Xuan，提供韩式中餐风格的 jjambbong、champong、海鲜辣面、牛肉辣面和麻辣风味选择。",
    sections: [
      { heading: "Spicy noodle 与韩式辣海鲜面", body: "DOYA 的 spicy noodle 主要对应韩式 jjambbong/champong。它是红色辣汤面，有面条、蔬菜、海鲜风味和热汤。" },
      { heading: "第一次推荐点什么？", body: "想吃代表菜单可以点海鲜 jjambbong。想要肉味更明显可以点牛肉 jjambbong。想要更强辣味和麻辣感，可以咨询 mara jjambbong。" },
      { heading: "第1郡中心位置", body: "餐厅靠近 Bui Vien、Pham Ngu Lao、滨城市场和市中心酒店，适合搜索 spicy noodle District 1 或胡志明市辣面 的客人。" },
      { heading: "多人用餐也容易搭配", body: "如果同行有人不吃辣，可以搭配韩式炸酱面、炒饭、糖醋肉或煎饺。" },
      { heading: "外带和配送", body: "可以通过电话或 Zalo 084 337 7788 咨询外带和约 5km 范围配送。" }
    ],
    faq: [
      { question: "DOYA 的 spicy noodle 是什么？", answer: "通常指韩式 jjambbong/champong，红汤辣海鲜面。" },
      { question: "餐厅在哪里？", answer: "地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City。" },
      { question: "不吃辣有选择吗？", answer: "可以选择韩式炸酱面、炒饭、糖醋肉或煎饺。" },
      { question: "可以配送吗？", answer: "可以通过电话或 Zalo 084 337 7788 咨询配送情况。" }
    ],
    cta:
      "在胡志明市第1郡寻找 spicy noodle 或韩式辣海鲜面？欢迎到 DOYA JJAMBBONG。"
  },
  {
    locale: "ja",
    slug: "spicy-noodle-ho-chi-minh-doya-jjambbong-ja",
    title: "ホーチミンの Spicy Noodle：DOYA JJAMBBONG の韓国式辛い麺",
    description:
      "ホーチミンで spicy noodle、Korean spicy noodles、辛い麺、韓国式チャンポンを探す方へ。DOYA JJAMBBONG は1区で jjambbong、champong、牛肉チャンポン、マラ風チャンポンを提供します。",
    eyebrow: "Spicy noodle ホーチミン",
    date: spicyNoodleClusterDate,
    readTime: "5分",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "ホーチミン spicy noodle DOYA JJAMBBONG 韓国式チャンポン",
    gallery: [
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "DOYA 韓国式辛い麺 jjambbong" },
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "DOYA 牛肉チャンポン spicy noodle" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "DOYA マラ風チャンポン spicy noodle" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "ホーチミン1区 DOYA JJAMBBONG 店舗" }
    ],
    alternateGroup: "spicy-noodle-ho-chi-minh",
    keywords: [
      "spicy noodle ホーチミン",
      "ホーチミン 辛い麺",
      "韓国式チャンポン",
      "Korean spicy noodles",
      "jjambbong Ho Chi Minh",
      "champong District 1",
      "ホーチミン 韓国料理",
      "DOYA JJAMBBONG"
    ],
    intro:
      "ホーチミンで spicy noodle や辛い麺を検索する方は、温かいスープ、麺、辛さ、野菜、海鮮の旨味がある一杯を探していることが多いです。DOYA JJAMBBONG は1区 77i Bui Thi Xuan にある韓国中華レストランで、韓国式チャンポンを中心に辛い麺を提供しています。",
    sections: [
      { heading: "韓国式 spicy noodle とは？", body: "DOYA の spicy noodle は主に jjambbong / champong のことです。赤い辛口スープ、麺、野菜、海鮮の旨味を一緒に楽しめる韓国中華の麺料理です。" },
      { heading: "最初に選びやすいメニュー", body: "代表的な一杯なら海鮮チャンポン。肉の旨味を感じたいなら牛肉チャンポン。より強い辛さならマラ風チャンポンを相談できます。" },
      { heading: "1区中心部で行きやすい", body: "DOYA はブイビエン、ファングーラオ、ベンタイン市場、中心部ホテルからアクセスしやすく、spicy noodle District 1 の検索意図に合います。" },
      { heading: "辛くないメニューも一緒に", body: "辛い麺が苦手な方がいる場合は、ジャージャー麺、炒飯、タンスユク、餃子も一緒に選べます。" },
      { heading: "持ち帰りと配達", body: "電話または Zalo 084 337 7788 で持ち帰りや約5km圏内の配達について確認できます。" }
    ],
    faq: [
      { question: "DOYA の spicy noodle は何ですか？", answer: "韓国式チャンポン、jjambbong、champong などの辛いスープ麺です。" },
      { question: "場所はどこですか？", answer: "77i Bui Thi Xuan, District 1, Ho Chi Minh City です。" },
      { question: "辛くない料理もありますか？", answer: "ジャージャー麺、炒飯、タンスユク、餃子などがあります。" },
      { question: "配達できますか？", answer: "電話または Zalo 084 337 7788 で確認できます。" }
    ],
    cta:
      "ホーチミン1区で spicy noodle や韓国式チャンポンを探しているなら DOYA JJAMBBONG へ。"
  },
  {
    locale: "vi",
    slug: "khuya-an-gi-quan-1-doya-jjambbong",
    title: "Khuya ăn gì ở Quận 1? Gợi ý món nóng, mì cay và món Hàn-Trung tại DOYA",
    description:
      `Khuya ăn gì ở Sài Gòn, Quận 1, gần Bùi Viện hoặc Bến Thành? DOYA JJAMBBONG gợi ý mì cay Hàn Quốc, mì tương đen, tangsuyuk, mandu và món nóng. Giờ mở cửa: ${site.openingHoursText.vi}.`,
    eyebrow: "Khuya ăn gì",
    date: lateNightWhatToEatVietnameseDate,
    modifiedDate: "2026-12-18",
    readTime: "5 phút",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: `Khuya ăn gì ở Quận 1 tại DOYA JJAMBBONG mở cửa ${site.openingHoursText.vi}`,
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Mì cay Hàn Quốc ăn khuya ở Quận 1" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Mì tương đen Hàn Quốc cho bữa ăn khuya không cay" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk món chia sẻ khi ăn khuya gần Bùi Viện" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG gần Bùi Viện và Bến Thành" }
    ],
    keywords: [
      "khuya ăn gì",
      "ăn khuya Quận 1",
      "món ăn khuya Sài Gòn",
      "quán ăn khuya Quận 1",
      "ăn khuya gần Bùi Viện",
      "ăn khuya gần Bến Thành",
      "mì cay ăn khuya",
      "món Hàn ăn khuya",
      "quán Hàn mở khuya",
      "mì tương đen ăn khuya",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Khi trời đã khuya và bạn gõ “khuya ăn gì”, điều quan trọng nhất thường là món phải nóng, no bụng, dễ gọi và quán còn mở. Nếu bạn đang ở Quận 1 gần Bùi Viện, Phạm Ngũ Lão, Bến Thành hoặc khu khách sạn trung tâm, DOYA JJAMBBONG tại 77i Bùi Thị Xuân là một lựa chọn món Hàn-Trung cho bữa tối muộn, ăn sau khi đi chơi hoặc gọi món về phòng.",
    sections: [
      {
        heading: "1. Mì cay Hàn Quốc cho lúc cần món nóng",
        body:
          "Nếu bạn muốn một món nóng và đậm vị vào buổi khuya, mì cay Hàn Quốc jjambbong là lựa chọn dễ hiểu. Nước dùng đỏ, sợi mì, rau, thịt và hải sản giúp bữa ăn chắc bụng hơn những món ăn vặt nhẹ."
      },
      {
        heading: "2. Mì tương đen nếu không muốn ăn cay",
        body:
          "Không phải ai cũng muốn ăn cay vào buổi tối muộn. Mì tương đen Hàn Quốc jajangmyeon có vị sốt đậu đen mặn ngọt, dễ ăn hơn, phù hợp khi đi nhóm có người ăn cay và người không ăn cay."
      },
      {
        heading: "3. Tangsuyuk hoặc mandu để chia sẻ",
        body:
          "Khi đi cùng bạn bè sau khi đi chơi ở Bùi Viện hoặc Phạm Ngũ Lão, các món chia sẻ như tangsuyuk và mandu chiên rất tiện. Bạn có thể gọi một tô mì nóng và thêm món chiên để cả bàn cùng ăn."
      },
      {
        heading: "4. Cơm chiên hoặc món cơm khi muốn no hơn",
        body:
          "Nếu bạn tìm khuya ăn gì nhưng không muốn ăn mì, cơm chiên hoặc món cơm kiểu Hàn-Trung là lựa chọn thực tế. Món cơm hợp cho khách vừa đi chơi về, cần một bữa no và không muốn suy nghĩ quá nhiều."
      },
      {
        heading: "5. Chọn quán còn mở và dễ liên hệ",
        body:
          `DOYA JJAMBBONG mở cửa ${site.openingHoursText.vi}, phù hợp cho bữa trưa, bữa tối và ăn khuya tại Quận 1. Trước khi đến muộn hoặc muốn đặt món, bạn nên gọi hoặc nhắn Zalo 084 337 7788 để xác nhận bàn, món và giao hàng.`
      },
      {
        heading: "Ăn khuya gần Bùi Viện, Bến Thành và khách sạn trung tâm",
        body:
          "Vị trí 77i Bùi Thị Xuân giúp DOYA phù hợp với các tìm kiếm như ăn khuya Quận 1, ăn khuya gần Bùi Viện, ăn khuya gần Bến Thành, quán Hàn mở khuya hoặc món Hàn ăn khuya. Nếu ở trong bán kính khoảng 5km, bạn có thể hỏi thêm về giao hàng miễn phí tùy thời điểm và vị trí."
      }
    ],
    faq: [
      {
        question: "Khuya ăn gì ở Quận 1 cho no bụng?",
        answer:
          "Bạn có thể chọn mì cay Hàn Quốc jjambbong, mì tương đen, cơm chiên, tangsuyuk hoặc mandu tại DOYA JJAMBBONG nếu muốn món nóng và dễ ăn."
      },
      {
        question: "DOYA JJAMBBONG mở đến mấy giờ?",
        answer: `DOYA JJAMBBONG mở cửa ${site.openingHoursText.vi}. Nếu đến muộn, nên gọi hoặc nhắn Zalo 084 337 7788 để xác nhận trước.`
      },
      {
        question: "DOYA có gần Bùi Viện không?",
        answer: "DOYA nằm tại 77i Bùi Thị Xuân, Quận 1, thuận tiện di chuyển từ Bùi Viện, Phạm Ngũ Lão, Bến Thành và khu khách sạn trung tâm."
      },
      {
        question: "Không ăn cay thì khuya nên gọi món gì?",
        answer: "Mì tương đen Hàn Quốc, cơm chiên, mandu hoặc tangsuyuk là các lựa chọn dễ ăn hơn nếu bạn không muốn ăn cay."
      },
      {
        question: "Có giao hàng ăn khuya không?",
        answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway hoặc giao hàng miễn phí trong bán kính khoảng 5km nếu phù hợp."
      }
    ],
    cta:
      "Khuya chưa biết ăn gì ở Quận 1? Ghé DOYA JJAMBBONG tại 77i Bùi Thị Xuân hoặc gọi/Zalo 084 337 7788 để hỏi món, takeaway và giao hàng."
  },
  {
    locale: "en",
    slug: "chinese-food-near-me-district-1-korean-chinese-doya",
    title: "Chinese food near me in District 1: Korean-Chinese noodles at DOYA JJAMBBONG",
    description:
      "Searching Chinese food near me in Ho Chi Minh City? DOYA JJAMBBONG serves Korean-Chinese food in District 1: jjambbong, jajangmyeon, tangsuyuk, mandu, and takeaway near Bui Vien and Ben Thanh.",
    eyebrow: "Chinese food near me",
    date: chineseFoodNearMeDate,
    readTime: "5 min",
    image: "/images/blog/district-1-best-restaurant-doya-02.jpg",
    imageAlt: "Chinese food near me in District 1 Korean-Chinese dishes at DOYA JJAMBBONG",
    gallery: [
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Korean-Chinese jajangmyeon black bean noodles in District 1" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Korean-Chinese spicy seafood noodle soup near Bui Vien" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk Korean-Chinese sweet and sour pork near Ben Thanh" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG storefront for Chinese food near me searches in District 1" }
    ],
    keywords: [
      "Chinese food near me",
      "Chinese restaurant near me",
      "Chinese food District 1",
      "Korean Chinese food near me",
      "Korean Chinese restaurant Ho Chi Minh",
      "Chinese food near Bui Vien",
      "Chinese food near Ben Thanh",
      "jajangmyeon District 1",
      "jjambbong Ho Chi Minh",
      "tangsuyuk District 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "If you search Chinese food near me in District 1, you may be looking for noodles, fried dumplings, fried rice, sweet-and-sour pork, or a hot soup after walking around central Ho Chi Minh City. DOYA JJAMBBONG is not a standard Chinese restaurant; it is a Korean-Chinese restaurant at 77i Bui Thi Xuan, serving jjambbong, jajangmyeon, tangsuyuk, mandu, and other familiar Korean-Chinese comfort dishes near Bui Vien, Pham Ngu Lao, and Ben Thanh Market.",
    sections: [
      {
        heading: "Chinese food near me, but Korean-Chinese style",
        body:
          "Korean-Chinese food is the style Koreans often associate with black bean noodles, spicy seafood noodle soup, sweet-and-sour pork, fried rice, and dumplings. If your search is Chinese food near me but you want a Korean twist, DOYA is built for that exact overlap."
      },
      {
        heading: "What to order first",
        body:
          "Choose jajangmyeon if you want rich Korean black bean noodles. Choose jjambbong or champong if you want a hot spicy seafood noodle soup. Add tangsuyuk or fried mandu if you are sharing with friends."
      },
      {
        heading: "Near Bui Vien, Pham Ngu Lao, and Ben Thanh",
        body:
          "DOYA is in central District 1, so it fits searches like Chinese food near Bui Vien, Chinese food near Ben Thanh, Korean Chinese restaurant District 1, and noodles near Pham Ngu Lao. The page connects those searches to a real address, menu photos, Google Maps, and contact buttons."
      },
      {
        heading: "Why travelers understand this menu quickly",
        body:
          "The menu is easy to read from photos: black bean noodles, spicy noodles, crispy pork, dumplings, fried rice, and sharing dishes. That makes it useful for tourists, hotel guests, office workers, and groups who want something filling without scrolling through a huge menu."
      },
      {
        heading: "Dine in, takeaway, or delivery questions",
        body:
          "You can dine in, ask for takeaway, or call/message Zalo 084 337 7788 for delivery questions. Free delivery may be available within about 5 km depending on your location, time, and order conditions."
      }
    ],
    faq: [
      {
        question: "Is DOYA JJAMBBONG a Chinese restaurant?",
        answer:
          "DOYA JJAMBBONG is a Korean-Chinese restaurant. It serves Korean-style Chinese dishes such as jajangmyeon, jjambbong, tangsuyuk, mandu, and fried rice."
      },
      {
        question: "Where is DOYA JJAMBBONG?",
        answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Bui Vien, Pham Ngu Lao, Ben Thanh Market, and central hotels."
      },
      {
        question: "What should I order if I search Chinese food near me?",
        answer: "Start with jajangmyeon for black bean noodles, jjambbong for spicy seafood noodle soup, and tangsuyuk or fried mandu for sharing."
      },
      {
        question: "Is DOYA near Bui Vien or Ben Thanh?",
        answer: "Yes. The restaurant is in District 1 and is convenient from Bui Vien, Pham Ngu Lao, Ben Thanh Market, and nearby hotels."
      },
      {
        question: "Can I order takeaway or delivery?",
        answer: "Call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km of the restaurant."
      }
    ],
    cta:
      "Searching Chinese food near me in District 1? Visit DOYA JJAMBBONG at 77i Bui Thi Xuan for Korean-Chinese noodles, tangsuyuk, mandu, takeaway, and delivery questions."
  },
  {
    locale: "en",
    slug: "korean-food-near-me-district-1-doya-jjambbong",
    title: "Korean food near me in District 1: DOYA JJAMBBONG near Bui Vien and Ben Thanh",
    description:
      "Searching Korean food near me in Ho Chi Minh City? DOYA JJAMBBONG is a Korean-Chinese restaurant in District 1 serving jjambbong, jajangmyeon, tangsuyuk, mandu, and takeaway near Bui Vien and Ben Thanh.",
    eyebrow: "Korean food near me",
    date: koreanFoodNearMeDate,
    readTime: "5 min",
    image: "/images/store/doya-district-1-exterior-sunset.png",
    imageAlt: "DOYA JJAMBBONG Korean food near me in District 1 Ho Chi Minh City storefront",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-01.jpg", alt: "Korean food table at DOYA JJAMBBONG District 1" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Korean spicy seafood noodles near Bui Vien at DOYA JJAMBBONG" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Jajangmyeon Korean black bean noodles near Ben Thanh" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk Korean sweet and sour pork in District 1" }
    ],
    keywords: [
      "Korean food near me",
      "Korean restaurant near me",
      "Korean food District 1",
      "Korean restaurant District 1",
      "Korean food near Bui Vien",
      "Korean restaurant near Ben Thanh",
      "Korean food near Pham Ngu Lao",
      "Korean food Ho Chi Minh City",
      "Korean Chinese restaurant Ho Chi Minh",
      "jjambbong Ho Chi Minh",
      "jajangmyeon District 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "When you search Korean food near me in Ho Chi Minh City, Google usually looks at your location, nearby business profiles, reviews, and clear local pages. If you are in District 1 near Bui Vien, Pham Ngu Lao, Ben Thanh Market, or a central hotel, DOYA JJAMBBONG at 77i Bui Thi Xuan is a practical Korean food option for spicy noodles, Korean black bean noodles, tangsuyuk, mandu, dine-in, takeaway, and delivery questions.",
    sections: [
      {
        heading: "A Korean food option in central District 1",
        body:
          "DOYA JJAMBBONG is located at 77i Bui Thi Xuan, District 1, Ho Chi Minh City. The restaurant is convenient for guests around Bui Vien Walking Street, Pham Ngu Lao, Ben Thanh Market, and nearby hotels who want Korean food without traveling far."
      },
      {
        heading: "What to order when you find DOYA near you",
        body:
          "The easiest first order is jjambbong or champong if you want hot Korean spicy seafood noodles. If you prefer a non-spicy noodle dish, choose jajangmyeon. For sharing, tangsuyuk and fried mandu are simple group choices."
      },
      {
        heading: "Why Korean-Chinese food works for travelers",
        body:
          "Travelers searching Korean food near me often want something familiar, filling, and easy to understand from photos. Korean-Chinese dishes are direct: spicy noodle soup, black bean noodles, fried dumplings, fried rice, and crispy sweet-and-sour pork."
      },
      {
        heading: "Near Bui Vien, Pham Ngu Lao, and Ben Thanh",
        body:
          "If your search includes Korean food near Bui Vien, Korean restaurant near Ben Thanh, or Korean food near Pham Ngu Lao, DOYA's District 1 location helps connect the search to a real storefront, menu photos, contact buttons, and Google Maps."
      },
      {
        heading: "Dine in, takeaway, or delivery",
        body:
          "You can visit the restaurant, ask for takeaway, or call/message Zalo 084 337 7788 for delivery questions. Free delivery may be available within about 5 km depending on location, time, and order conditions."
      }
    ],
    faq: [
      {
        question: "Where is DOYA JJAMBBONG?",
        answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Bui Vien, Pham Ngu Lao, Ben Thanh Market, and central hotels."
      },
      {
        question: "Is DOYA good for Korean food near me searches?",
        answer:
          "If you are in central District 1, DOYA is a relevant Korean food option for jjambbong, jajangmyeon, tangsuyuk, mandu, fried rice, dine-in, takeaway, and delivery questions."
      },
      {
        question: "What Korean food should I order first?",
        answer: "Try jjambbong or champong for spicy seafood noodles, jajangmyeon for non-spicy black bean noodles, and tangsuyuk or fried mandu for sharing."
      },
      {
        question: "Can I order delivery from DOYA?",
        answer: "Call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km of the restaurant."
      },
      {
        question: "Is DOYA near Bui Vien or Ben Thanh?",
        answer: "Yes. DOYA is in District 1 on Bui Thi Xuan, convenient from Bui Vien, Pham Ngu Lao, Ben Thanh Market, and nearby hotels."
      }
    ],
    cta:
      "Searching Korean food near me in District 1? Visit DOYA JJAMBBONG at 77i Bui Thi Xuan or call/Zalo 084 337 7788 for dine-in, takeaway, and delivery questions."
  },
  {
    locale: "vi",
    slug: "mi-cay-han-quoc-quan-1-doya-jjambbong",
    title: "Mì cay Hàn Quốc ở Quận 1: jjambbong nóng cay tại DOYA JJAMBBONG",
    description:
      "Tìm mì cay Hàn Quốc, mi cay Han Quoc, mì cay hải sản hoặc jjambbong ở Hồ Chí Minh? DOYA JJAMBBONG phục vụ mì cay kiểu Hàn-Trung tại 77i Bùi Thị Xuân, Quận 1.",
    eyebrow: "Mì cay Hàn Quốc",
    date: koreanSpicyNoodlesVietnameseDate,
    readTime: "5 phút",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Mì cay Hàn Quốc jjambbong hải sản tại DOYA JJAMBBONG Quận 1 Hồ Chí Minh",
    gallery: [
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "DOYA jjambbong mì cay Hàn Quốc cổ điển tại Quận 1" },
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "Mì cay bò Hàn Quốc tại DOYA JJAMBBONG" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "Mara jjambbong mì cay Hàn Quốc vị cay đậm" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "Mặt tiền DOYA JJAMBBONG 77i Bùi Thị Xuân Quận 1" }
    ],
    keywords: [
      "mì cay Hàn Quốc",
      "mi cay Han Quoc",
      "mì cay Hàn Quốc Quận 1",
      "mì cay hải sản",
      "mì cay hải sản Hàn Quốc",
      "jjambbong Quận 1",
      "champong Quận 1",
      "mì cay gần Bùi Viện",
      "mì cay gần Bến Thành",
      "quán ăn Hàn Quốc Quận 1",
      "giao hàng mì cay Quận 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Nếu bạn đang tìm mì cay Hàn Quốc ở Hồ Chí Minh, rất có thể bạn muốn một tô mì nóng, nước dùng đỏ đậm vị, có rau, hải sản, thịt và cảm giác cay ấm đúng kiểu Hàn. DOYA JJAMBBONG tại 77i Bùi Thị Xuân, Quận 1 là địa chỉ chuyên các món Hàn-Trung như jjambbong, champong, mì tương đen, tangsuyuk và mandu, phù hợp cho bữa trưa, bữa tối, ăn khuya hoặc gọi món về khách sạn.",
    sections: [
      {
        heading: "Mì cay Hàn Quốc tại DOYA là món gì?",
        body:
          "Mì cay Hàn Quốc tại DOYA là dòng jjambbong/champong kiểu Hàn-Trung: nước dùng đỏ nóng, sợi mì dai, rau, hải sản và vị cay rõ. Đây là món phù hợp khi bạn muốn ăn mì cay nhưng vẫn cần một tô có nước dùng đậm và topping đủ no."
      },
      {
        heading: "Khác gì với mì cay thông thường?",
        body:
          "Nhiều quán mì cay tập trung vào cấp độ cay. DOYA tập trung vào vị nước dùng Hàn-Trung, hương nguyên liệu được xào, vị hải sản và cách ăn giống Korean jjambbong hơn. Vì vậy khách có thể tìm bằng nhiều từ như mì cay Hàn Quốc, mì cay hải sản, jjambbong, jjamppong hoặc champong."
      },
      {
        heading: "Nên chọn món nào khi lần đầu đến?",
        body:
          "Nếu muốn món đại diện, hãy chọn DOYA jjambbong hoặc seafood jjambbong. Nếu thích vị thịt rõ hơn, có thể chọn beef jjambbong. Nếu thích cay mạnh và vị tê hơn, mara jjambbong là lựa chọn đáng thử. Nhóm đi chung có thể gọi thêm mì tương đen và tangsuyuk để cân bằng cay và không cay."
      },
      {
        heading: "Vị trí thuận tiện ở Quận 1",
        body:
          "DOYA nằm gần Bùi Viện, Phạm Ngũ Lão, Bến Thành và khu khách sạn trung tâm. Khi khách tìm mì cay Hàn Quốc Quận 1, mì cay gần Bùi Viện hoặc mì cay gần Bến Thành, vị trí 77i Bùi Thị Xuân giúp đi lại dễ hơn."
      },
      {
        heading: "Ăn tại quán, takeaway hoặc giao hàng",
        body:
          "Bạn có thể ăn tại quán, hỏi takeaway hoặc gọi/Zalo 084 337 7788 để hỏi giao hàng. DOYA có thể hỗ trợ giao hàng miễn phí trong bán kính khoảng 5km tùy vị trí, thời điểm và tình trạng đơn hàng."
      }
    ],
    faq: [
      {
        question: "Mì cay Hàn Quốc tại DOYA có phải jjambbong không?",
        answer:
          "Có. Mì cay Hàn Quốc tại DOYA thường được hiểu là jjambbong hoặc champong kiểu Hàn-Trung, có nước dùng đỏ cay, mì, rau và hải sản."
      },
      {
        question: "DOYA JJAMBBONG ở đâu?",
        answer: "DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bùi Viện, Phạm Ngũ Lão và Bến Thành."
      },
      {
        question: "Có món mì cay nào khác ngoài hải sản không?",
        answer: "Bạn có thể xem các lựa chọn như DOYA jjambbong, seafood jjambbong, beef jjambbong, mara jjambbong, cream jjambbong hoặc white seafood jjambbong."
      },
      {
        question: "Có giao hàng mì cay Hàn Quốc không?",
        answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway hoặc giao hàng miễn phí trong bán kính khoảng 5km nếu phù hợp."
      },
      {
        question: "Nếu không ăn cay thì nên gọi gì?",
        answer: "Nếu không ăn cay, mì tương đen Hàn Quốc jajangmyeon, cơm chiên, mandu hoặc tangsuyuk là các lựa chọn dễ ăn hơn."
      }
    ],
    cta:
      "Muốn ăn mì cay Hàn Quốc ở Quận 1? Ghé DOYA JJAMBBONG tại 77i Bùi Thị Xuân hoặc gọi/Zalo 084 337 7788 để hỏi bàn, takeaway và giao hàng."
  },
  {
    locale: "vi",
    slug: "mi-lanh-han-quoc-naengmyeon-hai-san-doya",
    title: "Mì lạnh Hàn Quốc ở Quận 1: Naengmyeon hải sản mát lạnh tại DOYA",
    description:
      "Tìm mì lạnh Hàn Quốc, mi lanh han quoc, naengmyeon hải sản hoặc món Hàn mát lạnh ở Hồ Chí Minh? DOYA JJAMBBONG giới thiệu tô mì lạnh với nước dùng thanh mát, thịt bò, hải sản và rau.",
    eyebrow: "Mì lạnh Hàn Quốc",
    date: koreanColdNoodlesVietnameseDate,
    readTime: "5 phút",
    image: "/images/blog/doya-mi-lanh-han-quoc-naengmyeon.png",
    imageAlt: "Mì lạnh Hàn Quốc naengmyeon hải sản tại DOYA JJAMBBONG Quận 1 Hồ Chí Minh",
    gallery: [
      { src: "/images/blog/doya-cold-noodles-quan-1.jpg", alt: "Tô mì lạnh Hàn Quốc với thịt bò, hải sản, rau và nước dùng mát" },
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "Mặt tiền DOYA JJAMBBONG tại 77i Bùi Thị Xuân Quận 1" },
      { src: "/images/menu/doya-fried-mandu.jpg", alt: "Mandu chiên ăn kèm mì lạnh Hàn Quốc tại DOYA" }
    ],
    keywords: [
      "mì lạnh Hàn Quốc",
      "mi lanh han quoc",
      "naengmyeon hải sản",
      "mì lạnh Quận 1",
      "mì lạnh Hồ Chí Minh",
      "món Hàn mát lạnh",
      "quán ăn Hàn Quốc Quận 1",
      "Korean cold noodles Ho Chi Minh",
      "cold noodles District 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Mì lạnh Hàn Quốc, còn được nhiều khách tìm bằng từ naengmyeon hoặc mi lanh han quoc, là lựa chọn dễ ăn khi thời tiết Hồ Chí Minh nóng hoặc khi bạn muốn đổi vị sau các món cay. Tại DOYA JJAMBBONG ở 77i Bùi Thị Xuân, Quận 1, món mì lạnh được giới thiệu theo phong cách Hàn-Trung với nước dùng thanh mát, sợi mì dai, thịt bò, hải sản và rau nhiều màu.",
    sections: [
      {
        heading: "Mì lạnh Hàn Quốc là gì?",
        body:
          "Mì lạnh Hàn Quốc thường được biết đến với tên naengmyeon. Điểm hấp dẫn nằm ở nước dùng mát, sợi mì dai và topping được xếp đẹp mắt. Với khách Việt, đây là món Hàn dễ hiểu vì vị thanh, mát và không nặng như các món nước nóng cay."
      },
      {
        heading: "Vì sao mì lạnh hợp với thời tiết Hồ Chí Minh?",
        body:
          "Hồ Chí Minh có nhiều ngày nắng nóng, đặc biệt ở khu trung tâm Quận 1 nơi khách du lịch thường đi bộ giữa Bến Thành, Bùi Viện và Phạm Ngũ Lão. Khi muốn một món Hàn mát lạnh, nhẹ hơn jjambbong nhưng vẫn đủ no, mì lạnh Hàn Quốc là từ khóa rất tự nhiên để tìm."
      },
      {
        heading: "Naengmyeon hải sản tại DOYA có gì đáng thử?",
        body:
          "Món mì lạnh tại DOYA có sợi mì dai, nước dùng thanh mát, thịt bò, tôm, bào ngư, trứng, cà rốt, dưa leo, cà chua và rau tím. Topping nhiều màu giúp tô mì nhìn hấp dẫn và phù hợp cho khách muốn thử món Hàn mới ngoài mì cay Hàn Quốc hay mì tương đen."
      },
      {
        heading: "Ăn mì lạnh cùng món nào ngon?",
        body:
          "Nếu đi nhóm, bạn có thể gọi mì lạnh cùng mandu chiên, tangsuyuk hoặc một tô jjambbong nóng. Cách gọi này tạo sự cân bằng: một món mát, một món giòn hoặc một món cay nóng để cả bàn dễ chia sẻ."
      },
      {
        heading: "Mì lạnh Hàn Quốc ở đâu tại Quận 1?",
        body:
          "DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bùi Viện, Phạm Ngũ Lão, Bến Thành và khu khách sạn trung tâm. Trước khi đến, bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi tình trạng món mì lạnh trong ngày."
      }
    ],
    faq: [
      {
        question: "Mì lạnh Hàn Quốc có phải naengmyeon không?",
        answer: "Có. Naengmyeon là tên thường dùng cho mì lạnh Hàn Quốc. Khách Việt cũng có thể tìm bằng cách gõ mi lanh han quoc hoặc mì lạnh Hàn Quốc."
      },
      {
        question: "Mì lạnh Hàn Quốc có cay không?",
        answer: "Mì lạnh thường có vị mát và nhẹ hơn các món mì cay như jjambbong. Nếu bạn không ăn cay, hãy hỏi nhân viên khi gọi món để được tư vấn."
      },
      {
        question: "DOYA JJAMBBONG ở đâu?",
        answer: "DOYA JJAMBBONG ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, thuận tiện di chuyển từ Bùi Viện, Phạm Ngũ Lão và Bến Thành."
      },
      {
        question: "Có nên gọi món trước không?",
        answer: "Có. Vì món theo ngày có thể thay đổi, bạn nên gọi hoặc nhắn Zalo 084 337 7788 để hỏi mì lạnh Hàn Quốc trước khi đến."
      },
      {
        question: "Mì lạnh ăn kèm món gì hợp?",
        answer: "Mandu chiên, tangsuyuk, mì tương đen hoặc một tô jjambbong nóng là các món dễ gọi cùng mì lạnh khi đi nhóm."
      }
    ],
    cta:
      "Muốn thử mì lạnh Hàn Quốc ở Quận 1? Ghé DOYA JJAMBBONG tại 77i Bùi Thị Xuân hoặc gọi/Zalo 084 337 7788 để hỏi món trước khi đến."
  },
  {
  "locale": "ko",
  "slug": "ho-chi-minh-korean-restaurant-doya-jjambbong",
  "title": "호치민 한식당 찾을 때: 1군 도야짬뽕 메뉴·위치·주문 안내",
  "description": "호치민 한식당을 찾는 여행객을 위한 도야짬뽕 안내. 1군의 한국식 중화요리 메뉴, 짬뽕·짜장면·탕수육 선택법과 위치, 방문·배달 문의 방법을 확인하세요.",
  "eyebrow": "호치민 한식당",
  "date": "2026-07-29",
  "readTime": "5분",
  "image": "/images/blog/district-1-best-restaurant-doya-01.jpg",
  "imageAlt": "호치민 한식당 도야짬뽕 1군 한국식 중화요리 메뉴",
  "gallery": [
    {
      "src": "/images/store/doya-district-1-exterior-sunset.png",
      "alt": "호치민 1군 도야짬뽕 매장 외관"
    },
    {
      "src": "/images/menu/doya-seafood-jjambbong.jpg",
      "alt": "호치민 한식당 도야짬뽕 해물짬뽕"
    },
    {
      "src": "/images/menu/doya-jajangmyeon.jpg",
      "alt": "호치민 한식당 한국식 짜장면"
    },
    {
      "src": "/images/menu/doya-tangsuyuk.jpg",
      "alt": "호치민 1군 한식당 탕수육"
    }
  ],
  "alternateGroup": "korean-restaurant-ho-chi-minh",
  "keywords": [
    "호치민 한식당",
    "호치민 1군 한식당",
    "호치민 한국식 중화요리",
    "호치민 짬뽕",
    "호치민 짜장면"
  ],
  "intro": "호치민에서 익숙한 한국 음식이 생각날 때, 먹고 싶은 메뉴부터 정하면 식당을 고르기 쉽습니다. 도야짬뽕은 호치민 1군의 한국식 중화요리 매장입니다. 짬뽕·짜장면·탕수육을 찾는 분이라면 아래 메뉴 선택법과 위치, 주문 방법을 확인해보세요.",
  "sections": [
    {
      "heading": "호치민 한식당을 고르기 전, 원하는 메뉴부터 확인하세요",
      "body": "한식당을 찾더라도 고기구이, 찌개, 면 요리 중 무엇을 먹고 싶은지에 따라 선택이 달라집니다. 도야짬뽕은 한국식 중화요리를 중심으로 안내하는 매장입니다. 방문 전에 메뉴 사진을 보고 짬뽕이나 짜장면처럼 원하는 음식이 있는지 확인하면 좋습니다."
    },
    {
      "heading": "짬뽕·짜장면·탕수육, 어떻게 고를까요?",
      "body": "매운 국물과 면이 생각나면 짬뽕, 매운 국물 대신 소스에 비벼 먹는 면을 원하면 짜장면을 살펴보세요. 탕수육은 달고 새콤한 소스의 돼지고기 튀김으로 함께 나눠 먹을 때 고려할 수 있습니다. 가격과 현재 주문 가능한 메뉴는 전체 메뉴와 매장 문의로 확인하세요."
    },
    {
      "heading": "1군 매장 위치와 찾아오는 방법",
      "body": "도야짬뽕 주소는 77I Bùi Thị Xuân, 호치민 1군입니다. 지도에서 정확한 주소를 확인한 뒤 출발하세요. 부이비엔이나 벤탄시장 주변에서 출발하더라도 출발 지점과 교통 상황에 따라 이동 시간이 달라지므로 정해진 도보 시간을 가정하지 않는 것이 좋습니다."
    },
    {
      "heading": "방문·포장·배달 전에 확인할 내용",
      "body": "전화 또는 Zalo 084 337 7788로 방문과 주문을 문의할 수 있습니다. 배달을 원하면 받을 주소, 주문할 메뉴와 수량을 전달하고 배달 가능 여부·요금·예상 시간을 확인하세요. 늦은 시간에는 좌석과 주문 마감 여부도 먼저 물어보세요. 무료 배달이나 일정한 도착 시간을 미리 가정하지 마세요."
    }
  ],
  "faq": [
    {
      "question": "도야짬뽕에서는 어떤 한국 음식을 먹을 수 있나요?",
      "answer": "짬뽕·짜장면·탕수육 등 한국식 중화요리를 살펴볼 수 있습니다. 원하는 음식이 있는지 현재 메뉴를 확인하세요."
    },
    {
      "question": "호치민 1군 도야짬뽕 주소는 어디인가요?",
      "answer": "77I Bùi Thị Xuân, 호치민 1군입니다. 위치 페이지에서 지도를 확인하세요."
    },
    {
      "question": "배달비와 배달 가능한 지역은 어떻게 확인하나요?",
      "answer": "전화 또는 Zalo 084 337 7788로 받을 주소와 주문 내용을 전달해 확인하세요."
    }
  ],
  "cta": "호치민 한식당을 찾고 있다면 도야짬뽕에서 짬뽕, 짜장면, 탕수육 조합을 확인해보세요. 전화·Zalo: 084 337 7788",
  "relatedLinks": [
    {
      "label": "한국어 전체 메뉴",
      "href": "/ko/menu"
    },
    {
      "label": "매장 위치·연락처",
      "href": "/ko/location-contact"
    },
    {
      "label": "배달·주문 안내",
      "href": "/ko/korean-food-delivery-ho-chi-minh"
    }
  ]
},
  {
    locale: "vi",
    slug: "quan-an-han-quoc-ho-chi-minh-doya-jjambbong",
    title: "Quán ăn Hàn Quốc ở Hồ Chí Minh: DOYA JJAMBBONG tại Quận 1",
    description:
      "Tìm quán ăn Hàn Quốc Hồ Chí Minh, quán Hàn Quốc Quận 1, món Hàn gần Bùi Viện hoặc Bến Thành? DOYA JJAMBBONG phục vụ mì cay Hàn Quốc, mì tương đen và tangsuyuk.",
    eyebrow: "Quán ăn Hàn Quốc Quận 1",
    date: koreanRestaurantHoChiMinhDate,
    readTime: "5 phút",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "Quán ăn Hàn Quốc DOYA JJAMBBONG ở Quận 1 Hồ Chí Minh",
    gallery: [
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "Mặt tiền DOYA JJAMBBONG Quận 1" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Mì cay Hàn Quốc tại quán ăn Hàn Quốc Quận 1" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Mì tương đen Hàn Quốc tại DOYA" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk món Hàn-Trung tại DOYA JJAMBBONG" }
    ],
    alternateGroup: "korean-restaurant-ho-chi-minh",
    keywords: [
      "quán ăn Hàn Quốc Hồ Chí Minh",
      "quán ăn Hàn Quốc Quận 1",
      "nhà hàng Hàn Quốc Quận 1",
      "món Hàn Quốc Quận 1",
      "món Hàn gần Bùi Viện",
      "món Hàn gần Bến Thành",
      "mì cay Hàn Quốc",
      "mì tương đen Hàn Quốc",
      "tangsuyuk Quận 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Khi tìm quán ăn Hàn Quốc ở Hồ Chí Minh, khách thường muốn biết quán ở đâu, có món dễ gọi không, có hình món rõ không và có thể đặt mang đi hay giao hàng không. DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, Quận 1, phục vụ các món Hàn-Trung như mì cay Hàn Quốc, mì tương đen, tangsuyuk, mandu và cơm chiên.",
    sections: [
      {
        heading: "Quán Hàn Quốc thuận tiện ở Quận 1",
        body:
          "Vị trí 77i Bùi Thị Xuân thuận tiện cho khách ở gần Bùi Viện, Phạm Ngũ Lão, Bến Thành và khu khách sạn trung tâm. Nếu bạn đang tìm quán ăn Hàn Quốc Quận 1 hoặc món Hàn gần Bùi Viện, DOYA là lựa chọn dễ di chuyển."
      },
      {
        heading: "Món Hàn-Trung dễ gọi",
        body:
          "DOYA tập trung vào các món quen thuộc như jjambbong, champong, mì tương đen jajangmyeon, tangsuyuk, mandu và cơm chiên. Nhờ vậy nhóm khách có thể gọi món cay, món không cay và món chia sẻ cùng lúc."
      },
      {
        heading: "Phù hợp với khách Việt và khách du lịch",
        body:
          "Khách Việt thường tìm mì cay Hàn Quốc, mì tương đen Hàn Quốc hoặc quán ăn Hàn Quốc Quận 1. Khách quốc tế có thể tìm Korean restaurant Ho Chi Minh hoặc Korean food District 1. Các trang đa ngôn ngữ giúp khách hiểu menu nhanh hơn."
      },
      {
        heading: "Ăn tại quán, takeaway hoặc giao hàng",
        body:
          "Bạn có thể ăn tại quán, hỏi mang đi hoặc nhắn Zalo 084 337 7788 để hỏi giao hàng. Trong bán kính khoảng 5km, DOYA có thể hỗ trợ giao hàng miễn phí tùy vị trí và thời điểm."
      }
    ],
    faq: [
      { question: "DOYA JJAMBBONG là quán ăn Hàn Quốc ở đâu?", answer: "DOYA ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City." },
      { question: "Quán có món gì nổi bật?", answer: "Các món dễ gọi gồm mì cay Hàn Quốc jjambbong, mì tương đen, tangsuyuk, mandu và cơm chiên." },
      { question: "Quán có gần Bùi Viện không?", answer: "Vị trí ở Quận 1, thuận tiện di chuyển từ Bùi Viện, Phạm Ngũ Lão, Bến Thành và khu khách sạn trung tâm." },
      { question: "Có giao hàng không?", answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway hoặc giao hàng trong bán kính khoảng 5km." }
    ],
    cta:
      "Tìm quán ăn Hàn Quốc ở Hồ Chí Minh? Ghé DOYA JJAMBBONG tại Quận 1 hoặc gọi/Zalo 084 337 7788."
  },
  {
    locale: "en",
    slug: "korean-restaurant-ho-chi-minh-doya-jjambbong",
    title: "Korean restaurant in Ho Chi Minh City: DOYA JJAMBBONG in District 1",
    description:
      "Looking for a Korean restaurant in Ho Chi Minh City, Korean food in District 1, or Korean food near Bui Vien and Ben Thanh? DOYA JJAMBBONG serves jjambbong, jajangmyeon, and tangsuyuk.",
    eyebrow: "Korean restaurant Ho Chi Minh",
    date: koreanRestaurantHoChiMinhDate,
    readTime: "5 min",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "Korean restaurant DOYA JJAMBBONG in District 1 Ho Chi Minh City",
    gallery: [
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "DOYA JJAMBBONG storefront in District 1 Ho Chi Minh City" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Korean spicy seafood noodles at a Korean restaurant in Ho Chi Minh" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Jajangmyeon Korean black bean noodles at DOYA JJAMBBONG" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk Korean sweet and sour pork in District 1" }
    ],
    alternateGroup: "korean-restaurant-ho-chi-minh",
    keywords: [
      "Korean restaurant Ho Chi Minh",
      "Korean restaurant District 1",
      "Korean food Ho Chi Minh City",
      "Korean food District 1",
      "Korean restaurant near Bui Vien",
      "Korean restaurant near Ben Thanh",
      "Korean Chinese restaurant Ho Chi Minh",
      "jjambbong Ho Chi Minh",
      "jajangmyeon District 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Guests searching for a Korean restaurant in Ho Chi Minh City usually want a clear location, menu photos, familiar Korean flavors, and an easy way to call or order. DOYA JJAMBBONG is a Korean-Chinese restaurant at 77i Bui Thi Xuan, District 1, serving jjambbong, champong, jajangmyeon, tangsuyuk, mandu, and fried rice near Bui Vien, Pham Ngu Lao, and Ben Thanh Market.",
    sections: [
      {
        heading: "A Korean restaurant option in central District 1",
        body:
          "DOYA is located in District 1, making it convenient for travelers, hotel guests, office workers, and residents around Bui Vien, Pham Ngu Lao, Ben Thanh, and central Ho Chi Minh hotels."
      },
      {
        heading: "Korean-Chinese comfort food",
        body:
          "Instead of a broad Korean BBQ or stew menu, DOYA focuses on Korean-Chinese comfort dishes: spicy seafood jjambbong, Korean black bean noodles, tangsuyuk, mandu, fried rice, and shareable sides."
      },
      {
        heading: "Easy choices for mixed groups",
        body:
          "Groups can order spicy and non-spicy dishes together. One guest can choose champong or jjambbong, another can order jajangmyeon, and the table can add tangsuyuk or mandu to share."
      },
      {
        heading: "Dine in, takeaway, and delivery questions",
        body:
          "For dine-in, takeaway, or delivery questions, call or message Zalo 084 337 7788. Free delivery may be available within about 5 km depending on location and timing."
      }
    ],
    faq: [
      { question: "Where is DOYA JJAMBBONG?", answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City." },
      { question: "Is DOYA a Korean restaurant?", answer: "Yes. DOYA is a Korean-Chinese restaurant serving Korean-style jjambbong, jajangmyeon, tangsuyuk, mandu, and related dishes." },
      { question: "Is it near Bui Vien or Ben Thanh?", answer: "Yes. The restaurant is in central District 1, convenient from Bui Vien, Pham Ngu Lao, Ben Thanh Market, and nearby hotels." },
      { question: "Can I order delivery?", answer: "Call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km." }
    ],
    cta:
      "Looking for Korean food in Ho Chi Minh City? Visit DOYA JJAMBBONG in District 1 or call/Zalo 084 337 7788."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-han-guo-can-ting-doya-jjambbong",
    title: "胡志明市韩国餐厅：第1郡 DOYA JJAMBBONG 韩式中餐",
    description:
      "寻找胡志明市韩国餐厅、第1郡韩国餐厅、Bui Vien 或滨城市场附近韩餐？DOYA JJAMBBONG 提供韩式辣海鲜面、炸酱面、糖醋肉和煎饺。",
    eyebrow: "胡志明市韩国餐厅",
    date: koreanRestaurantHoChiMinhDate,
    readTime: "5分钟",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "胡志明市第1郡韩国餐厅 DOYA JJAMBBONG 韩式中餐",
    gallery: [
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "胡志明市第1郡 DOYA JJAMBBONG 店面" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "胡志明市韩国餐厅韩式辣海鲜面" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "DOYA JJAMBBONG 韩式炸酱面" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "第1郡韩国餐厅糖醋肉" }
    ],
    alternateGroup: "korean-restaurant-ho-chi-minh",
    keywords: [
      "胡志明市韩国餐厅",
      "胡志明韩国餐厅",
      "第1郡韩国餐厅",
      "胡志明市韩国料理",
      "Bui Vien 韩国餐厅",
      "滨城市场韩国餐厅",
      "韩式中餐胡志明",
      "韩式辣海鲜面",
      "韩式炸酱面",
      "DOYA JJAMBBONG"
    ],
    intro:
      "在胡志明市搜索韩国餐厅时，很多客人希望快速确认位置、菜单、图片、订位和外卖方式。DOYA JJAMBBONG 位于 77i Bui Thi Xuan, District 1，提供韩式辣海鲜面、炸酱面、糖醋肉、煎饺和炒饭等韩式中餐，靠近 Bui Vien、Pham Ngu Lao 和滨城市场。",
    sections: [
      {
        heading: "第1郡中心位置",
        body:
          "DOYA 位于胡志明市第1郡，适合住在市中心酒店、去 Bui Vien、Pham Ngu Lao 或滨城市场附近的客人。搜索第1郡韩国餐厅或 Bui Vien 韩国餐厅时，位置很直接。"
      },
      {
        heading: "韩式中餐菜单",
        body:
          "DOYA 不是烤肉店，而是以韩式中餐为主。菜单包括 jjambbong 辣海鲜面、韩式炸酱面、糖醋肉、煎饺、炒饭等，适合想吃韩国味道但又想要面食和热汤的客人。"
      },
      {
        heading: "适合多人用餐",
        body:
          "如果同行有人想吃辣，可以点 champong 或 jjambbong；不吃辣可以点韩式炸酱面；多人分享可以加糖醋肉或煎饺。菜单选择比较容易搭配。"
      },
      {
        heading: "到店、打包和配送咨询",
        body:
          "到店、打包或约 5km 范围配送问题，可以通过电话或 Zalo 084 337 7788 咨询。实际配送情况会根据位置和时间确认。"
      }
    ],
    faq: [
      { question: "DOYA JJAMBBONG 是韩国餐厅吗？", answer: "是的，DOYA 是提供韩式中餐的韩国餐厅，菜单包括辣海鲜面、炸酱面、糖醋肉和煎饺。" },
      { question: "餐厅地址在哪里？", answer: "地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City。" },
      { question: "离 Bui Vien 和滨城市场近吗？", answer: "位于第1郡中心区域，从 Bui Vien、Pham Ngu Lao、滨城市场和市中心酒店前往都比较方便。" },
      { question: "可以外带或配送吗？", answer: "可以通过电话或 Zalo 084 337 7788 咨询外带和约 5km 范围配送。" }
    ],
    cta:
      "在胡志明市第1郡寻找韩国餐厅？欢迎到 DOYA JJAMBBONG，电话/Zalo：084 337 7788。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-korean-restaurant-doya-jjambbong",
    title: "ホーチミンの韓国料理なら DOYA JJAMBBONG：1区の韓国中華レストラン",
    description:
      "ホーチミン 韓国料理、ホーチミン1区 韓国料理、ブイビエンやベンタイン市場近くの韓国料理を探す方へ。DOYA JJAMBBONG のチャンポン、ジャージャー麺、タンスユクを紹介します。",
    eyebrow: "ホーチミン 韓国料理",
    date: koreanRestaurantHoChiMinhDate,
    readTime: "5分",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "ホーチミン1区 韓国料理 DOYA JJAMBBONG 韓国中華メニュー",
    gallery: [
      { src: "/images/store/doya-district-1-exterior-sunset.png", alt: "ホーチミン1区 DOYA JJAMBBONG 店舗外観" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "ホーチミン韓国料理 チャンポン" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "DOYA JJAMBBONG 韓国式ジャージャー麺" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "ホーチミン1区 韓国中華 タンスユク" }
    ],
    alternateGroup: "korean-restaurant-ho-chi-minh",
    keywords: [
      "ホーチミン 韓国料理",
      "ホーチミン1区 韓国料理",
      "ホーチミン 韓国レストラン",
      "ブイビエン 韓国料理",
      "ベンタイン市場 韓国料理",
      "ホーチミン 韓国中華",
      "ホーチミン チャンポン",
      "韓国式ジャージャー麺",
      "DOYA JJAMBBONG"
    ],
    intro:
      "ホーチミンで韓国料理を探す時、場所、メニュー写真、注文しやすさ、持ち帰りや配達の連絡先が分かると選びやすくなります。DOYA JJAMBBONG は 77i Bui Thi Xuan, District 1 にある韓国中華レストランで、チャンポン、ジャージャー麺、タンスユク、餃子、炒飯を楽しめます。",
    sections: [
      {
        heading: "ホーチミン1区で行きやすい韓国料理",
        body:
          "DOYA はブイビエン、ファングーラオ、ベンタイン市場、中心部ホテルから移動しやすい場所にあります。ホーチミン 韓国料理 1区やブイビエン 韓国料理で検索する旅行者にも分かりやすい立地です。"
      },
      {
        heading: "韓国中華を中心にしたメニュー",
        body:
          "焼肉や鍋ではなく、DOYA は韓国中華に強いレストランです。辛いチャンポン、韓国式ジャージャー麺、タンスユク、餃子、炒飯など、日本人にも分かりやすい麺と一品料理があります。"
      },
      {
        heading: "辛い料理と辛くない料理を一緒に選べる",
        body:
          "辛いものが好きならチャンポン、辛くない麺ならジャージャー麺、シェアするならタンスユクや餃子が選びやすいです。グループでも一人でも注文しやすい構成です。"
      },
      {
        heading: "店内、持ち帰り、配達の相談",
        body:
          "店内利用、持ち帰り、約5km圏内の配達については電話または Zalo 084 337 7788 で確認できます。場所と時間により案内が変わる場合があります。"
      }
    ],
    faq: [
      { question: "DOYA JJAMBBONG は韓国料理店ですか？", answer: "はい。韓国式チャンポン、ジャージャー麺、タンスユクなどを提供する韓国中華レストランです。" },
      { question: "住所はどこですか？", answer: "77i Bui Thi Xuan, District 1, Ho Chi Minh City です。" },
      { question: "ブイビエンやベンタイン市場から行きやすいですか？", answer: "はい。ホーチミン1区中心部にあり、ブイビエン、ファングーラオ、ベンタイン市場、周辺ホテルから移動しやすいです。" },
      { question: "配達はできますか？", answer: "電話または Zalo 084 337 7788 で持ち帰りや約5km圏内の配達について確認できます。" }
    ],
    cta:
      "ホーチミン1区で韓国料理を探しているなら DOYA JJAMBBONG へ。電話・Zalo：084 337 7788"
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-jjambbong-restaurant-doya-difference",
    title: "호치민 짬뽕 맛집, 도야짬뽕이 다른 짬뽕집과 다른 점",
    description:
      "호치민 짬뽕 맛집을 찾는다면 도야짬뽕의 웍 조리, 불향, 진한 한국식 국물, 푸짐한 건더기와 다양한 짬뽕 메뉴를 확인하세요.",
    eyebrow: "호치민 짬뽕 맛집",
    date: doyaJjambbongDifferenceDate,
    readTime: "5분",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "호치민 짬뽕 맛집 도야짬뽕 해물짬뽕",
    gallery: [
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "호치민 소고기짬뽕 도야짬뽕" },
      { src: "/images/menu/doya-white-seafood-jjambbong.jpg", alt: "도야짬뽕 해물백짬뽕" },
      { src: "/images/menu/doya-cream-jjambbong.jpg", alt: "도야짬뽕 크림짬뽕" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "도야짬뽕 마라짬뽕과 매운 짬뽕 메뉴" }
    ],
    alternateGroup: "doya-jjambbong-difference",
    keywords: [
      "호치민 짬뽕 맛집",
      "호치민 짬뽕",
      "호치민 1군 짬뽕",
      "호치민 한식당",
      "호치민 중국집",
      "도야짬뽕",
      "해물짬뽕",
      "소고기짬뽕",
      "백짬뽕",
      "크림짬뽕",
      "마라짬뽕"
    ],
    intro:
      "호치민에서 짬뽕 맛집을 찾는다면 단순히 매운 국물만 볼 것이 아니라, 주문 후 어떻게 조리되는지, 국물의 깊이와 불향이 있는지, 건더기와 선택지가 충분한지를 함께 봐야 합니다. 도야짬뽕은 주문이 들어오면 웍에서 채소, 고기, 해산물을 직접 볶아 한국식 짬뽕의 진한 맛을 내는 1군 한국식 중화요리 매장입니다.",
    sections: [
      {
        heading: "주문 후 웍에서 바로 볶아 만드는 짬뽕",
        body:
          "도야짬뽕은 주문이 들어오면 채소, 고기, 해산물을 웍에서 직접 볶아 조리합니다. 미리 섞어둔 국물에 면만 넣는 방식이 아니라 재료를 볶는 과정에서 향과 맛을 끌어올리기 때문에 첫 숟가락부터 한국식 짬뽕다운 인상이 살아납니다."
      },
      {
        heading: "불향과 진한 한국식 짬뽕 국물",
        body:
          "짬뽕에서 중요한 것은 매운맛만이 아닙니다. 웍에서 볶은 재료의 향, 해산물의 감칠맛, 진한 빨간 국물이 같이 맞아야 합니다. 도야짬뽕은 한국에서 먹던 짬뽕의 느낌을 살리기 위해 국물의 농도와 불향을 중요하게 잡습니다."
      },
      {
        heading: "돼지고기, 오징어, 조개, 채소까지 푸짐한 건더기",
        body:
          "한 그릇 안에 돼지고기, 오징어, 조개, 채소 등 여러 재료가 들어가야 짬뽕을 먹는 만족감이 커집니다. 도야짬뽕은 면과 국물뿐 아니라 건더기를 함께 즐기는 한국식 짬뽕 경험을 중심으로 구성합니다."
      },
      {
        heading: "도야짬뽕부터 백짬뽕, 크림짬뽕, 마라짬뽕까지",
        body:
          "기본 도야짬뽕, 소고기짬뽕, 해물짬뽕, 해물백짬뽕, 크림짬뽕, 마라짬뽕처럼 선택지가 넓습니다. 매운 빨간 국물을 좋아하는 손님, 부드러운 크림을 찾는 손님, 덜 매운 백짬뽕을 원하는 손님 모두 메뉴를 고르기 쉽습니다."
      },
      {
        heading: "맵기 조절, 사이즈업, 소고기 추가 가능",
        body:
          "짬뽕은 취향이 강한 메뉴라 주문 옵션도 중요합니다. 도야짬뽕에서는 맵기 조절, 사이즈업, 소고기 추가처럼 손님 취향에 맞춘 선택이 가능해 혼밥, 단체 식사, 배달 주문 모두에 맞추기 좋습니다."
      },
      {
        heading: "한국에서 직수입하는 소스와 면으로 한국의 맛 그대로",
        body:
          "프리미엄 짬뽕의 핵심은 재료와 기본 맛입니다. 도야짬뽕은 한국에서 직수입하는 소스와 면을 사용해 호치민에서도 한국에서 먹던 짬뽕의 맛을 최대한 그대로 느낄 수 있도록 준비합니다."
      }
    ],
    faq: [
      { question: "도야짬뽕은 호치민 어디에 있나요?", answer: "도야짬뽕은 77i Bùi Thị Xuân, District 1, Ho Chi Minh City에 있습니다." },
      { question: "짬뽕 맵기 조절이 가능한가요?", answer: "네. 주문 시 맵기 조절 가능 여부를 직원에게 문의할 수 있습니다." },
      { question: "어떤 짬뽕 메뉴가 있나요?", answer: "도야짬뽕, 소고기짬뽕, 해물짬뽕, 해물백짬뽕, 크림짬뽕, 마라짬뽕 등 다양한 선택지가 있습니다." },
      { question: "배달도 가능한가요?", answer: "전화 또는 Zalo 084 337 7788로 문의하면 매장 반경 약 5km 이내 무료 배달 가능 여부를 확인할 수 있습니다." }
    ],
    cta:
      "호치민 짬뽕 맛집을 찾고 있다면 도야짬뽕에서 웍으로 볶아낸 진한 한국식 짬뽕을 확인해보세요. 전화·Zalo: 084 337 7788"
  },
  {
    locale: "vi",
    slug: "mi-cay-han-quoc-ngon-ho-chi-minh-doya-khac-biet",
    title: "Mì cay Hàn Quốc ngon ở Hồ Chí Minh: DOYA JJAMBBONG khác gì?",
    description:
      "Tìm mì cay Hàn Quốc ngon, champong hoặc jjambbong ở Quận 1? DOYA JJAMBBONG xào rau, thịt và hải sản bằng chảo wok sau khi khách gọi, tạo nước dùng đậm vị kiểu Hàn.",
    eyebrow: "Mì cay Hàn Quốc ngon",
    date: doyaJjambbongDifferenceDate,
    readTime: "5 phút",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Mì cay Hàn Quốc champong tại DOYA JJAMBBONG Quận 1",
    gallery: [
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "Mì cay bò Hàn Quốc tại DOYA JJAMBBONG" },
      { src: "/images/menu/doya-white-seafood-jjambbong.jpg", alt: "Mì trắng hải sản kiểu Hàn tại DOYA" },
      { src: "/images/menu/doya-cream-jjambbong.jpg", alt: "Cream jjambbong mì kem cay Hàn Quốc" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "Mara jjambbong mì cay Hàn Quốc tại Quận 1" }
    ],
    alternateGroup: "doya-jjambbong-difference",
    keywords: [
      "mì cay Hàn Quốc ngon",
      "mì cay Hàn Quốc Quận 1",
      "champong Ho Chi Minh",
      "jjambbong Quận 1",
      "jjamppong Ho Chi Minh",
      "mì hải sản cay Hàn Quốc",
      "quán ăn Hàn Quốc Quận 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Khi tìm mì cay Hàn Quốc ngon ở Hồ Chí Minh, nhiều khách không chỉ muốn một tô mì cay mà còn muốn nước dùng nóng, thơm, có nhiều topping và đúng vị Hàn. DOYA JJAMBBONG ở 77i Bùi Thị Xuân, Quận 1 nấu jjambbong bằng cách xào rau, thịt và hải sản bằng chảo wok sau khi khách gọi, rồi kết hợp với nước dùng kiểu Hàn đậm vị.",
    sections: [
      {
        heading: "Xào bằng chảo wok sau khi khách gọi",
        body:
          "Điểm khác biệt đầu tiên là cách nấu. Rau, thịt và hải sản được xào trực tiếp bằng chảo wok khi có đơn gọi món. Quá trình này giúp món mì có mùi thơm rõ hơn và tạo cảm giác vừa nấu nóng, không đơn giản chỉ là một tô mì chan nước dùng."
      },
      {
        heading: "Mùi lửa và nước dùng jjambbong kiểu Hàn",
        body:
          "Mì cay Hàn Quốc ngon cần nhiều hơn vị cay. Nước dùng phải nóng, đậm, có vị hải sản và mùi thơm từ nguyên liệu được xào. DOYA tập trung vào vị nước dùng đỏ kiểu Hàn-Trung, hợp với khách tìm champong, jjambbong hoặc Korean spicy seafood noodles."
      },
      {
        heading: "Topping nhiều: thịt heo, mực, nghêu và rau",
        body:
          "Một tô jjambbong dễ nhớ cần có topping đủ phong phú. DOYA sử dụng thịt heo, mực, nghêu và rau để khách có thể ăn cả mì, nước dùng và phần topping trong cùng một tô."
      },
      {
        heading: "Nhiều lựa chọn jjambbong",
        body:
          "Menu có DOYA jjambbong, mì cay bò, mì cay hải sản, mì trắng hải sản, cream jjambbong và mara jjambbong. Nhờ vậy nhóm bạn có thể chọn món cay, món nhẹ hơn hoặc món vị kem tùy khẩu vị."
      },
      {
        heading: "Có thể chọn độ cay, size lớn và thêm bò",
        body:
          "Khách có thể hỏi nhân viên về điều chỉnh độ cay, nâng size hoặc thêm bò. Những lựa chọn này giúp món mì phù hợp hơn với người thích cay, người ăn khỏe hoặc nhóm muốn chia sẻ nhiều món."
      },
      {
        heading: "Sốt và mì nhập từ Hàn Quốc",
        body:
          "Để giữ vị Hàn rõ hơn, DOYA sử dụng sốt và mì nhập trực tiếp từ Hàn Quốc. Đây là lý do món jjambbong tại DOYA có cảm giác gần với hương vị Hàn Quốc hơn khi ăn ngay tại trung tâm Quận 1."
      }
    ],
    faq: [
      { question: "DOYA JJAMBBONG ở đâu?", answer: "Quán ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City." },
      { question: "Champong và jjambbong có giống nhau không?", answer: "Có. Đây là các cách gọi khác nhau cho món mì cay hải sản Hàn Quốc." },
      { question: "Có thể chọn độ cay không?", answer: "Bạn có thể hỏi nhân viên khi gọi món để được tư vấn theo khả năng chuẩn bị trong ngày." },
      { question: "Có giao hàng không?", answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway hoặc giao hàng miễn phí trong bán kính khoảng 5km." }
    ],
    cta:
      "Muốn ăn mì cay Hàn Quốc ngon ở Quận 1? Ghé DOYA JJAMBBONG hoặc gọi/Zalo 084 337 7788 để hỏi món và giao hàng."
  },
  {
    locale: "en",
    slug: "best-jjambbong-ho-chi-minh-doya-difference",
    title: "Best jjambbong in Ho Chi Minh? What makes DOYA JJAMBBONG different",
    description:
      "Looking for the best jjambbong, champong, or Korean spicy seafood noodles in Ho Chi Minh City? DOYA stir-fries vegetables, meat, and seafood in a wok for deep Korean-style broth.",
    eyebrow: "Best jjambbong Ho Chi Minh",
    date: doyaJjambbongDifferenceDate,
    readTime: "5 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Best jjambbong champong Korean spicy seafood noodles at DOYA in Ho Chi Minh City",
    gallery: [
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "Beef jjambbong at DOYA JJAMBBONG Ho Chi Minh" },
      { src: "/images/menu/doya-white-seafood-jjambbong.jpg", alt: "White seafood jjambbong at DOYA District 1" },
      { src: "/images/menu/doya-cream-jjambbong.jpg", alt: "Cream jjambbong Korean-Chinese noodle soup" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "Mara jjambbong spicy Korean noodles at DOYA" }
    ],
    alternateGroup: "doya-jjambbong-difference",
    keywords: [
      "best jjambbong Ho Chi Minh",
      "best champong Ho Chi Minh",
      "Korean spicy seafood noodles",
      "jjambbong District 1",
      "champong District 1",
      "Korean restaurant District 1",
      "Korean Chinese restaurant Ho Chi Minh",
      "DOYA JJAMBBONG"
    ],
    intro:
      "When people search for the best jjambbong in Ho Chi Minh City, they are usually looking for more than spicy soup. They want a hot bowl with wok aroma, deep Korean-style broth, generous toppings, and choices that fit different spice levels. DOYA JJAMBBONG in District 1 prepares its Korean spicy seafood noodles by stir-frying vegetables, meat, and seafood in a wok after the order comes in.",
    sections: [
      {
        heading: "Cooked in a wok after you order",
        body:
          "DOYA does not position jjambbong as just noodles with spicy broth. Vegetables, meat, and seafood are stir-fried in a wok after the order is placed, helping the bowl carry a warmer aroma and a more layered Korean-Chinese flavor."
      },
      {
        heading: "Wok aroma and deep Korean-style broth",
        body:
          "Good jjambbong is about balance: heat, seafood flavor, vegetables, and a red broth with depth. The wok step gives the soup a stronger character, which matters for guests searching champong, jjamppong, jjambbong, or Korean spicy seafood noodles."
      },
      {
        heading: "Generous toppings in one bowl",
        body:
          "A satisfying bowl should have more than noodles. DOYA jjambbong includes ingredients such as pork, squid, clams, and vegetables, so guests can enjoy broth, noodles, and toppings together."
      },
      {
        heading: "More jjambbong choices",
        body:
          "The menu includes DOYA jjambbong, beef jjambbong, seafood jjambbong, white seafood jjambbong, cream jjambbong, and mara jjambbong. This helps groups choose spicy, mild, creamy, seafood-forward, or beef-forward options."
      },
      {
        heading: "Spice level, size-up, and beef add-on",
        body:
          "Jjambbong is personal. Guests can ask about spice adjustment, size-up, and beef add-on options, making the dish easier to match with solo meals, group meals, takeaway, or delivery."
      },
      {
        heading: "Korean-imported sauce and noodles",
        body:
          "DOYA uses sauce and noodles imported directly from Korea to keep the flavor closer to the Korean jjambbong experience. For guests in Ho Chi Minh who miss Korean-Chinese noodles, this detail makes the bowl feel more familiar."
      }
    ],
    faq: [
      { question: "Is jjambbong the same as champong?", answer: "Yes. Champong is a common search spelling for Korean jjambbong or jjamppong, a spicy Korean-Chinese seafood noodle soup." },
      { question: "Where is DOYA JJAMBBONG?", answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City." },
      { question: "Can I choose different jjambbong styles?", answer: "Yes. Options include DOYA jjambbong, beef jjambbong, seafood jjambbong, white seafood jjambbong, cream jjambbong, and mara jjambbong." },
      { question: "Can I order takeaway or delivery?", answer: "Call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km." }
    ],
    cta:
      "Looking for jjambbong or champong in Ho Chi Minh City? Visit DOYA JJAMBBONG in District 1 or call/Zalo 084 337 7788."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-shi-han-shi-la-hai-xian-mian-doya-bu-tong",
    title: "胡志明市韩式辣海鲜面：DOYA JJAMBBONG 和其他店有什么不同？",
    description:
      "搜索胡志明市韩式辣海鲜面、champong、jjamppong 或第1郡韩国餐厅？DOYA 下单后用 wok 炒蔬菜、肉类和海鲜，汤底更有韩式风味。",
    eyebrow: "胡志明市韩式辣海鲜面",
    date: doyaJjambbongDifferenceDate,
    readTime: "5分钟",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "胡志明市 DOYA JJAMBBONG 韩式辣海鲜面 champong",
    gallery: [
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "DOYA 牛肉韩式辣海鲜面" },
      { src: "/images/menu/doya-white-seafood-jjambbong.jpg", alt: "DOYA 韩式白汤海鲜面" },
      { src: "/images/menu/doya-cream-jjambbong.jpg", alt: "DOYA 奶油韩式辣海鲜面" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "DOYA 麻辣韩式海鲜面" }
    ],
    alternateGroup: "doya-jjambbong-difference",
    keywords: [
      "胡志明市韩式辣海鲜面",
      "champong 胡志明市",
      "jjamppong 胡志明",
      "jjambbong 胡志明",
      "第1郡韩国餐厅",
      "胡志明市韩国餐厅",
      "韩式中餐",
      "DOYA JJAMBBONG"
    ],
    intro:
      "在胡志明市搜索韩式辣海鲜面、champong 或 jjamppong 时，客人通常想找热汤、辣味、海鲜香和真正的韩式中餐味道。DOYA JJAMBBONG 位于第1郡 77i Bui Thi Xuan，下单后用 wok 炒蔬菜、肉类和海鲜，再做成一碗浓郁的韩式辣汤面。",
    sections: [
      {
        heading: "下单后用 wok 现炒",
        body:
          "DOYA 的辣海鲜面不是简单把面放进汤里。蔬菜、肉类和海鲜会在客人点单后用 wok 直接翻炒，让香气和味道进入汤底。"
      },
      {
        heading: "有火香的韩式浓汤",
        body:
          "一碗好的韩式辣海鲜面需要辣味、海鲜味、蔬菜香和浓汤平衡。现炒步骤让汤更有层次，也更接近韩国中餐店的 jjambbong 风格。"
      },
      {
        heading: "配料丰富",
        body:
          "DOYA 的一碗面里有猪肉、鱿鱼、贝类和蔬菜等配料。客人可以同时吃到面条、热汤和丰富配料，而不只是喝辣汤。"
      },
      {
        heading: "多种辣海鲜面选择",
        body:
          "菜单有 DOYA 招牌辣海鲜面、牛肉辣海鲜面、海鲜辣海鲜面、白汤海鲜面、奶油辣海鲜面和麻辣风味选择。不同口味的客人都能更容易选择。"
      },
      {
        heading: "可咨询辣度、加大和加牛肉",
        body:
          "喜欢更辣、想吃更多或想加牛肉的客人，可以点餐时向店员咨询辣度调整、size up 和加牛肉选项。"
      },
      {
        heading: "韩国直进口酱料和面条",
        body:
          "DOYA 使用从韩国直进口的酱料和面条，希望在胡志明市也能呈现更接近韩国的 premium jjambbong 味道。"
      }
    ],
    faq: [
      { question: "Champong 和 jjamppong 是同一道菜吗？", answer: "是的，通常都指韩式辣海鲜汤面。" },
      { question: "DOYA JJAMBBONG 在哪里？", answer: "地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City。" },
      { question: "有哪些辣海鲜面选择？", answer: "有招牌辣海鲜面、牛肉辣海鲜面、海鲜辣海鲜面、白汤海鲜面、奶油辣海鲜面和麻辣风味选择。" },
      { question: "可以外带或配送吗？", answer: "可通过电话或 Zalo 084 337 7788 咨询外带和约 5km 范围配送。" }
    ],
    cta:
      "想在胡志明市第1郡吃韩式辣海鲜面？欢迎到 DOYA JJAMBBONG，电话/Zalo：084 337 7788。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-jjambbong-doya-difference",
    title: "ホーチミンのチャンポンなら DOYA JJAMBBONG：他と違うポイント",
    description:
      "ホーチミンでチャンポン、champong、jjamppong、韓国式辛い海鮮麺を探す方へ。DOYA は注文後に野菜・肉・海鮮を wok で炒め、濃い韓国式スープに仕上げます。",
    eyebrow: "ホーチミン チャンポン",
    date: doyaJjambbongDifferenceDate,
    readTime: "5分",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "ホーチミン DOYA JJAMBBONG 韓国式チャンポン champong",
    gallery: [
      { src: "/images/menu/doya-beef-jjambbong.jpg", alt: "DOYA 牛肉チャンポン" },
      { src: "/images/menu/doya-white-seafood-jjambbong.jpg", alt: "DOYA 海鮮白チャンポン" },
      { src: "/images/menu/doya-cream-jjambbong.jpg", alt: "DOYA クリームチャンポン" },
      { src: "/images/menu/doya-spicy-pork-jjambbong.jpg", alt: "DOYA マラ風チャンポン" }
    ],
    alternateGroup: "doya-jjambbong-difference",
    keywords: [
      "ホーチミン チャンポン",
      "ホーチミン 韓国式チャンポン",
      "champong ホーチミン",
      "jjamppong Ho Chi Minh",
      "jjambbong Ho Chi Minh",
      "韓国料理 ホーチミン",
      "ホーチミン1区 韓国料理",
      "DOYA JJAMBBONG"
    ],
    intro:
      "ホーチミンでチャンポンや champong を探す時、ただ辛いだけではなく、炒めた香り、濃いスープ、具材の多さ、メニューの選びやすさも大切です。DOYA JJAMBBONG は1区 77i Bui Thi Xuan にある韓国中華レストランで、注文後に野菜・肉・海鮮を wok で炒めてから韓国式の辛い海鮮麺に仕上げます。",
    sections: [
      {
        heading: "注文後に wok で炒める",
        body:
          "DOYA のチャンポンは、注文後に野菜、肉、海鮮を wok で直接炒めます。この工程によって、スープだけでは出にくい香りと韓国中華らしい深みが出ます。"
      },
      {
        heading: "炒め香と濃い韓国式スープ",
        body:
          "韓国式チャンポンは辛さだけでなく、海鮮の旨味、野菜の香り、赤いスープの濃さが大切です。DOYA はそのバランスを意識して、温かく力のある一杯に仕上げます。"
      },
      {
        heading: "豚肉、イカ、貝、野菜の具材",
        body:
          "麺とスープだけでなく、豚肉、イカ、貝、野菜などの具材を一緒に楽しめるのがチャンポンの魅力です。食事としての満足感があり、一人でもグループでも選びやすいメニューです。"
      },
      {
        heading: "選べるチャンポンメニュー",
        body:
          "DOYA チャンポン、牛肉チャンポン、海鮮チャンポン、海鮮白チャンポン、クリームチャンポン、マラ風チャンポンなど、辛いものが好きな方にも、少しマイルドに食べたい方にも選びやすい構成です。"
      },
      {
        heading: "辛さ調整、サイズアップ、牛肉追加",
        body:
          "チャンポンは好みが分かれる料理なので、注文時に辛さ調整、サイズアップ、牛肉追加について相談できます。しっかり食べたい時やグループ注文にも便利です。"
      },
      {
        heading: "韓国から直輸入したソースと麺",
        body:
          "DOYA は韓国から直輸入したソースと麺を使用し、ホーチミンでも韓国で食べるような premium jjambbong の味に近づけています。"
      }
    ],
    faq: [
      { question: "champong と jjamppong は同じですか？", answer: "はい。どちらも韓国式の辛い海鮮麺を探す時に使われる表記です。" },
      { question: "DOYA JJAMBBONG はどこですか？", answer: "ホーチミン1区 77i Bui Thi Xuan にあります。" },
      { question: "辛さ調整はできますか？", answer: "注文時にスタッフへ相談できます。当日の準備状況により案内されます。" },
      { question: "持ち帰りや配達はできますか？", answer: "電話または Zalo 084 337 7788 で持ち帰りや約5km圏内の配達について確認できます。" }
    ],
    cta:
      "ホーチミン1区で韓国式チャンポンを探しているなら DOYA JJAMBBONG へ。電話・Zalo：084 337 7788"
  },
  {
    locale: "en",
    slug: "champong-ho-chi-minh-district-1-doya",
    title: "Champong in Ho Chi Minh City: Korean spicy seafood noodles in District 1",
    description:
      "Searching for champong, jjamppong, jjambbong, or Korean spicy seafood noodles in Ho Chi Minh City? DOYA JJAMBBONG serves hot Korean-Chinese champong in District 1 near Bui Vien and Ben Thanh.",
    eyebrow: "Champong District 1",
    date: champongSeoClusterDate,
    readTime: "5 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Champong Korean spicy seafood noodles at DOYA JJAMBBONG in District 1 Ho Chi Minh City",
    gallery: [
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "A bowl of Korean champong served at DOYA JJAMBBONG" },
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "Classic Korean jjambbong champong noodles in Ho Chi Minh City" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "Spicy seafood champong bowl at a Korean restaurant in District 1" }
    ],
    alternateGroup: "champong-seo-guide",
    keywords: [
      "champong Ho Chi Minh",
      "champong District 1",
      "jjamppong Ho Chi Minh",
      "jjambbong Ho Chi Minh",
      "Korean spicy seafood noodles",
      "Korean noodles District 1",
      "Korean restaurant District 1",
      "Korean food near Bui Vien",
      "Korean restaurant near Ben Thanh",
      "DOYA JJAMBBONG"
    ],
    intro:
      "If you type champong into Google while staying in Ho Chi Minh City, you are probably looking for the Korean spicy seafood noodle soup also written as jjamppong or jjambbong. DOYA JJAMBBONG in District 1 serves this Korean-Chinese noodle dish with hot broth, noodles, vegetables, and seafood in a central location near Bui Vien, Pham Ngu Lao, and Ben Thanh Market.",
    sections: [
      {
        heading: "What is champong?",
        body:
          "Champong is a common English spelling for Korean jjamppong, a spicy seafood noodle soup from Korean-Chinese cuisine. The dish is built around a hot red broth, chewy noodles, seafood flavor, and vegetables, making it one of the easiest Korean noodle dishes to search for when you want something warm and spicy."
      },
      {
        heading: "Champong, jjamppong, jjambbong, and champon",
        body:
          "Guests search this dish in many ways: champong, jjamppong, jjambbong, champon, or Korean spicy seafood noodles. The spelling changes, but the intent is usually the same: a hot Korean noodle bowl with a spicy seafood broth."
      },
      {
        heading: "Why search for champong in District 1?",
        body:
          "District 1 is where many travelers, office workers, and hotel guests stay. When you are near Bui Vien, Pham Ngu Lao, or Ben Thanh, a clear champong restaurant page helps you find the dish quickly without guessing from a large menu."
      },
      {
        heading: "What to order with champong",
        body:
          "Champong pairs well with jajangmyeon for a classic Korean-Chinese noodle combo. Groups often add tangsuyuk or fried mandu, while guests who want a non-spicy choice can order Korean black bean noodles on the side."
      },
      {
        heading: "Where to eat champong in Ho Chi Minh City",
        body:
          "DOYA JJAMBBONG is located at 77i Bui Thi Xuan, District 1, Ho Chi Minh City. For dine-in, takeaway, or delivery questions within about 5 km of the restaurant, call or message Zalo at 084 337 7788."
      }
    ],
    faq: [
      { question: "Is champong the same as jjamppong?", answer: "Yes. Champong is a search spelling many guests use for Korean jjamppong or jjambbong, a spicy Korean-Chinese seafood noodle soup." },
      { question: "Is champong spicy?", answer: "Champong is usually spicy because it is made with a red seafood broth. If you prefer a milder dish, jajangmyeon is a good Korean-Chinese noodle option." },
      { question: "Where is DOYA JJAMBBONG?", answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Bui Vien, Pham Ngu Lao, and Ben Thanh Market." },
      { question: "Can I order champong for delivery?", answer: "You can call or message Zalo 084 337 7788 to ask about takeaway or free delivery within about 5 km of the restaurant." }
    ],
    cta:
      "Looking for champong in Ho Chi Minh City? Visit DOYA JJAMBBONG in District 1 or call/Zalo 084 337 7788 for dine-in, takeaway, and delivery questions."
  },
  {
    locale: "vi",
    slug: "champong-quan-1-mi-cay-han-quoc-doya",
    title: "Champong Quận 1: mì cay hải sản Hàn Quốc tại DOYA JJAMBBONG",
    description:
      "Tìm champong, jjambbong, mì cay Hàn Quốc hoặc mì hải sản cay ở Quận 1? DOYA JJAMBBONG phục vụ champong nóng gần Bùi Viện, Phạm Ngũ Lão và Bến Thành.",
    eyebrow: "Champong Quận 1",
    date: champongSeoClusterDate,
    readTime: "5 phút",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Champong mì cay hải sản Hàn Quốc tại DOYA JJAMBBONG Quận 1",
    gallery: [
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "Tô champong Hàn Quốc nóng tại DOYA JJAMBBONG" },
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "Mì cay Hàn Quốc jjambbong ở Quận 1" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "Mì hải sản cay Hàn Quốc tại DOYA Quận 1" }
    ],
    alternateGroup: "champong-seo-guide",
    keywords: [
      "champong Quận 1",
      "champong Ho Chi Minh",
      "mì cay Hàn Quốc",
      "mì hải sản cay Hàn Quốc",
      "jjambbong Quận 1",
      "jjamppong Ho Chi Minh",
      "quán ăn Hàn Quốc Quận 1",
      "món Hàn gần Bùi Viện",
      "món Hàn gần Bến Thành",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Champong là cách nhiều khách nước ngoài và khách Việt gõ khi tìm món mì cay hải sản Hàn Quốc. Món này cũng được viết là jjambbong hoặc jjamppong. Tại DOYA JJAMBBONG ở 77i Bùi Thị Xuân, Quận 1, bạn có thể ăn một tô mì nóng, cay, có hải sản, rau và sợi mì kiểu Hàn-Trung ngay trung tâm TP.HCM.",
    sections: [
      {
        heading: "Champong là món gì?",
        body:
          "Champong là mì cay hải sản kiểu Hàn-Trung. Một tô thường có nước dùng đỏ nóng, sợi mì, rau, vị hải sản và độ cay rõ. Đây là món dễ tìm khi bạn muốn ăn món Hàn nóng, cay và no bụng ở Quận 1."
      },
      {
        heading: "Champong, jjambbong và jjamppong có giống nhau không?",
        body:
          "Có. Champong là cách viết dễ gõ, còn jjambbong hoặc jjamppong là cách viết gần với tiếng Hàn hơn. Khi tìm trên Google, các từ này thường chỉ cùng một món mì cay hải sản Hàn Quốc."
      },
      {
        heading: "Vì sao nên tìm champong ở Quận 1?",
        body:
          "Quận 1 có nhiều khách sạn, văn phòng và khu đi chơi như Bùi Viện, Phạm Ngũ Lão, Bến Thành. Khi muốn ăn nhanh một tô mì Hàn nóng, vị trí ở trung tâm giúp bạn dễ ghé ăn, mua mang đi hoặc hỏi giao hàng."
      },
      {
        heading: "Ăn champong với món nào ngon?",
        body:
          "Nếu đi nhóm, bạn có thể gọi champong cùng mì tương đen jajangmyeon, tangsuyuk hoặc mandu chiên. Một người thích cay có thể ăn champong, người không ăn cay có thể chọn mì tương đen."
      },
      {
        heading: "Ăn champong Hàn Quốc ở đâu tại TP.HCM?",
        body:
          "DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, District 1, Ho Chi Minh City. Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi bàn, takeaway hoặc giao hàng miễn phí trong bán kính khoảng 5km nếu phù hợp."
      }
    ],
    faq: [
      { question: "Champong có cay không?", answer: "Có. Champong thường là món mì hải sản cay với nước dùng đỏ nóng. Nếu không ăn cay, bạn có thể chọn mì tương đen." },
      { question: "Champong và jjambbong có phải một món không?", answer: "Có. Đây là các cách viết khác nhau cho món mì cay hải sản Hàn Quốc." },
      { question: "DOYA JJAMBBONG gần Bùi Viện không?", answer: "Quán nằm ở 77i Bùi Thị Xuân, Quận 1, thuận tiện di chuyển từ Bùi Viện, Phạm Ngũ Lão và Bến Thành." },
      { question: "Có thể đặt giao hàng champong không?", answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi takeaway hoặc giao hàng trong bán kính khoảng 5km." }
    ],
    cta:
      "Muốn ăn champong Quận 1? Ghé DOYA JJAMBBONG tại 77i Bùi Thị Xuân hoặc gọi/Zalo 084 337 7788 để hỏi món và giao hàng."
  },
  {
    locale: "ko",
    slug: "champong-ho-chi-minh-doya-jjambbong",
    title: "Champong 검색으로 찾는 호치민 짬뽕: 1군 도야짬뽕 가이드",
    description:
      "champong, jjamppong, jjambbong, 호치민 짬뽕, Korean spicy seafood noodles를 검색하는 손님을 위한 도야짬뽕 1군 짬뽕 안내.",
    eyebrow: "Champong SEO 가이드",
    date: champongSeoClusterDate,
    readTime: "5분",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "호치민 1군 도야짬뽕 champong Korean spicy seafood noodles",
    gallery: [
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "도야짬뽕에서 제공하는 champong 짬뽕 한 그릇" },
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "호치민 한국식 짬뽕 classic jjambbong" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "호치민 1군 매운 해물짬뽕 champong" }
    ],
    alternateGroup: "champong-seo-guide",
    keywords: [
      "champong",
      "champong Ho Chi Minh",
      "호치민 champong",
      "호치민 짬뽕",
      "호치민 1군 짬뽕",
      "jjamppong Ho Chi Minh",
      "jjambbong Ho Chi Minh",
      "Korean spicy seafood noodles",
      "호치민 한식당",
      "도야짬뽕"
    ],
    intro:
      "외국인이 짬뽕을 찾을 때는 한국어보다 champong, jjamppong, jjambbong, Korean spicy seafood noodles 같은 검색어를 많이 씁니다. 도야짬뽕은 호치민 1군 77i Bùi Thị Xuân에 있는 한국식 중화요리 매장으로, 이런 검색 의도를 짬뽕 메뉴와 매장 방문, 포장, 배달 문의로 자연스럽게 연결할 수 있습니다.",
    sections: [
      {
        heading: "Champong은 짬뽕을 찾는 외국인 검색어입니다",
        body:
          "한국인은 짬뽕이라고 검색하지만 외국인은 champong, jjamppong, jjambbong처럼 여러 철자로 검색합니다. 모두 매운 해물 국물면을 찾는 의도이므로 페이지 안에서 여러 표현을 자연스럽게 함께 써주는 것이 중요합니다."
      },
      {
        heading: "호치민 1군에서 검색 의도가 강한 이유",
        body:
          "부이비엔, 팜응우라오, 벤탄시장 주변은 여행자와 호텔 손님이 많습니다. 이들은 보통 지금 가까운 곳에서 먹을 수 있는 Korean spicy seafood noodles를 찾기 때문에 지역명과 메뉴명을 함께 잡아야 합니다."
      },
      {
        heading: "짬뽕은 혼밥과 단체 식사 모두에 맞습니다",
        body:
          "짬뽕은 면, 국물, 해산물, 채소가 한 그릇에 들어가 혼자 먹기 좋고, 단체는 짜장면, 탕수육, 군만두와 함께 주문하기 좋습니다. 매운 메뉴와 안 매운 메뉴를 같이 구성할 수 있어 외국인 손님에게 설명하기 쉽습니다."
      },
      {
        heading: "검색어를 메뉴 페이지와 연결해야 합니다",
        body:
          "champong 글에서 해물짬뽕 메뉴, 1군 맛집 글, 배달 글, 비 오는 날 짬뽕 글로 내부 링크가 이어지면 구글이 도야짬뽕 사이트를 짬뽕 주제와 더 강하게 연결해 이해할 수 있습니다."
      },
      {
        heading: "도야짬뽕 위치와 주문",
        body:
          "도야짬뽕은 77i Bùi Thị Xuân, District 1, Ho Chi Minh City에 있습니다. 방문, 포장, 배달 문의는 전화 또는 Zalo 084 337 7788로 확인할 수 있고, 매장 반경 약 5km 이내 무료 배달 가능 여부도 문의할 수 있습니다."
      }
    ],
    faq: [
      { question: "champong과 jjamppong은 같은 말인가요?", answer: "네. 외국인이 짬뽕을 검색할 때 champong, jjamppong, jjambbong처럼 여러 철자를 사용합니다." },
      { question: "호치민에서 champong 검색하면 어떤 메뉴를 기대하나요?", answer: "대부분 Korean spicy seafood noodles, 즉 매운 해물 짬뽕을 기대합니다." },
      { question: "도야짬뽕은 어디에 있나요?", answer: "호치민 1군 77i Bùi Thị Xuân에 있으며 부이비엔, 팜응우라오, 벤탄시장 동선에서 이동하기 좋습니다." },
      { question: "짬뽕 배달도 가능한가요?", answer: "전화 또는 Zalo 084 337 7788로 문의하면 매장 반경 약 5km 이내 무료 배달 가능 여부를 확인할 수 있습니다." }
    ],
    cta:
      "호치민에서 champong 또는 짬뽕을 찾고 있다면 도야짬뽕 1군 매장을 확인해보세요. 전화·Zalo: 084 337 7788"
  },
  {
    locale: "zh",
    slug: "champong-hu-zhi-ming-di-1-jun-doya",
    title: "胡志明市 Champong：第1郡韩式辣海鲜面 DOYA JJAMBBONG",
    description:
      "搜索 champong、jjamppong、jjambbong、韩式辣海鲜面或胡志明市韩国餐厅？DOYA JJAMBBONG 位于第1郡，靠近 Bui Vien 和滨城市场。",
    eyebrow: "Champong 韩式辣海鲜面",
    date: champongSeoClusterDate,
    readTime: "5分钟",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "胡志明市第1郡 DOYA JJAMBBONG champong 韩式辣海鲜面",
    gallery: [
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "DOYA JJAMBBONG 韩式辣海鲜面 champong" },
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "胡志明市韩式 jjambbong 辣海鲜汤面" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "第1郡韩国餐厅辣海鲜面" }
    ],
    alternateGroup: "champong-seo-guide",
    keywords: [
      "champong 胡志明市",
      "champong 第1郡",
      "韩式辣海鲜面",
      "jjamppong 胡志明",
      "jjambbong 胡志明",
      "胡志明市韩国餐厅",
      "第1郡韩国餐厅",
      "Bui Vien 韩国餐厅",
      "滨城市场韩国餐厅",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Champong 是很多外国客人搜索韩式辣海鲜面的写法，也可以写成 jjamppong 或 jjambbong。DOYA JJAMBBONG 位于胡志明市第1郡 77i Bui Thi Xuan，适合想在 Bui Vien、Pham Ngu Lao、滨城市场附近吃热汤辣面和韩式中餐的客人。",
    sections: [
      {
        heading: "Champong 是什么？",
        body:
          "Champong 通常指韩国中餐里的辣海鲜汤面。它有红色热汤、面条、蔬菜和海鲜风味，适合想吃热汤、辣味和面食的客人。"
      },
      {
        heading: "Champong、jjamppong 和 jjambbong 的区别",
        body:
          "这些是同一道菜的不同英文写法。客人可能搜索 champong, jjamppong, jjambbong 或 Korean spicy seafood noodles，实际想找的都是韩式辣海鲜面。"
      },
      {
        heading: "为什么适合第1郡搜索？",
        body:
          "胡志明市第1郡有很多酒店、游客、办公室和夜生活区域。客人在 Bui Vien、Pham Ngu Lao 或滨城市场附近搜索 champong 时，通常希望快速找到位置清楚、菜单明确的餐厅。"
      },
      {
        heading: "推荐搭配",
        body:
          "喜欢辣味可以点 champong，想要不辣的面可以搭配韩式炸酱面。多人用餐时，糖醋肉和煎饺也很适合一起分享。"
      },
      {
        heading: "DOYA JJAMBBONG 地址和订餐",
        body:
          "餐厅地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City。到店、打包或约 5km 范围配送问题，可以拨打电话或 Zalo 084 337 7788 咨询。"
      }
    ],
    faq: [
      { question: "Champong 和 jjamppong 是同一道菜吗？", answer: "是的。它们通常都指韩式辣海鲜汤面。" },
      { question: "Champong 辣吗？", answer: "通常是辣的，因为它是红汤海鲜面。不想吃辣的客人可以选择韩式炸酱面。" },
      { question: "DOYA JJAMBBONG 在哪里？", answer: "位于 77i Bui Thi Xuan, District 1, Ho Chi Minh City，靠近 Bui Vien、Pham Ngu Lao 和滨城市场。" },
      { question: "可以外带或配送吗？", answer: "可以通过电话或 Zalo 084 337 7788 咨询外带和约 5km 范围配送情况。" }
    ],
    cta:
      "在胡志明市第1郡寻找 champong 或韩式辣海鲜面？欢迎到 DOYA JJAMBBONG，电话/Zalo：084 337 7788。"
  },
  {
    locale: "ja",
    slug: "champong-ho-chi-minh-1-ku-doya",
    title: "ホーチミンの Champong：1区で韓国式チャンポンを食べるなら DOYA",
    description:
      "ホーチミンで champong、jjamppong、jjambbong、韓国式チャンポン、辛い海鮮麺を探す方向け。DOYA JJAMBBONG は1区 Bui Thi Xuan にあります。",
    eyebrow: "Champong ホーチミン",
    date: champongSeoClusterDate,
    readTime: "5分",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "ホーチミン1区 DOYA JJAMBBONG の champong 韓国式チャンポン",
    gallery: [
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "DOYA JJAMBBONG の韓国式チャンポン" },
      { src: "/images/menu/doya-classic-jjambbong.jpg", alt: "ホーチミンで食べる jjambbong 辛い海鮮麺" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "ホーチミン1区の辛い韓国海鮮麺" }
    ],
    alternateGroup: "champong-seo-guide",
    keywords: [
      "champong ホーチミン",
      "ホーチミン チャンポン",
      "ホーチミン1区 チャンポン",
      "韓国式チャンポン",
      "jjamppong Ho Chi Minh",
      "jjambbong Ho Chi Minh",
      "韓国料理 ホーチミン",
      "ブイビエン 韓国料理",
      "ベンタイン市場 韓国料理",
      "DOYA JJAMBBONG"
    ],
    intro:
      "ホーチミンで champong と検索する方は、韓国式の辛い海鮮麺、つまり jjamppong や jjambbong を探していることが多いです。DOYA JJAMBBONG はホーチミン1区 77i Bui Thi Xuan にあり、ブイビエン、ファングーラオ、ベンタイン市場周辺からアクセスしやすい韓国中華レストランです。",
    sections: [
      {
        heading: "Champong とは？",
        body:
          "Champong は韓国式チャンポンを探す時によく使われる英語表記です。赤い辛口スープ、麺、野菜、海鮮の旨味を一緒に楽しめる韓国中華の代表的な麺料理です。"
      },
      {
        heading: "jjamppong、jjambbong、チャンポンの違い",
        body:
          "表記は違いますが、検索意図はほぼ同じです。英語では champong, jjamppong, jjambbong、日本語では韓国式チャンポンや辛い海鮮麺として探されます。"
      },
      {
        heading: "ホーチミン1区で探しやすい理由",
        body:
          "1区はホテル、観光地、オフィス、夜のエリアが集まる中心部です。ブイビエンやベンタイン市場近くで温かい麺を食べたい時、場所が分かりやすいページがあると選びやすくなります。"
      },
      {
        heading: "おすすめの組み合わせ",
        body:
          "辛い料理が好きならチャンポン、辛くない麺も欲しい場合は韓国式ジャージャー麺がおすすめです。数人で行くならタンスユクや揚げ餃子も一緒に注文しやすいです。"
      },
      {
        heading: "DOYA JJAMBBONG の場所",
        body:
          "住所は 77i Bui Thi Xuan, District 1, Ho Chi Minh City です。店内飲食、持ち帰り、約5km圏内の配達については電話または Zalo 084 337 7788 で確認できます。"
      }
    ],
    faq: [
      { question: "Champong と jjamppong は同じですか？", answer: "はい。どちらも韓国式の辛い海鮮麺を指す検索表記として使われます。" },
      { question: "韓国式チャンポンは辛いですか？", answer: "通常は辛口です。辛くない麺がよければ韓国式ジャージャー麺も選べます。" },
      { question: "DOYA JJAMBBONG はどこにありますか？", answer: "ホーチミン1区 77i Bui Thi Xuan にあり、ブイビエン、ファングーラオ、ベンタイン市場からアクセスしやすい場所です。" },
      { question: "持ち帰りや配達はできますか？", answer: "電話または Zalo 084 337 7788 で持ち帰りや約5km圏内の配達について確認できます。" }
    ],
    cta:
      "ホーチミン1区で champong や韓国式チャンポンを探しているなら、DOYA JJAMBBONG へ。電話・Zalo：084 337 7788"
  },
  {
    locale: "vi",
    slug: "mi-tuong-den-han-quoc-ngon-quan-1-doya",
    title: "Mì tương đen Hàn Quốc ngon ở Quận 1: ăn jajangmyeon tại DOYA JJAMBBONG",
    description:
      "Tìm mì tương đen Hàn Quốc, jajangmyeon, mi tuong den hoặc mì đậu đen Hàn Quốc ở Quận 1? DOYA JJAMBBONG gợi ý món mì tương đen không cay, dễ ăn gần Bùi Viện và Bến Thành.",
    eyebrow: "Mì tương đen Hàn Quốc",
    date: vietnameseBlackBeanNoodlesDate,
    readTime: "5 phút",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Mì tương đen Hàn Quốc jajangmyeon tại DOYA JJAMBBONG Quận 1 gần Bùi Viện và Bến Thành",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-04.jpg", alt: "Tô mì tương đen Hàn Quốc tại DOYA JJAMBBONG Quận 1" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk ăn cùng mì tương đen Hàn Quốc" },
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Jjambbong cay ăn cùng jajangmyeon khi đi nhóm" }
    ],
    keywords: [
      "mì tương đen Hàn Quốc",
      "mi tuong den han quoc",
      "mì tương đen ngon",
      "mì tương đen Quận 1",
      "jajangmyeon Quận 1",
      "jajangmyeon Ho Chi Minh",
      "mì đậu đen Hàn Quốc",
      "món Hàn không cay",
      "quán ăn Hàn Quốc Quận 1",
      "DOYA JJAMBBONG"
    ],
    intro:
      "Mì tương đen Hàn Quốc là món nhiều khách Việt tìm khi muốn ăn món Hàn nhưng không muốn quá cay. Món này còn được gọi là jajangmyeon, mi tuong den hoặc Korean black bean noodles. Tại DOYA JJAMBBONG ở 77i Bùi Thị Xuân, Quận 1, bạn có thể gọi mì tương đen cùng jjambbong, tangsuyuk hoặc mandu để có một bữa Hàn-Trung dễ ăn.",
    sections: [
      {
        heading: "Mì tương đen Hàn Quốc là gì?",
        body:
          "Mì tương đen Hàn Quốc là món mì sốt đậu đen kiểu Hàn-Trung. Sốt có màu đen bóng, vị mặn ngọt, thơm và sánh, thường được trộn đều với sợi mì trước khi ăn. Đây là món quen thuộc với người Hàn và cũng rất dễ hiểu với khách Việt khi tìm món Hàn không cay."
      },
      {
        heading: "Jajangmyeon, mi tuong den và mì tương đen có khác nhau không?",
        body:
          "Jajangmyeon là tên tiếng Hàn của món này. Mì tương đen là cách gọi tiếng Việt có dấu, còn mi tuong den là cách nhiều người gõ nhanh khi tìm trên Google. Ba cách gọi này thường chỉ cùng một món: mì Hàn Quốc với sốt đậu đen."
      },
      {
        heading: "Vì sao món này hợp với khách ở Quận 1?",
        body:
          "Quận 1 có nhiều khách du lịch, văn phòng, khách sạn và khu đi chơi như Bùi Viện, Phạm Ngũ Lão, Bến Thành. Khi muốn tìm một món dễ ăn, không quá cay và no bụng, mì tương đen Hàn Quốc là lựa chọn hợp cho bữa trưa, bữa tối hoặc gọi món về khách sạn."
      },
      {
        heading: "Ăn mì tương đen với món nào ngon?",
        body:
          "Mì tương đen thường hợp với tangsuyuk vì vị giòn và sốt chua ngọt giúp cân bằng sốt đậu đen. Nếu đi nhóm, bạn có thể gọi thêm jjambbong cay để có một món nóng, hoặc mandu chiên để dễ chia sẻ."
      },
      {
        heading: "Ăn mì tương đen Hàn Quốc ở đâu tại TP.HCM?",
        body:
          "DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bùi Viện, Bến Thành và khu khách sạn trung tâm. Bạn có thể xem menu, đi theo Google Maps hoặc gọi/Zalo 084 337 7788 để hỏi đặt bàn, takeaway hoặc giao hàng trong bán kính 5km."
      }
    ],
    faq: [
      {
        question: "Mì tương đen Hàn Quốc có cay không?",
        answer: "Mì tương đen thường không cay như jjambbong. Đây là lựa chọn dễ ăn cho khách không ăn cay, gia đình hoặc nhóm có nhiều khẩu vị khác nhau."
      },
      {
        question: "Mì tương đen và jajangmyeon là cùng một món không?",
        answer: "Có. Jajangmyeon là tên tiếng Hàn, còn mì tương đen hoặc mi tuong den là cách khách Việt thường tìm món mì sốt đậu đen Hàn Quốc."
      },
      {
        question: "DOYA JJAMBBONG ở đâu?",
        answer: "DOYA JJAMBBONG ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bùi Viện, Phạm Ngũ Lão và Bến Thành."
      },
      {
        question: "Mì tương đen nên ăn kèm món gì?",
        answer: "Tangsuyuk, mandu chiên hoặc một tô jjambbong cay là các món dễ gọi cùng mì tương đen khi đi nhóm."
      },
      {
        question: "Có thể đặt takeaway hoặc giao hàng không?",
        answer: "Bạn có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi đặt món, takeaway hoặc giao hàng miễn phí trong bán kính 5km nếu phù hợp."
      }
    ],
    cta:
      "Muốn ăn mì tương đen Hàn Quốc ở Quận 1? Ghé DOYA JJAMBBONG tại 77i Bùi Thị Xuân hoặc gọi/Zalo 084 337 7788 để hỏi món trước."
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-district-1-best-restaurant-doya",
    title: "호치민 1군 맛집 찾는다면? 짬뽕·짜장면·탕수육이 있는 도야짬뽕",
    description:
      "호치민 1군 맛집, 부이비엔 근처 맛집, 벤탄시장 근처 맛집을 찾는 한국인에게 도야짬뽕의 짬뽕, 짜장면, 탕수육, 볶음밥 메뉴를 사진과 함께 안내합니다.",
    eyebrow: "호치민 1군 맛집",
    date: district1BestRestaurantDate,
    readTime: "5분",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "호치민 1군 맛집 도야짬뽕의 짬뽕과 한국식 중화요리 한 상",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-02.jpg", alt: "호치민 1군 맛집 도야짬뽕 탕수육과 볶음밥 세트" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "도야짬뽕의 얼큰한 해물짬뽕" },
      { src: "/images/blog/district-1-best-restaurant-doya-04.jpg", alt: "호치민 1군 짜장면 맛집 도야짜장" },
      { src: "/images/blog/district-1-best-restaurant-doya-05.jpg", alt: "고기 토핑이 올라간 도야짬뽕 매운 국물면" },
      { src: "/images/blog/district-1-best-restaurant-doya-06.jpg", alt: "도야짬뽕 한국식 볶음면 젓가락 샷" }
    ],
    alternateGroup: "district-1-best-restaurant",
    keywords: ["호치민 1군 맛집", "1군 맛집", "호치민 맛집", "부이비엔 근처 맛집", "벤탄시장 근처 맛집", "호치민 짬뽕", "호치민 짜장면", "호치민 탕수육", "호치민 중국집", "호치민 한식당"],
    intro:
      "호치민 1군에서 맛집을 찾는 손님은 위치, 메뉴 사진, 영업시간, 주문 방법을 빠르게 확인하고 싶어합니다. 도야짬뽕은 77i Bùi Thị Xuân, District 1에 있는 한국식 중화요리 매장으로, 짬뽕, 짜장면, 탕수육, 볶음밥처럼 한국인이 익숙한 메뉴를 1군 중심에서 즐길 수 있습니다.",
    sections: [
      { heading: "1군 맛집 검색에서 위치가 중요한 이유", body: "호치민 1군은 부이비엔, 팜응우라오, 벤탄시장, 호텔 밀집 지역이 모여 있어 식사 동선이 중요합니다. 도야짬뽕은 중심가에서 이동하기 쉬운 위치라 여행자, 교민, 출장 손님이 짧은 시간 안에 방문하기 좋습니다." },
      { heading: "짬뽕이 대표 메뉴인 한국식 중화요리", body: "도야짬뽕의 핵심은 얼큰한 국물과 면, 해산물, 채소가 들어간 짬뽕입니다. 더운 날에도 매운 국물이 생각날 때가 있고, 비 오는 날이나 늦은 저녁에는 따뜻한 국물이 특히 잘 맞습니다." },
      { heading: "짜장면, 탕수육, 볶음밥까지 한 번에", body: "1군 맛집을 찾는 손님은 여러 명이 함께 먹기 좋은 메뉴를 선호합니다. 매운 메뉴가 좋으면 짬뽕, 맵지 않은 메뉴가 필요하면 짜장면이나 볶음밥, 나눠 먹을 메뉴가 필요하면 탕수육이나 군만두를 고르면 좋습니다." },
      { heading: "부이비엔·벤탄시장 근처 식사 코스", body: "부이비엔에서 저녁을 먹기 전후, 벤탄시장 구경 후, 호텔 체크인 전후에 들르기 좋은 동선입니다. 구글맵에서 DOYA JJAMBBONG을 검색하면 매장 위치를 바로 확인할 수 있습니다." },
      { heading: "방문 전 확인하면 좋은 것", body: "매장 식사, 포장, 배달 문의는 전화 또는 Zalo 084 337 7788로 확인할 수 있습니다. 매장 반경 5km 이내 무료 배달도 가능하니, 숙소에서 먹고 싶다면 주소를 보내고 가능 여부를 문의하세요." }
    ],
    faq: [
      { question: "도야짬뽕은 호치민 1군 맛집으로 어떤 메뉴가 유명한가요?", answer: "짬뽕, 짜장면, 탕수육, 볶음밥, 군만두처럼 한국식 중화요리 메뉴를 주문하기 좋습니다." },
      { question: "부이비엔이나 벤탄시장 근처에서 가까운가요?", answer: "도야짬뽕은 77i Bùi Thị Xuân, District 1에 있어 부이비엔, 팜응우라오, 벤탄시장 동선에서 이동하기 좋습니다." },
      { question: "매운 음식을 못 먹는 사람도 갈 수 있나요?", answer: "네. 짜장면, 볶음밥, 탕수육, 군만두처럼 비교적 편하게 먹을 수 있는 메뉴가 있습니다." },
      { question: "배달이나 포장도 가능한가요?", answer: "전화 또는 Zalo 084 337 7788로 문의할 수 있고, 매장 반경 5km 이내 무료 배달 가능 여부를 확인할 수 있습니다." }
    ],
    cta:
      "호치민 1군 맛집을 찾고 있다면 도야짬뽕에서 짬뽕, 짜장면, 탕수육 조합을 확인해보세요. 주소: 77i Bùi Thị Xuân, District 1 / 전화·Zalo: 084 337 7788"
  },
  {
    locale: "vi",
    slug: "quan-an-ngon-quan-1-doya-jjambbong",
    title: "Quán ăn ngon Quận 1 gần Bùi Viện: mì cay Hàn Quốc và món Hàn-Trung tại DOYA",
    description:
      "Tìm quán ăn ngon Quận 1, quán ăn gần Bùi Viện hoặc Bến Thành? DOYA JJAMBBONG gợi ý mì cay Hàn Quốc, mì tương đen, tangsuyuk và món Hàn-Trung dễ gọi.",
    eyebrow: "Quán ăn ngon Quận 1",
    date: district1BestRestaurantDate,
    readTime: "5 phút",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "Quán ăn ngon Quận 1 DOYA JJAMBBONG với mì cay Hàn Quốc và món Hàn-Trung",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-02.jpg", alt: "Tangsuyuk, cơm chiên và mì cay tại DOYA Quận 1" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "Tô mì cay hải sản Hàn Quốc tại DOYA JJAMBBONG" },
      { src: "/images/blog/district-1-best-restaurant-doya-04.jpg", alt: "Mì tương đen Hàn Quốc tại Quận 1" },
      { src: "/images/blog/district-1-best-restaurant-doya-05.jpg", alt: "Mì cay Hàn Quốc có thịt tại DOYA" },
      { src: "/images/blog/district-1-best-restaurant-doya-06.jpg", alt: "Mì xào kiểu Hàn-Trung tại DOYA JJAMBBONG" }
    ],
    alternateGroup: "district-1-best-restaurant",
    keywords: ["quán ăn ngon Quận 1", "quán ăn gần Bùi Viện", "quán ăn gần Bến Thành", "mì cay Hàn Quốc Quận 1", "mì tương đen Quận 1", "nhà hàng Hàn Quốc Quận 1", "món Hàn-Trung Quận 1", "địa điểm ăn tối Quận 1"],
    intro:
      "Nếu bạn đang ở trung tâm TP.HCM và tìm quán ăn ngon Quận 1, vị trí và menu rõ ràng là hai yếu tố quan trọng. DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, thuận tiện cho khách ở gần Bùi Viện, Bến Thành, Phạm Ngũ Lão và khu khách sạn trung tâm.",
    sections: [
      { heading: "Vì sao hợp với tìm kiếm quán ăn ngon Quận 1", body: "Khách thường tìm quán ăn gần mình, có hình món rõ và dễ gọi theo nhóm. DOYA có menu mì cay Hàn Quốc, mì tương đen, tangsuyuk, cơm chiên và các món Hàn-Trung quen thuộc." },
      { heading: "Mì cay Hàn Quốc cho bữa trưa hoặc bữa tối", body: "Jjambbong là món mì nước cay kiểu Hàn-Trung với nước dùng nóng, mì, rau và hải sản. Đây là lựa chọn dễ hiểu cho khách muốn ăn món nóng và đậm vị tại Quận 1." },
      { heading: "Có món không quá cay cho nhóm", body: "Nếu đi cùng bạn bè hoặc gia đình, bạn có thể gọi thêm mì tương đen, cơm chiên, tangsuyuk hoặc mandu chiên. Cách gọi này phù hợp khi trong nhóm có người ăn cay và người không ăn cay." },
      { heading: "Gần Bùi Viện, Bến Thành và khách sạn trung tâm", body: "Vị trí trên Bùi Thị Xuân giúp khách dễ đi từ Bùi Viện, Phạm Ngũ Lão, Bến Thành hoặc khách sạn Quận 1. Bạn có thể mở Google Maps và tìm DOYA JJAMBBONG." },
      { heading: "Đặt bàn, takeaway và giao hàng", body: "Khách có thể gọi hoặc nhắn Zalo 084 337 7788 để hỏi món, đặt bàn, mua mang đi hoặc kiểm tra giao hàng miễn phí trong bán kính 5km quanh cửa hàng." }
    ],
    faq: [
      { question: "DOYA JJAMBBONG có phải quán ăn ngon Quận 1 cho khách đi nhóm không?", answer: "Có. Menu có mì cay, mì tương đen, tangsuyuk, cơm chiên và món chia sẻ nên dễ gọi cho nhóm." },
      { question: "Quán ở đâu?", answer: "DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, District 1, Ho Chi Minh City." },
      { question: "Có món không cay không?", answer: "Có thể chọn mì tương đen, cơm chiên, tangsuyuk hoặc một số món phụ không quá cay." },
      { question: "Có giao hàng quanh Quận 1 không?", answer: "Có thể giao miễn phí trong bán kính 5km quanh cửa hàng. Vui lòng gọi hoặc nhắn Zalo 084 337 7788 để xác nhận." }
    ],
    cta:
      "Tìm quán ăn ngon Quận 1 gần Bùi Viện hoặc Bến Thành? Hãy đến DOYA JJAMBBONG hoặc gọi/Zalo 084 337 7788 để hỏi món trước."
  },
  {
    locale: "en",
    slug: "best-restaurant-district-1-ho-chi-minh-doya",
    title: "Best Restaurant in District 1 for Korean-Chinese Comfort Food: DOYA JJAMBBONG",
    description:
      "Looking for the best restaurant in District 1 near Bui Vien or Ben Thanh? DOYA JJAMBBONG serves Korean jjambbong, jajangmyeon, tangsuyuk and sharing dishes in central Ho Chi Minh City.",
    eyebrow: "Best Restaurant District 1",
    date: district1BestRestaurantDate,
    readTime: "5 min",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "Best restaurant District 1 Korean-Chinese food at DOYA JJAMBBONG with jjambbong and noodles",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-02.jpg", alt: "Tangsuyuk, fried rice and spicy soup at DOYA District 1" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "Spicy Korean jjambbong seafood noodles in District 1" },
      { src: "/images/blog/district-1-best-restaurant-doya-04.jpg", alt: "Korean jajangmyeon black bean noodles at DOYA" },
      { src: "/images/blog/district-1-best-restaurant-doya-05.jpg", alt: "Spicy Korean noodles with meat topping at DOYA JJAMBBONG" },
      { src: "/images/blog/district-1-best-restaurant-doya-06.jpg", alt: "Korean-Chinese stir-fried noodles at DOYA District 1" }
    ],
    alternateGroup: "district-1-best-restaurant",
    keywords: ["best restaurant District 1", "District 1 restaurant", "Korean restaurant District 1", "Korean food Ho Chi Minh", "Bui Vien restaurant", "Ben Thanh restaurant", "jjambbong Ho Chi Minh", "jajangmyeon District 1", "tangsuyuk District 1"],
    intro:
      "District 1 is full of choices, but travelers often want a restaurant that is easy to find, easy to order from, and close to Bui Vien, Ben Thanh, Pham Ngu Lao and central hotels. DOYA JJAMBBONG is a Korean-Chinese restaurant at 77i Bui Thi Xuan with spicy noodles, black bean noodles and sharing dishes.",
    sections: [
      { heading: "Why DOYA fits District 1 restaurant searches", body: "A useful District 1 restaurant should have a central location, clear menu photos and dishes that work for solo guests and groups. DOYA connects those needs with jjambbong, jajangmyeon, tangsuyuk, fried rice and mandu." },
      { heading: "Jjambbong for spicy noodle soup", body: "Jjambbong is a spicy Korean-Chinese noodle soup with broth, noodles, vegetables and seafood. It is a strong choice when you want something hot, filling and flavorful in central Ho Chi Minh City." },
      { heading: "Jajangmyeon and tangsuyuk for mixed groups", body: "Not everyone wants spicy food. Jajangmyeon is a non-spicy black bean noodle dish, while tangsuyuk and fried mandu are easy to share at the table." },
      { heading: "Near Bui Vien, Ben Thanh and central hotels", body: "DOYA is located on Bui Thi Xuan in District 1, making it convenient before or after walking around Bui Vien, Ben Thanh Market, Pham Ngu Lao or nearby hotels." },
      { heading: "Visit, takeaway or delivery", body: "Guests can call or message Zalo at 084 337 7788 for menu questions, takeaway, reservation or free delivery within 5km of the restaurant when available." }
    ],
    faq: [
      { question: "Is DOYA JJAMBBONG a good District 1 restaurant for groups?", answer: "Yes. The menu includes spicy jjambbong, non-spicy jajangmyeon, tangsuyuk, fried rice and sharing dishes." },
      { question: "Where is DOYA JJAMBBONG?", answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City." },
      { question: "What should first-time guests order?", answer: "Try jjambbong with jajangmyeon and tangsuyuk if you want a classic Korean-Chinese table." },
      { question: "Does DOYA offer delivery?", answer: "DOYA can offer free delivery within 5km of the restaurant. Call or Zalo 084 337 7788 to confirm." }
    ],
    cta:
      "Looking for a District 1 restaurant near Bui Vien or Ben Thanh? Visit DOYA JJAMBBONG at 77i Bui Thi Xuan or call/Zalo 084 337 7788."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-di-1-jun-mei-shi-doya",
    title: "胡志明市第1郡美食推荐：DOYA JJAMBBONG 韩式辣海鲜面与炸酱面",
    description:
      "寻找胡志明市第1郡美食、Bui Vien 附近餐厅或滨城市场附近韩国餐厅？DOYA JJAMBBONG 提供韩式辣海鲜面、炸酱面、糖醋肉和炒饭。",
    eyebrow: "第1郡美食",
    date: district1BestRestaurantDate,
    readTime: "5分钟",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "胡志明市第1郡美食 DOYA JJAMBBONG 韩式辣海鲜面和韩式中餐",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-02.jpg", alt: "DOYA 第1郡糖醋肉、炒饭和辣汤" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "胡志明市韩式辣海鲜面 jjambbong" },
      { src: "/images/blog/district-1-best-restaurant-doya-04.jpg", alt: "第1郡韩式炸酱面 jajangmyeon" },
      { src: "/images/blog/district-1-best-restaurant-doya-05.jpg", alt: "DOYA JJAMBBONG 辣汤面肉类配料" },
      { src: "/images/blog/district-1-best-restaurant-doya-06.jpg", alt: "DOYA 韩式中餐炒面" }
    ],
    alternateGroup: "district-1-best-restaurant",
    keywords: ["胡志明市第1郡美食", "第1郡美食", "胡志明市韩国餐厅", "第1郡韩国餐厅", "Bui Vien 附近餐厅", "滨城市场附近餐厅", "韩式辣海鲜面", "韩式炸酱面", "糖醋肉"],
    intro:
      "在胡志明市第1郡找美食时，游客通常希望餐厅位置方便、菜单清楚、适合一个人或多人用餐。DOYA JJAMBBONG 位于 77i Bui Thi Xuan, District 1，提供韩式辣海鲜面、韩式炸酱面、糖醋肉和炒饭等韩式中餐。",
    sections: [
      { heading: "为什么适合第1郡美食搜索", body: "第1郡聚集了 Bui Vien、滨城市场、Pham Ngu Lao 和许多酒店。DOYA 的位置适合旅行者、上班族和住在市中心的客人快速安排一餐。" },
      { heading: "韩式辣海鲜面是代表菜单", body: "Jjambbong 是韩式中餐里的辣汤面，有热汤、面条、蔬菜和海鲜。想吃热汤或重口味面食时，这是很容易选择的菜单。" },
      { heading: "炸酱面和糖醋肉适合分享", body: "如果有人不太能吃辣，可以点韩式炸酱面。多人用餐时，糖醋肉、煎饺和炒饭都适合一起分享。" },
      { heading: "靠近 Bui Vien 和滨城市场", body: "DOYA 位于 Bui Thi Xuan，方便从 Bui Vien、滨城市场、Pham Ngu Lao 和第1郡酒店区前往。可以在 Google Maps 搜索 DOYA JJAMBBONG。" },
      { heading: "到店、打包和外卖咨询", body: "可通过电话或 Zalo 084 337 7788 咨询菜单、打包、订位和门店5km范围内免费配送情况。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG 适合第1郡美食搜索吗？", answer: "适合。餐厅位于第1郡中心，菜单有韩式辣海鲜面、炸酱面、糖醋肉和炒饭。" },
      { question: "餐厅地址在哪里？", answer: "地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City。" },
      { question: "不吃辣可以点什么？", answer: "可以选择韩式炸酱面、炒饭、糖醋肉或煎饺等菜单。" },
      { question: "可以外卖吗？", answer: "门店5km范围内可免费配送，具体情况请通过电话或 Zalo 084 337 7788 确认。" }
    ],
    cta:
      "在胡志明市第1郡寻找美食或韩国餐厅？欢迎到 DOYA JJAMBBONG，电话/Zalo：084 337 7788。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-1-ku-gourmet-doya",
    title: "ホーチミン1区グルメ：韓国チャンポンと韓国中華なら DOYA JJAMBBONG",
    description:
      "ホーチミン1区グルメ、ブイビエン近くのレストラン、ベンタイン市場近くの韓国料理を探す方へ。DOYA JJAMBBONG のチャンポン、ジャージャー麺、タンスユクを紹介します。",
    eyebrow: "ホーチミン1区グルメ",
    date: district1BestRestaurantDate,
    readTime: "5分",
    image: "/images/blog/district-1-best-restaurant-doya-01.jpg",
    imageAlt: "ホーチミン1区グルメ DOYA JJAMBBONG 韓国チャンポンと韓国中華",
    gallery: [
      { src: "/images/blog/district-1-best-restaurant-doya-02.jpg", alt: "DOYA のタンスユク、炒飯、辛いスープ" },
      { src: "/images/blog/district-1-best-restaurant-doya-03.jpg", alt: "ホーチミン1区 韓国チャンポン" },
      { src: "/images/blog/district-1-best-restaurant-doya-04.jpg", alt: "韓国式ジャージャー麺 jajangmyeon" },
      { src: "/images/blog/district-1-best-restaurant-doya-05.jpg", alt: "肉入り韓国チャンポン DOYA JJAMBBONG" },
      { src: "/images/blog/district-1-best-restaurant-doya-06.jpg", alt: "DOYA の韓国中華焼き麺" }
    ],
    alternateGroup: "district-1-best-restaurant",
    keywords: ["ホーチミン1区 グルメ", "ホーチミン1区 レストラン", "ホーチミン 韓国料理", "ブイビエン 韓国料理", "ベンタイン市場 レストラン", "韓国チャンポン", "韓国式ジャージャー麺", "タンスユク"],
    intro:
      "ホーチミン1区でグルメやレストランを探す時は、場所の分かりやすさ、写真付きメニュー、グループでも注文しやすい料理が大切です。DOYA JJAMBBONG は 77i Bui Thi Xuan, District 1 にある韓国中華レストランです。",
    sections: [
      { heading: "1区グルメ検索に合う理由", body: "DOYA はブイビエン、ベンタイン市場、Pham Ngu Lao、中心部ホテルから行きやすい場所にあります。旅行中のランチ、夕食、夜食にも使いやすい立地です。" },
      { heading: "代表メニューは韓国式チャンポン", body: "韓国チャンポンは辛いスープ、麺、野菜、海鮮を一緒に楽しめる料理です。温かいスープや辛い麺が食べたい時に選びやすいメニューです。" },
      { heading: "辛くない料理も選べる", body: "辛い料理が苦手な人には韓国式ジャージャー麺、炒飯、タンスユク、揚げ餃子などが選びやすいです。グループでの食事にも向いています。" },
      { heading: "ブイビエンとベンタイン市場近く", body: "Google Maps で DOYA JJAMBBONG と検索すると、1区中心部からのルートを確認できます。観光の前後に立ち寄りやすい場所です。" },
      { heading: "店内、テイクアウト、デリバリー", body: "電話または Zalo 084 337 7788 で、メニュー、予約、テイクアウト、店舗から5km以内の無料デリバリーについて確認できます。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG はホーチミン1区グルメにおすすめですか？", answer: "はい。1区中心部で韓国チャンポン、ジャージャー麺、タンスユクなどを注文できます。" },
      { question: "場所はどこですか？", answer: "住所は 77i Bui Thi Xuan, District 1, Ho Chi Minh City です。" },
      { question: "辛くないメニューはありますか？", answer: "韓国式ジャージャー麺、炒飯、タンスユク、揚げ餃子などがあります。" },
      { question: "デリバリーはできますか？", answer: "店舗から5km以内の無料デリバリーに対応できます。電話または Zalo 084 337 7788 で確認してください。" }
    ],
    cta:
      "ホーチミン1区で韓国料理や韓国中華を探している方は、DOYA JJAMBBONG にお越しください。電話/Zalo：084 337 7788"
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-food-delivery-doya-jjambbong",
    title: "호치민 배달 음식 찾을 때: 1군 짬뽕·짜장면·탕수육 배달 도야짬뽕",
    description:
      "호치민 배달, 호치민 1군 배달 음식, 짬뽕 배달, 짜장면 배달, 탕수육 포장을 찾는 손님을 위한 도야짬뽕 주문 안내.",
    eyebrow: "호치민 배달 음식",
    date: deliveryClusterDate,
    readTime: "5분",
    image: "/images/blog/doya-delivery-ho-chi-minh.jpg",
    imageAlt: "호치민 배달 음식으로 주문하기 좋은 도야짬뽕 포장 짬뽕 짜장면 탕수육",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "호치민 짬뽕 배달 메뉴 도야 해물짬뽕" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "호치민 짜장면 배달 문의 가능한 도야짜장" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "호치민 탕수육 포장과 배달 문의 메뉴" }
    ],
    alternateGroup: "ho-chi-minh-food-delivery",
    keywords: ["호치민 배달", "호치민 배달 음식", "호치민 1군 배달", "호치민 짬뽕 배달", "호치민 짜장면 배달", "호치민 탕수육 배달", "호치민 한식 배달", "부이비엔 배달 음식", "벤탄시장 배달"],
    intro:
      "호치민에서 배달 음식을 찾을 때는 위치, 메뉴, 연락 방법이 바로 보여야 합니다. 도야짬뽕은 호치민 1군 77i Bùi Thị Xuân에 있는 한국식 중화요리 매장으로, 짬뽕, 짜장면, 탕수육, 군만두 같은 메뉴를 전화 또는 Zalo로 문의할 수 있습니다.",
    sections: [
      { heading: "호치민 배달 검색은 지역과 메뉴를 같이 잡아야 합니다", body: "손님은 보통 호치민 배달처럼 넓게 검색한 뒤 호치민 1군 배달, 부이비엔 배달 음식, 벤탄시장 근처 배달처럼 위치를 좁힙니다. 도야짬뽕 페이지에서는 지역명과 짬뽕, 짜장면, 탕수육 메뉴명을 함께 연결해 실제 주문 의도에 맞췄습니다." },
      { heading: "짬뽕은 배달 음식으로 왜 많이 찾을까", body: "숙소나 집에서 따뜻하고 얼큰한 국물이 먹고 싶을 때 짬뽕은 이해하기 쉬운 메뉴입니다. 해산물, 채소, 면, 국물을 한 번에 먹을 수 있어 혼자 주문해도 좋고, 여러 명이 함께 먹을 때도 메뉴 조합을 만들기 쉽습니다." },
      { heading: "짜장면과 탕수육은 같이 주문하기 좋은 조합", body: "매운 음식을 부담스러워하는 사람이 있다면 짜장면을 함께 고르기 좋습니다. 탕수육, 군만두, 볶음밥 같은 메뉴는 나눠 먹기 좋아서 호텔, 사무실, 집에서 단체 주문을 할 때도 편합니다." },
      { heading: "주문 전 보내면 좋은 정보", body: "배달 문의를 할 때는 메뉴명, 수량, 주소, 호텔명 또는 건물명, 원하는 시간, 연락 가능한 번호를 함께 보내면 확인이 빠릅니다. 비 오는 날이나 피크 시간에는 전화 또는 Zalo로 현재 배달 가능 여부를 먼저 확인하는 것이 좋습니다." },
      { heading: "도야짬뽕 배달 가능 범위", body: "도야짬뽕은 매장 반경 5km 이내 무료 배달이 가능합니다. 실제 가능 여부는 시간대와 위치에 따라 달라질 수 있으니 전화 또는 Zalo 084 337 7788로 먼저 문의하세요." }
    ],
    faq: [
      { question: "도야짬뽕은 호치민 배달이 되나요?", answer: "매장 반경 5km 이내 무료 배달이 가능합니다. 전화 또는 Zalo 084 337 7788로 현재 배달 가능 여부를 확인하세요." },
      { question: "배달로 주문하기 좋은 메뉴는 무엇인가요?", answer: "짬뽕, 짜장면, 탕수육, 군만두, 볶음밥처럼 한국식 중화요리 메뉴가 주문하기 쉽습니다." },
      { question: "부이비엔이나 벤탄시장 근처도 배달 가능한가요?", answer: "위치가 매장 반경 5km 이내라면 가능할 수 있습니다. 정확한 주소를 보내고 배달 가능 여부를 확인하세요." },
      { question: "어떻게 주문하면 되나요?", answer: "전화 또는 Zalo 084 337 7788로 메뉴명, 수량, 주소, 연락처를 보내면 됩니다." }
    ],
    cta:
      "호치민 1군에서 짬뽕, 짜장면, 탕수육 배달 음식을 찾는다면 도야짬뽕으로 문의하세요. 전화 또는 Zalo: 084 337 7788"
  },
  {
    locale: "vi",
    slug: "giao-do-an-ho-chi-minh-quan-1-doya",
    title: "Giao đồ ăn Quận 1: mì cay Hàn Quốc, mì tương đen và tangsuyuk từ DOYA",
    description:
      "Tìm giao đồ ăn Hồ Chí Minh, giao đồ ăn Quận 1, mì cay Hàn Quốc giao hàng hoặc món Hàn gần Bùi Viện? Xem cách đặt món tại DOYA JJAMBBONG.",
    eyebrow: "Giao đồ ăn Quận 1",
    date: deliveryClusterDate,
    readTime: "5 phút",
    image: "/images/blog/doya-delivery-ho-chi-minh.jpg",
    imageAlt: "Giao đồ ăn Quận 1 từ DOYA JJAMBBONG với túi giao hàng, mì cay Hàn Quốc, mì tương đen và tangsuyuk",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "Mì cay Hàn Quốc giao hàng Quận 1 tại DOYA" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "Mì tương đen Hàn Quốc có thể hỏi giao hàng tại Quận 1" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "Tangsuyuk món Hàn-Trung dễ gọi giao hàng" }
    ],
    alternateGroup: "ho-chi-minh-food-delivery",
    keywords: ["giao đồ ăn Hồ Chí Minh", "giao đồ ăn Quận 1", "mì cay Hàn Quốc giao hàng", "mì tương đen giao hàng", "tangsuyuk Quận 1", "quán ăn Hàn Quốc giao hàng", "món Hàn giao hàng Bùi Viện"],
    intro:
      "Khi bạn ở khách sạn, văn phòng hoặc nhà tại trung tâm TP.HCM, một bữa ăn Hàn Quốc giao tận nơi có thể rất tiện. DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, Quận 1 và nhận hỏi món qua điện thoại hoặc Zalo.",
    sections: [
      { heading: "Khách thường tìm giao đồ ăn theo khu vực", body: "Những từ khóa như giao đồ ăn Quận 1, giao đồ ăn gần Bùi Viện hoặc món Hàn giao hàng thường có ý định đặt món rõ hơn. Vì vậy trang này tập trung vào vị trí Quận 1, Bến Thành, Bùi Viện và các món dễ gọi của DOYA." },
      { heading: "Mì cay Hàn Quốc cho bữa trưa hoặc bữa tối", body: "Jjambbong là món mì nước cay kiểu Hàn-Trung, hợp khi bạn muốn món nóng, có nước dùng, mì, rau và hải sản. Nếu không muốn ra ngoài lúc mưa hoặc nắng nóng, hãy gọi hoặc nhắn Zalo để hỏi giao món." },
      { heading: "Mì tương đen và tangsuyuk dễ gọi theo nhóm", body: "Mì tương đen không cay như jjambbong nên phù hợp với nhiều khách. Tangsuyuk, mandu chiên và cơm chiên là các món dễ chia sẻ khi đặt cho nhóm bạn, gia đình hoặc văn phòng." },
      { heading: "Thông tin nên gửi khi đặt món", body: "Bạn nên gửi tên món, số lượng, địa chỉ, tên khách sạn hoặc tòa nhà, thời gian mong muốn và số điện thoại. Thông tin càng rõ thì nhân viên càng dễ xác nhận đơn." },
      { heading: "Khu vực giao hàng của DOYA", body: "DOYA JJAMBBONG có thể giao miễn phí trong bán kính 5km quanh cửa hàng. Vui lòng gọi hoặc nhắn Zalo 084 337 7788 để xác nhận tình trạng giao hàng trong ngày." }
    ],
    faq: [
      { question: "DOYA JJAMBBONG có giao đồ ăn Quận 1 không?", answer: "Có thể giao miễn phí trong bán kính 5km quanh cửa hàng. Hãy gọi hoặc nhắn Zalo 084 337 7788 để xác nhận." },
      { question: "Có thể đặt món nào giao hàng?", answer: "Jjambbong, mì tương đen, tangsuyuk, mandu chiên, cơm chiên và các món Hàn-Trung là nhóm món dễ hỏi giao hàng." },
      { question: "Gần Bùi Viện hoặc Bến Thành có giao không?", answer: "Nếu địa chỉ nằm trong bán kính 5km từ cửa hàng, DOYA có thể hỗ trợ. Hãy gửi địa chỉ cụ thể để kiểm tra." },
      { question: "Đặt món bằng cách nào?", answer: "Bạn có thể gọi điện hoặc nhắn Zalo 084 337 7788 với tên món, số lượng, địa chỉ và số điện thoại." }
    ],
    cta:
      "Muốn đặt mì cay Hàn Quốc hoặc món Hàn-Trung tại Quận 1? Gọi hoặc nhắn Zalo DOYA JJAMBBONG: 084 337 7788"
  },
  {
  "locale": "en",
  "slug": "ho-chi-minh-food-delivery-korean-jjambbong",
  "title": "Ho Chi Minh Food Delivery: Korean Jjambbong, Jajangmyeon and Tangsuyuk in District 1",
  "description": "Looking for Ho Chi Minh food delivery, Korean food delivery in District 1, jjambbong delivery or jajangmyeon near Bui Vien? Here is how to order from DOYA JJAMBBONG.",
  "eyebrow": "Ho Chi Minh Food Delivery",
  "date": "2026-07-27",
  "readTime": "5 min",
  "image": "/images/blog/doya-delivery-ho-chi-minh.jpg",
  "imageAlt": "Korean food delivery in District 1 from DOYA JJAMBBONG with delivery bag, jjambbong, jajangmyeon and tangsuyuk",
  "gallery": [
    {
      "src": "/images/menu/doya-seafood-jjambbong.jpg",
      "alt": "Jjambbong delivery in Ho Chi Minh District 1"
    },
    {
      "src": "/images/menu/doya-jajangmyeon.jpg",
      "alt": "Jajangmyeon Korean black bean noodles for delivery"
    },
    {
      "src": "/images/menu/doya-tangsuyuk.jpg",
      "alt": "Tangsuyuk Korean sweet and sour pork for takeaway and delivery"
    }
  ],
  "alternateGroup": "ho-chi-minh-food-delivery",
  "keywords": [
    "Ho Chi Minh food delivery",
    "Korean food delivery District 1",
    "jjambbong delivery Ho Chi Minh",
    "jajangmyeon delivery Saigon",
    "tangsuyuk delivery District 1",
    "Korean restaurant delivery near Bui Vien",
    "District 1 takeaway"
  ],
  "intro": "If you are staying near Bui Vien, Ben Thanh, Pham Ngu Lao, or a District 1 hotel, Korean food delivery can be the easiest way to eat well without leaving your room. DOYA JJAMBBONG is a Korean-Chinese restaurant at 77i Bui Thi Xuan, District 1.",
  "sections": [
    {
      "heading": "Confirm your delivery address before choosing a meal",
      "body": "Send the full street address and hotel or building name when you contact DOYA. Ask whether delivery is available to that address, what the delivery charge is, and when the order could arrive. If you are staying at a hotel, check where you can meet the driver rather than assuming room delivery."
    },
    {
      "heading": "Jjambbong for warm spicy noodle delivery",
      "body": "Jjambbong is a spicy Korean-Chinese noodle soup with broth, noodles, vegetables, and seafood. It is a natural choice when you want something warm, filling, and easy to understand from a menu photo."
    },
    {
      "heading": "Jajangmyeon and tangsuyuk for sharing",
      "body": "If your group has mixed spice preferences, order jajangmyeon with jjambbong. Tangsuyuk, fried mandu, and fried rice are simple sharing dishes for hotel rooms, offices, and families."
    },
    {
      "heading": "What to send before ordering",
      "body": "Send the dish names, quantity, delivery address, hotel or building name, preferred time, and phone number. Clear details help the team confirm availability and timing faster."
    },
    {
      "heading": "Delivery area",
      "body": "DOYA JJAMBBONG can offer free delivery within 5km of the restaurant. Please call or message Zalo at 084 337 7788 to confirm current delivery availability."
    }
  ],
  "faq": [
    {
      "question": "Does DOYA JJAMBBONG offer delivery in District 1?",
      "answer": "DOYA JJAMBBONG can offer free delivery within 5km of the restaurant. Call or message Zalo at 084 337 7788 to confirm."
    },
    {
      "question": "What dishes are good for delivery?",
      "answer": "Jjambbong, jajangmyeon, tangsuyuk, fried mandu, and fried rice are easy choices for takeaway or delivery."
    },
    {
      "question": "Can DOYA deliver near Bui Vien or Ben Thanh?",
      "answer": "If the address is within 5km of the restaurant, delivery may be available. Send the exact address to check."
    },
    {
      "question": "How do I order?",
      "answer": "Call or message Zalo 084 337 7788 with dish names, quantity, address, and contact number."
    }
  ],
  "cta": "Want Korean food delivery in District 1? Call or Zalo DOYA JJAMBBONG at 084 337 7788 and ask about jjambbong, jajangmyeon, tangsuyuk, takeaway, or delivery.",
  "relatedLinks": [
    {
      "label": "View the current menu",
      "href": "/en/menu"
    },
    {
      "label": "Contact DOYA about your order",
      "href": "/en/korean-food-delivery-ho-chi-minh"
    },
    {
      "label": "Restaurant location and contact details",
      "href": "/en/location-contact"
    }
  ]
},
  {
    locale: "zh",
    slug: "hu-zhi-ming-han-can-wai-mai-doya",
    title: "胡志明市外卖：第1郡韩式辣海鲜面、炸酱面和糖醋肉",
    description:
      "在胡志明市寻找外卖、第1郡韩餐外卖、韩式辣海鲜面或炸酱面？DOYA JJAMBBONG 提供到店、打包和5km范围配送咨询。",
    eyebrow: "胡志明市外卖",
    date: deliveryClusterDate,
    readTime: "5分钟",
    image: "/images/blog/doya-delivery-ho-chi-minh.jpg",
    imageAlt: "胡志明市第1郡 DOYA JJAMBBONG 韩餐外卖配送袋和韩式中餐",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "胡志明市韩式辣海鲜面外卖" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "第1郡韩式炸酱面外卖咨询" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "糖醋肉打包和外卖菜单" }
    ],
    alternateGroup: "ho-chi-minh-food-delivery",
    keywords: ["胡志明市外卖", "第1郡外卖", "胡志明市韩餐外卖", "韩式辣海鲜面外卖", "韩式炸酱面外卖", "Bui Vien 韩餐外卖", "滨城市场附近外卖"],
    intro:
      "在胡志明市第1郡住宿、办公或旅行时，外卖常常比出门更方便。DOYA JJAMBBONG 位于 77i Bui Thi Xuan, District 1，提供韩式中餐菜单，可通过电话或 Zalo 咨询打包和配送。",
    sections: [
      { heading: "外卖搜索通常和地点一起出现", body: "客人常搜索胡志明市外卖、第1郡外卖、Bui Vien 附近外卖或滨城市场附近餐厅。DOYA 的页面把位置、菜单和联系方式放在一起，方便快速判断是否适合下单。" },
      { heading: "韩式辣海鲜面适合想吃热汤时点", body: "Jjambbong 是韩式中餐里的辣海鲜汤面，有面条、蔬菜、海鲜和热汤。下雨天、晚上或不想出门时，很多客人会想点这种热汤面。" },
      { heading: "炸酱面和糖醋肉适合多人分享", body: "如果有人不太能吃辣，可以点韩式炸酱面。糖醋肉、煎饺、炒饭等菜单适合多人一起分享，也适合酒店房间或办公室点餐。" },
      { heading: "下单前建议发送的信息", body: "请发送菜名、数量、详细地址、酒店或大楼名称、希望送达时间和联系电话。信息越清楚，店员越容易确认配送情况。" },
      { heading: "DOYA 配送范围", body: "DOYA JJAMBBONG 可在门店5km范围内免费配送。实际配送情况可能因时间和地址不同而变化，请通过电话或 Zalo 084 337 7788 确认。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG 可以外卖吗？", answer: "门店5km范围内可免费配送。请通过电话或 Zalo 084 337 7788 确认当天配送情况。" },
      { question: "哪些菜单适合外卖？", answer: "韩式辣海鲜面、韩式炸酱面、糖醋肉、煎饺和炒饭都适合咨询打包或外卖。" },
      { question: "Bui Vien 或滨城市场附近可以送吗？", answer: "如果地址在门店5km范围内，可能可以配送。请发送准确地址确认。" },
      { question: "怎么下单？", answer: "通过电话或 Zalo 084 337 7788 发送菜名、数量、地址和联系电话即可咨询。" }
    ],
    cta:
      "想在胡志明市第1郡点韩餐外卖？请联系 DOYA JJAMBBONG 电话/Zalo：084 337 7788。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-korean-food-delivery-doya",
    title: "ホーチミンのデリバリー：1区で韓国チャンポン・ジャージャー麺を注文",
    description:
      "ホーチミンでデリバリー、1区の韓国料理、チャンポン配達、ジャージャー麺やタンスユクのテイクアウトを探す方向けの DOYA JJAMBBONG 注文ガイド。",
    eyebrow: "ホーチミン デリバリー",
    date: deliveryClusterDate,
    readTime: "5分",
    image: "/images/blog/doya-delivery-ho-chi-minh.jpg",
    imageAlt: "ホーチミン1区 DOYA JJAMBBONG 韓国料理デリバリー バッグと韓国中華メニュー",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "ホーチミン1区 チャンポン デリバリー" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "韓国式ジャージャー麺 デリバリー 問い合わせ" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "タンスユク テイクアウトとデリバリー" }
    ],
    alternateGroup: "ho-chi-minh-food-delivery",
    keywords: ["ホーチミン デリバリー", "ホーチミン1区 デリバリー", "ホーチミン 韓国料理 デリバリー", "チャンポン デリバリー", "韓国式ジャージャー麺 ホーチミン", "ブイビエン 韓国料理", "ベンタイン市場 デリバリー"],
    intro:
      "ホーチミン1区のホテルや部屋で食事をしたい時、韓国料理のデリバリーは便利な選択です。DOYA JJAMBBONG は 77i Bui Thi Xuan, District 1 にある韓国中華レストランで、電話または Zalo から配達やテイクアウトを相談できます。",
    sections: [
      { heading: "デリバリー検索は場所と料理名が重要", body: "旅行者はホーチミン デリバリーだけでなく、ホーチミン1区 デリバリー、ブイビエン 韓国料理、チャンポン デリバリーのように場所と料理名を一緒に検索します。このページでは1区と代表メニューを自然に結びつけています。" },
      { heading: "温かい麺が食べたい時はチャンポン", body: "韓国式チャンポンは辛いスープ、麺、野菜、海鮮を一緒に楽しめる料理です。雨の日や夜、外に出たくない時にも注文しやすいメニューです。" },
      { heading: "ジャージャー麺とタンスユクはシェア向き", body: "辛い料理が苦手な人がいる時は韓国式ジャージャー麺が選びやすいです。タンスユク、揚げ餃子、炒飯はグループや家族で分けやすいメニューです。" },
      { heading: "注文前に送るとよい情報", body: "料理名、数量、住所、ホテル名または建物名、希望時間、連絡先を送ると確認がスムーズです。雨の日や混雑時間は先に配達状況を確認してください。" },
      { heading: "DOYA の配達範囲", body: "DOYA JJAMBBONG は店舗から5km以内の無料デリバリーに対応できます。実際の可否は時間と住所によるため、電話または Zalo 084 337 7788 で確認してください。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG はデリバリーできますか？", answer: "店舗から5km以内は無料デリバリーに対応できます。電話または Zalo 084 337 7788 で確認してください。" },
      { question: "デリバリーに向いているメニューは？", answer: "チャンポン、韓国式ジャージャー麺、タンスユク、揚げ餃子、炒飯などが注文しやすいメニューです。" },
      { question: "ブイビエンやベンタイン市場近くも配達できますか？", answer: "店舗から5km以内であれば対応できる場合があります。正確な住所を送って確認してください。" },
      { question: "注文方法は？", answer: "電話または Zalo 084 337 7788 に料理名、数量、住所、連絡先を送ってください。" }
    ],
    cta:
      "ホーチミン1区で韓国料理デリバリーを探している方は、DOYA JJAMBBONG に電話または Zalo でお問い合わせください：084 337 7788"
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-chinese-restaurant-jjambbong-jajangmyeon",
    title: "호치민 중국집 찾는다면? 1군 짬뽕·짜장면·탕수육 맛집 도야짬뽕",
    description:
      "호치민 중국집, 호치민 1군 중국집, 짜장면, 짬뽕, 탕수육을 찾는 한국인을 위한 도야짬뽕 안내. 부이비엔·벤탄시장 근처 한국식 중화요리 맛집입니다.",
    eyebrow: "호치민 중국집",
    date: koreanChineseRestaurantDate,
    readTime: "5분",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "호치민 1군 중국집 도야짬뽕의 짬뽕 짜장면 탕수육 메뉴",
    gallery: [
      { src: "/images/menu/doya-seafood-jjambbong.jpg", alt: "호치민 중국집 메뉴로 찾는 도야짬뽕 해물짬뽕" },
      { src: "/images/menu/doya-jajangmyeon.jpg", alt: "호치민 짜장면 검색 손님을 위한 도야짬뽕 짜장면" },
      { src: "/images/menu/doya-tangsuyuk.jpg", alt: "호치민 탕수육 맛집 도야짬뽕 탕수육" }
    ],
    keywords: [
      "호치민 중국집",
      "호치민 1군 중국집",
      "호치민 중국집 추천",
      "호치민 짜장면",
      "호치민 짬뽕",
      "호치민 탕수육",
      "호치민 한국식 중화요리",
      "부이비엔 중국집",
      "벤탄시장 근처 중국집",
      "도야짬뽕"
    ],
    intro:
      "호치민에서 한국인이 말하는 중국집을 찾을 때는 로컬 중식당보다 한국식 짬뽕, 짜장면, 탕수육을 먹을 수 있는 곳을 원하는 경우가 많습니다. 도야짬뽕은 호치민 1군 77i Bùi Thị Xuân에 있는 한국식 중화요리 매장으로, 부이비엔과 벤탄시장 동선에서도 들르기 좋은 위치입니다.",
    sections: [
      {
        heading: "한국인이 찾는 ‘호치민 중국집’은 조금 다릅니다",
        body:
          "한국에서 중국집이라고 하면 짜장면, 짬뽕, 탕수육, 볶음밥처럼 익숙한 한국식 중화요리를 떠올립니다. 호치민에서 중국집을 검색하는 손님도 보통 같은 메뉴를 기대합니다. 도야짬뽕은 이런 검색 의도에 맞게 매운 국물 짬뽕, 진한 짜장면, 나눠 먹기 좋은 탕수육을 중심으로 메뉴를 구성했습니다."
      },
      {
        heading: "호치민 1군에서 짬뽕이 먹고 싶을 때",
        body:
          "호치민 1군은 여행자, 교민, 출장 손님이 많이 머무는 지역이라 식당 선택에서 위치가 중요합니다. 도야짬뽕은 77i Bùi Thị Xuân에 있어 부이비엔, 팜응우라오, 벤탄시장 근처에서 짬뽕 한 그릇을 찾을 때 이동하기 쉽습니다. 매운 국물과 해산물, 면이 들어간 짬뽕은 혼밥과 단체 식사 모두에 잘 맞습니다."
      },
      {
        heading: "짜장면과 탕수육까지 같이 주문하기 좋은 조합",
        body:
          "중국집 검색 손님에게 가장 익숙한 조합은 짜장면과 탕수육입니다. 매운 음식을 좋아하는 사람은 짬뽕, 맵지 않은 메뉴가 필요한 사람은 짜장면을 고르면 되고, 탕수육은 여러 명이 함께 나눠 먹기 좋습니다. 처음 방문한다면 짬뽕 하나, 짜장면 하나, 탕수육 또는 군만두 조합이 무난합니다."
      },
      {
        heading: "부이비엔·벤탄시장 근처 중국집을 찾는다면",
        body:
          "호치민 여행 중에는 ‘부이비엔 중국집’, ‘벤탄시장 근처 중국집’, ‘호치민 1군 짜장면’처럼 지명과 메뉴를 같이 검색하는 경우가 많습니다. 도야짬뽕은 이 중심 동선에서 한국식 중화요리를 찾는 손님에게 맞는 선택지입니다. 매장 방문 전에는 구글맵에서 DOYA JJAMBBONG을 검색하면 위치를 확인할 수 있습니다."
      },
      {
        heading: "매장 방문, 포장, 배달 문의",
        body:
          "도야짬뽕은 매장 식사뿐 아니라 포장과 배달 문의도 가능합니다. 특히 숙소나 집에서 짬뽕, 짜장면, 탕수육을 먹고 싶다면 전화 또는 Zalo 084 337 7788로 먼저 문의하세요. 매장 반경 5km 이내는 무료 배달 가능 여부를 확인할 수 있습니다."
      }
    ],
    faq: [
      {
        question: "호치민에서 한국식 중국집 메뉴를 먹을 수 있나요?",
        answer: "네. 도야짬뽕에서는 한국인이 익숙하게 생각하는 짬뽕, 짜장면, 탕수육, 볶음밥, 군만두 같은 한국식 중화요리 메뉴를 주문할 수 있습니다."
      },
      {
        question: "도야짬뽕은 호치민 어디에 있나요?",
        answer: "주소는 77i Bùi Thị Xuân, District 1, Ho Chi Minh City입니다. 부이비엔, 팜응우라오, 벤탄시장 근처에서 이동하기 좋은 1군 위치입니다."
      },
      {
        question: "호치민 중국집에서 처음 주문하면 뭐가 좋나요?",
        answer: "처음이라면 대표 메뉴인 짬뽕과 짜장면을 고르고, 여러 명이면 탕수육이나 군만두를 함께 주문하는 조합을 추천합니다."
      },
      {
        question: "짬뽕이나 짜장면 배달도 되나요?",
        answer: "배달 가능 여부는 거리와 상황에 따라 달라질 수 있습니다. 전화 또는 Zalo 084 337 7788로 문의하면 매장 반경 5km 이내 무료 배달 가능 여부를 확인할 수 있습니다."
      },
      {
        question: "베트남 로컬 중국집과 어떤 점이 다른가요?",
        answer: "도야짬뽕은 한국식 짬뽕, 짜장면, 탕수육처럼 한국인이 말하는 중국집 메뉴에 초점을 둔 한국식 중화요리 매장입니다."
      }
    ],
    cta:
      "호치민 중국집을 찾고 있다면 도야짬뽕에서 짬뽕, 짜장면, 탕수육 조합을 확인해보세요. 주소: 77i Bùi Thị Xuân, District 1, Ho Chi Minh City / 전화·Zalo: 084 337 7788"
  },
  {
    locale: "vi",
    slug: "mi-lanh-quan-1-kieu-han-trung-doya",
    title: "Mì lạnh Quận 1 kiểu Hàn-Trung: món mát dễ ăn ở DOYA JJAMBBONG",
    description:
      "Tìm mì lạnh Quận 1, món Hàn mát lạnh hoặc cold noodles ở TP.HCM? DOYA JJAMBBONG giới thiệu món mì lạnh kiểu Hàn-Trung với nước dùng mát, thịt bò, hải sản và rau.",
    eyebrow: "Mì lạnh Quận 1",
    date: coldNoodlesDate,
    readTime: "5 phút",
    image: "/images/blog/doya-cold-noodles-quan-1.jpg",
    imageAlt: "Mì lạnh kiểu Hàn-Trung tại DOYA JJAMBBONG Quận 1 với thịt bò, tôm, bào ngư, rau và đá lạnh",
    gallery: [
      { src: "/images/blog/doya-cold-noodles-quan-1.jpg", alt: "Tô mì lạnh Quận 1 tại DOYA JJAMBBONG" }
    ],
    alternateGroup: "cold-noodles-quan-1",
    keywords: ["mì lạnh Quận 1", "mì lạnh Hàn Quốc", "món Hàn mát lạnh", "cold noodles District 1", "Korean cold noodles Ho Chi Minh", "quán ăn Hàn Quốc Quận 1", "DOYA JJAMBBONG"],
    intro:
      "Khi thời tiết TP.HCM nóng hoặc bạn muốn đổi vị sau những món cay, một tô mì lạnh kiểu Hàn-Trung là lựa chọn rất dễ ăn. Món này có nước dùng mát, sợi mì dai, thịt bò, tôm, bào ngư, trứng, rau và đá lạnh, hợp cho bữa trưa, bữa tối hoặc sau khi đi chơi ở Quận 1.",
    sections: [
      { heading: "Mì lạnh kiểu Hàn-Trung là gì?", body: "Mì lạnh tại DOYA JJAMBBONG lấy cảm hứng từ phong cách Hàn-Trung: nước dùng mát, vị thanh, sợi mì dai và topping đầy màu sắc. Đây không phải món cay nặng như jjambbong, mà là một lựa chọn nhẹ hơn khi bạn muốn ăn mát." },
      { heading: "Vì sao món này hợp với Quận 1?", body: "Quận 1 có nhiều khách du lịch, dân văn phòng và người đi chơi gần Bến Thành, Bùi Viện, Phạm Ngũ Lão. Khi trời nóng hoặc vừa đi bộ nhiều, mì lạnh Quận 1 là từ khóa rất tự nhiên vì khách thường muốn món mát, nhanh và dễ ăn." },
      { heading: "Topping cân bằng: thịt bò, hải sản và rau", body: "Một tô mì lạnh có thể có thịt bò, tôm, bào ngư, trứng, dưa leo, cà rốt, cà chua và rau tím. Topping đa dạng giúp món ăn nhìn hấp dẫn và dễ chia sẻ khi đi cùng bạn bè." },
      { heading: "Ăn cùng món nào ở DOYA?", body: "Nếu muốn một bữa đầy đủ hơn, bạn có thể gọi mì lạnh cùng mandu chiên, tangsuyuk hoặc một món cay như jjambbong để cả bàn có món nóng và món mát." },
      { heading: "Đến DOYA JJAMBBONG hoặc hỏi món trước", body: "DOYA JJAMBBONG nằm tại 77i Bùi Thị Xuân, District 1, Ho Chi Minh City. Trước khi đến, bạn có thể xem menu hoặc nhắn Zalo/gọi 084 337 7788 để hỏi món mì lạnh và tình trạng phục vụ trong ngày." }
    ],
    faq: [
      { question: "DOYA JJAMBBONG có mì lạnh Quận 1 không?", answer: "Có thể hỏi món mì lạnh kiểu Hàn-Trung tại DOYA JJAMBBONG. Vui lòng gọi hoặc nhắn Zalo 084 337 7788 để xác nhận tình trạng phục vụ trong ngày." },
      { question: "Mì lạnh có cay không?", answer: "Mì lạnh thường nhẹ và mát hơn các món cay như jjambbong. Nếu bạn nhạy cảm với vị cay, hãy hỏi nhân viên trước khi gọi." },
      { question: "Địa chỉ DOYA JJAMBBONG ở đâu?", answer: "DOYA JJAMBBONG ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bến Thành, Bùi Viện và khu khách sạn trung tâm." },
      { question: "Mì lạnh nên ăn cùng món gì?", answer: "Mandu chiên, tangsuyuk, jjambbong hoặc mì tương đen đều dễ gọi cùng khi đi nhóm." }
    ],
    cta:
      "Muốn thử mì lạnh Quận 1 kiểu Hàn-Trung? Ghé DOYA JJAMBBONG tại 77i Bùi Thị Xuân hoặc gọi/Zalo 084 337 7788 để hỏi món trước khi đến."
  },
  {
    locale: "en",
    slug: "cold-noodles-district-1-korean-chinese-style",
    title: "Cold Noodles in District 1: Korean-Chinese Style at DOYA JJAMBBONG",
    description:
      "Looking for cold noodles in District 1, Korean cold noodles, or a refreshing Korean-Chinese dish in Ho Chi Minh City? Here is what to know about DOYA JJAMBBONG's cold noodle bowl.",
    eyebrow: "Cold Noodles District 1",
    date: coldNoodlesDate,
    readTime: "5 min",
    image: "/images/blog/doya-cold-noodles-quan-1.jpg",
    imageAlt: "Korean-Chinese style cold noodles at DOYA JJAMBBONG District 1 with beef, shrimp, abalone, vegetables, and ice",
    gallery: [
      { src: "/images/blog/doya-cold-noodles-quan-1.jpg", alt: "Cold noodles in District 1 served at DOYA JJAMBBONG" }
    ],
    alternateGroup: "cold-noodles-quan-1",
    keywords: ["cold noodles District 1", "Korean cold noodles Ho Chi Minh", "Korean-Chinese cold noodles", "Korean food in Ho Chi Minh City", "District 1 Korean restaurant", "refreshing noodles Saigon", "DOYA JJAMBBONG"],
    intro:
      "Not every Korean-Chinese meal has to be hot and spicy. On warm days in Ho Chi Minh City, a cold noodle bowl can be a refreshing choice: chilled broth, chewy noodles, beef, shrimp, abalone, egg, fresh vegetables, and ice in one bowl.",
    sections: [
      { heading: "What are Korean-Chinese style cold noodles?", body: "This cold noodle bowl is inspired by Korean-Chinese dining: a cool broth, chewy noodles, colorful toppings, and a clean finish. It is a lighter option when you want Korean food in District 1 without choosing a spicy soup." },
      { heading: "Why cold noodles make sense in District 1", body: "District 1 is full of hotels, office workers, and travelers walking around Ben Thanh, Bui Vien, and Pham Ngu Lao. After a hot afternoon, cold noodles are easy to search for, easy to understand, and easy to eat." },
      { heading: "Beef, seafood, vegetables, and texture", body: "The bowl brings together beef, shrimp, abalone, egg, cucumber, carrot, tomato, purple cabbage, sprouts, noodles, and ice. The mix gives the dish color, texture, and a clean contrast to heavier fried or spicy dishes." },
      { heading: "What to order with cold noodles", body: "Cold noodles pair well with fried mandu, tangsuyuk, jajangmyeon, or a spicy jjambbong for the table. It works especially well when one person wants something cool and another wants something hot." },
      { heading: "Visit DOYA JJAMBBONG in District 1", body: "DOYA JJAMBBONG is located at 77i Bui Thi Xuan, District 1, Ho Chi Minh City. Before visiting, call or message Zalo at 084 337 7788 to confirm the cold noodle menu and current availability." }
    ],
    faq: [
      { question: "Does DOYA JJAMBBONG serve cold noodles?", answer: "You can ask DOYA JJAMBBONG about the Korean-Chinese style cold noodle bowl. Please call or message Zalo at 084 337 7788 to confirm current availability." },
      { question: "Are cold noodles spicy?", answer: "Cold noodles are generally cooler and lighter than spicy jjambbong. Ask the team before ordering if you prefer non-spicy food." },
      { question: "Where is DOYA JJAMBBONG?", answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Ben Thanh, Bui Vien, and central hotels." },
      { question: "What goes well with cold noodles?", answer: "Fried mandu, tangsuyuk, jajangmyeon, and jjambbong are easy dishes to order together for sharing." }
    ],
    cta:
      "Looking for cold noodles in District 1? Visit DOYA JJAMBBONG at 77i Bui Thi Xuan or call/Zalo 084 337 7788 before you come."
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-district-1-cold-noodles-doya",
    title: "호치민 1군 냉면: 중국스타일 한국 냉면을 찾는다면 도야짬뽕",
    description:
      "호치민 1군에서 냉면, 한국 냉면, 시원한 면요리, 중국스타일 한국 냉면을 찾는 손님을 위한 도야짬뽕 냉면 안내.",
    eyebrow: "호치민 1군 냉면",
    date: coldNoodlesDate,
    readTime: "5분",
    image: "/images/blog/doya-cold-noodles-quan-1.jpg",
    imageAlt: "도야짬뽕 호치민 1군 중국스타일 한국 냉면 한 그릇",
    gallery: [
      { src: "/images/blog/doya-cold-noodles-quan-1.jpg", alt: "소고기, 새우, 전복, 채소와 얼음이 올라간 도야짬뽕 냉면" }
    ],
    alternateGroup: "cold-noodles-quan-1",
    keywords: ["호치민 냉면", "호치민 1군 냉면", "호치민 한국 냉면", "중국스타일 한국 냉면", "호치민 한식당", "호치민 시원한 음식", "도야짬뽕"],
    intro:
      "호치민에서 매운 짬뽕이나 짜장면도 좋지만, 더운 날에는 시원한 면요리가 생각날 때가 있습니다. 도야짬뽕의 중국스타일 한국 냉면은 차가운 육수, 쫄깃한 면, 소고기, 새우, 전복, 계란, 채소와 얼음을 한 그릇에 담아 가볍게 먹기 좋은 메뉴입니다.",
    sections: [
      { heading: "중국스타일 한국 냉면이란?", body: "일반적인 평양냉면이나 함흥냉면과는 다른 방향의 시원한 면요리입니다. 한국식 중화요리 감성에 차가운 육수와 다양한 토핑을 더해, 매운 국물 메뉴가 부담스러운 날에도 선택하기 쉽습니다." },
      { heading: "호치민 1군에서 냉면 검색이 필요한 이유", body: "벤탄시장, 부이비엔, 팜응우라오 근처를 걷다 보면 덥고 습한 날씨 때문에 시원한 음식이 필요해집니다. 그래서 호치민 1군 냉면, 호치민 한국 냉면 같은 검색어는 여행객과 교민 모두에게 자연스러운 검색 의도입니다." },
      { heading: "소고기, 해산물, 채소가 올라간 한 그릇", body: "도야 냉면은 소고기, 새우, 전복, 계란 지단, 오이, 당근, 토마토, 적양배추, 새싹채소 등 다양한 토핑을 올려 색감과 식감을 함께 즐길 수 있습니다." },
      { heading: "같이 먹기 좋은 도야 메뉴", body: "냉면만 먹어도 좋지만 군만두, 탕수육, 짜장면, 짬뽕과 같이 주문하면 테이블 조합이 더 좋아집니다. 한 명은 시원한 면, 한 명은 얼큰한 국물을 원할 때 특히 잘 맞습니다." },
      { heading: "도야짬뽕 방문 전 확인", body: "도야짬뽕은 호치민 1군 77i Bui Thi Xuan에 있습니다. 냉면 주문 가능 여부는 방문 전 전화 또는 Zalo 084 337 7788로 확인하면 가장 정확합니다." }
    ],
    faq: [
      { question: "도야짬뽕에 냉면이 있나요?", answer: "중국스타일 한국 냉면 메뉴는 방문 전 전화 또는 Zalo 084 337 7788로 당일 가능 여부를 확인하는 것이 좋습니다." },
      { question: "이 냉면은 매운 메뉴인가요?", answer: "짬뽕처럼 뜨겁고 매운 국물 메뉴보다는 시원하고 가볍게 먹기 좋은 면요리입니다. 매운맛이 걱정된다면 주문 전 직원에게 문의하세요." },
      { question: "도야짬뽕 위치는 어디인가요?", answer: "주소는 77i Bui Thi Xuan, District 1, Ho Chi Minh City입니다. 벤탄시장, 부이비엔, 1군 호텔가에서 이동하기 좋습니다." },
      { question: "냉면과 같이 먹기 좋은 메뉴는?", answer: "군만두, 탕수육, 짜장면, 짬뽕을 함께 주문하기 좋습니다." }
    ],
    cta:
      "호치민 1군에서 시원한 중국스타일 한국 냉면을 찾는다면 도야짬뽕으로 오세요. 방문 전 전화 또는 Zalo: 084 337 7788"
  },
  {
    locale: "zh",
    slug: "di-yi-jun-han-shi-leng-mian-doya",
    title: "胡志明市第1郡韩式冷面：DOYA JJAMBBONG 的中式韩餐风味",
    description:
      "在胡志明市第1郡寻找韩式冷面、冷面、清爽韩餐或 Korean cold noodles？了解 DOYA JJAMBBONG 的中式韩餐风格冷面。",
    eyebrow: "第1郡韩式冷面",
    date: coldNoodlesDate,
    readTime: "5 分钟",
    image: "/images/blog/doya-cold-noodles-quan-1.jpg",
    imageAlt: "DOYA JJAMBBONG 第1郡韩式冷面，配牛肉、虾、鲍鱼、蔬菜和冰块",
    gallery: [
      { src: "/images/blog/doya-cold-noodles-quan-1.jpg", alt: "胡志明市第1郡 DOYA JJAMBBONG 的中式韩餐风格冷面" }
    ],
    alternateGroup: "cold-noodles-quan-1",
    keywords: ["胡志明市冷面", "第1郡韩式冷面", "胡志明市韩餐", "Korean cold noodles Ho Chi Minh", "District 1 Korean restaurant", "清爽韩餐", "DOYA JJAMBBONG"],
    intro:
      "在胡志明市天气炎热的时候，有时比起热汤和辣味，更想吃一碗清爽的冷面。DOYA JJAMBBONG 的中式韩餐风格冷面有冰凉汤底、弹牙面条、牛肉、虾、鲍鱼、鸡蛋和多种蔬菜，适合想换口味的时候。",
    sections: [
      { heading: "什么是中式韩餐风格冷面？", body: "这道冷面结合了韩式中餐的用餐风格：冰凉汤底、面条、海鲜、肉类和颜色丰富的蔬菜。它比热辣的 jjambbong 更清爽，适合想吃韩餐但不想吃热汤的时候。" },
      { heading: "为什么适合第1郡？", body: "第1郡有很多游客、上班族和住在酒店的客人。逛完滨城市场、Bui Vien 或 Pham Ngu Lao 后，搜索第1郡韩式冷面或胡志明市冷面是很自然的需求。" },
      { heading: "牛肉、海鲜和蔬菜的组合", body: "一碗冷面里可以看到牛肉、虾、鲍鱼、鸡蛋、黄瓜、胡萝卜、番茄、紫甘蓝和芽菜。多种配料让口感更丰富，也很适合拍照分享。" },
      { heading: "适合搭配什么菜？", body: "冷面可以搭配炸饺子、糖醋肉、韩式炸酱面或一碗热辣 jjambbong。几个人一起用餐时，冷热搭配会更舒服。" },
      { heading: "到 DOYA JJAMBBONG 前先确认", body: "DOYA JJAMBBONG 位于 77i Bui Thi Xuan, District 1, Ho Chi Minh City。到店前可通过电话或 Zalo 084 337 7788 确认冷面当天是否供应。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG 有韩式冷面吗？", answer: "可向 DOYA JJAMBBONG 咨询中式韩餐风格冷面。建议到店前通过电话或 Zalo 084 337 7788 确认当天供应情况。" },
      { question: "这道冷面辣吗？", answer: "冷面通常比 jjambbong 更清爽、更轻。若不吃辣，点餐前可先询问店员。" },
      { question: "DOYA JJAMBBONG 在哪里？", answer: "地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City，靠近滨城市场、Bui Vien 和市中心酒店区。" },
      { question: "冷面适合搭配什么？", answer: "炸饺子、糖醋肉、韩式炸酱面和 jjambbong 都适合一起点。" }
    ],
    cta:
      "想在胡志明市第1郡吃清爽韩式冷面？欢迎到 DOYA JJAMBBONG，或先通过电话/Zalo 084 337 7788 咨询。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-ik-ku-korean-cold-noodles",
    title: "ホーチミン1区の韓国冷麺：DOYA JJAMBBONG の韓国中華スタイル",
    description:
      "ホーチミン1区で韓国冷麺、冷たい麺、韓国料理、Korean cold noodles を探す方へ。DOYA JJAMBBONG の韓国中華スタイル冷麺を紹介します。",
    eyebrow: "ホーチミン1区 韓国冷麺",
    date: coldNoodlesDate,
    readTime: "5分",
    image: "/images/blog/doya-cold-noodles-quan-1.jpg",
    imageAlt: "DOYA JJAMBBONG の韓国中華スタイル冷麺、牛肉、海老、アワビ、野菜と氷入り",
    gallery: [
      { src: "/images/blog/doya-cold-noodles-quan-1.jpg", alt: "ホーチミン1区 DOYA JJAMBBONG の韓国冷麺" }
    ],
    alternateGroup: "cold-noodles-quan-1",
    keywords: ["ホーチミン 冷麺", "ホーチミン1区 韓国冷麺", "ホーチミン 韓国料理", "Korean cold noodles Ho Chi Minh", "District 1 Korean restaurant", "冷たい麺 ホーチミン", "DOYA JJAMBBONG"],
    intro:
      "ホーチミンの暑い日には、辛いスープや揚げ物だけでなく、冷たい麺が食べたくなることがあります。DOYA JJAMBBONG の韓国中華スタイル冷麺は、冷たいスープ、コシのある麺、牛肉、海老、アワビ、卵、野菜、氷を一杯で楽しめるメニューです。",
    sections: [
      { heading: "韓国中華スタイル冷麺とは？", body: "一般的な韓国冷麺とは少し違い、韓国中華の雰囲気に冷たいスープと多彩なトッピングを合わせた一杯です。辛いチャンポンより軽く食べたい日に選びやすい料理です。" },
      { heading: "ホーチミン1区で冷麺が合う理由", body: "1区にはベンタイン市場、ブイビエン、ホテル街があり、歩く時間も長くなりがちです。暑い日や観光の合間には、ホーチミン 冷麺、韓国冷麺、冷たい麺と検索したくなる場面があります。" },
      { heading: "牛肉、海鮮、野菜のバランス", body: "牛肉、海老、アワビ、卵、きゅうり、にんじん、トマト、紫キャベツ、スプラウトなどを一緒に楽しめます。彩りがよく、食感も豊かです。" },
      { heading: "一緒に頼みたいメニュー", body: "冷麺には揚げ餃子、タンスユク、ジャージャー麺、辛いチャンポンも合わせやすいです。グループで冷たい料理と温かい料理を分ける時にも便利です。" },
      { heading: "来店前に確認", body: "DOYA JJAMBBONG は 77i Bui Thi Xuan, District 1, Ho Chi Minh City にあります。冷麺の提供状況は、来店前に電話または Zalo 084 337 7788 で確認してください。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG に韓国冷麺はありますか？", answer: "韓国中華スタイル冷麺については、来店前に電話または Zalo 084 337 7788 で当日の提供状況を確認してください。" },
      { question: "冷麺は辛いですか？", answer: "チャンポンのような熱く辛いスープより、冷たく軽く食べやすい麺料理です。辛さが気になる場合は注文前にスタッフへ確認してください。" },
      { question: "お店はどこにありますか？", answer: "住所は 77i Bui Thi Xuan, District 1, Ho Chi Minh City です。ベンタイン市場やブイビエンから行きやすい場所です。" },
      { question: "冷麺と一緒に頼みやすい料理は？", answer: "揚げ餃子、タンスユク、ジャージャー麺、チャンポンなどが合わせやすいです。" }
    ],
    cta:
      "ホーチミン1区で冷たい韓国麺を探している方は、DOYA JJAMBBONG へ。来店前の確認は電話または Zalo: 084 337 7788"
  },
  {
    locale: "ko",
    slug: "rainy-day-jjambbong-ho-chi-minh",
    title: "비 오는 날 짬뽕이 생각나는 이유 5가지 | 호치민 1군 도야짬뽕",
    description:
      "호치민에서 비 오는 날 음식, 따뜻한 국물, 짬뽕, 배달 음식을 찾는다면 읽기 좋은 가이드. 도야짬뽕에서 얼큰한 짬뽕을 매장 방문 또는 5km 무료 배달로 즐겨보세요.",
    eyebrow: "비 오는 날 음식",
    date: rainyDayJjambbongDate,
    readTime: "5분",
    image: "/images/blog/rainy-day-jjambbong-bowl-hands.jpg",
    imageAlt: "비 오는 날 호치민에서 먹기 좋은 따뜻한 도야짬뽕 한 그릇",
    gallery: [
      { src: "/images/blog/rainy-day-jjambbong-table.jpg", alt: "호치민 비 오는 날 음식으로 좋은 얼큰한 짬뽕" },
      { src: "/images/blog/rainy-day-spicy-noodle-bowl.jpg", alt: "비 오는 날 따뜻한 국물과 면을 함께 즐기는 짬뽕" },
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "도야짬뽕 직원이 따뜻한 짬뽕을 준비하는 모습" }
    ],
    alternateGroup: "rainy-day-jjambbong",
    keywords: ["호치민 맛집", "호치민 한식당", "호치민 짬뽕", "비 오는 날 음식", "호치민 배달 음식", "호치민 따뜻한 국물", "부이비엔 짬뽕", "벤탄시장 한식당"],
    intro:
      "호치민의 비 오는 날은 이동이 번거롭고, 습한 공기 때문에 따뜻한 국물 음식이 더 생각납니다. 그럴 때 짬뽕은 매운 국물, 면, 채소, 고기와 해산물을 한 그릇으로 즐길 수 있어 부담 없이 떠올리기 좋은 메뉴입니다.",
    sections: [
      {
        heading: "1. 따뜻한 국물이 주는 편안함",
        body:
          "비가 오면 차가운 음료나 가벼운 간식보다 따뜻한 국물이 더 끌릴 때가 많습니다. 짬뽕은 뜨거운 국물과 면이 함께 있어 식사 한 끼로 든든하고, 비 오는 날 실내에서 천천히 먹기 좋습니다."
      },
      {
        heading: "2. 얼큰한 맛과 비 오는 날의 분위기",
        body:
          "비 오는 날에는 평소보다 향이 진하고 매콤한 음식이 더 잘 어울립니다. 짬뽕의 얼큰한 국물은 흐린 날씨와 잘 맞고, 과장된 건강 표현 없이도 기분 전환이 되는 음식으로 느껴집니다."
      },
      {
        heading: "3. 면, 고기, 해산물, 채소를 한 그릇으로",
        body:
          "짬뽕은 면만 먹는 메뉴가 아니라 채소, 고기, 해산물, 국물을 함께 즐기는 한 그릇 음식입니다. 여러 메뉴를 따로 고르기 귀찮은 날에도 선택이 쉽고, 혼자 먹거나 같이 나눠 먹기에도 좋습니다."
      },
      {
        heading: "4. 외출하기 싫은 날 배달로 먹기 좋음",
        body:
          "호치민에서 비가 많이 오는 날에는 Grab을 기다리거나 길을 걷는 것 자체가 번거로울 수 있습니다. 도야짬뽕은 매장 반경 5km 이내 무료 배달이 가능하니, 비 오는 날에는 매장 번호 또는 Zalo로 주문 가능 여부를 확인해보세요."
      },
      {
        heading: "5. 친구, 가족과 함께 즐기기 좋은 메뉴",
        body:
          "짬뽕은 혼자 먹어도 좋지만 짜장면, 탕수육, 군만두 같은 메뉴와 함께 주문하면 친구나 가족과 나눠 먹기 좋습니다. 비 때문에 외출 계획이 바뀐 날에도 집이나 숙소에서 따뜻한 식사를 만들기 쉽습니다."
      },
      {
        heading: "호치민에서 비 오는 날 먹기 좋은 짬뽕",
        body:
          "호치민 1군에서 비 오는 날 음식, 호치민 짬뽕, 호치민 배달 음식을 찾는다면 위치와 주문 편의성이 중요합니다. 도야짬뽕은 77i Bui Thi Xuan, District 1에 있어 벤탄시장, 부이비엔, 팜응우라오, 1군 호텔 구역에서 접근하기 쉽습니다."
      },
      {
        heading: "도야짬뽕 방문과 배달 주문",
        body:
          "도야짬뽕은 호치민 한식당과 한국식 중화요리를 찾는 손님에게 짬뽕, 짜장면, 탕수육을 안내합니다. 메뉴가 궁금하면 전체 메뉴, 위치 안내, 부이비엔 근처 한식당 글을 함께 확인하고, 비 오는 날에는 전화 또는 Zalo 084 337 7788로 배달을 문의하세요."
      }
    ],
    faq: [
      { question: "호치민에서 비 오는 날 짬뽕 배달이 가능한가요?", answer: "도야짬뽕은 매장 반경 5km 이내 무료 배달이 가능합니다. 비 오는 날에는 전화 또는 Zalo 084 337 7788로 현재 배달 가능 여부를 확인하세요." },
      { question: "도야짬뽕은 어디에 있나요?", answer: "도야짬뽕은 77i Bui Thi Xuan, District 1, Ho Chi Minh City에 있습니다. 벤탄시장과 부이비엔 근처에서 이동하기 좋습니다." },
      { question: "비 오는 날 짬뽕 말고 같이 먹기 좋은 메뉴가 있나요?", answer: "짜장면, 탕수육, 군만두처럼 맵지 않거나 나눠 먹기 좋은 메뉴와 함께 주문하기 좋습니다." },
      { question: "운영시간은 어떻게 확인하나요?", answer: "사이트에 표시된 최신 매장 정보 기준으로 확인하거나, 방문 전 전화 또는 Zalo 084 337 7788로 문의하는 것이 가장 정확합니다." }
    ],
    cta:
      "밖에 나가기 싫은 비 오는 날, 따뜻하고 얼큰한 짬뽕을 집에서 즐겨보세요. 도야짬뽕은 매장 반경 5km 이내 무료 배달이 가능합니다. 전화 또는 Zalo: 084 337 7788"
  },
  {
    locale: "vi",
    slug: "mon-ngon-ngay-mua-mi-cay-han-quoc-quan-1",
    title: "5 lý do mì cay Hàn Quốc hợp với ngày mưa ở TP.HCM",
    description:
      "Tìm món ngon ngày mưa, mì cay Hàn Quốc hoặc giao đồ ăn Quận 1? DOYA JJAMBBONG gợi ý vì sao một tô jjambbong nóng cay hợp với ngày mưa ở TP.HCM.",
    eyebrow: "Món ngon ngày mưa",
    date: rainyDayJjambbongDate,
    readTime: "5 phút",
    image: "/images/blog/rainy-day-jjambbong-bowl-hands.jpg",
    imageAlt: "Tô mì cay Hàn Quốc nóng tại DOYA JJAMBBONG cho ngày mưa ở Quận 1",
    gallery: [
      { src: "/images/blog/rainy-day-jjambbong-table.jpg", alt: "Mì cay Hàn Quốc jjambbong trên bàn cho món ngon ngày mưa" },
      { src: "/images/blog/rainy-day-spicy-noodle-bowl.jpg", alt: "Tô mì cay nóng với rau và nước dùng đỏ" },
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "Nhân viên DOYA JJAMBBONG phục vụ tô mì nóng" }
    ],
    alternateGroup: "rainy-day-jjambbong",
    keywords: ["món ngon ngày mưa", "mì cay Hàn Quốc", "quán ăn Hàn Quốc Quận 1", "giao đồ ăn Quận 1", "món nóng ngày mưa", "jjambbong Ho Chi Minh", "Korean food in Ho Chi Minh City"],
    intro:
      "Ngày mưa ở TP.HCM thường khiến việc ra ngoài trở nên bất tiện. Khi đó, một tô mì cay Hàn Quốc nóng, có nước dùng đậm vị, rau, mì, thịt và hải sản là lựa chọn dễ hiểu cho bữa trưa, bữa tối hoặc một bữa ăn giao tận nơi.",
    sections: [
      { heading: "1. Nước dùng nóng tạo cảm giác dễ chịu", body: "Khi trời mưa, nhiều người muốn một món nóng hơn là đồ ăn nhẹ. Jjambbong có nước dùng nóng và mì, phù hợp khi bạn muốn một bữa ăn đầy đủ nhưng không cần gọi quá nhiều món." },
      { heading: "2. Vị cay hợp với không khí ngày mưa", body: "Món cay thường hợp với cảm giác ẩm ướt trong ngày mưa. Vị cay của mì Hàn-Trung giúp bữa ăn rõ vị hơn, nhưng vẫn nên chọn mức cay phù hợp với khẩu vị của bạn." },
      { heading: "3. Một tô có mì, rau, thịt và hải sản", body: "Một tô jjambbong không chỉ có mì. Bạn có thể thưởng thức nước dùng, rau, thịt, hải sản và sợi mì trong cùng một món, tiện cho những ngày không muốn suy nghĩ quá nhiều về thực đơn." },
      { heading: "4. Phù hợp để đặt giao khi ngại ra ngoài", body: "Ngày mưa ở Quận 1 có thể khiến việc đi lại chậm hơn. DOYA JJAMBBONG có thể giao miễn phí trong bán kính 5km quanh cửa hàng; hãy gọi hoặc nhắn Zalo 084 337 7788 để hỏi tình trạng giao món trong ngày." },
      { heading: "5. Dễ ăn cùng bạn bè và gia đình", body: "Nếu ăn nhóm, bạn có thể gọi jjambbong cùng mì tương đen, tangsuyuk hoặc mandu chiên. Cách gọi này hợp với khách muốn vừa có món cay nóng vừa có món dễ chia sẻ." },
      { heading: "Mì cay Hàn Quốc cho ngày mưa ở Quận 1", body: "Nếu bạn tìm món ngon ngày mưa, quán ăn Hàn Quốc Quận 1, mì cay Hàn Quốc hoặc giao đồ ăn Quận 1, vị trí của DOYA ở 77i Bùi Thị Xuân rất thuận tiện gần Bến Thành, Bùi Viện và khu khách sạn trung tâm." },
      { heading: "Đặt DOYA JJAMBBONG khi trời mưa", body: "DOYA JJAMBBONG phục vụ jjambbong, mì tương đen, tangsuyuk và các món Hàn-Trung dễ gọi. Khi trời mưa, bạn có thể xem menu, chỉ đường hoặc nhắn Zalo để hỏi giao món trong bán kính 5km." }
    ],
    faq: [
      { question: "DOYA JJAMBBONG có giao hàng ngày mưa không?", answer: "Có thể giao miễn phí trong bán kính 5km quanh cửa hàng. Vui lòng gọi hoặc nhắn Zalo 084 337 7788 để xác nhận tình trạng giao món." },
      { question: "Địa chỉ DOYA JJAMBBONG ở đâu?", answer: "DOYA JJAMBBONG ở 77i Bùi Thị Xuân, District 1, Ho Chi Minh City, gần Bến Thành và Bùi Viện." },
      { question: "Món nào hợp để gọi cùng jjambbong?", answer: "Mì tương đen, tangsuyuk và mandu chiên là các món dễ gọi cùng khi ăn nhóm." },
      { question: "Có nên hỏi trước giờ mở cửa không?", answer: "Bạn nên xem thông tin mới nhất trên website hoặc liên hệ trực tiếp qua số điện thoại/Zalo 084 337 7788 trước khi đến." }
    ],
    cta:
      "Ngày mưa không muốn ra ngoài? Hãy gọi hoặc nhắn Zalo 084 337 7788 để hỏi giao mì cay Hàn Quốc từ DOYA JJAMBBONG trong bán kính 5km quanh cửa hàng."
  },
  {
    locale: "en",
    slug: "rainy-day-food-ho-chi-minh-jjambbong",
    title: "Rainy Day Food in Ho Chi Minh: 5 Reasons Jjambbong Works So Well",
    description:
      "Looking for rainy day food in Ho Chi Minh, warm soup, spicy noodles, or District 1 delivery? Here are five simple reasons jjambbong is a natural rainy-day choice.",
    eyebrow: "Rainy Day Food",
    date: rainyDayJjambbongDate,
    readTime: "5 min",
    image: "/images/blog/rainy-day-jjambbong-bowl-hands.jpg",
    imageAlt: "Warm jjambbong bowl served at DOYA JJAMBBONG for rainy day food in Ho Chi Minh",
    gallery: [
      { src: "/images/blog/rainy-day-jjambbong-table.jpg", alt: "Spicy Korean jjambbong noodles on a table for a rainy day meal" },
      { src: "/images/blog/rainy-day-spicy-noodle-bowl.jpg", alt: "Hot spicy noodle soup with vegetables for rainy day food Ho Chi Minh" },
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "DOYA JJAMBBONG team serving a hot noodle bowl" }
    ],
    alternateGroup: "rainy-day-jjambbong",
    keywords: ["rainy day food Ho Chi Minh", "Korean food in Ho Chi Minh City", "District 1 Korean restaurant", "Ho Chi Minh delivery food", "spicy noodles District 1", "jjambbong Ho Chi Minh", "warm soup Ho Chi Minh"],
    intro:
      "When rain changes your plans in Ho Chi Minh City, food becomes part of the comfort. Jjambbong, a spicy Korean-Chinese noodle soup, fits that moment because it is warm, flavorful, filling, and easy to order for delivery when you would rather stay inside.",
    sections: [
      { heading: "1. Warm broth feels right on a rainy day", body: "Rainy days often make people look for a hot bowl rather than a cold drink or a light snack. Jjambbong brings broth and noodles together, so it feels like a complete meal without needing a complicated order." },
      { heading: "2. Spicy flavor matches the rainy mood", body: "Spicy food often feels more satisfying when the weather is gray and wet. Jjambbong has a bold broth and a deep Korean-Chinese flavor, but guests can still choose based on their own spice comfort." },
      { heading: "3. Noodles, meat, seafood, and vegetables in one bowl", body: "A bowl of jjambbong is more than noodles. It brings together vegetables, meat, seafood, broth, and chewy noodles, which makes it practical when you want one clear choice for lunch, dinner, or a late meal." },
      { heading: "4. Good for delivery when you do not want to go out", body: "Heavy rain can make District 1 traffic and walking less appealing. DOYA JJAMBBONG can offer free delivery within 5km of the restaurant, so call or message Zalo at 084 337 7788 to confirm delivery on rainy days." },
      { heading: "5. Easy to share with friends and family", body: "Jjambbong works well alone, but it also pairs naturally with jajangmyeon, tangsuyuk, and fried mandu. If rain changes a group plan, a Korean-Chinese meal is easy to share at home, in a hotel, or at the restaurant." },
      { heading: "Rainy day jjambbong in Ho Chi Minh", body: "If you are searching rainy day food Ho Chi Minh, Korean food in Ho Chi Minh City, District 1 Korean restaurant, or Ho Chi Minh delivery food, DOYA JJAMBBONG is located at 77i Bui Thi Xuan, District 1, close to Ben Thanh, Bui Vien, and central hotels." },
      { heading: "Visit or order from DOYA JJAMBBONG", body: "DOYA JJAMBBONG serves jjambbong, jajangmyeon, tangsuyuk, and Korean-Chinese comfort food. On rainy days, check the menu, get directions, or call/Zalo 084 337 7788 for delivery within 5km of the restaurant." }
    ],
    faq: [
      { question: "Does DOYA JJAMBBONG deliver on rainy days?", answer: "DOYA JJAMBBONG can offer free delivery within 5km of the restaurant. Please call or message Zalo at 084 337 7788 to confirm current delivery availability." },
      { question: "Where is DOYA JJAMBBONG located?", answer: "DOYA JJAMBBONG is at 77i Bui Thi Xuan, District 1, Ho Chi Minh City, near Ben Thanh, Bui Vien, and central hotels." },
      { question: "What can I order with jjambbong?", answer: "Jajangmyeon, tangsuyuk, and fried mandu are easy dishes to order with jjambbong for sharing." },
      { question: "How should I check opening hours?", answer: "Use the latest store information shown on the website or contact DOYA directly by phone/Zalo at 084 337 7788 before visiting." }
    ],
    cta:
      "Staying in because of the rain? Enjoy a warm, spicy bowl of jjambbong at home. DOYA JJAMBBONG offers free delivery within 5km of the restaurant. Call or Zalo: 084 337 7788"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-ame-no-hi-champong",
    title: "ホーチミンで雨の日にチャンポンが食べたくなる5つの理由",
    description:
      "ホーチミンで雨の日の食事、温かいスープ、韓国式チャンポン、1区のデリバリーを探す方へ。DOYA JJAMBBONG の雨の日向けガイドです。",
    eyebrow: "雨の日の食事",
    date: rainyDayJjambbongDate,
    readTime: "5分",
    image: "/images/blog/rainy-day-jjambbong-bowl-hands.jpg",
    imageAlt: "ホーチミンの雨の日に食べたい DOYA JJAMBBONG の温かいチャンポン",
    gallery: [
      { src: "/images/blog/rainy-day-jjambbong-table.jpg", alt: "雨の日の食事に合う韓国式チャンポン" },
      { src: "/images/blog/rainy-day-spicy-noodle-bowl.jpg", alt: "野菜と赤いスープの温かい辛い麺" },
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "DOYA JJAMBBONG のスタッフが温かい麺を提供する様子" }
    ],
    alternateGroup: "rainy-day-jjambbong",
    keywords: ["ホーチミン 雨の日 食事", "ホーチミン チャンポン", "ホーチミン 韓国料理", "ホーチミン1区 デリバリー", "ブイビエン 韓国料理", "ベンタイン市場 韓国料理", "Korean food in Ho Chi Minh City"],
    intro:
      "ホーチミンで雨が降ると、外に出るのが少し面倒になり、温かいスープや辛い麺が食べたくなることがあります。韓国式チャンポンは、スープ、麺、野菜、肉、海鮮を一杯で楽しめるので、雨の日の食事に選びやすいメニューです。",
    sections: [
      { heading: "1. 温かいスープが雨の日に合う", body: "雨の日は冷たいものより、温かいスープのある食事が欲しくなることがあります。チャンポンはスープと麺が一緒になっていて、ランチにも夕食にも使いやすい一杯です。" },
      { heading: "2. 辛い味と雨の日の雰囲気", body: "曇った空や雨音の日には、少しはっきりした味の料理が合います。韓国式チャンポンの辛いスープは、雨の日の気分に自然になじみます。" },
      { heading: "3. 麺、肉、海鮮、野菜を一杯で", body: "チャンポンは麺だけでなく、野菜、肉、海鮮、スープを一緒に楽しめる料理です。いろいろ注文するのが面倒な日にも、分かりやすい選択肢になります。" },
      { heading: "4. 外に出たくない日はデリバリー", body: "ホーチミンの雨の日は移動がしにくいこともあります。DOYA JJAMBBONG は店舗から5km以内の無料デリバリーに対応できます。雨の日は電話または Zalo 084 337 7788 で配達状況を確認してください。" },
      { heading: "5. 友人や家族とも食べやすい", body: "チャンポンは一人でも楽しめますが、ジャージャー麺、タンスユク、揚げ餃子と一緒に注文すると、友人や家族と分けやすい食事になります。" },
      { heading: "ホーチミンで雨の日に食べたいチャンポン", body: "ホーチミンで雨の日の食事、ホーチミン チャンポン、ホーチミン 韓国料理、1区デリバリーを探すなら、DOYA JJAMBBONG は 77i Bui Thi Xuan, District 1 にあり、ベンタイン市場やブイビエンから行きやすい場所です。" },
      { heading: "DOYA JJAMBBONG で食事または注文", body: "DOYA JJAMBBONG ではチャンポン、ジャージャー麺、タンスユクなどの韓国中華を楽しめます。雨の日はメニューや場所を確認し、電話または Zalo 084 337 7788 で5km以内の配達を相談してください。" }
    ],
    faq: [
      { question: "雨の日に DOYA JJAMBBONG のデリバリーはできますか？", answer: "店舗から5km以内は無料デリバリーに対応できます。現在の配達状況は電話または Zalo 084 337 7788 で確認してください。" },
      { question: "DOYA JJAMBBONG はどこにありますか？", answer: "住所は 77i Bui Thi Xuan, District 1, Ho Chi Minh City です。ベンタイン市場やブイビエンから行きやすい場所です。" },
      { question: "チャンポンと一緒に注文しやすい料理は？", answer: "ジャージャー麺、タンスユク、揚げ餃子などが一緒に注文しやすいメニューです。" },
      { question: "営業時間はどこで確認できますか？", answer: "サイト上の最新店舗情報を見るか、来店前に電話または Zalo 084 337 7788 で確認してください。" }
    ],
    cta:
      "雨で外に出たくない日は、温かく辛いチャンポンを部屋で楽しんでください。DOYA JJAMBBONG は店舗から5km以内の無料デリバリーに対応できます。電話または Zalo: 084 337 7788"
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-yu-tian-jjambbong",
    title: "胡志明市雨天吃韩式辣海鲜面的5个理由",
    description:
      "在胡志明市寻找雨天美食、热汤、韩式辣海鲜面或第1郡外卖？了解为什么 jjambbong 适合雨天，并查看 DOYA JJAMBBONG 的到店与配送信息。",
    eyebrow: "雨天美食",
    date: rainyDayJjambbongDate,
    readTime: "5 分钟",
    image: "/images/blog/rainy-day-jjambbong-bowl-hands.jpg",
    imageAlt: "胡志明市雨天适合享用的 DOYA JJAMBBONG 热辣海鲜面",
    gallery: [
      { src: "/images/blog/rainy-day-jjambbong-table.jpg", alt: "适合雨天的韩式辣海鲜面 jjambbong" },
      { src: "/images/blog/rainy-day-spicy-noodle-bowl.jpg", alt: "红色热汤和蔬菜的辣汤面" },
      { src: "/images/blog/doya-jjambbong-serving-bowl.jpg", alt: "DOYA JJAMBBONG 店员端出热汤面" }
    ],
    alternateGroup: "rainy-day-jjambbong",
    keywords: ["胡志明市雨天美食", "胡志明市韩餐", "胡志明市韩式辣海鲜面", "第1郡韩国餐厅", "胡志明市外卖", "Bui Vien 韩国餐厅", "Korean food in Ho Chi Minh City"],
    intro:
      "胡志明市下雨时，出门会变得麻烦，很多人会想吃热汤、辣味和比较有饱足感的食物。韩式 jjambbong 辣海鲜面把热汤、面、蔬菜、肉和海鲜放在一碗里，是雨天容易想到的韩式中餐。",
    sections: [
      { heading: "1. 热汤带来舒适的用餐感", body: "雨天常常让人想吃热的东西。Jjambbong 有热汤和面条，适合午餐、晚餐或夜晚想吃一碗热食的时候。" },
      { heading: "2. 辣味适合雨天氛围", body: "阴雨天气里，味道更明确的食物会更有吸引力。韩式辣海鲜面的汤底有辣味和香气，适合雨天慢慢享用。" },
      { heading: "3. 一碗里有面、肉、海鲜和蔬菜", body: "Jjambbong 不只是面条，也包含蔬菜、肉、海鲜和汤。当天不想复杂点菜时，一碗就能满足一顿饭的需求。" },
      { heading: "4. 不想出门时适合外卖", body: "胡志明市雨天交通和步行都可能不方便。DOYA JJAMBBONG 可在门店5km范围内免费配送，雨天请通过电话或 Zalo 084 337 7788 确认配送情况。" },
      { heading: "5. 适合和朋友、家人一起吃", body: "Jjambbong 可以单独吃，也适合搭配韩式炸酱面、糖醋肉和炸饺子。雨天计划改变时，在家、酒店或店内一起分享都很方便。" },
      { heading: "胡志明市雨天适合吃的 jjambbong", body: "如果你搜索胡志明市雨天美食、胡志明市韩餐、第1郡韩国餐厅或胡志明市外卖，DOYA JJAMBBONG 位于 77i Bui Thi Xuan, District 1，靠近滨城市场、Bui Vien 和市中心酒店区。" },
      { heading: "到 DOYA JJAMBBONG 用餐或点外卖", body: "DOYA JJAMBBONG 提供 jjambbong、韩式炸酱面、糖醋肉等韩式中餐。雨天可查看菜单和位置，或通过电话/Zalo 084 337 7788 咨询5km范围内配送。" }
    ],
    faq: [
      { question: "DOYA JJAMBBONG 雨天可以外卖吗？", answer: "门店5km范围内可免费配送。请通过电话或 Zalo 084 337 7788 确认当天配送情况。" },
      { question: "DOYA JJAMBBONG 地址在哪里？", answer: "地址是 77i Bui Thi Xuan, District 1, Ho Chi Minh City，靠近滨城市场和 Bui Vien。" },
      { question: "Jjambbong 适合和什么一起点？", answer: "韩式炸酱面、糖醋肉和炸饺子都适合一起点，尤其适合多人分享。" },
      { question: "营业时间如何确认？", answer: "请查看网站上的最新门店信息，或到店前通过电话/Zalo 084 337 7788 直接确认。" }
    ],
    cta:
      "雨天不想出门时，可以在家享用热辣的 jjambbong。DOYA JJAMBBONG 门店5km范围内可免费配送。电话或 Zalo: 084 337 7788"
  },
  {
    locale: "vi",
    slug: "mon-chay-vegan-quan-1-doya-jjambbong",
    title: "Món chay và vegan options Quận 1: nấm đông cô jjambbong, mì tương đen và đậu hũ Mapo",
    description:
      "Tìm món chay Quận 1 hoặc vegan options gần Bến Thành, Bùi Viện? DOYA JJAMBBONG có thể tư vấn nấm đông cô jjambbong, mì tương đen đổi sang nấm và đậu hũ Mapo không thịt.",
    eyebrow: "Món chay / Vegan options",
    date: veganMenuDate,
    readTime: "4 phút",
    image: "/images/menu/doya-shiitake-mushroom-jjambbong.png",
    imageAlt: "Nấm đông cô jjambbong cay tại DOYA JJAMBBONG Quận 1 cho khách tìm món chay",
    gallery: [
      {
        src: "/images/menu/doya-jajangmyeon.jpg",
        alt: "Mì tương đen có thể hỏi đổi sang nấm đông cô tại DOYA JJAMBBONG"
      },
      {
        src: "/images/menu/doya-mapo-tofu.jpg",
        alt: "Đậu hũ Mapo có thể hỏi làm không thịt tại DOYA JJAMBBONG"
      },
      {
        src: "/images/menu/doya-mapo-tofu-rice.jpg",
        alt: "Cơm đậu hũ Mapo tại DOYA JJAMBBONG Quận 1"
      }
    ],
    keywords: [
      "món chay Quận 1",
      "vegan options Ho Chi Minh",
      "vegan Korean restaurant District 1",
      "mì chay Hàn Quốc",
      "mì tương đen chay",
      "đậu hũ Mapo không thịt"
    ],
    intro:
      "Khách ăn chay hoặc cần vegan options ở Quận 1 thường muốn biết món nào có thể điều chỉnh trước khi đến quán. Tại DOYA JJAMBBONG, bạn có thể hỏi nhân viên về nấm đông cô jjambbong, mì tương đen đổi sang nấm đông cô và đậu hũ Mapo làm không thịt.",
    sections: [
      {
        heading: "1. Nấm đông cô jjambbong",
        body:
          "Nếu bạn muốn món cay nóng nhưng không dùng hải sản hoặc thịt, hãy hỏi về jjambbong nấm đông cô. Nấm đông cô tạo vị đậm và hợp với nước dùng cay kiểu Hàn-Trung."
      },
      {
        heading: "2. Mì tương đen đổi sang nấm đông cô",
        body:
          "Mì tương đen là món dễ hiểu với khách tìm jajangmyeon hoặc Korean black bean noodles. Khi cần lựa chọn chay, hãy nói rõ muốn đổi phần thịt sang nấm đông cô và hỏi lại thành phần sốt trước khi đặt."
      },
      {
        heading: "3. Đậu hũ Mapo không thịt",
        body:
          "Đậu hũ Mapo và cơm đậu hũ Mapo có thể hỏi làm không thịt. Đây là lựa chọn hợp với khách muốn món cay, có đậu hũ, dùng cùng cơm hoặc ăn chung với nhóm."
      },
      {
        heading: "Hãy xác nhận trước khi gọi món",
        body:
          "Vì tiêu chuẩn vegetarian và vegan có thể khác nhau, khách nên nói rõ no meat, no seafood, no egg, vegan hoặc món chay khi gọi món. Nhân viên sẽ kiểm tra khả năng điều chỉnh theo nguyên liệu và tình trạng bếp trong ngày."
      }
    ],
    cta:
      "Khi đến DOYA JJAMBBONG tại 77I Bùi Thị Xuân, Quận 1, hãy hỏi nhân viên về món chay hoặc nhắn Zalo trước để xác nhận vegan options."
  },
  {
    locale: "en",
    slug: "vegan-options-ho-chi-minh-district-1-doya-jjambbong",
    title: "Vegan Options in Ho Chi Minh District 1: Shiitake Jjambbong, Jajangmyeon, and Mapo Tofu",
    description:
      "Looking for vegan options in Ho Chi Minh District 1 near Ben Thanh or Bui Vien? DOYA JJAMBBONG can guide guests on shiitake mushroom jjambbong, jajangmyeon with mushroom, and Mapo tofu without meat.",
    eyebrow: "Vegan / Vegetarian Options",
    date: veganMenuDate,
    readTime: "4 min",
    image: "/images/menu/doya-shiitake-mushroom-jjambbong.png",
    imageAlt: "Shiitake mushroom jjambbong at DOYA JJAMBBONG District 1 for vegan options in Ho Chi Minh",
    gallery: [
      {
        src: "/images/menu/doya-jajangmyeon.jpg",
        alt: "Jajangmyeon black bean noodles that guests can ask to change to shiitake mushroom"
      },
      {
        src: "/images/menu/doya-mapo-tofu.jpg",
        alt: "Mapo tofu at DOYA JJAMBBONG that guests can ask to prepare without meat"
      },
      {
        src: "/images/menu/doya-mapo-tofu-rice.jpg",
        alt: "Mapo tofu rice at DOYA JJAMBBONG District 1"
      }
    ],
    keywords: [
      "vegan options Ho Chi Minh",
      "vegan food District 1",
      "vegan Korean restaurant Ho Chi Minh",
      "vegetarian Korean food District 1",
      "vegan jajangmyeon Ho Chi Minh",
      "vegan mapo tofu District 1"
    ],
    intro:
      "Finding vegan options in Ho Chi Minh District 1 can be tricky when you want Korean-Chinese food, spicy noodles, or a hot meal near Ben Thanh and Bui Vien. At DOYA JJAMBBONG, guests can ask the team about three practical vegan-friendly adjustments: shiitake mushroom jjambbong, jajangmyeon changed to shiitake mushroom, and Mapo tofu prepared without meat.",
    sections: [
      {
        heading: "1. Shiitake mushroom jjambbong",
        body:
          "For guests who want a spicy Korean-Chinese noodle bowl without seafood or meat, ask about shiitake mushroom jjambbong. Shiitake gives the bowl a deeper flavor while keeping the hot noodle experience close to classic jjambbong."
      },
      {
        heading: "2. Jajangmyeon changed to shiitake mushroom",
        body:
          "Jajangmyeon, also searched as Korean black bean noodles or mi tuong den, can be a useful option for guests who prefer a less spicy dish. Ask the team to change the meat to shiitake mushroom and confirm the sauce ingredients before ordering."
      },
      {
        heading: "3. Mapo tofu without meat",
        body:
          "Mapo tofu and Mapo tofu rice can be requested without meat. This works well for guests who want tofu, spice, and rice rather than a noodle dish."
      },
      {
        heading: "Confirm your vegan standard before ordering",
        body:
          "Vegan and vegetarian standards can be different for each guest. Please tell the team clearly if you need no meat, no seafood, no egg, or vegan preparation, and confirm what is available that day before ordering."
      }
    ],
    cta:
      "Visit DOYA JJAMBBONG at 77I Bui Thi Xuan, District 1, or message on Zalo before visiting to confirm vegan options."
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-vegan-menu-doya-jjambbong",
    title: "호치민 비건 메뉴: 표고버섯짬뽕, 표고버섯 짜장면, 고기 뺀 마파두부",
    description:
      "호치민 1군에서 비건 메뉴, 채식 가능 식당, 벤탄시장 근처 비건 한식 메뉴를 찾는 손님을 위한 도야짬뽕 안내. 표고버섯짬뽕, 표고버섯으로 변경한 짜장면, 고기 뺀 마파두부를 문의하세요.",
    eyebrow: "비건 / 채식 메뉴",
    date: veganMenuDate,
    readTime: "4분",
    image: "/images/menu/doya-shiitake-mushroom-jjambbong.png",
    imageAlt: "호치민 1군 비건 메뉴로 문의 가능한 도야짬뽕 표고버섯짬뽕",
    gallery: [
      {
        src: "/images/menu/doya-jajangmyeon.jpg",
        alt: "표고버섯으로 변경 문의가 가능한 도야짜장 짜장면"
      },
      {
        src: "/images/menu/doya-mapo-tofu.jpg",
        alt: "고기 빼고 주문 문의가 가능한 도야짬뽕 마파두부"
      },
      {
        src: "/images/menu/doya-mapo-tofu-rice.jpg",
        alt: "호치민 1군 도야짬뽕 마파두부밥"
      }
    ],
    keywords: [
      "호치민 비건 메뉴",
      "호치민 1군 비건",
      "호치민 채식 메뉴",
      "벤탄시장 비건 식당",
      "부이비엔 채식 가능 식당",
      "비건 짜장면 호치민"
    ],
    intro:
      "호치민 1군에서 비건 메뉴나 채식 가능한 식당을 찾는 손님이라면, 도야짬뽕에서 주문 전 재료 변경 가능 여부를 문의할 수 있습니다. 대표적으로 표고버섯짬뽕, 짜장면의 고기 부분을 표고버섯으로 변경, 마파두부의 고기 제외 요청이 가능합니다.",
    sections: [
      {
        heading: "1. 표고버섯짬뽕",
        body:
          "매운 국물과 면을 원하지만 해산물이나 고기를 피하고 싶은 손님은 표고버섯짬뽕을 문의해보세요. 표고버섯은 향과 감칠맛이 있어 한국식 짬뽕 스타일의 매운 국물과 잘 어울립니다."
      },
      {
        heading: "2. 짜장면은 표고버섯으로 변경 문의",
        body:
          "짜장면은 맵지 않은 메뉴라 비건이나 채식 손님이 먼저 보기 좋은 메뉴입니다. 주문할 때 고기 대신 표고버섯으로 변경 가능한지, 소스와 토핑에 동물성 재료가 들어가는지 직원에게 확인하면 좋습니다."
      },
      {
        heading: "3. 마파두부는 고기 빼고 가능",
        body:
          "마파두부와 마파두부밥은 고기 제외 요청을 할 수 있습니다. 두부와 매콤한 소스를 좋아하는 손님, 면보다 밥 메뉴를 원하는 손님에게 잘 맞는 선택지입니다."
      },
      {
        heading: "엄격한 비건 기준은 주문 전 확인",
        body:
          "비건 기준은 사람마다 다를 수 있습니다. 고기 제외, 해산물 제외, 계란 제외, 육수 확인, 소스 확인처럼 필요한 조건을 짧게 말하면 직원이 당일 재료와 조리 가능 여부를 더 빠르게 안내할 수 있습니다."
      }
    ],
    cta:
      "호치민 1군 도야짬뽕에서 비건 메뉴나 채식 변경이 필요하면 방문 전 Zalo, 카카오톡, 전화로 먼저 문의하세요."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-shi-su-shi-vegan-menu-doya",
    title: "胡志明市素食与纯素菜单：香菇辣海鲜面、香菇炸酱面和无肉麻婆豆腐",
    description:
      "在胡志明市第1郡寻找素食、纯素选项或韩国餐厅 vegan options？DOYA JJAMBBONG 可咨询香菇 jjambbong、香菇炸酱面和无肉麻婆豆腐。",
    eyebrow: "素食 / 纯素选项",
    date: veganMenuDate,
    readTime: "4 分钟",
    image: "/images/menu/doya-shiitake-mushroom-jjambbong.png",
    imageAlt: "胡志明市第1郡 DOYA JJAMBBONG 可咨询的香菇 jjambbong 素食选项",
    gallery: [
      {
        src: "/images/menu/doya-jajangmyeon.jpg",
        alt: "DOYA JJAMBBONG 可咨询改成香菇的韩式炸酱面"
      },
      {
        src: "/images/menu/doya-mapo-tofu.jpg",
        alt: "DOYA JJAMBBONG 可咨询不放肉的麻婆豆腐"
      },
      {
        src: "/images/menu/doya-mapo-tofu-rice.jpg",
        alt: "胡志明市第1郡 DOYA JJAMBBONG 麻婆豆腐饭"
      }
    ],
    keywords: [
      "胡志明市素食",
      "胡志明市纯素餐厅",
      "胡志明第1郡素食",
      "韩国餐厅素食 胡志明市",
      "纯素炸酱面",
      "无肉麻婆豆腐"
    ],
    intro:
      "在胡志明市第1郡寻找素食或纯素选项时，游客常常需要先确认食材。DOYA JJAMBBONG 位于 Bui Thi Xuan，客人可在点餐前咨询香菇 jjambbong、炸酱面改香菇，以及麻婆豆腐不放肉的做法。",
    sections: [
      {
        heading: "1. 香菇 jjambbong",
        body:
          "如果想吃热辣的韩式中餐面，但不想使用海鲜或肉类，可以向店员咨询香菇 jjambbong。香菇的香味和口感适合搭配辣汤面。"
      },
      {
        heading: "2. 炸酱面可咨询改成香菇",
        body:
          "韩式炸酱面也常被搜索为 jajangmyeon、Korean black bean noodles 或 mi tuong den。需要素食时，请向店员确认是否可以把肉类部分改成香菇，并确认酱料成分。"
      },
      {
        heading: "3. 麻婆豆腐可咨询不放肉",
        body:
          "麻婆豆腐和麻婆豆腐饭可以咨询不放肉的做法。适合想吃豆腐、辣味和米饭的客人。"
      },
      {
        heading: "纯素要求请点餐前确认",
        body:
          "每位客人的素食或纯素标准不同。请清楚说明不吃肉、不吃海鲜、不吃蛋、纯素或需要确认酱料，店员会根据当天食材和厨房情况回复。"
      }
    ],
    cta:
      "到胡志明市第1郡 77I Bui Thi Xuan 的 DOYA JJAMBBONG 用餐前，可通过 Zalo 或电话先确认素食和纯素选项。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-vegan-menu-doya-jjambbong-ja",
    title: "ホーチミンのビーガン対応メニュー：椎茸チャンポン、椎茸ジャージャー麺、肉なし麻婆豆腐",
    description:
      "ホーチミン1区でビーガン、ベジタリアン、韓国料理の vegan options を探す方へ。DOYA JJAMBBONG では椎茸チャンポン、椎茸に変更したジャージャー麺、肉なし麻婆豆腐を相談できます。",
    eyebrow: "ビーガン / ベジタリアン",
    date: veganMenuDate,
    readTime: "4分",
    image: "/images/menu/doya-shiitake-mushroom-jjambbong.png",
    imageAlt: "ホーチミン1区 DOYA JJAMBBONG のビーガン対応として相談できる椎茸チャンポン",
    gallery: [
      {
        src: "/images/menu/doya-jajangmyeon.jpg",
        alt: "椎茸に変更できるか相談できる DOYA JJAMBBONG のジャージャー麺"
      },
      {
        src: "/images/menu/doya-mapo-tofu.jpg",
        alt: "肉なしで相談できる DOYA JJAMBBONG の麻婆豆腐"
      },
      {
        src: "/images/menu/doya-mapo-tofu-rice.jpg",
        alt: "ホーチミン1区 DOYA JJAMBBONG の麻婆豆腐ご飯"
      }
    ],
    keywords: [
      "ホーチミン ビーガン",
      "ホーチミン1区 ビーガン",
      "ホーチミン ベジタリアン",
      "ベンタイン市場 ビーガン",
      "ブイビエン ベジタリアン",
      "ビーガン ジャージャー麺"
    ],
    intro:
      "ホーチミン1区でビーガンやベジタリアン対応の韓国中華を探す時は、注文前に食材を確認できる店が便利です。DOYA JJAMBBONG では、椎茸チャンポン、ジャージャー麺の具材を椎茸へ変更、麻婆豆腐を肉なしにする相談ができます。",
    sections: [
      {
        heading: "1. 椎茸チャンポン",
        body:
          "辛い麺を食べたいけれど肉や海鮮を避けたい方は、椎茸チャンポンについてスタッフに相談してください。椎茸の香りと旨味は、韓国式の辛いスープ麺と相性が良いです。"
      },
      {
        heading: "2. ジャージャー麺は椎茸に変更を相談",
        body:
          "ジャージャー麺は辛くない韓国中華メニューとして選びやすい一品です。肉の部分を椎茸に変更できるか、ソースやトッピングの内容を注文前に確認してください。"
      },
      {
        heading: "3. 麻婆豆腐は肉なしで相談可能",
        body:
          "麻婆豆腐と麻婆豆腐ご飯は、肉なしで作れるか相談できます。豆腐、辛味、ご飯を合わせたい方に向いたメニューです。"
      },
      {
        heading: "厳格なビーガン基準は事前確認を",
        body:
          "ビーガンやベジタリアンの基準は人によって異なります。肉なし、海鮮なし、卵なし、スープやソースの確認など、必要な条件をスタッフに伝えてから注文してください。"
      }
    ],
    cta:
      "ホーチミン1区の DOYA JJAMBBONG でビーガン対応メニューを希望する場合は、来店前に Zalo、KakaoTalk、電話で確認してください。"
  },
  {
    locale: "en",
    slug: "luggage-storage-ho-chi-minh-district-1-doya",
    title: "Luggage Storage in Ho Chi Minh District 1 near Ben Thanh and Bui Vien",
    description:
      "Looking for luggage storage in Ho Chi Minh District 1? DOYA JJAMBBONG near Ben Thanh and Bui Vien offers a practical stop for Korean food and temporary bag storage during your trip.",
    eyebrow: "District 1 Travel Guide",
    date: luggageStorageDate,
    modifiedDate: "2026-12-18",
    readTime: "4 min",
    image: "/images/store/doya-district-1-streetfront-day.png",
    imageAlt: "DOYA JJAMBBONG storefront on Bui Thi Xuan for luggage storage in Ho Chi Minh District 1",
    gallery: [
      {
        src: "/images/store/doya-district-1-interior-neon-wall.png",
        alt: "Interior neon wall at DOYA JJAMBBONG District 1 near Ben Thanh"
      },
      {
        src: "/images/store/doya-district-1-interior-tables-lanterns.png",
        alt: "Dining tables inside DOYA JJAMBBONG near Bui Vien and Pham Ngu Lao"
      },
      {
        src: "/images/store/doya-district-1-neon-night.png",
        alt: "DOYA JJAMBBONG neon storefront at night for late-night Korean food in District 1"
      }
    ],
    keywords: [
      "luggage storage Ho Chi Minh",
      "luggage storage District 1",
      "bag storage near Ben Thanh Market",
      "luggage storage near Bui Vien",
      "Korean restaurant luggage storage Ho Chi Minh",
      "where to store luggage in Saigon"
    ],
    intro:
      "If you are moving between hotel checkout, Ben Thanh Market, Bui Vien, and an evening flight, finding a place for luggage storage in Ho Chi Minh District 1 can make the day much easier. DOYA JJAMBBONG is a Korean-Chinese restaurant on Bui Thi Xuan where travelers can stop for a meal and ask the team about temporary bag storage while dining.",
    sections: [
      {
        heading: "A useful stop between Ben Thanh, Bui Vien, and Pham Ngu Lao",
        body:
          "DOYA JJAMBBONG is located at 77I Bui Thi Xuan in District 1, close to Ben Thanh Market, Bui Vien Walking Street, Pham Ngu Lao, and many central hotels. That location is convenient when you have a suitcase or backpack and want Korean food before checking in, after checkout, or before a late-night plan."
      },
      {
        heading: "Ask the team about temporary luggage storage",
        body:
          "Guests can ask the DOYA team about temporary luggage or bag storage at the restaurant. Availability can depend on space, timing, and store conditions, so it is best to message or call ahead if you are carrying large suitcases."
      },
      {
        heading: "Eat while your bags are nearby",
        body:
          "Instead of searching for a separate locker first, travelers can plan a meal with jjambbong, jajangmyeon, tangsuyuk, or Korean comfort food, then continue to Ben Thanh, Bui Vien, or the airport route after confirming bag storage with staff."
      },
      {
        heading: "Good for late arrivals and late departures",
        body:
          `DOYA is open ${site.openingHoursText.en}, so it can work for late meals, after-drinks food, and travelers with awkward check-in or flight times. For luggage storage, always confirm the current availability directly with the restaurant.`
      }
    ],
    cta:
      "Search DOYA JJAMBBONG on Google Maps or visit 77I Bui Thi Xuan, Ben Thanh Ward, District 1, and ask the team about luggage storage when you dine."
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-jim-bogwan-1gun-doya",
    title: "호치민 짐보관, 1군 벤탄시장·부이비엔 근처 도야짬뽕 이용 가이드",
    description:
      "호치민 1군 짐보관, 벤탄시장 짐보관, 부이비엔 캐리어 보관을 찾는 여행자를 위한 도야짬뽕 안내. 식사 전후 임시 짐보관은 매장 상황에 따라 직원에게 확인하세요.",
    eyebrow: "호치민 여행 가이드",
    date: luggageStorageDate,
    modifiedDate: "2026-12-18",
    readTime: "4분",
    image: "/images/store/doya-district-1-streetfront-day.png",
    imageAlt: "호치민 1군 짐보관 검색 시 찾기 쉬운 도야짬뽕 Bui Thi Xuan 매장 외관",
    gallery: [
      {
        src: "/images/store/doya-district-1-interior-neon-wall.png",
        alt: "호치민 1군 도야짬뽕 실내 네온 좌석 공간"
      },
      {
        src: "/images/store/doya-district-1-interior-tables-lanterns.png",
        alt: "부이비엔과 벤탄시장 근처 도야짬뽕 내부 테이블 공간"
      },
      {
        src: "/images/store/doya-district-1-neon-night.png",
        alt: "호치민 새벽 식사와 캐리어 보관 문의가 가능한 도야짬뽕 야간 외관"
      }
    ],
    keywords: [
      "호치민 짐보관",
      "호치민 1군 짐보관",
      "벤탄시장 짐보관",
      "부이비엔 짐보관",
      "호치민 캐리어 보관",
      "호치민 짐 맡기는 곳"
    ],
    intro:
      "호텔 체크아웃 후 벤탄시장, 부이비엔, 팜응우라오를 돌아다녀야 할 때 가장 불편한 것이 캐리어입니다. 도야짬뽕은 호치민 1군 Bui Thi Xuan에 있는 한국식 중화요리 매장으로, 식사 전후 임시 짐보관이 필요한 여행자는 매장 직원에게 가능 여부를 확인할 수 있습니다.",
    sections: [
      {
        heading: "벤탄시장, 부이비엔, 팜응우라오에서 이동하기 쉬운 위치",
        body:
          "도야짬뽕은 77I Bui Thi Xuan, Ben Thanh Ward, District 1에 있습니다. 벤탄시장, 부이비엔 워킹스트리트, 팜응우라오, 1군 호텔 구역에서 이동하기 좋아 호치민 짐보관이나 캐리어 보관 장소를 찾는 여행 동선과 잘 맞습니다."
      },
      {
        heading: "임시 짐보관은 매장 상황에 따라 확인",
        body:
          "식사하러 방문하는 손님은 캐리어, 백팩, 쇼핑백 등 임시 짐보관 가능 여부를 직원에게 문의할 수 있습니다. 단, 보관 가능 여부는 매장 공간, 시간대, 혼잡도에 따라 달라질 수 있어 큰 캐리어가 있다면 방문 전 전화나 Zalo로 먼저 확인하는 것을 추천합니다."
      },
      {
        heading: "짐을 들고 다니기 전 뜨거운 한 끼",
        body:
          "짐보관만 검색하다 보면 식사 동선이 애매해질 수 있습니다. 도야짬뽕에서는 짬뽕, 짜장면, 탕수육, 한국식 중식 메뉴를 먹고, 직원에게 짐 관련 안내를 받은 뒤 벤탄시장, 부이비엔, 공항 이동 동선으로 이어가기 좋습니다."
      },
      {
        heading: `${site.openingHoursText.ko} 영업`,
        body:
          `도야짬뽕은 ${site.openingHoursText.ko} 운영합니다. 늦은 체크인, 늦은 비행기, 부이비엔 방문 전후 식사에도 맞기 때문에 호치민 1군에서 짐보관과 식사를 함께 고려하는 여행자에게 실용적인 선택지가 될 수 있습니다.`
      }
    ],
    cta:
      "호치민 1군에서 짐보관이 필요하면 Google Maps에서 DOYA JJAMBBONG을 검색하고, 77I Bui Thi Xuan 방문 전 직원에게 보관 가능 여부를 확인하세요."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-shi-xingli-jicun-doya",
    title: "胡志明市行李寄存：第1郡滨城市场和 Bui Vien 附近 DOYA 指南",
    description:
      "在胡志明市第1郡寻找行李寄存、滨城市场行李寄存或 Bui Vien 附近寄存行李？DOYA JJAMBBONG 位于市中心，适合用餐时咨询临时行李寄存。",
    eyebrow: "胡志明市旅行指南",
    date: luggageStorageDate,
    modifiedDate: "2026-12-18",
    readTime: "4 分钟",
    image: "/images/store/doya-district-1-streetfront-day.png",
    imageAlt: "胡志明市第1郡 DOYA JJAMBBONG 门店外观，靠近滨城市场可咨询行李寄存",
    gallery: [
      {
        src: "/images/store/doya-district-1-interior-neon-wall.png",
        alt: "DOYA JJAMBBONG 第1郡餐厅内部霓虹座位区"
      },
      {
        src: "/images/store/doya-district-1-interior-tables-lanterns.png",
        alt: "Bui Vien 和滨城市场附近 DOYA JJAMBBONG 餐厅内部桌位"
      },
      {
        src: "/images/store/doya-district-1-neon-night.png",
        alt: "胡志明市第1郡 DOYA JJAMBBONG 夜晚门店外观"
      }
    ],
    keywords: [
      "胡志明市行李寄存",
      "胡志明第1郡行李寄存",
      "滨城市场行李寄存",
      "Bui Vien 行李寄存",
      "胡志明市寄存行李",
      "胡志明市韩国餐厅 行李寄存"
    ],
    intro:
      "在胡志明市旅行时，如果酒店退房后还想去滨城市场、Bui Vien 步行街或第1郡中心区，行李寄存会变得很重要。DOYA JJAMBBONG 位于 Bui Thi Xuan 街，客人可在用餐时向店员咨询临时行李寄存的可能性。",
    sections: [
      {
        heading: "靠近滨城市场、Bui Vien 和 Pham Ngu Lao",
        body:
          "DOYA JJAMBBONG 地址是 77I Bui Thi Xuan, Ben Thanh Ward, District 1。这里靠近滨城市场、Bui Vien 步行街、Pham Ngu Lao 和市中心酒店区，适合拖着行李在第1郡移动的游客安排用餐和短暂停留。"
      },
      {
        heading: "临时行李寄存请先向店员确认",
        body:
          "到店用餐的客人可以询问是否可临时寄存行李、背包或购物袋。是否可以寄存会根据店内空间、用餐时段和现场情况而变化，如果是大型行李箱，建议先通过电话或 Zalo 联系确认。"
      },
      {
        heading: "用餐和行李安排放在同一站",
        body:
          "游客不一定要先找独立寄存柜再吃饭。可以在 DOYA 品尝 jjambbong 辣海鲜面、韩式炸酱面、糖醋肉等韩式中餐，再根据店员说明安排下一段去滨城市场、Bui Vien 或机场的路线。"
      },
      {
        heading: `${site.openingHoursText.zh}`,
        body:
          `DOYA ${site.openingHoursText.zh} 营业，适合午餐、晚餐、夜宵和晚班飞机前后的用餐安排。关于行李寄存，请以当天店内实际可用空间和员工回复为准。`
      }
    ],
    cta:
      "在 Google Maps 搜索 DOYA JJAMBBONG，前往胡志明市第1郡 77I Bui Thi Xuan，并在用餐时向店员咨询行李寄存。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-nimotsu-azukari-doya",
    title: "ホーチミン 荷物預かり：1区ベンタイン市場・ブイビエン近くの DOYA",
    description:
      "ホーチミン1区で荷物預かり、ベンタイン市場近くのスーツケース預かり、ブイビエン近くの荷物置き場を探す方へ。DOYA JJAMBBONG で食事時に一時預かりを相談できます。",
    eyebrow: "ホーチミン旅行ガイド",
    date: luggageStorageDate,
    modifiedDate: "2026-12-18",
    readTime: "4分",
    image: "/images/store/doya-district-1-streetfront-day.png",
    imageAlt: "ホーチミン1区で荷物預かりを相談できる DOYA JJAMBBONG 店舗外観",
    gallery: [
      {
        src: "/images/store/doya-district-1-interior-neon-wall.png",
        alt: "ホーチミン1区 DOYA JJAMBBONG の店内ネオン席"
      },
      {
        src: "/images/store/doya-district-1-interior-tables-lanterns.png",
        alt: "ベンタイン市場とブイビエン近くの DOYA JJAMBBONG 店内テーブル"
      },
      {
        src: "/images/store/doya-district-1-neon-night.png",
        alt: "ホーチミン1区 DOYA JJAMBBONG の夜の外観"
      }
    ],
    keywords: [
      "ホーチミン 荷物預かり",
      "ホーチミン1区 荷物預かり",
      "ベンタイン市場 荷物預かり",
      "ブイビエン 荷物預かり",
      "ホーチミン スーツケース預かり",
      "サイゴン 荷物預かり"
    ],
    intro:
      "ホテルのチェックアウト後にベンタイン市場、ブイビエン、ファングーラオを歩くなら、スーツケースやバッグの置き場所が問題になります。DOYA JJAMBBONG はホーチミン1区 Bui Thi Xuan にある韓国中華レストランで、食事の際に一時的な荷物預かりについてスタッフに相談できます。",
    sections: [
      {
        heading: "ベンタイン市場、ブイビエン、ファングーラオに近い立地",
        body:
          "DOYA JJAMBBONG は 77I Bui Thi Xuan, Ben Thanh Ward, District 1 にあります。ベンタイン市場、ブイビエン通り、ファングーラオ、1区中心部のホテルから行きやすく、荷物を持った旅行者の食事スポットとして使いやすい場所です。"
      },
      {
        heading: "荷物の一時預かりはスタッフに確認",
        body:
          "食事で来店する方は、スーツケース、バックパック、買い物袋などの一時預かりが可能かスタッフに確認できます。店内スペース、時間帯、混雑状況によって対応が変わるため、大きな荷物がある場合は事前に電話や Zalo で確認すると安心です。"
      },
      {
        heading: "食事と荷物の相談を同じ場所で",
        body:
          "ロッカーだけを探すより、食事の予定と合わせると移動が楽になります。DOYA ではチャンポン、ジャージャー麺、タンスユクなどを食べてから、ベンタイン市場、ブイビエン、空港方面へ移動しやすいです。"
      },
      {
        heading: `${site.openingHoursText.ja}営業`,
        body:
          `DOYA は${site.openingHoursText.ja}営業しています。遅いチェックイン、夜便、ブイビエン前後の食事にも合わせやすいですが、荷物預かりは当日の店内状況とスタッフの案内を必ず確認してください。`
      }
    ],
    cta:
      "Google Maps で DOYA JJAMBBONG を検索し、ホーチミン1区 77I Bui Thi Xuan で食事の際に荷物預かりについて相談してください。"
  },
  {
    locale: "en",
    slug: "doya-coin-rewards-district-1",
    title: "DOYA COIN Rewards in District 1: Collect Coins, Play Games, and Redeem Gifts",
    description:
      "Discover the DOYA COIN in-store reward program at DOYA JJAMBBONG in District 1. Spend 250,000 VND to collect a coin, play games, and redeem food and drink gifts near Bui Vien.",
    eyebrow: "DOYA JJAMBBONG Rewards",
    date: doyaCoinDate,
    readTime: "3 min",
    image: "/images/events/doya-coin-rewards-en.png",
    imageAlt: "DOYA COIN rewards poster for DOYA JJAMBBONG District 1",
    keywords: [
      "DOYA COIN",
      "DOYA JJAMBBONG rewards",
      "Korean restaurant promotion District 1",
      "restaurant rewards Ho Chi Minh",
      "Korean food near Bui Vien",
      "District 1 dining promotion"
    ],
    intro:
      "DOYA COIN is the in-store reward program at DOYA JJAMBBONG in District 1, Ho Chi Minh City. Collect coins when you dine, use them in small games, or exchange them for drinks and Korean-Chinese comfort food gifts.",
    sections: [
      {
        heading: "Collect 1 DOYA COIN for every 250,000 VND spent",
        body:
          "For every 250,000 VND spent at DOYA JJAMBBONG, receive one DOYA COIN. Keep your coins to build toward a reward, or use them for a little extra fun during your next visit near Bui Vien and Ben Thanh."
      },
      {
        heading: "Use coins for games at the restaurant",
        body:
          "Use 1 coin to play rock-paper-scissors for a chance to win 2 coins. Use 3 coins to try the lucky wheel and win from the available prizes. Ask the team in store about the current game participation."
      },
      {
        heading: "Redeem coins for food and drink gifts",
        body:
          "2 coins can be exchanged for one Coke. With 5 coins, choose four fried dumplings or one Tiger beer. With 10 coins, choose five pieces of sweet and sour pork or one highball. With 15 coins, redeem one bottle of soju."
      },
      {
        heading: "Important in-store terms",
        body:
          "DOYA COIN is for in-store use and cannot be exchanged for cash. Lost coins cannot be replaced, and rewards may change without prior notice."
      }
    ],
    cta:
      "Ask the DOYA JJAMBBONG team about DOYA COIN when you visit 77I Bui Thi Xuan, Ben Thanh Ward, District 1."
  },
  {
    locale: "vi",
    slug: "doya-coin-doi-qua-quan-1",
    title: "DOYA COIN Quan 1: Tich coin, doi qua va choi tro may man",
    description:
      "Kham pha chuong trinh DOYA COIN tai DOYA JJAMBBONG Quan 1: hoa don tu 250.000d nhan 1 coin, doi qua an uong va tham gia tro choi may man gan Bui Vien.",
    eyebrow: "Uu dai DOYA JJAMBBONG",
    date: doyaCoinDate,
    readTime: "3 phut",
    image: "/images/events/doya-coin-rewards-vi.png",
    imageAlt: "Poster uu dai DOYA COIN tai DOYA JJAMBBONG Quan 1",
    keywords: [
      "DOYA COIN",
      "uu dai DOYA JJAMBBONG",
      "quan an Han Quoc Quan 1",
      "tich diem doi qua",
      "mi cay Han Quoc gan Bui Vien",
      "khuyen mai nha hang Quan 1"
    ],
    intro:
      "DOYA COIN la chuong trinh tich coin tai DOYA JJAMBBONG Quan 1. Khi dung bua tai quan, ban co the tich coin, doi qua an uong hoac thu van may voi cac tro choi tai cua hang.",
    sections: [
      {
        heading: "Hoa don tu 250.000d tang 1 DOYA COIN",
        body:
          "Hoa don tu 250.000d tai DOYA JJAMBBONG duoc tang 1 DOYA COIN. Ban co the tich coin de doi qua trong cac lan ghe quan gan Bui Vien va cho Ben Thanh."
      },
      {
        heading: "Dung coin de choi game tai quan",
        body:
          "Dung 1 coin de choi keo-bua-bao va co co hoi nhan 2 coin. Dung 3 coin de tham gia vong quay may man voi cac phan qua dang co tai cua hang."
      },
      {
        heading: "Qua doi thuong bang DOYA COIN",
        body:
          "2 coin doi 1 lon Coca-Cola. 5 coin doi 4 vien ha cao chien hoac 1 chai Tiger. 10 coin doi 5 mieng thit heo chien gion sot chua ngot hoac 1 ly highball. 15 coin doi 1 chai soju."
      },
      {
        heading: "Luu y khi su dung coin",
        body:
          "Coin chi su dung truc tiep tai cua hang, khong quy doi thanh tien mat va coin bi mat se khong duoc cap lai. Qua tang co the duoc thay doi tuy theo tinh hinh thuc te."
      }
    ],
    cta:
      "Ghe DOYA JJAMBBONG tai 77I Bui Thi Xuan, phuong Ben Thanh, Quan 1 va hoi nhan vien ve DOYA COIN trong lan dung bua tiep theo."
  },
  {
    locale: "ko",
    slug: "doya-coin-1gun-jeoklip-gyohwan-ibenteu",
    title: "도야짬뽕 1군 DOYA COIN 이벤트: 코인 적립, 선물 교환, 게임",
    description:
      "호치민 1군 도야짬뽕 DOYA COIN 이벤트를 소개합니다. 25만 동 주문 시 코인 1개 적립, 게임 참여, 콜라·군만두·탕수육·소주 선물 교환까지 확인하세요.",
    eyebrow: "도야짬뽕 1군점 이벤트",
    date: doyaCoinDate,
    readTime: "3분",
    image: "/images/events/doya-coin-rewards-ko.png",
    imageAlt: "도야짬뽕 1군점 DOYA COIN 적립과 선물 교환 이벤트 포스터",
    keywords: [
      "DOYA COIN",
      "도야짬뽕 이벤트",
      "호치민 1군 한식당 이벤트",
      "호치민 코인 적립",
      "부이비엔 근처 한식",
      "호치민 짬뽕 프로모션"
    ],
    intro:
      "DOYA COIN은 호치민 1군 도야짬뽕 매장에서 적립하고 사용하는 리워드 이벤트입니다. 식사 후 코인을 모아 선물로 교환하거나, 가위바위보와 행운의 룰렛 게임에 참여할 수 있습니다.",
    sections: [
      {
        heading: "25만 동 주문 시 DOYA COIN 1개 적립",
        body:
          "도야짬뽕에서 25만 동 이상 주문하면 DOYA COIN 1개를 받습니다. 부이비엔과 벤탄시장 근처에서 식사한 뒤 코인을 모아 다음 방문 때 선물 교환에 사용할 수 있습니다."
      },
      {
        heading: "코인으로 매장 게임 참여하기",
        body:
          "코인 1개로 가위바위보 게임에 도전하면 이겼을 때 2코인을 받을 수 있습니다. 코인 3개로는 행운의 룰렛에 참여해 매장에 준비된 다양한 선물에 도전할 수 있습니다."
      },
      {
        heading: "DOYA COIN 교환 선물",
        body:
          "2코인은 콜라 1캔, 5코인은 군만두 4개 또는 타이거 맥주 1병, 10코인은 탕수육 5조각 또는 하이볼 1잔, 15코인은 소주 1병으로 교환할 수 있습니다."
      },
      {
        heading: "이벤트 이용 전 확인할 점",
        body:
          "코인은 매장에서만 사용할 수 있으며 현금으로 교환할 수 없습니다. 분실한 코인은 재발급되지 않고, 교환 선물은 별도 안내 없이 변경될 수 있습니다."
      }
    ],
    cta:
      "호치민 1군 77I Bui Thi Xuan의 도야짬뽕에 방문해 DOYA COIN 이벤트를 직원에게 문의해 보세요."
  },
  {
    locale: "zh",
    slug: "doya-coin-di-1-jun-jiangli-huodong",
    title: "DOYA JJAMBBONG 第1郡 DOYA COIN 活动：集币换礼与幸运游戏",
    description:
      "了解胡志明市第1郡 DOYA JJAMBBONG 的 DOYA COIN 活动：消费满 250,000 越盾获 1 枚金币，可参与游戏并兑换可乐、炸饺子、糖醋里脊和烧酒等礼品。",
    eyebrow: "DOYA JJAMBBONG 奖励活动",
    date: doyaCoinDate,
    readTime: "3分钟",
    image: "/images/events/doya-coin-rewards-zh.png",
    imageAlt: "DOYA JJAMBBONG 第1郡 DOYA COIN 集币换礼活动海报",
    keywords: [
      "DOYA COIN",
      "DOYA JJAMBBONG 活动",
      "胡志明市第1郡韩国餐厅",
      "集币换礼",
      "Bui Vien 附近韩国餐厅",
      "胡志明市餐厅优惠"
    ],
    intro:
      "DOYA COIN 是 DOYA JJAMBBONG 第1郡门店的集币奖励活动。到店用餐后可以积累金币，兑换餐饮礼品，或参加猜拳和幸运转盘游戏。",
    sections: [
      {
        heading: "消费满 250,000 越盾即可获得 1 枚 DOYA COIN",
        body:
          "在 DOYA JJAMBBONG 单笔消费满 250,000 越盾，即可获得 1 枚 DOYA COIN。您可以在靠近 Bui Vien 和滨城市场的下一次用餐时继续积累并兑换礼品。"
      },
      {
        heading: "使用金币参加店内游戏",
        body:
          "使用 1 枚金币可参加猜拳游戏，获胜可得到 2 枚金币。使用 3 枚金币可参加幸运转盘，赢取门店当期准备的惊喜奖品。"
      },
      {
        heading: "DOYA COIN 可兑换的礼品",
        body:
          "2 枚金币可换 1 罐可乐。5 枚金币可换 4 个炸饺子或 1 瓶虎牌啤酒。10 枚金币可换 5 块糖醋里脊或 1 杯 Highball。15 枚金币可换 1 瓶真露烧酒。"
      },
      {
        heading: "使用规则",
        body:
          "金币仅限门店内使用，不能兑换现金；遗失的金币无法补发。活动礼品可能会根据实际情况调整，恕不另行通知。"
      }
    ],
    cta:
      "到胡志明市第1郡 Ben Thanh 坊 Bui Thi Xuan 街 77I 号的 DOYA JJAMBBONG 用餐时，向店员咨询 DOYA COIN 活动。"
  },
  {
    locale: "vi",
    slug: "mat-tien-doya-jjambbong-gan-bui-vien",
    title: "Quan an Han Quoc gan Bui Vien: tim DOYA JJAMBBONG tren Bui Thi Xuan",
    description:
      "Tim quan an Han Quoc gan Bui Vien? Xem mat tien DOYA JJAMBBONG tren Bui Thi Xuan, Quan 1, roi ghe thu mi cay jjambbong, mi tuong den va mon Han-Trung.",
    eyebrow: "Huong dan den cua hang Quan 1",
    date: storeGuideDate,
    readTime: "4 phut",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "Mat tien neon DOYA JJAMBBONG ve dem tai Quan 1, Ho Chi Minh City",
    gallery: [
      {
        src: "/images/store/doya-district-1-streetfront-day.png",
        alt: "Mat tien DOYA JJAMBBONG tren Bui Thi Xuan, Quan 1"
      },
      {
        src: "/images/store/doya-district-1-exterior-sunset.png",
        alt: "Cua hang DOYA JJAMBBONG Quan 1 luc chieu muon"
      }
    ],
    keywords: [
      "quan an Han Quoc gan Bui Vien",
      "DOYA JJAMBBONG",
      "mi cay Han Quoc Quan 1",
      "quan an Han Quoc Quan 1",
      "quan an gan Ben Thanh",
      "Bui Thi Xuan restaurant",
      "jjambbong Ho Chi Minh"
    ],
    intro:
      "Khi tim quan an Han Quoc gan Bui Vien, biet truoc mat tien that cua hang se giup ban de den hon. DOYA JJAMBBONG nam tren duong Bui Thi Xuan, Quan 1, gan Bui Vien Walking Street, cho Ben Thanh, Pham Ngu Lao va cac khach san trung tam.",
    sections: [
      {
        heading: "Dau moc de nhan ra DOYA o Quan 1",
        body:
          "Bang hieu DOYA JJAMBBONG mau do va logo mi Han Quoc huong ra duong Bui Thi Xuan. Khach di Grab, taxi hoac di bo tu khu trung tam deu co the de dang nhan ra cua hang tu ben ngoai."
      },
      {
        heading: "De tim tu Bui Vien va Ben Thanh",
        body:
          "Bui Vien noi tieng voi nightlife, con Ben Thanh la khu du lich dong khach. DOYA nam giua cac diem den nay, phu hop cho bua an nong truoc hoac sau khi di choi. Hay tim DOYA JJAMBBONG tren Google Maps va den 77I Bui Thi Xuan, phuong Ben Thanh, Quan 1."
      },
      {
        heading: "Nen goi mon gi khi den",
        body:
          "Thu seafood jjambbong neu muon mi nuoc cay kieu Han-Trung, hoac chon mi tuong den jajangmyeon neu muon mon mi khong cay. Tangsuyuk la mon chia se hop ly khi trong nhom co nguoi an cay va khong an cay."
      }
    ],
    cta: "Tim bang hieu DOYA JJAMBBONG mau do tren Bui Thi Xuan va thu jjambbong, jajangmyeon hoac tangsuyuk tai Quan 1."
  },
  {
    locale: "ko",
    slug: "bui-vien-geuncheo-doya-jjambbong-maejang",
    title: "부이비엔 근처 한국식당: Bui Thi Xuan의 도야짬뽕 찾는 법",
    description:
      "부이비엔 근처 한국식당을 찾고 있나요? 호치민 1군 Bui Thi Xuan의 도야짬뽕 실제 외관과 짬뽕, 짜장면, 탕수육 메뉴를 안내합니다.",
    eyebrow: "호치민 1군 매장 안내",
    date: storeGuideDate,
    readTime: "4분",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "호치민 1군 밤의 도야짬뽕 네온 간판과 매장 외관",
    gallery: [
      {
        src: "/images/store/doya-district-1-streetfront-day.png",
        alt: "호치민 1군 Bui Thi Xuan 거리의 도야짬뽕 매장 외관"
      },
      {
        src: "/images/store/doya-district-1-exterior-sunset.png",
        alt: "해질녘 호치민 1군 도야짬뽕 매장 전경"
      }
    ],
    keywords: [
      "부이비엔 근처 한국식당",
      "호치민 도야짬뽕",
      "호치민 1군 짬뽕",
      "호치민 한국식 중국집",
      "벤탄시장 근처 한식",
      "Bui Thi Xuan 맛집",
      "호치민 짜장면"
    ],
    intro:
      "부이비엔 근처 한국식당을 찾을 때는 실제 매장 외관을 알고 있으면 마지막 이동이 훨씬 편합니다. 도야짬뽕은 호치민 1군 Bui Thi Xuan에 있으며 부이비엔 워킹스트리트, 벤탄시장, 팜응우라오, 1군 중심 호텔가에서 이동하기 좋습니다.",
    sections: [
      {
        heading: "1군에서 도야짬뽕을 알아보는 법",
        body:
          "Bui Thi Xuan 거리 쪽으로 보이는 빨간 DOYA JJAMBBONG 간판과 한국식 면 로고가 매장 표지입니다. Grab, 택시, 도보로 1군 중심을 이동할 때도 외관을 보면 쉽게 찾을 수 있습니다."
      },
      {
        heading: "부이비엔과 벤탄시장 사이에서 찾기 쉬운 위치",
        body:
          "부이비엔은 야간 거리로, 벤탄시장은 대표 관광지로 잘 알려져 있습니다. 도야짬뽕은 두 지역에서 접근하기 좋은 곳에 있어 관광 후 또는 저녁 약속 전후에 뜨거운 식사를 하기 좋습니다. Google Maps에서 DOYA JJAMBBONG을 검색하고 77I Bui Thi Xuan, Ben Thanh Ward, District 1을 목적지로 설정하세요."
      },
      {
        heading: "도착해서 주문하기 좋은 메뉴",
        body:
          "매운 국물면을 원하면 해물짬뽕을, 맵지 않은 한국식 중화요리를 원하면 짜장면을 추천합니다. 탕수육은 매운 메뉴와 맵지 않은 메뉴를 함께 먹는 테이블에 잘 맞는 나눔 메뉴입니다."
      }
    ],
    cta: "Bui Thi Xuan의 빨간 도야짬뽕 간판을 찾고, 호치민 1군에서 짬뽕, 짜장면, 탕수육을 즐겨보세요."
  },
  {
    locale: "zh",
    slug: "bui-vien-fujin-doya-men-dian",
    title: "Bui Vien 附近韩国餐厅：如何找到 DOYA JJAMBBONG 第1郡门店",
    description:
      "想找 Bui Vien 附近的韩国餐厅？查看 DOYA JJAMBBONG 在第1郡 Bui Thi Xuan 的真实门店外观，再来品尝 jjambbong、韩式炸酱面和糖醋肉。",
    eyebrow: "第1郡门店指南",
    date: storeGuideDate,
    readTime: "4分钟",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "胡志明市第1郡夜晚的 DOYA JJAMBBONG 霓虹门店外观",
    gallery: [
      {
        src: "/images/store/doya-district-1-streetfront-day.png",
        alt: "胡志明市第1郡 Bui Thi Xuan 街上的 DOYA JJAMBBONG 门店外观"
      },
      {
        src: "/images/store/doya-district-1-exterior-sunset.png",
        alt: "傍晚的 DOYA JJAMBBONG 第1郡门店外观"
      }
    ],
    keywords: [
      "Bui Vien 附近韩国餐厅",
      "DOYA JJAMBBONG",
      "胡志明市第1郡韩国餐厅",
      "胡志明市韩式中餐",
      "滨城市场附近韩国餐厅",
      "Bui Thi Xuan 餐厅",
      "胡志明市 jjambbong"
    ],
    intro:
      "在 Bui Vien 附近寻找韩国餐厅时，提前知道真实门店外观会让最后一段路更轻松。DOYA JJAMBBONG 位于胡志明市第1郡 Bui Thi Xuan，靠近 Bui Vien 步行街、滨城市场、Pham Ngu Lao 和市中心酒店区。",
    sections: [
      {
        heading: "第1郡容易辨认的韩式中餐地标",
        body:
          "红色的 DOYA JJAMBBONG 招牌和韩式面条标志面向 Bui Thi Xuan 街。无论乘坐 Grab、出租车还是步行经过第1郡中心，都能从街上认出这家餐厅。"
      },
      {
        heading: "从 Bui Vien 和滨城市场都容易到达",
        body:
          "Bui Vien 以夜生活闻名，滨城市场则是热门旅游地。DOYA 位于这两个区域之间，适合逛完街后或夜晚出门前吃一顿热食。在 Google Maps 搜索 DOYA JJAMBBONG，并将 77I Bui Thi Xuan, Ben Thanh Ward, District 1 设为目的地。"
      },
      {
        heading: "到店后可以点什么",
        body:
          "想吃辣汤面可以选海鲜 jjambbong；想吃不辣的韩式面条可以选韩式炸酱面 jajangmyeon。糖醋肉适合多人分享，尤其适合同时有人想吃辣和不想吃辣的餐桌。"
      }
    ],
    cta: "在 Bui Thi Xuan 找到红色的 DOYA JJAMBBONG 招牌后，来第1郡品尝 jjambbong、炸酱面或糖醋肉。"
  },
  {
    locale: "ja",
    slug: "bui-vien-chikaku-doya-tenpo",
    title: "ブイビエン近くの韓国料理：DOYA JJAMBBONG 1区店舗の行き方",
    description:
      "ブイビエン近くの韓国料理を探す方へ。Bui Thi Xuan にある DOYA JJAMBBONG 1区店舗の外観と、チャンポン、ジャージャー麺、タンスユクを紹介します。",
    eyebrow: "ホーチミン1区 店舗ガイド",
    date: storeGuideDate,
    readTime: "4分",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "ホーチミン1区の夜に光る DOYA JJAMBBONG ネオン店舗外観",
    gallery: [
      {
        src: "/images/store/doya-district-1-streetfront-day.png",
        alt: "ホーチミン1区 Bui Thi Xuan 通りの DOYA JJAMBBONG 店舗外観"
      },
      {
        src: "/images/store/doya-district-1-exterior-sunset.png",
        alt: "夕方のホーチミン1区 DOYA JJAMBBONG 店舗外観"
      }
    ],
    keywords: [
      "ブイビエン 近く 韓国料理",
      "DOYA JJAMBBONG",
      "ホーチミン1区 韓国料理",
      "ホーチミン 韓国中華",
      "ベンタイン市場 近く 韓国料理",
      "Bui Thi Xuan レストラン",
      "ホーチミン チャンポン"
    ],
    intro:
      "ブイビエン近くの韓国料理を探す時、実際の店舗外観を知っていると最後の移動が分かりやすくなります。DOYA JJAMBBONG はホーチミン1区の Bui Thi Xuan にあり、ブイビエン通り、ベンタイン市場、ファングーラオ、中心部のホテルから行きやすい場所です。",
    sections: [
      {
        heading: "1区で見つけやすい韓国中華の目印",
        body:
          "赤い DOYA JJAMBBONG の看板と韓国麺のロゴが Bui Thi Xuan 通りに面しています。Grab、タクシー、徒歩で1区中心部を移動する時も、通りから店舗を見つけやすい外観です。"
      },
      {
        heading: "ブイビエンとベンタイン市場からアクセスしやすい場所",
        body:
          "ブイビエンはナイトライフのエリア、ベンタイン市場は代表的な観光地です。DOYA はその間から行きやすく、観光の後や夜の外出前後に温かい食事を楽しめます。Google Maps で DOYA JJAMBBONG を検索し、77I Bui Thi Xuan, Ben Thanh Ward, District 1 を目的地に設定してください。"
      },
      {
        heading: "到着後におすすめのメニュー",
        body:
          "辛い韓国中華のスープ麺なら海鮮チャンポン、辛くない麺ならジャージャー麺がおすすめです。タンスユクは辛い料理と辛くない料理を一緒に食べるグループに合うシェアメニューです。"
      }
    ],
    cta: "Bui Thi Xuan の赤い DOYA JJAMBBONG 看板を目印に、ホーチミン1区でチャンポン、ジャージャー麺、タンスユクを楽しんでください。"
  },
  {
    locale: "en",
    slug: "korean-restaurant-near-bui-vien-doya-storefront",
    title: "Korean Restaurant near Bui Vien: Find DOYA JJAMBBONG on Bui Thi Xuan",
    description:
      "Looking for a Korean restaurant near Bui Vien? See the DOYA JJAMBBONG storefront on Bui Thi Xuan in District 1, then plan your visit for jjambbong, jajangmyeon, and Korean-Chinese food.",
    eyebrow: "District 1 Store Guide",
    date: storeGuideDate,
    readTime: "4 min",
    image: "/images/store/doya-district-1-neon-night.png",
    imageAlt: "DOYA JJAMBBONG neon storefront at night in District 1 Ho Chi Minh City",
    gallery: [
      {
        src: "/images/store/doya-district-1-streetfront-day.png",
        alt: "DOYA JJAMBBONG storefront on Bui Thi Xuan in District 1 Ho Chi Minh City"
      },
      {
        src: "/images/store/doya-district-1-exterior-sunset.png",
        alt: "DOYA JJAMBBONG District 1 exterior in the late afternoon"
      }
    ],
    keywords: [
      "Korean restaurant near Bui Vien",
      "DOYA JJAMBBONG",
      "Doya Jjambbong Ho Chi Minh",
      "Korean restaurant District 1",
      "Korean food near Ben Thanh",
      "Bui Thi Xuan restaurant",
      "jjambbong Ho Chi Minh"
    ],
    intro:
      "When you are looking for a Korean restaurant near Bui Vien, knowing what the real storefront looks like makes the last few minutes of the trip much easier. DOYA JJAMBBONG is on Bui Thi Xuan in District 1, a short ride from Bui Vien Walking Street, Ben Thanh Market, Pham Ngu Lao, and central Ho Chi Minh hotels.",
    sections: [
      {
        heading: "A clear District 1 landmark for Korean-Chinese food",
        body:
          "The red DOYA JJAMBBONG sign and Korean noodle logo face Bui Thi Xuan, so guests can recognize the restaurant from the street. This matters when you are arriving by Grab, taxi, or on foot after exploring the central District 1 area."
      },
      {
        heading: "Easy to find after Bui Vien or Ben Thanh",
        body:
          "Bui Vien is known for nightlife and Ben Thanh is one of the city’s busiest visitor areas. DOYA sits between those central travel zones and gives guests a practical place for a hot meal before or after an evening out. Search DOYA JJAMBBONG on Google Maps and use 77I Bui Thi Xuan, Ben Thanh Ward, District 1 as the destination."
      },
      {
        heading: "What to order when you arrive",
        body:
          "Try the seafood jjambbong if you want spicy Korean-Chinese noodle soup, or choose jajangmyeon when you want Korean black bean noodles without the heat. Tangsuyuk is a good sharing dish for a table, especially when your group wants both spicy and non-spicy options."
      }
    ],
    cta: "Find the red DOYA JJAMBBONG storefront on Bui Thi Xuan, then order jjambbong, jajangmyeon, or tangsuyuk in District 1."
  },
  {
    locale: "en",
    slug: "what-is-champong-jjambbong-vs-jjamppong",
    title: "What Is Champong? Jjambbong vs Jjamppong Explained",
    description:
      "A simple guide to champong, jjambbong, and jjamppong, the Korean spicy seafood noodle soup tourists search for in District 1 Ho Chi Minh City.",
    eyebrow: "Champong Guide",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Korean champong jjambbong seafood noodles at DOYA JJAMBBONG in District 1 Ho Chi Minh",
    keywords: [
      "what is champong",
      "champong",
      "jjambbong",
      "jjamppong",
      "Korean spicy seafood noodles",
      "Korean Chinese food",
      "champong District 1",
      "jjambbong Ho Chi Minh"
    ],
    intro:
      "Champong is one of the English spellings travelers use for jjambbong, a Korean-Chinese spicy seafood noodle soup. If you are searching champong, jjamppong, or jjambbong near Bui Vien, Ben Thanh Market, or District 1, you are probably looking for the same hot red broth, chewy noodles, seafood, and wok aroma.",
    sections: [
      {
        heading: "Champong, jjambbong, and jjamppong mean the same dish",
        body:
          "The Korean name is usually romanized as jjambbong or jjamppong, while many diners type champong because it sounds close and is easier to remember. Restaurants in Vietnam also use mixed spellings, so searching all three terms can lead to Korean spicy seafood noodles."
      },
      {
        heading: "How champong tastes",
        body:
          "A good bowl should be spicy, savory, and seafood-rich without feeling flat. DOYA builds the soup around Korean-Chinese seasoning, vegetables, seafood, and noodles that hold up in the broth, making it a strong choice for lunch, dinner, or late-night recovery food."
      },
      {
        heading: "Where to eat champong in District 1",
        body:
          "DOYA JJAMBBONG is on Bui Thi Xuan in District 1, close to Bui Vien Walking Street, Ben Thanh Market, and Pham Ngu Lao. That location matters for searchers because many people want Korean noodles they can reach quickly by taxi, Grab, or a short walk from central hotels."
      }
    ],
    cta: "Try the seafood jjambbong champong at DOYA, then pair it with jajangmyeon or tangsuyuk if you want the classic Korean-Chinese table."
  },
  {
    locale: "en",
    slug: "best-korean-noodles-near-ben-thanh-market",
    title: "Best Korean Noodles near Ben Thanh Market: Champong and Jajangmyeon",
    description:
      "Looking for Korean noodles near Ben Thanh Market? Here is how to choose between spicy champong, black bean jajangmyeon, and Korean-Chinese comfort food in District 1.",
    eyebrow: "Ben Thanh Food Guide",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "Korean noodles and Korean-Chinese dishes near Ben Thanh Market at DOYA JJAMBBONG",
    keywords: [
      "Korean noodles near Ben Thanh Market",
      "Korean restaurant near Ben Thanh",
      "jjambbong near Ben Thanh",
      "jajangmyeon near Ben Thanh",
      "champong near Ben Thanh",
      "District 1 Korean food"
    ],
    intro:
      "Ben Thanh Market is one of the easiest landmarks for visitors in Ho Chi Minh City, but many people nearby want something warmer and more filling than street snacks. For Korean noodles, DOYA JJAMBBONG gives you two clear choices: spicy champong for heat and broth, or jajangmyeon for a sweeter black bean sauce.",
    sections: [
      {
        heading: "Choose champong when you want spicy soup",
        body:
          "Champong is the move when you want a hot red seafood broth, noodles, vegetables, and a dish that feels substantial after walking around District 1. It is also a strong late-night option if you want something spicy and restorative."
      },
      {
        heading: "Choose jajangmyeon when you want non-spicy noodles",
        body:
          "Jajangmyeon, also searched as Korean black bean noodles or mi tuong den, is better for diners who want deep sauce, chewy noodles, and a milder flavor. It is easy to share with tangsuyuk and works well for groups with mixed spice tolerance."
      },
      {
        heading: "Why District 1 location matters",
        body:
          "From Ben Thanh Market, Bui Vien, Pham Ngu Lao, and central hotels, a restaurant has to be simple to find and easy to explain to a driver. DOYA is listed as DOYA JJAMBBONG at 77I Bui Thi Xuan, District 1, so the route is straightforward on Google Maps."
      }
    ],
    cta: "If you are near Ben Thanh Market, search DOYA JJAMBBONG on Google Maps and order champong, jajangmyeon, or both."
  },
  {
    locale: "en",
    slug: "where-to-eat-jajangmyeon-district-1",
    title: "Where to Eat Jajangmyeon in District 1 Ho Chi Minh",
    description:
      "A District 1 guide for jajangmyeon, Korean black bean noodles, and mi tuong den near Bui Vien, Ben Thanh Market, and central Ho Chi Minh hotels.",
    eyebrow: "Jajangmyeon Guide",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Jajangmyeon Korean black bean noodles in District 1 Ho Chi Minh at DOYA JJAMBBONG",
    keywords: [
      "jajangmyeon District 1",
      "where to eat jajangmyeon in District 1",
      "Korean black bean noodles Ho Chi Minh",
      "mi tuong den Quan 1",
      "Korean Chinese noodles District 1",
      "non spicy Korean noodles"
    ],
    intro:
      "Jajangmyeon is one of the easiest Korean-Chinese dishes to love: thick noodles covered in a black bean sauce that is savory, slightly sweet, and not spicy. In Vietnam, many guests search for mi tuong den, Korean black bean noodles, or jajangmyeon when they want this dish in District 1.",
    sections: [
      {
        heading: "What to look for in jajangmyeon",
        body:
          "The sauce should be glossy and rich, with enough body to coat the noodles instead of sliding off. It should feel comforting rather than heavy, and it is best when served hot so the noodles and sauce stay together."
      },
      {
        heading: "Why it works for groups",
        body:
          "Jajangmyeon is a useful order when one person wants Korean food but another does not want spicy soup. At a Korean-Chinese table, it pairs naturally with seafood jjambbong, fried rice, and tangsuyuk."
      },
      {
        heading: "Where to eat it in District 1",
        body:
          "DOYA JJAMBBONG serves jajangmyeon in District 1 near Bui Vien and Ben Thanh, making it convenient for tourists, office workers, and locals searching for Korean black bean noodles without leaving central Ho Chi Minh City."
      }
    ],
    cta: "Order jajangmyeon at DOYA when you want Korean black bean noodles, or add champong for a spicy-soup contrast."
  },
  {
    locale: "vi",
    slug: "mi-tuong-den-la-gi-jajangmyeon-han-quoc",
    title: "Mì tương đen là gì? Jajangmyeon Hàn Quốc tại Quận 1",
    description:
      "Giải thích mì tương đen Hàn Quốc, jajangmyeon, Korean black bean noodles và nơi ăn mì tương đen ở Quận 1 gần Bùi Viện, Bến Thành.",
    eyebrow: "Hướng dẫn mì tương đen",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Mì tương đen Hàn Quốc jajangmyeon tại DOYA JJAMBBONG Quận 1",
    keywords: [
      "mì tương đen là gì",
      "mi tuong den la gi",
      "mì tương đen Hàn Quốc",
      "jajangmyeon Quận 1",
      "Korean black bean noodles",
      "mì tương đen gần Bùi Viện",
      "mì tương đen gần Bến Thành"
    ],
    intro:
      "Mì tương đen là cách nhiều khách Việt gọi jajangmyeon, món mì Hàn-Trung với sốt đậu đen đậm vị phủ lên sợi mì nóng. Món này không cay như jjambbong nên rất dễ gọi cho nhóm bạn, gia đình hoặc khách muốn ăn món Hàn Quốc nhẹ vị cay hơn.",
    sections: [
      {
        heading: "Mì tương đen có vị như thế nào?",
        body:
          "Sốt mì tương đen có vị mặn ngọt, thơm, sánh và bám vào sợi mì. Khi ăn đúng kiểu Hàn Quốc, món này thường được trộn đều trước khi ăn để sốt phủ đều lên từng sợi mì."
      },
      {
        heading: "Jajangmyeon khác jjambbong như thế nào?",
        body:
          "Jajangmyeon là mì sốt đen, ít cay và hợp với khách muốn món dễ ăn. Jjambbong là mì nước cay hải sản, hợp với người thích nước dùng nóng, cay và đậm vị. Gọi cả hai món giúp bàn ăn có đủ vị cay và không cay."
      },
      {
        heading: "Ăn mì tương đen ở đâu tại Quận 1?",
        body:
          "DOYA JJAMBBONG nằm tại 77I Bùi Thị Xuân, Quận 1, gần Bùi Viện, Phạm Ngũ Lão và Bến Thành. Khách có thể tìm trên Google Maps bằng DOYA JJAMBBONG hoặc các từ khóa jajangmyeon, mi tuong den, Korean black bean noodles."
      }
    ],
    cta: "Nếu bạn muốn thử mì tương đen Hàn Quốc ở Quận 1, hãy gọi jajangmyeon tại DOYA và ăn kèm tangsuyuk hoặc jjambbong cay."
  },
  {
    locale: "ko",
    slug: "bui-vien-hangover-jjambbong-district-1",
    title: "부이비엔 근처 해장 짬뽕: 호치민 1군에서 뜨거운 국물이 필요할 때",
    description:
      "부이비엔, 벤탄시장, 팜응우라오 근처에서 해장 짬뽕과 한식 중화요리를 찾는 한국인을 위한 호치민 1군 가이드.",
    eyebrow: "호치민 해장 가이드",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-classic-jjambbong.jpg",
    imageAlt: "호치민 1군 부이비엔 근처 해장 짬뽕 도야짬뽕",
    keywords: [
      "부이비엔 근처 해장",
      "호치민 해장 짬뽕",
      "호치민 1군 야식",
      "부이비엔 짬뽕",
      "Bui Vien hangover food",
      "jjambbong District 1",
      "호치민 한식 중화요리"
    ],
    intro:
      "호치민 1군에서 밤늦게까지 움직이다 보면 결국 뜨거운 국물 생각이 납니다. 부이비엔, 팜응우라오, 벤탄시장 근처에서 해장할 만한 한식 메뉴를 찾는다면 매운 짬뽕 국물이 가장 직관적인 선택입니다.",
    sections: [
      {
        heading: "해장 메뉴로 짬뽕이 강한 이유",
        body:
          "짬뽕은 뜨거운 국물, 매운맛, 해산물 향, 면의 포만감이 같이 오는 메뉴입니다. 술자리 다음 식사나 늦은 저녁에 가볍지 않지만 확실한 한 그릇을 원할 때 잘 맞습니다."
      },
      {
        heading: "부이비엔에서 가까운 1군 위치",
        body:
          "도야짬뽕은 77I Bui Thi Xuan에 있어 부이비엔 워킹스트리트, 팜응우라오, 벤탄시장 쪽에서 이동하기 쉽습니다. 택시나 Grab 기사에게도 Google Maps로 DOYA JJAMBBONG을 보여주면 찾기 편합니다."
      },
      {
        heading: "같이 시키면 좋은 메뉴",
        body:
          "매운 국물파라면 해물짬뽕, 덜 매운 메뉴가 필요한 일행이 있다면 짜장면, 나눠 먹을 튀김 메뉴가 필요하면 탕수육 조합이 좋습니다. 한식 중화요리답게 여러 메뉴를 놓고 나눠 먹기 쉽습니다."
      }
    ],
    cta: "오늘 부이비엔 근처에서 해장 짬뽕이 필요하면 Google Maps에서 DOYA JJAMBBONG을 검색해 77I Bui Thi Xuan으로 오세요."
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-district-1-champong-guide",
    title: "ホーチミン1区 チャンポン ガイド | 韓国式海鮮ラーメン",
    description:
      "ホーチミン1区でチャンポン、韓国式海鮮ラーメン、jjambbongを探す日本人向けガイド。ブイビエン、ベンタイン市場近くのDOYA JJAMBBONG。",
    eyebrow: "チャンポンガイド",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "ホーチミン1区の韓国式海鮮チャンポン DOYA JJAMBBONG",
    keywords: [
      "ホーチミン1区 チャンポン",
      "ホーチミン 韓国式海鮮ラーメン",
      "ホーチミン チャンポン",
      "ブイビエン 韓国料理",
      "ベンタイン市場 韓国料理",
      "jjambbong Ho Chi Minh",
      "champong District 1"
    ],
    intro:
      "ホーチミン1区でチャンポンを検索する日本人旅行者は、韓国の辛い海鮮麺 jjambbong を探していることが多いです。DOYA JJAMBBONGはブイビエン、ファングーラオ、ベンタイン市場からアクセスしやすい韓国式中華料理店です。",
    sections: [
      {
        heading: "チャンポンとjjambbongの違い",
        body:
          "日本語ではチャンポンと検索されますが、韓国料理ではjjambbongまたはjjamppongと表記される辛い海鮮麺を指すことが多いです。赤いスープ、海鮮、野菜、麺を一緒に楽しむ一杯です。"
      },
      {
        heading: "1区で食べやすい立地",
        body:
          "DOYA JJAMBBONGは77I Bui Thi Xuanにあり、ブイビエン通りやベンタイン市場周辺から移動しやすい場所です。Google Mapsで店名を検索すればGrabやタクシーでも行きやすいです。"
      },
      {
        heading: "辛いものが苦手な人と一緒でも安心",
        body:
          "辛いチャンポンだけでなく、韓国式ジャージャー麺のjajangmyeonや、シェアしやすいtangsuyukもあります。グループで辛い料理と辛くない料理を分けて注文できます。"
      }
    ],
    cta: "ホーチミン1区で韓国式チャンポンを食べたい時は、DOYA JJAMBBONGで海鮮jjambbongとjajangmyeonを試してください。"
  },
  {
    locale: "zh",
    slug: "jajangmyeon-mi-tuong-den-hu-zhi-ming-di-1-jun",
    title: "胡志明市第1郡韩式炸酱面指南 | Jajangmyeon 与 Mi Tuong Den",
    description:
      "给中文游客的胡志明市第1郡韩式炸酱面指南，介绍jajangmyeon、mi tuong den、韩国黑豆面，以及靠近Bui Vien和滨城市场的DOYA JJAMBBONG。",
    eyebrow: "韩式炸酱面指南",
    date: contentClusterDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "胡志明市第1郡韩式炸酱面 jajangmyeon DOYA JJAMBBONG",
    keywords: [
      "胡志明市第1郡韩式炸酱面",
      "胡志明市韩国黑豆面",
      "jajangmyeon 胡志明市",
      "mi tuong den 韩式",
      "Bui Vien 附近韩国餐厅",
      "滨城市场附近韩国餐厅",
      "韩国炸酱面 第1郡"
    ],
    intro:
      "韩式炸酱面在菜单上也常写作jajangmyeon，越南客人会搜索mi tuong den，英文游客会搜索Korean black bean noodles。其实这些关键词大多指同一道韩式中餐面：热面条配浓郁黑豆酱。",
    sections: [
      {
        heading: "韩式炸酱面是什么味道?",
        body:
          "韩式炸酱面的酱汁咸香、微甜、浓厚，适合不想吃辣的客人。吃之前把面和酱充分拌匀，黑豆酱会包裹在面条上，口感更完整。"
      },
      {
        heading: "和韩国辣海鲜面怎么搭配?",
        body:
          "如果一桌人有人想吃辣，可以点jjambbong或champong；如果有人想吃不辣的面，就点jajangmyeon。再加一份tangsuyuk，整桌就是经典韩式中餐组合。"
      },
      {
        heading: "第1郡哪里可以吃?",
        body:
          "DOYA JJAMBBONG位于77I Bui Thi Xuan，第1郡，靠近Bui Vien步行街、Pham Ngu Lao和滨城市场。游客可以直接在Google Maps搜索DOYA JJAMBBONG。"
      }
    ],
    cta: "想在胡志明市第1郡吃韩式炸酱面，可以到DOYA JJAMBBONG点jajangmyeon，也可以搭配一碗辣海鲜jjambbong。"
  },
  {
    locale: "ko",
    slug: "ho-chi-minh-jjambbong-district-1",
    title: "호치민 1군 짬뽕 맛집 찾을 때: 부이비엔, 벤탄 근처 도야짬뽕",
    description:
      "호치민 1군, 부이비엔, 벤탄 근처에서 한국식 짬뽕, 짜장면, 탕수육을 찾는 여행자와 교민을 위한 중식당 위치와 메뉴 안내.",
    eyebrow: "District 1 Korean Chinese Food",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "호치민 1군 도야짬뽕의 매운 해물 짬뽕",
    keywords: ["호치민 짬뽕", "호치민 1군 맛집 추천", "호치민 1군 중식당", "호치민 중국집", "부이비엔 근처 한국음식", "벤탄 근처 짬뽕", "Korean food District 1"],
    intro:
      `도야짬뽕은 ${site.address}에 있는 한국식 중식당입니다. 호치민 1군에서 매운 국물, 짜장면, 탕수육, 중국집 메뉴를 찾는 여행객에게 찾기 쉬운 위치입니다.`,
    sections: [
      {
        heading: "부이비엔과 벤탄 사이에서 찾기 쉬운 위치",
        body:
          "77I Bui Thi Xuan은 벤탄, 부이비엔, 3군 근처 동선에서 접근하기 좋습니다. 호텔에서 택시나 그랩으로 이동하기 쉽고, 식사 후 중심가로 이동하기에도 편합니다."
      },
      {
        heading: "짬뽕, 짜장, 탕수육 조합",
        body:
          "처음 방문한다면 도야짬뽕이나 해물백짬뽕에 짜장면 또는 탕수육을 함께 주문하는 조합이 좋습니다. 매운 메뉴와 맵지 않은 메뉴를 같이 고를 수 있어 일행이 함께 먹기 편합니다."
      },
      {
        heading: "관광객이 검색하는 키워드와 실제 메뉴가 맞는 곳",
        body:
          "Korean spicy seafood noodles, jjambbong, champong, Korean Chinese food 같은 검색어로 찾는 손님에게 실제 음식 사진과 메뉴가 바로 연결되도록 구성했습니다."
      }
    ],
    cta: "메뉴를 보고 카카오톡 오픈채팅, Zalo, 전화로 예약 또는 포장/배달 문의를 할 수 있습니다."
  },
  {
    locale: "ko",
    slug: "late-night-korean-food-saigon",
    title: "호치민 야식으로 한국 음식이 생각날 때: 1군 심야 짬뽕과 탕수육",
    description:
      "호치민 1군에서 늦은 저녁, 야식, 해장 메뉴를 찾을 때 좋은 한국식 짬뽕과 중식당 메뉴 추천.",
    eyebrow: "Late Night Korean Food",
    date: sharedDate,
    modifiedDate: "2026-12-18",
    readTime: "3 min",
    image: "/images/menu/doya-classic-jjambbong.jpg",
    imageAlt: "호치민 야식으로 좋은 도야짬뽕 기본 짬뽕",
    keywords: ["호치민 야식 맛집", "호치민 1군 야식", "호치민 해장 맛집", "late night Korean food", "Korean hangover soup", "심야 짬뽕"],
    intro:
      `여행 중 늦은 시간에 뜨거운 국물이나 매운 면이 생각날 때가 있습니다. 도야짬뽕은 ${site.openingHoursText.ko} 운영해 저녁 식사와 늦은 식사에 맞는 메뉴를 제공합니다.`,
    sections: [
      {
        heading: "야식 검색에 잘 맞는 메뉴",
        body:
          "짬뽕은 뜨거운 국물과 면, 채소, 해산물의 조합이라 늦은 시간에 든든하게 먹기 좋습니다. 탕수육, 군만두, 꽃빵튀김 같은 사이드 메뉴도 함께 고르기 좋습니다."
      },
      {
        heading: "술 마신 뒤 찾는 해장 키워드",
        body:
          "관광객은 late night Korean food, hangover spicy noodles, spicy seafood noodles 같은 검색어를 자주 사용합니다. 도야짬뽕은 이런 검색 의도와 실제 메뉴가 잘 맞습니다."
      },
      {
        heading: "매운맛이 부담되면",
        body:
          "매운 국물이 부담될 때는 해물백짬뽕, 짜장면, 볶음밥, 탕수육처럼 비교적 편하게 먹을 수 있는 메뉴를 고르면 좋습니다."
      }
    ],
    cta: "늦은 저녁 방문 전에는 전화 또는 Zalo로 영업 여부와 주문 가능 메뉴를 확인하면 더 편합니다."
  },
  {
    locale: "ko",
    slug: "bui-vien-ben-thanh-korean-food",
    title: "부이비엔, 벤탄 근처 한국음식: 여행자가 찾기 쉬운 도야짬뽕 1군점",
    description:
      "부이비엔 거리, 벤탄시장, 3군 근처에서 한국식 중식당과 매운 짬뽕을 찾는 관광객을 위한 위치 안내.",
    eyebrow: "Tourist SEO",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "부이비엔 벤탄 근처 한국식 짜장면",
    keywords: ["부이비엔 근처 맛집", "벤탄시장 근처 맛집", "벤탄 근처 한국음식", "호치민 1군 중식당", "호치민 중국집 추천", "Korean food near Bui Vien", "Korean restaurant near Ben Thanh", "District 1 Korean restaurant"],
    intro:
      "호치민 여행자는 숙소, 벤탄시장, 부이비엔 거리 주변에서 식사를 찾는 경우가 많습니다. 도야짬뽕 1군점은 이 동선에서 한국식 중식당이나 중국집을 찾는 손님에게 맞는 매장입니다.",
    sections: [
      {
        heading: "여행자 동선에 맞는 위치",
        body:
          "77I Bui Thi Xuan은 중심가와 가까워 택시, 그랩, 도보 이동 계획에 넣기 쉽습니다. Google Maps 버튼을 이용하면 바로 길찾기를 열 수 있습니다."
      },
      {
        heading: "혼밥과 단체 모두 가능한 메뉴",
        body:
          "혼자라면 짬뽕이나 짜장면 한 그릇이 좋고, 여러 명이면 탕수육, 깐풍기, 해물쟁반짜장, 해물짬뽕탕 같은 메뉴를 나눠 먹기 좋습니다."
      },
      {
        heading: "한국인과 외국인이 모두 이해하기 쉬운 구성",
        body:
          "사이트는 한국어, 베트남어, 영어로 구성되어 있어 관광객, 베트남 손님, 한국 손님이 메뉴와 위치를 빠르게 확인할 수 있습니다."
      }
    ],
    cta: "위치/연락처 페이지에서 Google Maps, Zalo, Facebook, 전화 버튼을 바로 사용할 수 있습니다."
  },
  {
    locale: "ko",
    slug: "what-is-jjambbong-champong",
    title: "짬뽕, Jjambbong, Champong 차이: 호치민에서 검색할 때 알아두면 좋은 말",
    description:
      "외국인이 champong, champon, jjamppong으로 검색하는 한국식 짬뽕의 뜻과 도야짬뽕 메뉴 안내.",
    eyebrow: "Jjambbong Guide",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-spicy-pork-jjambbong.jpg",
    imageAlt: "도야짬뽕의 매운 짬뽕 메뉴",
    keywords: ["jjambbong", "champong", "jjamppong", "Korean spicy seafood noodles", "mì cay Hàn Quốc"],
    intro:
      "짬뽕은 한국식 중식당에서 많이 찾는 매운 국물 면요리입니다. 영어권 손님은 jjambbong, jjamppong, champong, champon 같은 여러 철자로 검색합니다.",
    sections: [
      {
        heading: "Jjambbong과 Champong은 같은 메뉴를 찾는 검색어",
        body:
          "표기는 달라도 대부분 한국식 매운 해물 국물면을 찾는 검색입니다. 도야짬뽕 사이트는 여러 표기를 자연스럽게 반영해 관광객이 메뉴를 찾기 쉽게 했습니다."
      },
      {
        heading: "베트남어 검색은 Mì cay가 중요",
        body:
          "베트남 손님은 mì cay, mì cay Hàn Quốc, mì cay hải sản처럼 검색할 수 있습니다. 그래서 베트남어 페이지는 매운 면과 해물 국물 키워드를 중심으로 구성하는 것이 좋습니다."
      },
      {
        heading: "도야짬뽕에서 고를 수 있는 종류",
        body:
          "기본 도야짬뽕, 마라짬뽕, 소고기짬뽕, 순두부짬뽕, 해물백짬뽕처럼 취향에 맞춰 선택할 수 있습니다."
      }
    ],
    cta: "처음이면 기본 도야짬뽕을, 매운맛을 좋아하면 마라짬뽕을 추천합니다."
  },
  {
    locale: "ko",
    slug: "tourist-korean-food-saigon",
    title: "사이공 여행 중 한국음식이 먹고 싶을 때: 1군에서 메뉴 고르는 법",
    description:
      "호치민 여행자가 한국음식, 매운 음식, 해장 음식, 혼밥 메뉴를 찾을 때 도야짬뽕에서 고르기 좋은 메뉴 안내.",
    eyebrow: "Saigon Tourist Food",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-tangsuyuk.jpg",
    imageAlt: "호치민 여행 중 함께 먹기 좋은 도야짬뽕 탕수육",
    keywords: ["best Korean food in Saigon", "where to eat after drinking in Ho Chi Minh", "korean spicy noodles Vietnam", "호치민 한국음식", "호치민 혼밥"],
    intro:
      "여행 중 현지 음식도 좋지만, 한 번쯤 익숙한 한국식 메뉴가 생각날 때가 있습니다. 도야짬뽕은 매운 국물, 짜장면, 볶음밥, 튀김 메뉴를 한 곳에서 고를 수 있습니다.",
    sections: [
      {
        heading: "혼자 먹을 때",
        body:
          "혼밥이라면 도야짬뽕, 짜장면, 새우볶음밥, 마파두부밥처럼 한 접시로 끝나는 메뉴가 편합니다."
      },
      {
        heading: "여럿이 먹을 때",
        body:
          "2명 이상이면 짬뽕이나 짜장에 탕수육, 유린기, 칠리새우, 깐풍기 같은 메뉴를 추가하면 나눠 먹기 좋습니다."
      },
      {
        heading: "매운 음식이 생각날 때",
        body:
          "spicy seafood noodles, Korean spicy noodles, hangover soup 같은 검색어로 찾는 손님에게는 도야짬뽕과 마라짬뽕이 가장 잘 맞습니다."
      }
    ],
    cta: "메뉴 페이지에서 사진을 보고, 위치/연락처 페이지에서 길찾기 또는 예약/배달을 진행할 수 있습니다."
  },
  {
    locale: "ko",
    slug: "district-1-restaurant-recommendation",
    title: "호치민 1군 맛집 추천: 부이비엔, 벤탄 근처 짬뽕 중식당 도야짬뽕",
    description:
      "호치민 1군 맛집 추천, 부이비엔 근처 맛집, 벤탄시장 근처 맛집, 호치민 중식당과 중국집을 찾는 손님을 위한 도야짬뽕 메뉴 안내.",
    eyebrow: "호치민 1군 맛집 추천",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "호치민 1군 맛집 추천 도야짬뽕 메뉴",
    keywords: [
      "호치민 1군 맛집 추천",
      "호치민 맛집 추천",
      "호치민 1군 맛집",
      "호치민 중식당",
      "호치민 중국집",
      "호치민 짬뽕 맛집",
      "부이비엔 근처 맛집",
      "벤탄시장 근처 맛집",
      "호치민 한국음식 추천",
      "호치민 매운 음식 맛집"
    ],
    intro:
      "호치민 1군에서 맛집을 찾는 손님은 보통 위치, 메뉴 사진, 영업시간, 이동 동선이 바로 필요합니다. 도야짬뽕은 부이비엔, 벤탄, 3군 근처에서 짬뽕과 짜장면, 탕수육을 찾는 손님에게 맞는 한국식 중식당입니다.",
    sections: [
      {
        heading: "호치민 1군 맛집 추천 검색에 맞는 이유",
        body:
          "도야짬뽕은 77I Bui Thi Xuan에 있어 중심가에서 접근하기 쉽고, 메뉴가 짬뽕, 짜장면, 탕수육, 볶음밥, 튀김 메뉴처럼 한국인이 익숙한 중국집 메뉴로 구성되어 있습니다."
      },
      {
        heading: "부이비엔, 벤탄, 3군 근처 손님에게 좋은 동선",
        body:
          "관광객은 부이비엔 근처 맛집, 벤탄시장 근처 맛집, District 1 restaurant recommendation 같은 검색을 많이 합니다. 이 글은 그런 검색 의도와 실제 방문 동선을 연결합니다."
      },
      {
        heading: "처음 방문할 때 추천 조합",
        body:
          "매운 국물이 좋으면 도야짬뽕, 맵지 않은 메뉴가 필요하면 짜장면이나 탕수육을 추천합니다. 여러 명이면 짬뽕 하나, 짜장 하나, 탕수육이나 깐풍기 같은 튀김 메뉴를 함께 고르면 좋습니다."
      }
    ],
    cta: "호치민 1군 맛집을 찾는 중이라면 메뉴 사진을 먼저 보고 Google Maps로 77I Bui Thi Xuan 위치를 확인하세요."
  },
  {
    locale: "ko",
    slug: "jjambbong-delivery-district-1",
    title: "호치민 짬뽕 배달과 포장: 1군에서 Zalo, 카카오톡, 전화로 주문하기",
    description:
      "호치민 1군 짬뽕 배달, 한국음식 배달, 중식당 포장 주문, Zalo 주문, 카카오톡 예약 문의를 위한 도야짬뽕 주문 안내.",
    eyebrow: "호치민 짬뽕 배달",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong-platter.jpg",
    imageAlt: "호치민 1군 짬뽕 배달 포장 메뉴",
    keywords: [
      "호치민 짬뽕 배달",
      "호치민 1군 배달 맛집",
      "호치민 한국음식 배달",
      "호치민 중식 배달",
      "호치민 중국집 배달",
      "호치민 짜장면 배달",
      "호치민 탕수육 배달",
      "District 1 Korean food delivery",
      "jjambbong delivery Ho Chi Minh",
      "Zalo food order Ho Chi Minh"
    ],
    intro:
      "도야짬뽕은 방문 식사뿐 아니라 예약, 포장, 배달 문의도 받을 수 있도록 Zalo, 카카오톡 오픈채팅, 전화 주문 동선을 준비했습니다. 호치민 1군에서 짬뽕 배달이나 한국식 중식 포장을 찾는 손님에게 맞는 안내입니다.",
    sections: [
      {
        heading: "배달 검색어는 메뉴명과 지역을 같이 잡아야 함",
        body:
          "호치민 짬뽕 배달, 호치민 짜장면 배달, 호치민 탕수육 배달처럼 메뉴명과 지역이 같이 들어간 검색어가 전환율이 높습니다. 외국인은 Korean food delivery District 1, jjambbong delivery Ho Chi Minh처럼 검색할 수 있습니다."
      },
      {
        heading: "주문할 때 보내면 좋은 정보",
        body:
          "배달이나 포장 문의를 할 때는 메뉴명, 수량, 주소, 호텔명, 원하는 시간, 전화번호를 함께 보내면 확인이 빠릅니다. 예약은 인원수, 날짜, 시간을 같이 보내면 됩니다."
      },
      {
        heading: "배달/포장 추천 메뉴",
        body:
          "짬뽕류, 짜장면, 탕수육, 군만두, 꽃빵튀김, 볶음밥은 포장 문의에 잘 맞습니다. 국물 메뉴는 이동 거리와 시간에 따라 Zalo나 전화로 먼저 확인하는 것이 좋습니다."
      }
    ],
    cta: "예약/배달 페이지에서 KakaoTalk, Zalo, 전화주문 버튼 중 편한 방법을 선택하세요."
  },
  {
    locale: "vi",
    slug: "mi-cay-han-quoc-quan-1",
    title: "Mì cay Hàn Quốc Quận 1: DOYA JJAMBBONG gần Bùi Viện và Bến Thành",
    description:
      "Gợi ý mì cay Hàn Quốc, jjambbong, mì tương đen jajangmyeon và tangsuyuk tại Quận 1, gần Bùi Viện, Bến Thành và khu khách sạn trung tâm.",
    eyebrow: "Mì cay Hàn Quốc",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-classic-jjambbong.jpg",
    imageAlt: "Mì cay Hàn Quốc jjambbong tại DOYA JJAMBBONG Quận 1",
    keywords: ["mì cay Hàn Quốc Quận 1", "mì cay hải sản", "mì tương đen Quận 1", "mi tuong den Han Quoc", "jjambbong Sài Gòn", "quán ăn Hàn Quốc Quận 1", "mì cay gần Bùi Viện"],
    intro:
      `DOYA JJAMBBONG nằm tại ${site.address}. Đây là lựa chọn cho khách muốn ăn mì cay Hàn Quốc, jjambbong, mì tương đen jajangmyeon và món Hàn-Trung tại trung tâm Quận 1.`,
    sections: [
      {
        heading: "Gần Bùi Viện, Bến Thành và khách sạn trung tâm",
        body:
          "Vị trí 77I Bùi Thị Xuân thuận tiện cho khách du lịch, khách Hàn Quốc, người Việt làm việc hoặc ở gần Quận 1."
      },
      {
        heading: "Món nên thử khi tìm mì cay",
        body:
          "Nếu muốn vị cay rõ, hãy thử DOYA jjambbong hoặc mara jjambbong. Nếu muốn nhẹ hơn, có thể chọn mì trắng hải sản, mì tương đen Hàn Quốc jajangmyeon, cơm chiên tôm hoặc tangsuyuk."
      },
      {
        heading: "Dễ đặt bàn và hỏi giao hàng",
        body:
          "Khách có thể liên hệ bằng Zalo, KakaoTalk Open Chat hoặc gọi điện trực tiếp để hỏi đặt bàn, takeaway hoặc giao hàng."
      }
    ],
    cta: "Xem menu bằng hình ảnh trước khi đến để chọn món nhanh hơn."
  },
  {
    locale: "vi",
    slug: "quan-an-khuya-han-quoc-sai-gon",
    title: "Quán ăn khuya Hàn Quốc ở Sài Gòn: mì cay, jjambbong và món nóng Quận 1",
    description:
      `DOYA JJAMBBONG mở cửa ${site.openingHoursText.vi}, phù hợp cho khách tìm quán ăn khuya Hàn Quốc, mì cay hải sản và món Hàn-Trung tại Quận 1.`,
    eyebrow: "Ăn khuya Quận 1",
    date: sharedDate,
    modifiedDate: "2026-12-18",
    readTime: "3 min",
    image: "/images/menu/doya-seafood-jjambbong-soup.jpg",
    imageAlt: "Món nóng ăn khuya Hàn Quốc tại Quận 1",
    keywords: ["quán ăn khuya Hàn Quốc", "mì cay ăn khuya", "mì tương đen ăn khuya", "late night Korean food Saigon", "mì cay hải sản Hàn Quốc", "ăn khuya Quận 1"],
    intro:
      "Khi cần món nóng sau giờ làm, sau khi đi chơi hoặc khi ở khách sạn gần trung tâm, mì cay và món Hàn-Trung là lựa chọn dễ ăn.",
    sections: [
      {
        heading: "Mở cửa cho bữa tối muộn",
        body:
          `DOYA mở cửa ${site.openingHoursText.vi}, phù hợp cho bữa trưa, bữa tối và bữa ăn muộn tại trung tâm Sài Gòn.`
      },
      {
        heading: "Mì cay và món chia sẻ",
        body:
          "Jjambbong, mì tương đen, tangsuyuk, gà chiên sốt và các món tôm là nhóm món dễ gọi khi đi theo nhóm."
      },
      {
        heading: "Từ khóa khách du lịch thường tìm",
        body:
          "Khách quốc tế có thể tìm late night Korean food, Korean hangover soup, spicy seafood noodles hoặc Korean restaurant District 1."
      }
    ],
    cta: "Bấm Google Maps để xem đường đi hoặc Zalo để hỏi món trước khi đến."
  },
  {
    locale: "vi",
    slug: "jjambbong-la-gi",
    title: "Jjambbong là gì? Mì cay hải sản Hàn Quốc khác gì mì cay Việt Nam?",
    description:
      "Giải thích jjambbong, champong, mì cay hải sản Hàn Quốc và cách chọn món tại DOYA JJAMBBONG Quận 1.",
    eyebrow: "Hướng dẫn món ăn",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-white-seafood-jjambbong.jpg",
    imageAlt: "Mì hải sản Hàn Quốc jjambbong trắng tại DOYA",
    keywords: ["jjambbong là gì", "champong là gì", "mì cay Hàn Quốc", "mì hải sản cay", "mì tương đen Hàn Quốc", "mì cay hải sản Quận 1"],
    intro:
      "Jjambbong là món mì Hàn-Trung với nước dùng nóng, thường có hải sản, rau và vị cay. Nhiều khách cũng tìm món này bằng tên champong, champon hoặc jjamppong.",
    sections: [
      {
        heading: "Jjambbong, champong và jjamppong",
        body:
          "Các cách viết khác nhau thường chỉ cùng một món mì cay hải sản kiểu Hàn Quốc. Trên menu DOYA, khách có thể chọn nhiều biến thể jjambbong theo khẩu vị."
      },
      {
        heading: "Khác với mì cay Việt Nam",
        body:
          "Mì cay Việt Nam thường quen thuộc với cấp độ cay. Jjambbong nhấn mạnh nước dùng hải sản, rau, độ nóng và phong cách Hàn-Trung."
      },
      {
        heading: "Nếu không ăn cay",
        body:
          "Khách có thể chọn bạch jjambbong, mì tương đen jajangmyeon, cơm chiên tôm hoặc tangsuyuk để có món dễ ăn hơn."
      }
    ],
    cta: "Xem menu DOYA để chọn món cay hoặc không cay phù hợp với nhóm của bạn."
  },
  {
    locale: "vi",
    slug: "giao-hang-mi-cay-quan-1",
    title: "Giao hàng mì cay Hàn Quốc Quận 1: đặt DOYA JJAMBBONG qua Zalo",
    description:
      "Hướng dẫn đặt mì cay Hàn Quốc, jjambbong, mì tương đen jajangmyeon, tangsuyuk và món Hàn-Trung Quận 1 qua Zalo, KakaoTalk hoặc điện thoại.",
    eyebrow: "Giao hàng Quận 1",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-seafood-jjambbong-platter.jpg",
    imageAlt: "Giao hàng mì cay Hàn Quốc Quận 1 DOYA JJAMBBONG",
    keywords: [
      "giao hàng mì cay Quận 1",
      "mì cay Hàn Quốc giao hàng",
      "đặt mì cay Hàn Quốc",
      "mì cay hải sản giao hàng",
      "mì tương đen giao hàng",
      "mi tuong den giao hang",
      "nhà hàng Hàn Quốc giao hàng Quận 1",
      "Zalo đặt món Hàn Quốc",
      "jjambbong delivery Ho Chi Minh"
    ],
    intro:
      "Nếu bạn đang tìm giao hàng mì cay Hàn Quốc Quận 1, DOYA JJAMBBONG có thể nhận hỏi món qua Zalo, KakaoTalk Open Chat hoặc điện thoại.",
    sections: [
      {
        heading: "Từ khóa giao hàng quan trọng",
        body:
          "Khách thường tìm giao hàng mì cay Quận 1, mì cay Hàn Quốc giao hàng, mì cay hải sản giao hàng hoặc nhà hàng Hàn Quốc giao hàng Quận 1. Nội dung này giúp khách tìm đúng trang đặt món."
      },
      {
        heading: "Thông tin nên gửi khi đặt món",
        body:
          "Hãy gửi tên món, số lượng, địa chỉ, tên khách sạn hoặc landmark gần đó, số điện thoại và thời gian mong muốn để nhân viên xác nhận nhanh hơn."
      },
      {
        heading: "Món dễ hỏi giao hàng",
        body:
          "Jjambbong, mì tương đen jajangmyeon, tangsuyuk, mandu chiên, cơm chiên tôm và các món chiên là nhóm món khách thường hỏi khi đặt takeaway hoặc giao hàng."
      }
    ],
    cta: "Bấm Zalo hoặc gọi điện để hỏi món, thời gian và khu vực giao hàng trước khi đặt."
  },
  {
    locale: "vi",
    slug: "quan-an-ngon-quan-1-gan-bui-vien",
    title: "Quán ăn ngon Quận 1 gần Bùi Viện: mì cay Hàn Quốc và món Hàn-Trung",
    description:
      "Gợi ý quán ăn ngon Quận 1 gần Bùi Viện, Bến Thành và khách sạn trung tâm cho khách muốn ăn mì cay Hàn Quốc, jjambbong, mì tương đen jajangmyeon và tangsuyuk.",
    eyebrow: "Quán ăn ngon Quận 1",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "Quán ăn ngon Quận 1 gần Bùi Viện DOYA JJAMBBONG",
    keywords: [
      "quán ăn ngon Quận 1",
      "quán ăn ngon gần Bùi Viện",
      "quán ăn gần Bến Thành",
      "nhà hàng Hàn Quốc Quận 1",
      "mì tương đen Quận 1",
      "mi tuong den Quan 1",
      "mì cay ngon Quận 1",
      "quán Hàn Quốc gần Bùi Viện",
      "món Hàn-Trung Quận 1",
      "địa điểm ăn tối Quận 1"
    ],
    intro:
      "Khách ở Quận 1 thường tìm quán ăn ngon gần Bùi Viện, gần Bến Thành hoặc gần khách sạn trung tâm. DOYA JJAMBBONG là lựa chọn cho khách muốn ăn mì cay Hàn Quốc và món Hàn-Trung nóng tại 77I Bùi Thị Xuân.",
    sections: [
      {
        heading: "Vì sao hợp với tìm kiếm quán ăn ngon Quận 1",
        body:
          "DOYA có vị trí dễ đi, menu có hình ảnh rõ và các món quen thuộc như jjambbong, mì tương đen jajangmyeon, tangsuyuk, cơm chiên tôm, mandu chiên và các món tôm sốt."
      },
      {
        heading: "Gần Bùi Viện, Bến Thành và khu khách sạn",
        body:
          "Vị trí 77I Bùi Thị Xuân thuận tiện cho khách du lịch, khách Hàn Quốc, nhân viên văn phòng và nhóm bạn muốn ăn tối ở khu trung tâm."
      },
      {
        heading: "Món nên gọi lần đầu",
        body:
          "Nếu thích cay, hãy chọn DOYA jjambbong hoặc mara jjambbong. Nếu đi nhóm, gọi thêm tangsuyuk, gà sốt hoặc món tôm để dễ chia sẻ."
      }
    ],
    cta: "Dùng Google Maps để tìm đường hoặc Zalo để hỏi đặt bàn, takeaway và giao hàng."
  },
  {
    locale: "vi",
    slug: "nha-hang-han-quoc-gan-ben-thanh",
    title: "Nhà hàng Hàn Quốc gần Bến Thành: mì cay, jjambbong và món ăn khuya Quận 1",
    description:
      "DOYA JJAMBBONG là nhà hàng Hàn Quốc gần Bến Thành, Quận 1, phục vụ mì cay Hàn Quốc, jjambbong, mì tương đen jajangmyeon, tangsuyuk và món ăn khuya.",
    eyebrow: "Nhà hàng Hàn Quốc gần Bến Thành",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-classic-jjambbong.jpg",
    imageAlt: "Nhà hàng Hàn Quốc gần Bến Thành với mì cay jjambbong",
    keywords: [
      "nhà hàng Hàn Quốc gần Bến Thành",
      "quán Hàn Quốc Quận 1",
      "mì cay gần Bến Thành",
      "mì cay Hàn Quốc Sài Gòn",
      "mì tương đen gần Bến Thành",
      "mi tuong den gan Ben Thanh",
      "quán ăn khuya Quận 1",
      "Korean restaurant near Ben Thanh",
      "Korean food near District 1 hotels"
    ],
    intro:
      "Nếu bạn ở gần Bến Thành và muốn tìm nhà hàng Hàn Quốc hoặc món mì cay nóng, DOYA JJAMBBONG là một điểm dễ đi tại trung tâm Quận 1.",
    sections: [
      {
        heading: "Tìm nhà hàng Hàn Quốc gần Bến Thành",
        body:
          "Khách du lịch thường tìm nhà hàng Hàn Quốc gần Bến Thành, Korean restaurant near Ben Thanh hoặc quán Hàn Quốc Quận 1. DOYA kết nối các tìm kiếm đó với menu mì cay và món Hàn-Trung."
      },
      {
        heading: "Menu phù hợp cho bữa tối và ăn khuya",
        body:
          "Jjambbong cay nóng, mì tương đen jajangmyeon không quá cay, tangsuyuk giòn và cơm chiên là các lựa chọn dễ gọi cho khách đi một mình hoặc đi nhóm."
      },
      {
        heading: "Có thể hỏi đặt bàn và giao hàng",
        body:
          "Khách có thể liên hệ qua Zalo, KakaoTalk Open Chat hoặc điện thoại để hỏi đặt bàn, takeaway hoặc giao hàng quanh Quận 1."
      }
    ],
    cta: "Xem trang vị trí để mở Google Maps và đến DOYA nhanh hơn từ khu Bến Thành."
  },
  {
    locale: "en",
    slug: "korean-spicy-noodles-saigon",
    title: "Korean Spicy Noodles in Saigon: Jjambbong Near Bui Vien and Ben Thanh",
    description:
      "A tourist-friendly guide to Korean spicy seafood noodles, jjambbong, champong, jajangmyeon and tangsuyuk at DOYA JJAMBBONG in District 1.",
    eyebrow: "Korean Spicy Noodles",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-spicy-pork-jjambbong.jpg",
    imageAlt: "Korean spicy seafood noodles at DOYA JJAMBBONG in Saigon",
    keywords: ["Korean spicy noodles Saigon", "jjambbong Ho Chi Minh", "champong District 1", "Korean food near Bui Vien", "best Korean food in Saigon"],
    intro:
      `DOYA JJAMBBONG is located at ${site.address}, close to Bui Thi Xuan, Ben Thanh, hotels, and the District 1 nightlife area.`,
    sections: [
      {
        heading: "What to order first",
        body:
          "Start with DOYA jjambbong if you want the classic spicy seafood noodle soup. Add jajangmyeon or tangsuyuk if your group wants a non-spicy dish to share."
      },
      {
        heading: "Useful for travelers",
        body:
          "The location works well for guests staying near Ben Thanh, Bui Vien, District 3, or central Saigon hotels."
      },
      {
        heading: "Search terms that point to the same craving",
        body:
          "Guests may search jjambbong, jjamppong, champong, champon, Korean spicy noodles, spicy seafood noodles, or Korean Chinese food."
      }
    ],
    cta: "Use the location page for Google Maps, phone, Zalo, and Facebook contact buttons."
  },
  {
    locale: "en",
    slug: "late-night-korean-food-ho-chi-minh",
    title: "Late Night Korean Food in Ho Chi Minh: Hot Jjambbong and Comfort Food",
    description:
      "Where to eat Korean food after drinking or late in the evening in District 1: spicy seafood noodles, tangsuyuk, jajangmyeon and sharing dishes.",
    eyebrow: "Late Night Food",
    date: sharedDate,
    modifiedDate: "2026-12-18",
    readTime: "3 min",
    image: "/images/menu/doya-seafood-jjambbong-soup.jpg",
    imageAlt: "Late night Korean hangover soup in Ho Chi Minh City",
    keywords: ["late night Korean food", "Korean hangover soup", "where to eat after drinking in Ho Chi Minh", "spicy seafood noodles Saigon", "Korean restaurant open late"],
    intro:
      "After a long travel day or a night out in Saigon, a hot bowl of spicy noodles can be exactly what people search for.",
    sections: [
      {
        heading: "Open for late meals",
        body:
          `DOYA is open ${site.openingHoursText.en}, making it useful for lunch, dinner, and late meals in District 1.`
      },
      {
        heading: "Hangover-friendly menu choices",
        body:
          "Jjambbong is the strongest fit for Korean hangover soup searches. Jajangmyeon, tangsuyuk, fried mandu, and rice dishes are good options for guests who want less heat."
      },
      {
        heading: "Good for groups",
        body:
          "Groups can order a spicy noodle bowl, a black bean noodle dish, and one fried sharing dish for an easy Korean-Chinese meal."
      }
    ],
    cta: "Check the menu page first, then call or message through Zalo for reservation and delivery questions."
  },
  {
    locale: "en",
    slug: "what-is-jjambbong-champong",
    title: "What Is Jjambbong? Champong, Jjamppong and Korean Spicy Seafood Noodles",
    description:
      "A simple guide for tourists searching jjambbong, champong, champon or jjamppong in Ho Chi Minh City.",
    eyebrow: "Food Guide",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "Korean jjambbong spicy seafood noodle soup",
    keywords: ["what is jjambbong", "champong Ho Chi Minh", "jjamppong Saigon", "Korean Chinese noodles", "spicy seafood noodle soup"],
    intro:
      "Jjambbong is a Korean-Chinese spicy noodle soup, often made with seafood, vegetables, chili heat, and a deep red broth.",
    sections: [
      {
        heading: "Why so many spellings?",
        body:
          "International guests often write the dish as jjambbong, jjamppong, champong, or champon. They usually mean the same Korean-Chinese spicy seafood noodle soup."
      },
      {
        heading: "What it tastes like",
        body:
          "The bowl is hot, savory, spicy, and seafood-forward. It is different from a simple spicy instant noodle because the broth is the focus."
      },
      {
        heading: "What to pair with it",
        body:
          "Jjambbong pairs well with jajangmyeon, tangsuyuk, fried mandu, or shrimp dishes when sharing a meal."
      }
    ],
    cta: "At DOYA, start with signature jjambbong and add tangsuyuk for a classic Korean-Chinese combo."
  },
  {
  "locale": "en",
  "slug": "korean-food-delivery-district-1",
  "title": "Korean Food Delivery in District 1: Order Jjambbong, Jajangmyeon and Tangsuyuk",
  "description": "How to ask for Korean food delivery, takeaway or reservation from DOYA JJAMBBONG in District 1 through Zalo, KakaoTalk or phone.",
  "eyebrow": "Delivery District 1",
  "date": "2026-05-20",
  "readTime": "3 min",
  "image": "/images/menu/doya-tangsuyuk.jpg",
  "imageAlt": "Korean Chinese food delivery District 1 tangsuyuk and jjambbong",
  "keywords": [
    "Korean food delivery District 1",
    "Korean food delivery Ho Chi Minh",
    "jjambbong delivery Ho Chi Minh",
    "jajangmyeon delivery Saigon",
    "tangsuyuk delivery District 1",
    "Korean restaurant delivery near Bui Vien",
    "Zalo food order Ho Chi Minh"
  ],
  "intro": "Guests staying near Bui Vien, Ben Thanh, or District 1 hotels often search for Korean food delivery or takeaway. DOYA provides clear contact paths through Zalo, KakaoTalk Open Chat, and phone.",
  "sections": [
    {
      "heading": "Confirm your delivery address before choosing a meal",
      "body": "Send the full street address and hotel or building name when you contact DOYA. Ask whether delivery is available to that address, what the delivery charge is, and when the order could arrive. If you are staying at a hotel, check where you can meet the driver rather than assuming room delivery."
    },
    {
      "heading": "What to send when ordering",
      "body": "Send the menu items, quantity, address, hotel name or nearby landmark, phone number, and preferred time. For reservations, send party size, date, and time."
    },
    {
      "heading": "Popular takeaway choices",
      "body": "Jjambbong, jajangmyeon, tangsuyuk, fried mandu, shrimp fried rice, and fried sharing dishes are simple choices for takeaway and delivery questions."
    }
  ],
  "cta": "Use the reservation and delivery page to choose Zalo, KakaoTalk, or phone order.",
  "relatedLinks": [
    {
      "label": "View the current menu",
      "href": "/en/menu"
    },
    {
      "label": "Contact DOYA about your order",
      "href": "/en/korean-food-delivery-ho-chi-minh"
    },
    {
      "label": "Restaurant location and contact details",
      "href": "/en/location-contact"
    }
  ]
},
  {
    locale: "en",
    slug: "best-korean-restaurant-district-1-bui-vien",
    title: "Best Korean Restaurant in District 1 Near Bui Vien: Spicy Noodles and Korean-Chinese Food",
    description:
      "A tourist-focused guide for guests searching best Korean restaurant in District 1, Korean food near Bui Vien, and Korean-Chinese food near Ben Thanh.",
    eyebrow: "Best Korean Restaurant District 1",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "Best Korean restaurant District 1 near Bui Vien DOYA JJAMBBONG menu",
    keywords: [
      "best Korean restaurant in District 1",
      "Korean restaurant near Bui Vien",
      "Korean food near Ben Thanh",
      "best Korean food in Saigon",
      "where to eat in District 1 Ho Chi Minh",
      "Korean Chinese restaurant District 1",
      "spicy noodles District 1",
      "restaurant recommendation District 1"
    ],
    intro:
      "Travelers in District 1 often search for the best Korean restaurant near Bui Vien, Ben Thanh, or their hotel. DOYA JJAMBBONG gives them a clear option for Korean spicy noodles and Korean-Chinese comfort food.",
    sections: [
      {
        heading: "A strong fit for District 1 restaurant searches",
        body:
          "High-intent searches usually include a food type, neighborhood, and need. Examples include best Korean restaurant in District 1, Korean restaurant near Bui Vien, and where to eat in District 1 Ho Chi Minh."
      },
      {
        heading: "What tourists can order",
        body:
          "First-time guests can choose signature jjambbong, jajangmyeon, tangsuyuk, shrimp fried rice, fried mandu, or shrimp dishes depending on how spicy they want the meal to be."
      },
      {
        heading: "Easy to find from hotels and nightlife areas",
        body:
          "The 77I Bui Thi Xuan address is close to central hotels, Ben Thanh, Bui Vien, and the District 1 nightlife area, which helps tourists decide quickly."
      }
    ],
    cta: "Open the location page for Google Maps, Zalo, Facebook, and phone contact buttons."
  },
  {
    locale: "en",
    slug: "where-to-eat-after-drinking-ho-chi-minh",
    title: "Where to Eat After Drinking in Ho Chi Minh: Korean Hangover Soup and Late Night Food",
    description:
      "For travelers searching where to eat after drinking in Ho Chi Minh, DOYA serves hot Korean jjambbong, spicy seafood noodles, jajangmyeon and sharing dishes in District 1.",
    eyebrow: "After Drinking Food Saigon",
    date: sharedDate,
    modifiedDate: "2026-12-18",
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong-soup.jpg",
    imageAlt: "Korean hangover soup and late night food in Ho Chi Minh",
    keywords: [
      "where to eat after drinking in Ho Chi Minh",
      "Korean hangover soup Saigon",
      "late night food District 1",
      "late night Korean food Ho Chi Minh",
      "spicy seafood noodles after drinking",
      "hangover food District 1",
      "Korean restaurant open late Ho Chi Minh"
    ],
    intro:
      "After a night out in Saigon, many travelers search for hot soup, spicy noodles, or comfort food near District 1. Korean jjambbong is a natural fit for that after-drinking craving.",
    sections: [
      {
        heading: "The search intent is simple",
        body:
          `People searching where to eat after drinking usually want something open, hot, filling, and easy to reach. DOYA is open ${site.openingHoursText.en} in District 1.`
      },
      {
        heading: "Korean hangover soup keywords",
        body:
          "Korean hangover soup, hangover spicy noodles, spicy seafood noodles, and late night Korean food are all useful search phrases for guests looking for a warm meal after drinks."
      },
      {
        heading: "Good non-spicy backup choices",
        body:
          "Guests who do not want spice can choose jajangmyeon, tangsuyuk, fried mandu, shrimp fried rice, or other sharing dishes."
      }
    ],
    cta: "Check the menu before visiting, then use Google Maps or Zalo to confirm the easiest route and order details."
  },
  {
    locale: "ko",
    slug: "vegetarian-options-district-1",
    title: "호치민 1군 채식 메뉴: 중식당에서 가볍게 먹기 좋은 선택지",
    description:
      "호치민 1군에서 채식 메뉴, vegetarian options, 맵지 않은 메뉴와 재료 조정 가능한 중식당 메뉴를 찾는 손님을 위한 안내.",
    eyebrow: "채식 메뉴",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "호치민 1군 채식 메뉴 문의와 맵지 않은 중식당 메뉴",
    keywords: [
      "호치민 채식 메뉴",
      "호치민 채식 가능 식당",
      "호치민 1군 채식",
      "호치민 vegetarian options",
      "vegetarian Korean food District 1",
      "호치민 맵지 않은 메뉴",
      "호치민 중식당 채식 문의",
      "채식 메뉴"
    ],
    intro:
      "호치민 1군에서 매운 음식이 부담스럽거나 채식 메뉴를 찾는 손님도 도야짬뽕에서 비교적 가볍게 고를 수 있는 선택지가 있습니다. 짜장면처럼 맵지 않은 메뉴를 중심으로 보고, 고기나 해산물 제외 같은 재료 조정이 필요하면 주문 전에 편하게 문의하면 됩니다.",
    sections: [
      {
        heading: "채식 손님도 먼저 볼 만한 메뉴",
        body:
          "매운 국물이 부담스럽다면 짜장면, 볶음밥류, 사이드 메뉴처럼 비교적 편하게 고를 수 있는 메뉴부터 확인해보면 좋습니다. 채식 기준이 엄격한 경우에는 소스와 육수, 고기, 해산물 포함 여부를 주문 전에 확인하면 더 안전합니다."
      },
      {
        heading: "vegetarian options를 찾는 관광객에게도 유용",
        body:
          "관광객은 vegetarian options Ho Chi Minh, vegetarian Korean food District 1, non spicy Korean food 같은 키워드로 식당을 찾습니다. 도야짬뽕은 이런 손님이 메뉴를 보고 재료 조정 가능 여부를 바로 문의할 수 있게 Zalo, 카카오톡, 전화 연결을 준비해두었습니다."
      },
      {
        heading: "이렇게 문의하면 빠릅니다",
        body:
          "'고기 없이 가능한 메뉴가 있나요?', '해산물 제외 가능한가요?', '채식으로 먹기 좋은 메뉴가 있나요?', '맵지 않게 가능한 메뉴가 있나요?'처럼 원하는 기준을 짧게 보내면 확인이 빠릅니다."
      }
    ],
    cta: "채식 메뉴나 재료 조정이 필요하면 방문 전 Zalo, 카카오톡, 전화로 편하게 문의하세요."
  },
  {
    locale: "vi",
    slug: "mon-chay-quan-1-hoi-truoc-khi-dat",
    title: "Món chay Quận 1: lựa chọn nhẹ nhàng và vegetarian options tại DOYA",
    description:
      "Khách tìm món chay Quận 1, vegetarian options hoặc món không cay có thể xem menu DOYA và hỏi thêm về thành phần, nước sốt hoặc cách điều chỉnh món.",
    eyebrow: "Món chay / Vegetarian options",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Món chay Quận 1 và vegetarian options tại nhà hàng Hàn-Trung",
    keywords: [
      "món chay Quận 1",
      "món chay Hàn Quốc",
      "vegetarian options Ho Chi Minh",
      "vegetarian food District 1",
      "món không cay Quận 1",
      "nhà hàng Hàn Quốc có món chay",
      "hỏi món chay qua Zalo"
    ],
    intro:
      "Nếu bạn muốn ăn nhẹ hơn, không quá cay hoặc cần lựa chọn gần với món chay, DOYA có một số món dễ hỏi và dễ điều chỉnh hơn. Khách có thể xem menu trước, sau đó nhắn Zalo hoặc gọi điện để hỏi rõ thành phần.",
    sections: [
      {
        heading: "Có lựa chọn cho khách muốn món nhẹ hơn",
        body:
          "Những món không quá cay, món mì tương đen Hàn Quốc (mi tuong den, jajangmyeon), cơm hoặc món phụ có thể là lựa chọn dễ bắt đầu. Nếu bạn không ăn thịt, không ăn hải sản hoặc cần kiểm tra nước sốt, hãy hỏi trước để nhân viên xác nhận."
      },
      {
        heading: "Khách du lịch thường tìm vegetarian options",
        body:
          "Các tìm kiếm như món chay Quận 1, vegetarian options Ho Chi Minh, vegetarian food District 1 và món không cay Quận 1 thường đến từ khách muốn ăn món Hàn nhưng cần lựa chọn nhẹ hơn."
      },
      {
        heading: "Cách hỏi nhanh qua Zalo",
        body:
          "Bạn có thể nhắn: không thịt, không hải sản, không trứng, không cay hoặc cần kiểm tra nước sốt. Nếu đã chọn món trên menu, gửi tên món kèm yêu cầu sẽ dễ xác nhận hơn."
      }
    ],
    cta: "Bấm Zalo hoặc gọi điện để hỏi món phù hợp trước khi đặt bàn hoặc đặt món."
  },
  {
    locale: "en",
    slug: "vegetarian-options-district-1-ho-chi-minh",
    title: "Vegetarian Options in District 1: Easy Choices at a Korean-Chinese Restaurant",
    description:
      "A natural guide for guests searching vegetarian options in District 1, non-spicy Korean food, and lighter Korean-Chinese menu choices at DOYA JJAMBBONG.",
    eyebrow: "Vegetarian Options",
    date: sharedDate,
    readTime: "3 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Vegetarian options and ingredient questions in District 1 Korean-Chinese restaurant",
    keywords: [
      "vegetarian options Ho Chi Minh",
      "vegetarian options District 1",
      "vegetarian Korean food District 1",
      "non spicy Korean food Ho Chi Minh",
      "Korean restaurant vegetarian options",
      "Chinese restaurant vegetarian options District 1",
      "vegetarian food near Bui Vien"
    ],
    intro:
      "If you are looking for vegetarian options, non-spicy Korean food, or lighter Korean-Chinese dishes in District 1, DOYA has menu choices worth checking first. Guests with specific ingredient restrictions can message ahead so the team can confirm what works.",
    sections: [
      {
        heading: "Vegetarian-friendly choices to ask about",
        body:
          "Start with non-spicy or simpler dishes such as black bean noodles, rice dishes, or side dishes, then ask whether meat, seafood, egg, or sauce ingredients can be adjusted for your needs."
      },
      {
        heading: "Useful for vegetarian options searches",
        body:
          "Guests often search vegetarian options Ho Chi Minh, vegetarian food District 1, non-spicy Korean food, and Korean restaurant vegetarian options near Bui Vien. This page helps connect those searches to practical menu questions."
      },
      {
        heading: "What to send before ordering",
        body:
          "Send a short note like no meat, no seafood, vegan, no egg, not spicy, or please check the sauce. If you already picked a menu item, include the dish name so the team can answer faster."
      }
    ],
    cta: "Use Zalo, KakaoTalk, or phone before visiting if you want to confirm vegetarian options or ingredient adjustments."
  },
  {
    locale: "vi",
    slug: "mi-tuong-den-la-gi",
    title: "Mì tương đen là gì? Món jajangmyeon Hàn Quốc dễ ăn cho người Việt",
    description:
      "Giải thích mì tương đen, mi tuong den và jajangmyeon Hàn Quốc: món mì sốt đậu đen không cay, dễ ăn tại DOYA JJAMBBONG Quận 1.",
    eyebrow: "Mì tương đen guide",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Mì tương đen Hàn Quốc jajangmyeon tại DOYA JJAMBBONG Quận 1 gần Bến Thành",
    keywords: [
      "mì tương đen là gì",
      "mi tuong den",
      "mì tương đen Hàn Quốc",
      "jajangmyeon",
      "Korean black bean noodles",
      "món Hàn không cay Quận 1"
    ],
    intro:
      "Mì tương đen là cách nhiều khách Việt gọi món jajangmyeon, một món mì sốt đậu đen kiểu Hàn Quốc. Khác với jjambbong cay, món này có vị đậm, béo nhẹ, không cay và dễ ăn cho cả khách Việt lẫn khách du lịch.",
    sections: [
      {
        heading: "Mì tương đen và jajangmyeon là cùng một món",
        body:
          "Jajangmyeon là tên tiếng Hàn, còn mì tương đen hoặc mi tuong den là cách gọi quen thuộc khi khách Việt tìm món mì sốt đậu đen. Trên thực đơn DOYA, món này được giữ cả hai cách gọi để khách tìm đúng món nhanh hơn."
      },
      {
        heading: "Món Hàn-Trung không cay, dễ bắt đầu",
        body:
          "Nhiều món Hàn Quốc nổi tiếng có vị cay, nhưng mì tương đen lại dễ ăn hơn. Đây là lựa chọn tốt cho trẻ em, khách không ăn cay, gia đình hoặc nhóm có người muốn món nhẹ hơn champong."
      },
      {
        heading: "Ăn mì tương đen tại DOYA JJAMBBONG",
        body:
          `DOYA JJAMBBONG nằm tại ${site.address}. Nếu bạn tìm mì tương đen Hàn Quốc, mi tuong den hoặc jajangmyeon tại Quận 1, có thể xem món này trên menu rồi đặt bàn, mua mang đi hoặc hỏi giao hàng qua Zalo.`
      }
    ],
    cta: "Xem món mì tương đen trên menu DOYA, hoặc nhắn Zalo để hỏi đặt bàn, takeaway và giao hàng tại Quận 1."
  },
  {
    locale: "vi",
    slug: "mi-tuong-den-quan-1",
    title: "Ăn mì tương đen Hàn Quốc ở đâu tại Quận 1, TP. Hồ Chí Minh?",
    description:
      "Gợi ý ăn mì tương đen Hàn Quốc, mi tuong den và jajangmyeon tại Quận 1 gần Bến Thành, Bùi Viện và khách sạn trung tâm.",
    eyebrow: "Quận 1 food guide",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Mì tương đen Hàn Quốc tại Quận 1 gần Bến Thành và Bùi Viện",
    keywords: [
      "mì tương đen Quận 1",
      "mi tuong den quan 1",
      "mì tương đen Hàn Quốc Quận 1",
      "jajangmyeon Ho Chi Minh",
      "Korean black bean noodles District 1",
      "món Hàn gần Bến Thành"
    ],
    intro:
      "Khi tìm mì tương đen Quận 1, nhiều người cần một địa chỉ dễ đi, có hình món rõ ràng và đặt món nhanh. DOYA JJAMBBONG nằm ở Bùi Thị Xuân, gần Bến Thành, Bùi Viện và nhiều khách sạn trung tâm.",
    sections: [
      {
        heading: "Vì sao vị trí Quận 1 quan trọng?",
        body:
          "Khách du lịch, nhân viên văn phòng và người Hàn ở trung tâm thường tìm món ăn gần khách sạn, gần Bến Thành hoặc gần khu đi chơi buổi tối. Địa chỉ 77I Bùi Thị Xuân giúp việc ghé ăn, mua mang đi hoặc gọi xe đến quán dễ hơn."
      },
      {
        heading: "Mì tương đen phù hợp cho khách Việt và khách du lịch",
        body:
          "Món này không cay, vị sốt đậu đen đậm và dễ hiểu hơn với người lần đầu ăn món Hàn-Trung. Nếu nhóm có người muốn ăn cay, có thể gọi thêm jjambbong hoặc tteokbokki."
      },
      {
        heading: "Đặt bàn, takeaway và giao hàng",
        body:
          "Bạn có thể xem menu trước, gọi điện, nhắn Zalo hoặc KakaoTalk để hỏi đặt bàn và giao hàng. Khi nhắn, chỉ cần ghi mì tương đen, mi tuong den hoặc jajangmyeon, nhân viên sẽ hiểu đúng món."
      }
    ],
    cta: "Nếu bạn đang ở gần Bến Thành, Bùi Viện hoặc khách sạn Quận 1, hãy mở Google Maps để đến DOYA hoặc nhắn Zalo hỏi món trước."
  },
  {
    locale: "vi",
    slug: "jajangmyeon-mi-tuong-den-tangsuyuk",
    title: "Mì tương đen ăn với gì? Gợi ý jajangmyeon, tangsuyuk và mandu",
    description:
      "Gợi ý combo mì tương đen Hàn Quốc với tangsuyuk, mandu và jjambbong tại DOYA JJAMBBONG Quận 1 cho nhóm, gia đình và khách du lịch.",
    eyebrow: "Combo gợi ý",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-tangsuyuk.jpg",
    imageAlt: "Tangsuyuk ăn cùng mì tương đen jajangmyeon tại DOYA JJAMBBONG Quận 1",
    keywords: [
      "mì tương đen ăn với gì",
      "jajangmyeon tangsuyuk",
      "mi tuong den tangsuyuk",
      "mì tương đen mandu",
      "Korean black bean noodles combo",
      "món Hàn-Trung Quận 1"
    ],
    intro:
      "Mì tương đen ngon nhất khi gọi cùng một món có độ giòn hoặc một món cay để cân bằng vị. Tại DOYA JJAMBBONG, khách thường chọn mì tương đen với tangsuyuk, mandu hoặc jjambbong.",
    sections: [
      {
        heading: "Mì tương đen + tangsuyuk",
        body:
          "Tangsuyuk là thịt heo chiên sốt chua ngọt kiểu Hàn. Vị giòn và sốt nhẹ giúp món mì tương đen đậm vị dễ ăn hơn, đặc biệt khi đi nhóm hoặc gia đình."
      },
      {
        heading: "Mì tương đen + mandu",
        body:
          "Mandu luộc hoặc mandu chiên là món phụ dễ gọi nếu bạn muốn bữa ăn vừa đủ, không quá nặng. Đây cũng là lựa chọn hợp với trẻ em hoặc khách không ăn cay."
      },
      {
        heading: "Mì tương đen + jjambbong",
        body:
          "Nếu một người muốn món không cay và một người muốn món cay nóng, hãy gọi mì tương đen cùng jjambbong. Đây là cách gọi rất quen thuộc trong món Hàn-Trung."
      }
    ],
    cta: "Xem menu DOYA để chọn mì tương đen, tangsuyuk, mandu hoặc jjambbong rồi đặt bàn/giao hàng qua Zalo, KakaoTalk hoặc điện thoại."
  },
  {
    locale: "ko",
    slug: "mi-tuong-den-jajangmyeon-ho-chi-minh",
    title: "mi tuong den으로 찾는 호치민 짜장면 | 도야짬뽕 1군",
    description:
      "베트남에서 mi tuong den, mì tương đen, jajangmyeon으로 검색하는 한국식 짜장면을 호치민 1군 도야짬뽕에서 찾는 방법.",
    eyebrow: "짜장면 SEO 가이드",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "호치민 1군 도야짬뽕의 mi tuong den 한국식 짜장면 jajangmyeon",
    keywords: [
      "mi tuong den",
      "mì tương đen",
      "호치민 짜장면",
      "호치민 1군 짜장면",
      "jajangmyeon Ho Chi Minh",
      "Korean black bean noodles"
    ],
    intro:
      "베트남에서는 짜장면을 찾을 때 jajangmyeon뿐 아니라 mi tuong den 또는 mì tương đen으로 검색하는 경우가 많습니다. 도야짬뽕은 호치민 1군 77I Bùi Thị Xuân에서 한국식 짜장면, 짬뽕, 탕수육을 함께 먹을 수 있는 한국식 중식당입니다.",
    sections: [
      {
        heading: "mi tuong den은 짜장면을 찾는 베트남식 검색어",
        body:
          "mi tuong den은 베트남어 입력에서 성조 없이 쓰는 표현이고, mì tương đen은 성조가 포함된 표현입니다. 둘 다 한국식 짜장면 또는 jajangmyeon을 찾을 때 쓰입니다."
      },
      {
        heading: "호치민 1군에서 찾기 쉬운 위치",
        body:
          "도야짬뽕은 Bến Thành, Bùi Viện, 호텔 밀집 지역에서 이동하기 쉬운 1군 중심 매장입니다. 관광객, 교민, 현지 손님 모두 메뉴를 보고 예약, 포장, 배달 문의를 할 수 있습니다."
      },
      {
        heading: "짜장면과 함께 주문하기 좋은 메뉴",
        body:
          "짜장면은 탕수육, 군만두, 짬뽕과 함께 주문하면 가장 이해하기 쉬운 한국식 중식 조합이 됩니다. 맵지 않은 메뉴가 필요할 때도 mi tuong den은 좋은 선택입니다."
      }
    ],
    cta: "도야짬뽕 메뉴에서 짜장면, 탕수육, 군만두 조합을 확인하고 카카오톡, Zalo, 전화로 예약/배달 문의하세요."
  },
  {
    locale: "ko",
    slug: "mi-tuong-den-quan-1-korean-black-bean-noodles",
    title: "호치민 1군 mi tuong den 맛집 찾을 때 보는 짜장면 가이드",
    description:
      "mi tuong den quan 1, mì tương đen Hàn Quốc, 호치민 짜장면 검색에 맞춘 도야짬뽕 1군 짜장면 위치와 메뉴 조합 안내.",
    eyebrow: "호치민 1군 짜장면",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "호치민 1군 Bến Thành 근처 mi tuong den 한국식 짜장면",
    keywords: [
      "mi tuong den quan 1",
      "mì tương đen Quận 1",
      "mì tương đen Hàn Quốc",
      "호치민 1군 짜장면",
      "Bến Thành 짜장면",
      "Bùi Viện Korean Chinese food"
    ],
    intro:
      "호치민 1군에서 mi tuong den quan 1 또는 mì tương đen Hàn Quốc을 검색하는 손님은 맵지 않고 든든한 한국식 짜장면을 찾는 경우가 많습니다. 도야짬뽕은 짬뽕 전문 이미지와 함께 짜장면, 탕수육, 만두 메뉴까지 한 번에 고를 수 있게 구성했습니다.",
    sections: [
      {
        heading: "베트남 손님에게 쉬운 한국식 중식 메뉴",
        body:
          "짬뽕은 매운 국물 메뉴라 취향을 타지만 짜장면은 달고 짭짤한 검은 소스라 현지 손님과 관광객이 이해하기 쉽습니다."
      },
      {
        heading: "Bến Thành과 Bùi Viện 근처 검색 의도",
        body:
          "관광객은 보통 식당 이름보다 근처 지명과 음식명을 같이 검색합니다. 그래서 mi tuong den quan 1, jajangmyeon Ho Chi Minh, Korean black bean noodles 같은 키워드를 페이지 안에서 자연스럽게 연결했습니다."
      },
      {
        heading: "도야짬뽕에서 추천하는 주문 흐름",
        body:
          "처음 방문한다면 짜장면 하나, 짬뽕 하나, 탕수육 또는 군만두를 함께 주문하는 방식이 가장 실패 확률이 낮습니다."
      }
    ],
    cta: "호치민 1군에서 짜장면을 찾는다면 메뉴 페이지에서 가격과 사진을 확인한 뒤 길찾기 또는 예약/배달 버튼을 이용하세요."
  },
  {
    locale: "ko",
    slug: "jajangmyeon-tangsuyuk-mandu-combo",
    title: "짜장면은 뭐랑 먹어야 할까? 탕수육, 군만두, 짬뽕 조합",
    description:
      "호치민 도야짬뽕에서 mi tuong den 짜장면을 탕수육, 군만두, 짬뽕과 함께 주문하는 추천 조합.",
    eyebrow: "추천 조합",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-tangsuyuk.jpg",
    imageAlt: "짜장면과 함께 먹기 좋은 도야짬뽕 탕수육",
    keywords: [
      "짜장면 탕수육 조합",
      "jajangmyeon tangsuyuk",
      "mi tuong den tangsuyuk",
      "호치민 탕수육",
      "호치민 군만두",
      "Korean Chinese combo Ho Chi Minh"
    ],
    intro:
      "짜장면은 단독으로도 좋지만 탕수육, 군만두, 짬뽕과 함께 주문할 때 한국식 중식의 매력이 더 잘 살아납니다. 특히 mi tuong den을 검색하고 들어온 베트남 손님에게도 이 조합은 이해하기 쉽습니다.",
    sections: [
      {
        heading: "짜장면 + 탕수육",
        body:
          "검은 소스의 짜장면과 바삭한 탕수육은 가장 익숙한 조합입니다. 가족, 친구, 단체 손님에게 객단가를 올리기 좋은 메뉴 구성입니다."
      },
      {
        heading: "짜장면 + 군만두",
        body:
          "간단하게 추가하기 좋은 사이드가 필요하면 군만두가 좋습니다. 면 메뉴와 같이 먹기 쉽고 사진으로도 직관적입니다."
      },
      {
        heading: "짜장면 + 짬뽕",
        body:
          "한 명은 맵지 않은 메뉴, 한 명은 매운 국물을 원할 때 짜장면과 짬뽕 조합이 가장 안정적입니다."
      }
    ],
    cta: "도야짬뽕 메뉴에서 짜장면, 탕수육, 군만두, 짬뽕 사진을 보고 원하는 조합으로 예약/배달 문의하세요."
  },
  {
    locale: "en",
    slug: "mi-tuong-den-jajangmyeon-ho-chi-minh",
    title: "Mi Tuong Den in Ho Chi Minh | Korean Jajangmyeon at DOYA",
    description:
      "Find mi tuong den, mì tương đen, jajangmyeon, and Korean black bean noodles at DOYA JJAMBBONG in District 1 near Ben Thanh and Bui Vien.",
    eyebrow: "Korean black bean noodles",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Mi tuong den Korean jajangmyeon at DOYA JJAMBBONG District 1 Ho Chi Minh",
    keywords: [
      "mi tuong den",
      "mì tương đen",
      "jajangmyeon Ho Chi Minh",
      "Korean black bean noodles",
      "Korean black bean noodles District 1",
      "jajangmyeon near Ben Thanh"
    ],
    intro:
      "Mi tuong den is one of the ways Vietnamese guests search for Korean jajangmyeon, or Korean black bean noodles. At DOYA JJAMBBONG in District 1, guests can order jajangmyeon together with jjambbong, tangsuyuk, mandu, and other Korean-Chinese comfort dishes.",
    sections: [
      {
        heading: "Mi tuong den means Korean black bean noodles",
        body:
          "The phrase mi tuong den is a simplified Vietnamese search term for mì tương đen. It points to the same dish many Korean food fans know as jajangmyeon."
      },
      {
        heading: "Easy location in District 1",
        body:
          "DOYA is located at 77I Bui Thi Xuan, close to Ben Thanh, Bui Vien, central hotels, and nightlife areas. That makes it practical for tourists, Korean residents, and local guests."
      },
      {
        heading: "Non-spicy choice for Korean-Chinese food",
        body:
          "Unlike spicy jjambbong or champong, jajangmyeon is not spicy. It is a good first choice for guests who want Korean flavor without a hot soup."
      }
    ],
    cta: "Check the DOYA menu for jajangmyeon, tangsuyuk, mandu, and jjambbong, then use Maps, Zalo, KakaoTalk, or phone ordering."
  },
  {
    locale: "en",
    slug: "korean-black-bean-noodles-district-1",
    title: "Korean Black Bean Noodles in District 1 | Jajangmyeon Near Ben Thanh",
    description:
      "A District 1 guide for Korean black bean noodles, mi tuong den, and jajangmyeon near Ben Thanh, Bui Vien, and central Ho Chi Minh hotels.",
    eyebrow: "District 1 food guide",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "Korean black bean noodles jajangmyeon near Ben Thanh and Bui Vien",
    keywords: [
      "Korean black bean noodles District 1",
      "jajangmyeon near Ben Thanh",
      "mi tuong den quan 1",
      "mì tương đen Quận 1",
      "Korean Chinese restaurant Ho Chi Minh",
      "Bui Vien Korean food"
    ],
    intro:
      "Travelers usually search by food plus location: Korean black bean noodles District 1, jajangmyeon near Ben Thanh, or mi tuong den quan 1. DOYA JJAMBBONG connects those searches to a real Korean-Chinese restaurant in central Ho Chi Minh City.",
    sections: [
      {
        heading: "Why District 1 matters",
        body:
          "District 1 is where many tourists, office workers, and Korean visitors stay. A restaurant near Ben Thanh and Bui Vien is easier to choose when guests want quick directions, menu photos, and ordering options."
      },
      {
        heading: "What to order with jajangmyeon",
        body:
          "Tangsuyuk, fried mandu, and jjambbong are natural pairings. They help groups mix non-spicy noodles, crispy sides, and spicy seafood soup."
      },
      {
        heading: "For tourists and local guests",
        body:
          "The dish is familiar enough for Korean diners and easy enough for first-time guests trying Korean-Chinese food in Saigon."
      }
    ],
    cta: "Open the menu, check the address, or contact DOYA for reservation, takeaway, and delivery in District 1."
  },
  {
    locale: "en",
    slug: "jajangmyeon-tangsuyuk-mandu-combo",
    title: "What to Eat with Jajangmyeon: Tangsuyuk, Mandu, and Jjambbong",
    description:
      "Best Korean-Chinese menu pairings for jajangmyeon and mi tuong den at DOYA JJAMBBONG in Ho Chi Minh: tangsuyuk, mandu, and jjambbong.",
    eyebrow: "Menu pairings",
    date: sharedDate,
    readTime: "4 min",
    image: "/images/menu/doya-tangsuyuk.jpg",
    imageAlt: "Tangsuyuk served with jajangmyeon and Korean black bean noodles at DOYA",
    keywords: [
      "jajangmyeon tangsuyuk",
      "mi tuong den tangsuyuk",
      "Korean sweet and sour pork Ho Chi Minh",
      "fried mandu District 1",
      "jjambbong and jajangmyeon",
      "Korean Chinese food combo"
    ],
    intro:
      "Jajangmyeon, also searched as mi tuong den or Korean black bean noodles, works best when paired with a crispy or spicy side. At DOYA JJAMBBONG, the most useful combinations are jajangmyeon with tangsuyuk, mandu, or jjambbong.",
    sections: [
      {
        heading: "Jajangmyeon + tangsuyuk",
        body:
          "Sweet and sour pork adds crunch and a bright sauce to the rich black bean noodles. It is the easiest pairing for groups."
      },
      {
        heading: "Jajangmyeon + mandu",
        body:
          "Fried mandu or boiled mandu is lighter than a large sharing dish and easy to add to a noodle order."
      },
      {
        heading: "Jajangmyeon + jjambbong",
        body:
          "This is the classic balance: one non-spicy black bean noodle dish and one spicy seafood noodle soup."
      }
    ],
    cta: "Use the menu page to choose jajangmyeon, tangsuyuk, mandu, and jjambbong before visiting or ordering."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-han-guo-can-ting-di-1-qu",
    title: "胡志明市韩国餐厅第1郡 | DOYA JJAMBBONG 靠近滨城市场和裴援街",
    description:
      "寻找胡志明韩国餐厅、第1郡韩国料理、滨城市场韩国餐厅或裴援街韩国餐厅? DOYA JJAMBBONG 提供韩式辣海鲜面、炸酱面和糖醋肉.",
    eyebrow: "胡志明韩国餐厅",
    date: seoExpansionDate,
    readTime: "4 min",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "胡志明市第1郡 DOYA JJAMBBONG 韩国餐厅菜单",
    keywords: [
      "胡志明市韩国餐厅",
      "胡志明韩国餐厅",
      "第1郡韩国餐厅",
      "胡志明市韩国料理",
      "滨城市场韩国餐厅",
      "裴援街韩国餐厅",
      "Bui Vien Korean restaurant",
      "Ben Thanh Korean food"
    ],
    intro:
      `DOYA JJAMBBONG 位于 ${site.address}. 如果你在胡志明市第1郡寻找韩国餐厅、韩式中餐、辣海鲜面或韩式炸酱面, 这里的位置对游客和住在市中心的客人都很方便.`,
    sections: [
      {
        heading: "为什么适合搜索胡志明韩国餐厅的客人",
        body:
          "很多中国客人会用胡志明韩国餐厅、胡志明市韩国料理、第1郡韩国餐厅来搜索. DOYA 页面把位置、菜单、Google Maps、预订和外卖入口放在一起, 方便快速决定是否到店."
      },
      {
        heading: "靠近滨城市场、裴援街和市中心酒店",
        body:
          "77I Bui Thi Xuan 距离 Ben Thanh、Bui Vien 和第1郡酒店区都比较方便. 对旅行者来说, 吃完饭继续去市中心、夜生活区域或回酒店都容易安排."
      },
      {
        heading: "第一次来可以这样点",
        body:
          "如果想吃辣, 可以点 DOYA jjambbong 或海鲜 champong. 如果不想吃辣, 可以点韩式炸酱面. 多人用餐时, 糖醋肉、煎饺和辣蒜炸鸡都适合分享."
      }
    ],
    cta: "打开菜单页面查看图片, 或用 Google Maps、Zalo、KakaoTalk、电话联系 DOYA 预订和点餐."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-champong-la-hai-xian-mian",
    title: "胡志明 Champong 辣海鲜面 | 韩式 Jjambbong 在第1郡",
    description:
      "胡志明市第1郡 champong、jjambbong、jjamppong、韩式辣海鲜面搜索指南. DOYA JJAMBBONG 靠近 Ben Thanh 和 Bui Vien.",
    eyebrow: "Champong 辣海鲜面",
    date: seoExpansionDate,
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "胡志明第1郡韩式 champong 辣海鲜面",
    keywords: [
      "胡志明 Champong",
      "胡志明辣海鲜面",
      "胡志明韩式海鲜面",
      "胡志明韩国辣海鲜面",
      "Jjambbong Ho Chi Minh",
      "Champong District 1",
      "韩国海鲜面胡志明",
      "韩式辣汤面胡志明"
    ],
    intro:
      "Champong、jjamppong 和 jjambbong 都常被用来搜索韩式辣海鲜汤面. DOYA JJAMBBONG 在胡志明市第1郡提供红汤海鲜面, 适合想吃热汤、辣味和韩式中餐的客人.",
    sections: [
      {
        heading: "Champong 和 jjambbong 是什么关系?",
        body:
          "不同客人会用不同拼写搜索同一道菜. Champong、jjamppong、jjambbong 通常都指韩国中餐里的辣海鲜汤面. DOYA 页面保留这些关键词, 让中国客人更容易找到."
      },
      {
        heading: "适合什么时候吃?",
        body:
          "辣海鲜面适合午餐、晚餐、夜宵, 也适合喝酒后想吃热汤的时候. 如果同行有人不吃辣, 可以搭配韩式炸酱面或糖醋肉."
      },
      {
        heading: "第1郡位置优势",
        body:
          "DOYA 位于 Bui Thi Xuan, 靠近 Ben Thanh、Bui Vien 和酒店区. 搜索胡志明辣海鲜面或第1郡韩国餐厅时, 位置和菜单都很直接."
      }
    ],
    cta: "查看 champong 页面和菜单详情, 选择 DOYA 海鲜 jjambbong、经典 jjambbong 或白汤海鲜面."
  },
  {
    locale: "zh",
    slug: "hu-zhi-ming-han-shi-zha-jiang-mian",
    title: "胡志明韩式炸酱面 | Jajangmyeon 与 Mi Tuong Den 第1郡指南",
    description:
      "在胡志明第1郡寻找韩式炸酱面、jajangmyeon、mi tuong den 或 Korean black bean noodles? DOYA JJAMBBONG 提供不辣的黑豆酱面.",
    eyebrow: "韩式炸酱面",
    date: seoExpansionDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "胡志明第1郡 DOYA 韩式炸酱面 jajangmyeon",
    keywords: [
      "胡志明韩式炸酱面",
      "胡志明韩国炸酱面",
      "韩国炸酱面第一郡",
      "韩式黑酱面胡志明",
      "Jajangmyeon 胡志明",
      "Mi tuong den 韩式",
      "Korean black bean noodles District 1"
    ],
    intro:
      "韩式炸酱面是很多客人不想吃辣时会选择的韩国中餐. 在越南, 这道菜也可能被搜索为 mi tuong den 或 mì tương đen. DOYA 把这些搜索词连接到同一份菜单.",
    sections: [
      {
        heading: "韩式炸酱面不辣, 容易入口",
        body:
          "和辣海鲜面不同, jajangmyeon 是黑豆酱风味, 不辣, 适合家庭、儿童、不吃辣的客人, 也适合和朋友一起分享不同口味."
      },
      {
        heading: "为什么要保留 mi tuong den 关键词?",
        body:
          "很多在越南生活或旅行的客人会用 mi tuong den 搜索黑酱面. 对中国客人来说, 看到 jajangmyeon、韩式炸酱面和 mi tuong den 放在一起, 更容易确认是同一道菜."
      },
      {
        heading: "推荐搭配",
        body:
          "韩式炸酱面适合搭配糖醋肉、煎饺或一碗辣 champong. 一份不辣、一份辛辣, 是韩国中餐很经典的组合."
      }
    ],
    cta: "打开韩式炸酱面页面或菜单详情, 查看价格、图片和预订/外卖联系方式."
  },
  {
    locale: "zh",
    slug: "ben-thanh-bui-vien-han-guo-ye-xiao",
    title: "滨城市场和裴援街附近韩国夜宵 | 胡志明第1郡 DOYA",
    description:
      `在 Ben Thanh、Bui Vien、胡志明第1郡附近寻找韩国夜宵、辣海鲜面、韩式中餐或饮酒后热汤? DOYA JJAMBBONG ${site.openingHoursText.zh}.`,
    eyebrow: "第1郡韩国夜宵",
    date: seoExpansionDate,
    modifiedDate: "2026-12-18",
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong-soup.jpg",
    imageAlt: "滨城市场和裴援街附近韩国夜宵 DOYA jjambbong 汤",
    keywords: [
      "胡志明夜宵韩国餐厅",
      "滨城市场韩国夜宵",
      "裴援街韩国餐厅",
      "Bui Vien Korean food",
      "Ben Thanh Korean restaurant",
      "胡志明醒酒汤面",
      "胡志明辣海鲜面夜宵"
    ],
    intro:
      `旅行中晚上想吃热汤、辣面或韩国中餐时, 位置和营业时间很重要. DOYA JJAMBBONG 位于第1郡中心区域, ${site.openingHoursText.zh}, 适合晚餐、夜宵和饮酒后热汤.`,
    sections: [
      {
        heading: "靠近游客常去区域",
        body:
          "Ben Thanh、Bui Vien、Pham Ngu Lao 和第1郡酒店区附近的客人, 可以用 Google Maps 很快确认路线. 页面也保留中文关键词, 方便从搜索直接进入."
      },
      {
        heading: "夜宵推荐菜单",
        body:
          "想吃热汤可以点 jjambbong 或海鲜 jjambbong 汤. 想要不辣可以点韩式炸酱面. 多人一起吃, 糖醋肉、煎饺和辣蒜炸鸡都适合分享."
      },
      {
        heading: "预订和外卖",
        body:
          "如果时间较晚, 建议先通过 Zalo、KakaoTalk 或电话确认座位和菜单. 页面上的按钮可以直接联系店铺."
      }
    ],
    cta: "在出发前打开位置页面, 用 Google Maps 确认 77I Bui Thi Xuan 的路线."
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-kankoku-ryori-district-1",
    title: "ホーチミン1区の韓国料理 | ベンタイン市場・ブイビエン近くの DOYA",
    description:
      "ホーチミン 韓国料理、ホーチミン 韓国料理 1区、ベンタイン市場 韓国料理、ブイビエン 韓国料理を探す日本人旅行者向けの DOYA JJAMBBONG ガイド.",
    eyebrow: "ホーチミン 韓国料理",
    date: seoExpansionDate,
    readTime: "4 min",
    image: "/images/menu/doya-menu-spread.jpg",
    imageAlt: "ホーチミン1区 DOYA JJAMBBONG 韓国料理メニュー",
    keywords: [
      "ホーチミン 韓国料理",
      "ホーチミン 韓国料理 1区",
      "ホーチミン 韓国中華",
      "ベンタイン市場 韓国料理",
      "ブイビエン 韓国料理",
      "ホーチミン 韓国料理 おすすめ",
      "Korean restaurant District 1"
    ],
    intro:
      `DOYA JJAMBBONG は ${site.address} にある韓国中華レストランです。ホーチミン1区で韓国料理、チャンポン、ジャージャー麺、タンスユクを探す日本人旅行者にも分かりやすい場所です。`,
    sections: [
      {
        heading: "1区で韓国料理を探す時に便利",
        body:
          "ホーチミン 韓国料理、韓国料理 1区、ベンタイン市場 韓国料理のように検索する方は、場所、メニュー写真、営業時間、Google Maps がすぐ見られるページが必要です。DOYA はその情報をまとめています。"
      },
      {
        heading: "ベンタイン市場とブイビエンから行きやすい",
        body:
          "77I Bui Thi Xuan は中心部にあり、ホテル、観光エリア、夜の外出の前後にも寄りやすい立地です。タクシーや Grab でも説明しやすい住所です。"
      },
      {
        heading: "初めてならこの組み合わせ",
        body:
          "辛い料理が好きならチャンポン、辛くない料理ならジャージャー麺。グループならタンスユクや焼き餃子を追加すると韓国中華らしい食事になります。"
      }
    ],
    cta: "メニュー写真を見て、Google Maps、Zalo、KakaoTalk、電話から予約や注文を確認できます。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-champong-korean-seafood-noodles",
    title: "ホーチミン チャンポン | 韓国式海鮮ラーメン Jjambbong",
    description:
      "ホーチミンでチャンポン、韓国チャンポン、韓国式海鮮ラーメン、jjambbong、champong を探す方向けの DOYA JJAMBBONG 第1郡ガイド.",
    eyebrow: "ホーチミン チャンポン",
    date: seoExpansionDate,
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong.jpg",
    imageAlt: "ホーチミン1区の韓国式チャンポン DOYA jjambbong",
    keywords: [
      "ホーチミン チャンポン",
      "韓国チャンポン ホーチミン",
      "辛いチャンポン ホーチミン",
      "韓国式海鮮ラーメン ホーチミン",
      "Jjambbong Ho Chi Minh",
      "Champong Ho Chi Minh",
      "辛い海鮮麺 ホーチミン"
    ],
    intro:
      "日本語ではチャンポン、英語では champong、jjamppong、jjambbong と検索されることがあります。DOYA JJAMBBONG はホーチミン1区で韓国式の辛い海鮮麺を提供しています.",
    sections: [
      {
        heading: "チャンポンは韓国中華の辛い海鮮麺",
        body:
          "DOYA のチャンポンは、赤い辛口スープ、海鮮、野菜、韓国中華の香りを合わせた一杯です。日本の長崎ちゃんぽんとは違い、韓国式の辛いスープ麺です。"
      },
      {
        heading: "検索表記をまとめて拾う",
        body:
          "ホーチミン チャンポン、韓国式海鮮ラーメン、jjambbong、champong は、旅行者が同じ料理を探す時に使う表記です。ページ内で自然に接続しています。"
      },
      {
        heading: "辛さが不安な時",
        body:
          "辛い料理が苦手な方は、ジャージャー麺やタンスユクと組み合わせると食べやすくなります。グループなら辛い麺と辛くない麺を一緒に注文できます。"
      }
    ],
    cta: "チャンポンの詳細ページで写真、メニュー、場所を確認してから来店できます。"
  },
  {
    locale: "ja",
    slug: "ho-chi-minh-jajangmyeon-korean-black-bean-noodles",
    title: "ホーチミン ジャージャー麺 | 韓国式 Jajangmyeon と Mi Tuong Den",
    description:
      "ホーチミンで韓国式ジャージャー麺、Jajangmyeon、Korean black bean noodles、mi tuong den を探す方へ。DOYA は第1郡にあります.",
    eyebrow: "韓国式ジャージャー麺",
    date: seoExpansionDate,
    readTime: "4 min",
    image: "/images/menu/doya-jajangmyeon.jpg",
    imageAlt: "ホーチミン第1郡 DOYA 韓国式ジャージャー麺 jajangmyeon",
    keywords: [
      "ホーチミン ジャージャー麺",
      "韓国ジャージャー麺 ホーチミン",
      "韓国式ジャージャー麺 ホーチミン",
      "Jajangmyeon Ho Chi Minh",
      "Korean black bean noodles",
      "Mi tuong den 韓国式"
    ],
    intro:
      "韓国式ジャージャー麺は、黒味噌ソースで食べる韓国中華の定番麺です。ベトナムでは mi tuong den と検索されることもあり、DOYA では同じ料理として案内しています.",
    sections: [
      {
        heading: "辛くない韓国中華メニュー",
        body:
          "ジャージャー麺はチャンポンのような辛いスープではなく、黒豆味噌ソースのまろやかな麺です。辛いものが苦手な方や家族連れにも選びやすいメニューです。"
      },
      {
        heading: "Jajangmyeon と mi tuong den",
        body:
          "Jajangmyeon は韓国語由来の表記で、mi tuong den はベトナムで検索されやすい表記です。ホーチミンで探す時は両方のキーワードが役に立ちます。"
      },
      {
        heading: "おすすめの食べ方",
        body:
          "ジャージャー麺にはタンスユク、焼き餃子、チャンポンがよく合います。辛くない麺と辛いスープ麺を一緒に頼むとバランスが良いです。"
      }
    ],
    cta: "ジャージャー麺ページとメニュー詳細で、写真、価格、場所、注文方法を確認できます。"
  },
  {
    locale: "ja",
    slug: "ben-thanh-bui-vien-korean-late-night-food",
    title: "ベンタイン市場・ブイビエン近くの深夜韓国料理 | DOYA JJAMBBONG",
    description:
      `ベンタイン市場、ブイビエン、ホーチミン1区で深夜の韓国料理、チャンポン、飲んだ後の辛い海鮮麺を探す方へ。DOYA は${site.openingHoursText.ja}営業.`,
    eyebrow: "深夜の韓国料理",
    date: seoExpansionDate,
    modifiedDate: "2026-12-18",
    readTime: "4 min",
    image: "/images/menu/doya-seafood-jjambbong-soup.jpg",
    imageAlt: "ベンタイン市場とブイビエン近くの深夜韓国料理 DOYA チャンポン鍋",
    keywords: [
      "ホーチミン 深夜 韓国料理",
      "ブイビエン 韓国料理",
      "ベンタイン市場 韓国料理",
      "ホーチミン 夜食 韓国料理",
      "飲んだ後 食事 ホーチミン",
      "ホーチミン 辛い海鮮麺",
      "late night Korean food Saigon"
    ],
    intro:
      "ホーチミン旅行中、夜遅めに熱いスープや辛い麺が食べたくなることがあります。DOYA JJAMBBONG は1区中心部で、夕食、夜食、飲んだ後の食事に使いやすい韓国中華レストランです.",
    sections: [
      {
        heading: "ベンタイン市場・ブイビエンからアクセスしやすい",
        body:
          "観光や夜の外出の後、Google Maps で 77I Bui Thi Xuan を開けばルートを確認できます。ホテル街や中心部から移動しやすい場所です。"
      },
      {
        heading: "夜食に合うメニュー",
        body:
          "温かいスープならチャンポンやチャンポン鍋、辛くない料理ならジャージャー麺。グループならタンスユクや焼き餃子を追加すると満足感があります。"
      },
      {
        heading: "遅い時間は事前確認がおすすめ",
        body:
          `営業時間は ${site.openingHoursText.ja} ですが、遅い時間の来店や持ち帰りは Zalo、KakaoTalk、電話で先に確認すると安心です。`
      }
    ],
    cta: "場所ページから Google Maps を開き、来店前に電話や Zalo で確認できます。"
  }
];

export function getBlogPosts(locale: Locale) {
  return blogPosts.filter((post) => post.locale === locale);
}

export function getBlogPost(locale: Locale, slug: string) {
  return blogPosts.find((post) => post.locale === locale && post.slug === slug);
}

export function getBlogAlternatePosts(post: BlogPost) {
  if (!post.alternateGroup) return [];
  return blogPosts.filter((candidate) => candidate.alternateGroup === post.alternateGroup);
}

export function blogPath(locale: Locale, slug?: string) {
  return slug ? `/${locale}/blog/${slug}` : `/${locale}/blog`;
}
