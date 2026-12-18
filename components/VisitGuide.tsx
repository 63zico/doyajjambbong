import Image from "next/image";
import { visitTips } from "@/data/visitTips";
import { Locale, site } from "@/lib/site";

const guides = {
  ko: [
    "호치민 1군 도야짬뽕 방문 가이드",
    ["여행객 추천 메뉴 TOP 5", "① 얼큰한 국물이 당기면 해물짬뽕\n② 진한 소스를 비벼 먹는 짜장면\n③ 나눠 먹기 좋은 새콤달콤한 탕수육\n④ 면 대신 새우볶음밥\n⑤ 바삭한 한 입을 더하려면 군만두"],
    ["짜장면과 짬뽕 먹는 법", "짜장면은 바닥의 면을 들어 올리며 소스가 고루 묻게 비벼 보세요. 짬뽕은 뜨거운 국물을 숟가락으로 조금 식혀 맛본 뒤 면과 해물을 번갈아 드세요."],
    ["1인·2인·4인 주문 예시", "1인 — 해물짬뽕 또는 새우볶음밥\n2인 — 짜장면과 짬뽕 한 그릇씩, 군만두는 함께\n4인 — 짬뽕 두 그릇, 짜장면, 새우볶음밥에 탕수육을 더해 나눠 보세요. 식사량에 맞춰 조절하세요."],
    ["방문객이 남긴 후기", "2026년 9월 트립어드바이저에 올라온 한 후기에서는 짬뽕 국물이 뜨겁고 적당히 매웠으며, 쫄깃한 면이 해물과 잘 어울렸다고 합니다."],
    ["오토바이는 어디에 세우나요?", "출발 전 전화나 Zalo로 주차 가능 여부와 요금을 확인하세요. 도착하면 직원에게 주차 위치를 물어보세요."],
    ["근처 호텔에서 오는 길", "호텔 입구를 출발지로 설정하고 아래 지도에서 77I Bùi Thị Xuân을 확인하세요. 도보라면 횡단보도가 있는 길을 고르고, Grab 이용 시 기사에게 아래 주소를 보여주세요."],
    ["알레르기와 식재료", "새우볶음밥에는 새우와 계란이 들어가고 짜장 소스가 곁들여집니다. 알레르기가 있다면 주문 전에 해당 재료를 알려 국물·소스 성분과 튀김기 공유 여부를 확인하세요. 교차 접촉을 배제할 수 없습니다."],
    ["자주 묻는 질문", "월요일 밤에도 영업하나요? 월요일 21:30에 마감하고 화요일 10:30에 다시 엽니다.\n포장은 어떻게 문의하나요? 전화나 Zalo로 메뉴명과 수량, 희망 픽업 시간을 알려주세요."],
    "메뉴 보기","지도 열기","전화 문의","FAQ 전체 보기"
  ],
  vi: [
    "Lần đầu đến DOYA Quận 1",
    ["Top 5 món gợi ý cho khách du lịch","① Mì cay hải sản nếu thích nước dùng cay\n② Mì tương đen trộn sốt đậm đà\n③ Thịt heo chiên sốt chua ngọt để ăn chung\n④ Cơm chiên tôm nếu muốn đổi món\n⑤ Mandu chiên giòn để ăn kèm"],
    ["Cách thưởng thức hai món mì","Gắp mì từ dưới lên rồi trộn cho tương đen phủ đều từng sợi. Với jjambbong, múc một thìa nước dùng, để nguội bớt rồi nếm thử. Ăn xen kẽ mì và hải sản."],
    ["Gợi ý cho 1, 2 hoặc 4 người","1 người — Mì cay hải sản hoặc cơm chiên tôm.\n2 người — Một mì tương đen, một mì cay và mandu chiên ăn chung.\n4 người — Hai mì cay, một mì tương đen, một cơm chiên tôm và thịt heo chiên sốt chua ngọt. Điều chỉnh theo sức ăn."],
    ["Cảm nhận của thực khách","Trong một đánh giá trên Tripadvisor tháng 9/2026, một thực khách nhận xét nước dùng jjambbong nóng, cay vừa và sợi mì dai hợp với hải sản."],
    ["Gửi xe máy ở đâu?","Gọi điện hoặc nhắn Zalo trước khi đi để hỏi còn chỗ và phí gửi xe. Khi đến, hãy nhờ nhân viên chỉ chỗ đỗ."],
    ["Từ khách sạn gần quán","Chọn cổng khách sạn làm điểm đi và kiểm tra điểm đến 77I Bùi Thị Xuân trên bản đồ. Nếu đi bộ, chọn đường có vạch qua đường. Nếu đi Grab, cho tài xế xem địa chỉ bên dưới."],
    ["Thành phần và dị ứng","Cơm chiên tôm có tôm, trứng và sốt tương đen ăn kèm. Hãy báo rõ dị ứng trước khi gọi món, hỏi về nước dùng, sốt và việc dùng chung bếp chiên. Vẫn có nguy cơ tiếp xúc chéo với chất gây dị ứng."],
    ["Câu hỏi thường gặp","Tối thứ Hai quán mở đến mấy giờ? Quán đóng lúc 21:30 và mở lại lúc 10:30 thứ Ba.\nMuốn mua mang đi? Gọi hoặc nhắn Zalo tên món, số lượng và giờ muốn nhận."],
    "Xem thực đơn","Mở bản đồ","Gọi quán","Xem thêm câu hỏi"
  ],
  en: [
    "Your first visit to DOYA in District 1",
    ["Top 5 picks for travellers","① Seafood jjambbong for spicy broth\n② Jajangmyeon for noodles in rich black bean sauce\n③ Sweet and sour pork to share\n④ Shrimp fried rice for a rice main\n⑤ Fried mandu for a crisp side"],
    ["How to enjoy the noodles","Lift the noodles from the bottom and fold them through the black bean sauce until evenly coated. For jjambbong, let a spoonful of hot broth cool before tasting it, then alternate bites of noodles and seafood."],
    ["Ordering for 1, 2 or 4","Solo — Seafood jjambbong or shrimp fried rice.\nTwo — One jajangmyeon and one jjambbong with fried mandu to share.\nFour — Two jjambbong, one jajangmyeon, one shrimp fried rice and sweet and sour pork. Adjust to your appetites."],
    ["A guest’s experience","In a September 2026 Tripadvisor review, one diner described the jjambbong broth as hot and moderately spicy and liked how the chewy noodles paired with the seafood."],
    ["Where can I park a motorbike?","Call or message on Zalo before leaving to check space and fees. Ask staff where to park when you arrive."],
    ["From a nearby hotel","Set your hotel entrance as the starting point and check that the map destination is 77I Bùi Thị Xuân. On foot, choose a route with marked crossings. Taking Grab? Show your driver the address below."],
    ["Ingredients and allergies","Shrimp fried rice includes shrimp and egg with black bean sauce alongside. Tell staff about any allergies before ordering. Ask about broth, sauces and shared fryers. Cross-contact is possible."],
    ["Frequently asked questions","Open on Monday night? We close at 21:30 on Monday and reopen at 10:30 on Tuesday.\nOrdering takeaway? Call or send the dishes, quantities and preferred pickup time via Zalo."],
    "View menu","Open map","Call DOYA","More FAQs"
  ],
  zh: [
    "初次到访胡志明市第1郡 DOYA",
    ["游客推荐菜 TOP 5","① 喜欢辣汤选海鲜辣汤面\n② 喜欢浓酱选韩式炸酱面\n③ 适合分享的韩式糖醋肉\n④ 想吃米饭选虾仁炒饭\n⑤ 香脆的煎炸饺子配餐"],
    ["两种面的吃法","吃炸酱面时，从碗底挑起面条，反复拌匀，让每根面条都裹上酱汁。吃海鲜辣汤面时，先舀一小勺汤，稍凉后尝一尝，再交替品尝面条和海鲜。"],
    ["1人、2人和4人怎么点","1人 — 海鲜辣汤面或虾仁炒饭。\n2人 — 炸酱面和辣汤面各一碗，再分享一份炸饺。\n4人 — 两碗辣汤面、一碗炸酱面、一份虾仁炒饭，加一份糖醋肉。可按食量调整。"],
    ["食客分享","一位食客在2026年9月的 Tripadvisor 评论中提到，海鲜辣汤面的汤很热，辣度适中，有嚼劲的面条与海鲜很搭。"],
    ["摩托车停在哪里？","出发前请致电或通过 Zalo 确认是否有车位及停车费用。到店后请向店员询问停车位置。"],
    ["从附近酒店出发","将酒店入口设为起点，确认地图上的目的地是 77I Bùi Thị Xuân。步行时选择有人行横道的路线。乘坐 Grab 时可向司机出示下方地址。"],
    ["食材与过敏提示","虾仁炒饭含虾和鸡蛋，另配炸酱。如有食物过敏，请在点餐前告知店员，询问汤底、酱汁成分以及是否共用炸锅。无法排除过敏原交叉接触的可能。"],
    ["常见问题","周一晚上营业吗？周一21:30打烊，周二10:30恢复营业。\n如何咨询外带？请致电或通过 Zalo 告知菜名、数量和希望取餐的时间。"],
    "查看菜单","打开地图","致电餐厅","更多常见问题"
  ],
  ja: [
    "ホーチミン1区のDOYAへ初めてお越しの方へ",
    ["旅行中におすすめの5品","① 辛いスープなら海鮮チャンポン\n② 濃厚なタレを絡めるチャジャンミョン\n③ 取り分けやすい韓国風酢豚\n④ ご飯ものならエビ炒飯\n⑤ サクッとした揚げ餃子をもう一品"],
    ["麺の楽しみ方","チャジャンミョンは器の底から麺を持ち上げ、タレを全体に絡めます。チャンポンはスープをひとさじ取って少し冷ましてから味わい、麺と魚介を交互に楽しんでみてください。"],
    ["1人・2人・4人の注文例","1人 — 海鮮チャンポンかエビ炒飯。\n2人 — チャジャンミョンとチャンポンを1杯ずつ、揚げ餃子をシェア。\n4人 — チャンポン2杯、チャジャンミョン1杯、エビ炒飯と韓国風酢豚を各1皿。食欲に合わせて調整してください。"],
    ["お客様の感想","2026年9月のTripadvisorの口コミでは、チャンポンのスープは熱々でほどよく辛く、弾力のある麺が魚介によく合うと紹介されています。"],
    ["バイクの駐輪場所は？","出発前に電話かZaloで空き状況と料金をご確認ください。到着したらスタッフに駐輪場所をお尋ねください。"],
    ["近くのホテルからの行き方","ホテルの入口を出発地にし、地図の目的地が77I Bùi Thị Xuânになっているかご確認ください。徒歩なら横断歩道のあるルートを選び、Grabなら下の住所を運転手にお見せください。"],
    ["食材とアレルギー","エビ炒飯にはエビと卵を使い、チャジャンソースを添えています。アレルギーがある方は注文前にスタッフに伝え、スープやソースの原材料、揚げ油の共用についてご確認ください。アレルゲンの混入は否定できません。"],
    ["よくある質問","月曜の夜は営業していますか？月曜は21:30に閉店し、火曜は10:30に開店します。\n持ち帰りの相談は？電話かZaloで料理名、数量、希望の受け取り時間をお知らせください。"],
    "メニュー","地図を開く","電話する","よくある質問一覧"
  ]
} as const;

const ids = ["top-five", "noodles", "groups", "guest-review", "parking", "directions", "allergies", "questions"];
const dishes = ["seafood-jjambbong", "jajangmyeon", "tangsuyuk", "shrimp-fried-rice", "fried-mandu"];
const phrases = [
  "",
  "Cho mình xin để riêng sốt chua ngọt được không ạ?",
  "Cho mình xin thêm bát nhỏ để chia mì được không ạ?",
  "",
  "Cho mình hỏi chỗ gửi xe máy ở đâu, phí bao nhiêu và mấy giờ phải lấy xe ạ?",
  "Cho mình đến DOYA JJAMBBONG, 77I đường Bùi Thị Xuân, Quận 1, TP. Hồ Chí Minh nhé.",
  "Mình bị dị ứng tôm. Nước dùng hoặc sốt có tôm không ạ? Quán có dùng chung dầu chiên với tôm không ạ?",
  "Tối nay lúc 7 giờ, quán còn bàn cho 4 người không ạ?"
];
const phraseLabel = {ko:"직원이나 기사에게 보여주세요", en:"Show this in Vietnamese", vi:"Câu hỏi gợi ý", ja:"ベトナム語で伝える", zh:"可出示以下越南语"};
const translations = [
  "", "탕수육 소스를 따로 받을 수 있을까요?", "면을 나눠 먹을 작은 그릇을 더 받을 수 있을까요?", "",
  "오토바이는 어디에 세우고, 요금은 얼마이며, 몇 시까지 찾아야 하나요?",
  "호치민 1군 부이티쑤언 거리 77I 도야짬뽕으로 가 주세요.",
  "새우 알레르기가 있습니다. 육수나 소스에 새우가 들어가나요? 새우를 튀기는 기름을 같이 쓰나요?",
  "오늘 저녁 7시에 네 명이 앉을 자리가 있나요?"
];

export function VisitGuide({ locale, reviewOnly = false }: { locale: Locale; reviewOnly?: boolean }) {
  const [title, top, how, groups, review, parking, hotel, allergy, faq, menu, map, call, more] = guides[locale];
  const rows = reviewOnly ? [review] : [top, how, groups, review, parking, hotel, allergy, faq];
  return (
    <section className="bg-cream" id="visit-guide">
      <div className="mx-auto max-w-7xl px-4 py-12">
        {reviewOnly ? <h2 className="mb-6 text-2xl font-black text-ink">{review[0]}</h2> : <h1 className="mb-6 text-3xl font-black text-ink">{title}</h1>}
        {!reviewOnly && <>
          <p className="font-bold text-chili">{site.openingHoursText[locale]}</p>
          <p className="mt-2">{site.address}</p>
          <nav className="my-6 flex flex-wrap gap-2">
            {rows.map(([heading], i) => <a key={heading} href={`#${ids[i]}`} className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-sm font-bold hover:text-chili">{heading}</a>)}
          </nav>
        </>}
        <div className="space-y-5">
          {rows.map(([heading, body], i) => (
            <article key={heading} id={reviewOnly ? undefined : ids[i]} className="scroll-mt-40 rounded-xl border border-ink/10 bg-white p-5 md:p-8">
              {!reviewOnly && <h2 className="mb-4 text-xl font-black text-ink"><span className="mr-3 text-chili">0{i+1}</span>{heading}</h2>}
              {!reviewOnly && i === 0 ?
                <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                  {body.split("\n").map((dish, n) => <figure key={dish}>
                    <Image src={`/images/menu/doya-${dishes[n]}.jpg`} width={400} height={300} className="aspect-[4/3] w-full rounded-lg object-cover" alt={dish.slice(2)} />
                    <figcaption className="mt-2 text-sm font-bold">{dish}</figcaption>
                  </figure>)}
                </div> :
                <p className="max-w-3xl whitespace-pre-line leading-8 text-ink">{body}</p>}
              {!reviewOnly && <p className="mt-4 max-w-3xl whitespace-pre-line leading-8 text-ink/80">{visitTips[locale][i]}</p>}
              {heading === review[0] && <a className="mt-3 inline-block text-chili underline" href={site.links.tripAdvisor}>Tripadvisor · Departure35667032731</a>}
              {!reviewOnly && phrases[i] && <div className="mt-4 max-w-3xl rounded-lg bg-cream p-4">
                <p className="text-sm font-bold text-chili">{phraseLabel[locale]}</p>
                {locale === "ko" && <p className="mt-2">{translations[i]}</p>}
                <p lang="vi" className="mt-2 font-medium">{phrases[i]}</p>
              </div>}
              {!reviewOnly && i === 5 && <a className="mt-4 block font-bold text-chili underline" href={site.links.googleMaps}>{map} · {site.address}</a>}
              {!reviewOnly && (i === 4 || i === 7) && <a className="mt-4 block font-bold text-chili underline" href={site.links.delivery}>Zalo · {site.phone}</a>}
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-5 font-bold text-chili underline">
          <a href={`/${locale}/menu`}>{menu}</a>
          <a href={site.links.googleMaps}>{map}</a>
          <a href={`tel:${site.phone}`}>{call} · {site.phone}</a>
          <a href={site.links.delivery}>Zalo</a>
          <a href={`/${locale}/faq`}>{more}</a>
        </div>
      </div>
    </section>
  );
}
