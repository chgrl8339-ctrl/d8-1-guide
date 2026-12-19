// D-8-1 (법인투자) Interactive Guide, Restricted Industries & Self-Check (MN / VI / EN / RU / KO / MY / BN)

const DATA = {
  mn: {
    langName: "Монгол",
    flag: "🇲🇳",
    badge: "📘 Солонгос улсын хууль дүрэм",
    title: "D-8-1 Корпорацын хөрөнгө оруулалтын виз",
    subtitle: "БНСУ-д хуулийн этгээд (компани) байгуулж хөрөнгө оруулах визний гарын авлага",
    agencyBanner: "💼 Та хөрөнгө оруулалтын болзлоо хангаж байвал бид таны өмнөөс бүх материал бэлдэж иммигрэшнд таны өмнөөс виз хүсэж виз зөвшөөрсөн тохиолдолд кодон виз тань руу явуулна.",
    tabs: [
      { id: "overview", label: "📋 Ерөнхий" },
      { id: "industries", label: "🚫 Хязгаарлагдмал салбар" },
      { id: "check", label: "✅ Өөрийгөө шалгах" },
      { id: "docs", label: "📄 Бичиг баримт" }
    ],
    heroCards: [
      { icon: "💰", label: "Хөрөнгө оруулалтын доод хэмжээ", value: "100 сая воноос дээш бөгөөд тухайн компанийн саналын эрхтэй хувьцааны 10%-иас дээш эзэмших (эсвэл хувьцаа эзэмшиж удирдах албан тушаалтнаар томилогдох гэрээтэй байх)" },
      { icon: "👤", label: "Хамрагдах хүн", value: "Гадаадын хөрөнгө оруулалттай БНСУ-ын байгуулагдсан компанийн удирдлага, менежмент, үйлдвэрлэл, технологи, судалгааны зайлшгүй шаардлагатай мэргэжилтэн (Дотоодоос ажилд авсан хүн хамаарахгүй)" },
      { icon: "👥", label: "Хөрөнгө оруулалтад ногдох квот", value: "100 сая вон тутамд 1 хүн (Нэмэлтээр: жилийн татвар 100 сая₩ тутамд 1, 6+ сар ажилласан Солонгос ажилтан 3 хүн тутамд 1, жилийн борлуулалт/тоног төхөөрөмжийн хөрөнгө оруулалт 1 тэрбум₩ тутамд 1)" },
      { icon: "🛂", label: "Виз олгох журам", value: "Виз олгох зөвшөөрлийн гэрчилгээ (사증발급인정서 · кодон виз) гарсны дараа паспортын хүчинтэй хугацаа 6 сараас дээш бол Элчин сайдын яамаар виз авна" }
    ],
    reqSectionTitle: "📌 Гол шаардлага ба анхаарах зүйлс",
    requirements: [
      { code: "1", title: "Байгуулагдсан компани + 100 сая₩ хөрөнгө оруулалт бүрэн орсон байх", desc: "「Гадаадын хөрөнгө оруулалтыг дэмжих хууль」-ийн дагуу бүртгэл нь дууссан БНСУ-ын хуулийн этгээд байх бөгөөд 100 сая воноос дээш хөрөнгө оруулалтыг бүрэн оруулсан тохиолдолд зөвшөөрнө." },
      { code: "2", title: "Хувьцааны 10%+ эсвэл удирдах ажилтны томилолт", desc: "Саналын эрхтэй хувьцааны 10%-иас дээш эзэмших, эсвэл хувьцаа эзэмшихийн зэрэгцээ удирдах албан тушаалтан томилох гэрээ байгуулсан байх." },
      { code: "3", title: "Бүсийн төв · Судалгаа хөгжлийн төвийн тусгай шаардлага", desc: "Бүсийн төв: хувьцааны 50%+ эзэмших, 10+ үндсэн ажилтантай байх. Судалгааны төв: 30%+ эзэмших, бакалавр + 3 жил туршлага эсвэл магистр+ зэрэгтэй 5+ судлаачтай байх." },
      { code: "4", title: "300 сая₩-оос доош хувийн хөрөнгө оруулагчийн нэмэлт шалгалт", desc: "Капитал ашиглалтын баримт (бараа, оффис засвар, дансны хуулга), бодит оффис байгаа баталгаа (түрээсийн гэрээ, фото зураг), тухайн салбарын туршлагын баримт шаардагдана." },
      { code: "5", title: "Төлөөлөгчөөр өргөдөл өгөх ба сүрьеэгийн шинжилгээ", desc: "Төлөөлөгч өргөдөл өгөхөд итгэмжлэл, ажлын тодорхойлолт, үнэмлэхний хуулбар хэрэгтэй. Элчин сайдын яамаар виз мэдүүлэх үед шаардлагатай бол итгэмжлэгдсэн эмнэлгийн сүрьеэгийн шинжилгээ өгнө." }
    ],
    tipTitle: "💡 Бэлэн мөнгө болон эд хөрөнгийн хөрөнгө оруулалт",
    tips: [
      "Бэлэн мөнгөөр хөрөнгө оруулах: Монголын гааль эсвэл банкны гадаад валют гаргах зөвшөөрөл (хамаарах бол), мөнгө шилжүүлсэн баримт (송금확인증), валют худалдан авсан гэрчилгээ, гаалийн мэдүүлэг.",
      "Эд хөрөнгөөр хөрөнгө оруулах: Гаалийн ерөнхий газраас олгосон биет хөрөнгө оруулалт дууссан баталгаа, гаалийн импортын мэдүүлгийн хуулбар.",
      "Шалгалтын явцад зайлшгүй шаардлагатай гэж үзвэл төлөөлөгчөөр өргөдөл өгөхийг хязгаарлаж, бичиг баримт нэмэх эсвэл хасах боломжтой."
    ],
    indTitle: "🚫 Гадаадын иргэнд хязгаарлагдмал ба хориотой салбарууд",
    indIntro: "「Гадаадын хөрөнгө оруулалтыг дэмжих хууль」 болон Нэгдсэн мэдэгдлийн дагуу доорх салбаруудад хөрөнгө оруулах боломжгүй эсвэл хувьцааны хязгаарлалттай.",
    indGroups: [
      {
        tone: "red",
        title: "⛔ Бүрэн хориотой / Нээгдээгүй салбарууд (Хавсралт 1 · Нийт 50+ салбар)",
        items: [
          "Шуудан ба Санхүү: Улсын шуудан (61100), Төв банк (64110), Хөгжлийн банк (KDB·Eximbank), Хувь хүний болон бизнесийн даатгалын сан (65301·65302), Тэтгэврийн сан (84620), Санхүүгийн зах зээлийн удирдлага (66110), Вексель солилцох зэрэг санхүүгийн дэмжих үйлчилгээ (66199)",
          "Төрийн байгууллага ба Олон улсын байгууллага: Хууль тогтоох (84111), Засгийн газар·яамд (84112~84229), Гадаад харилцаа (84310), Батлан хамгаалах (84320), Шүүх (84401), Прокурор (84402), Хорих байгууллага (хувийн хорих газар зөвшөөрнө), Цагдаа (84404), Гал түймэр (84405), Нийгмийн хамгаалал (84500), Гадаад элчин сайдын яам·олон улсын байгууллага (99001·99009)",
          "Албан ёсны боловсролын байгууллага: Цэцэрлэг (85110), Бага (85120), Дунд (85211), Ахлах·тусгай мэргэжлийн сургууль (85212~85229), Коллеж (85301), Их сургууль (85302), Магистр·доктор (85303), Тусгай сургууль (85410). Жич: Насанд хүрэгчдэд зориулсан академи·дамжаа зөвшөөрнө",
          "Урлаг·Шашин·Нийгмийн байгууллага: Тайзны болон тайзны бус уран бүтээлчид (90131·90132), Үйлдвэрчний эвлэл (94200), Аж үйлдвэр·мэргэжлийн холбоо (94110·94120), Шашны байгууллага (Будда·Христ·Католик г.м 94911~94919), Улс төрийн нам (94920), Байгаль орчин·иргэний хөдөлгөөн (94931·94939)",
          "Нээгдээгүй 3 салбар (Нээлттэй бус — Огт зөвшөөрөхгүй): Цөмийн эрчим хүч үйлдвэрлэл (35111), Радио өргөн нэвтрүүлэг (60100), Газрын телевизийн өргөн нэвтрүүлэг (60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ Хязгаарлагдмал салбар ба Зөвшөөрөгдөх хувь хэмжээ (Хавсралт 2)",
        items: [
          "Хөдөө аж ахуй·Мал аж ахуй·Махны худалдаа: Үхрийн аж ахуй 50%-иас доош (01212), Махны бөөний худалдаа 50%-иас доош (46313), Үр тариа тариалах (01110 — цагаан будаа·арвай тариалахыг хориглоно)",
          "Эрчим хүч·Хими·Металл·Банк: Цахилгаан дамжуулах·түгээх·борлуулах 50%-иас доош бөгөөд Солонгос 1-р хувьцаа эзэмшигчээс бага байх (35120·35130), Усан·дулаан·нар·салхины цахилгаан станц (KEPCO-оос худалдан авах нийт хүчин чадлын 30%-иас доош), Цөмийн түлш үйлдвэрлэл·цацраг идэвхт хог хаягдал хориотой (20129·24219·38240), Дотоод банк (NongHyup·Suhyup Төв банк хасагдана)",
          "Агаар·Усан тээвэр: Дотоод усан замын зорчигч·ачаа тээвэр (50121·50122 — Солонгосын компанитай хамтарч 50%-иас доош), Олон улсын·дотоодын·жижиг агаарын тээвэр 50%-иас доош (51)",
          "Хэвлэл мэдээлэл: Сонин хэвлэл 50%-иас доош (өдөр тутмын сонин 30%-иас доош, 58121), Сэтгүүл·тогтмол хэвлэл 50%-иас доош (58122), Мэдээллийн агентлаг 25%-иас доош (63910)",
          "Өргөн нэвтрүүлэг·Харилцаа холбоо: Хөтөлбөр нийлүүлэгч 49% доош (ерөнхий суваг 20%, мэдээний суваг 10% доош, 60221), Кабелийн ТВ 49% доош (дамжуулах кабель 20%, 60222), Сансрын·IPTV 49% доош (мэдээ·ерөнхий 20%, 60229), Утастай·утасгүй·сансрын холбоо 49% доош (61210·61220·61299 — нэмүү өртөгт холбоо хязгааргүй)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 D-8-1 Виз шалгалтад бодитоор татгалзах / хатуу шалгах салбарууд",
        items: [
          "Нийтийн ёс суртахуун·эрүүл ахуй·аюулгүй байдалд сөрөг нөлөөтэй зугаа цэнгээн, мөрийтэй тоглоомын бизнес",
          "Бодит үйл ажиллагаагүйгээр зөвхөн виз авах зорилгоор байгуулсан хуурамч (хоосон) компани, дан үл хөдлөх хөрөнгө түрээслэх·худалдах бизнес",
          "Жижиг хоолны газар·дэлгүүр зэрэгт 300 сая₩-оос доош хөрөнгөөр орсон бол бодит оффис, хөрөнгө зарцуулалт, салбарын туршлагыг маш хатуу шалгадаг"
        ]
      }
    ],
    checkTitle: "✅ D-8-1 Визний өөрийгөө шалгах тест",
    checkIntro: "Доорх 7 асуултад Тийм / Үгүй гэж хариулж тэнцэх магадлалаа шалгаарай.",
    questions: [
      { id: "q1", text: "1. БНСУ-д хуулийн этгээд (компани) албан ёсоор байгуулагдаж дууссан уу?" },
      { id: "q2", text: "2. Нийт хөрөнгө оруулалтын хэмжээ 100 сая воноос дээш бөгөөд мөнгө/хөрөнгө нь бүрэн орсон уу?" },
      { id: "q3", text: "3. Та тухайн компанийн саналын эрхтэй хувьцааны 10%-иас дээш эзэмшдэг (эсвэл хувьцаа эзэмшиж удирдах албан тушаалтнаар томилогдох гэрээтэй) үү?" },
      { id: "q4", text: "4. Компани тань гадаадын хөрөнгө оруулалттай аж ахуйн нэгжийн гэрчилгээ (외국인투자기업등록증) авсан уу?" },
      { id: "q5", text: "5. Бизнес чиглэл тань гадаадын хөрөнгө оруулалтаас хасагдсан болон хязгаарлагдсан салбарт орохгүй юу?" },
      { id: "q6", text: "6. Хэрэв 300 сая воноос доош хувийн хөрөнгө оруулагч бол оффисын түрээсийн гэрээ, фото зураг, мөнгө зарцуулсан баримтаа бэлдэж чадах уу?" },
      { id: "q7", text: "7. Таны паспортын хүчинтэй хугацаа 6 сараас дээш байгаа юу?" }
    ],
    yesLabel: "Тийм",
    noLabel: "Үгүй",
    resultPassTitle: "🎉 Та D-8-1 визний үндсэн болзлыг хангаж байна!",
    resultPassDesc: "Таны хөрөнгө оруулалтын нөхцөл хангагдсан тул бид бүх материалыг бэлдэж, таны өмнөөс иммигрэшнд виз хүсэж зөвшөөрөгдвөл кодон виз илгээх боломжтой.",
    resultFailTitle: "⚠️ Анхаарах эсвэл нэмэлтээр шалгах зүйл байна",
    resultFailDesc: "Дутуу байгаа нөхцөлийг (жишээ нь хязгаарлагдмал салбар, 300 сая₩ доош баримт, гадаадын хөрөнгө оруулалтын бүртгэл) манай зөвлөхтэй холбогдож тодруулаарай.",
    resultProgress: "Хариулсан:",
    docsTitle: "📄 Бүрдүүлэх бичиг баримтын жагсаалт",
    docsIntro: "Бэлэн болсон бичиг баримтаа дарж тэмдэглээрэй. Дээр нь дарвал дэлгэрэнгүй тайлбар нээгдэнэ.",
    documents: [
      { id: "d1", title: "① Виз олгох зөвшөөрлийн өргөдөл (Маягт №21)", tip: "Уригдагчийн 3.5×4.5 см цагаан дэвсгэртэй цээж зураг 1 ширхэг наана. Солонгос эсвэл англиар бөглөнө." },
      { id: "d2", title: "② Паспортын хуулбар (Уригдагчийн)", tip: "Элчин сайдын яамаар виз мэдүүлэх үед хүчинтэй хугацаа 6 сараас дээш байх ёстой." },
      { id: "d3", title: "③ Бизнес эрхлэх гэрчилгээ · Компанийн бүртгэл · Хувьцаа эзэмшигчдийн бүртгэл", tip: "사업자등록증 са본, 법인등기사항전부증명서, 주식변동상황명세서 эх хувь." },
      { id: "d4", title: "④ Гадаадын хөрөнгө оруулалттай аж ахуйн нэгжийн гэрчилгээ (외국인투자기업등록증)", tip: "Банк болон KOTRA-гаар дамжуулан бүртгүүлсний дараа олгогдох гэрчилгээний хуулбар." },
      { id: "d5", title: "⑤ Томилолтын тушаал · Ажлын тодорхойлолт (Томилогдон ажиллах бол)", tip: "Гадаадын төв компани эсвэл гуравдагч улсын салбараас олгосон, томилолтын хугацааг заасан тушаал." },
      { id: "d6", title: "⑥ Хөрөнгө оруулалтын мөнгө/хөрөнгө оруулсан баримт", tip: "Бэлэн мөнгө: гадаад валют гаргах зөвшөөрөл, шилжүүлгийн баримт, валют арилжааны гэрчилгээ, гаалийн бичиг. Эд хөрөнгө: гаалийн баталгаа ба импортын гэрчилгээ." },
      { id: "d7", title: "⑦ 300 сая₩-оос доош хувийн хөрөнгө оруулагчийн нэмэлт баримт", tip: "Капитал зарцуулсан баримт (бараа, засвар, дансны хуулга) + Оффисын түрээсийн гэрээ ба гадна/дотор/хаягны зураг + Салбарын туршлагын бичиг (шаардлагатай бол)." },
      { id: "d8", title: "⑧ Төлөөлөгчөөр өгөх баримт болон эмнэлгийн бичиг (Хамаарах бол)", tip: "Итгэмжлэл, төлөөлөгчийн ажлын тодорхойлолт, үнэмлэхний хуулбар. Элчин дээр виз авахад сүрьеэгийн шинжилгээ (шаардлагатай улс/хүн)." }
    ],
    footerTitle: "다온행정사 · Виз ба Хуулийн Зөвлөгөө",
    footerDesc: "Компани байгуулах, хөрөнгө оруулалт бүртгүүлэх, кодон виз мэдүүлэхэд тусламж хэрэгтэй бол холбогдоорой.",
    callKr: "📞 Солонгос: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Монгол: 7212-0021 / 7255-1345",
    fbBtn: "📘 Солонгос улсын хууль дүрэм хуудас руу орох"
  },

  vi: {
    langName: "Tiếng Việt",
    flag: "🇻🇳",
    badge: "📘 DAON Visa",
    title: "Hướng dẫn visa đầu tư D-8-1",
    subtitle: "Visa đầu tư thành lập/góp vốn pháp nhân tại Hàn Quốc",
    agencyBanner: "💼 Nếu bạn đáp ứng đủ điều kiện đầu tư, chúng tôi sẽ chuẩn bị toàn bộ hồ sơ, thay mặt bạn nộp xin visa tại Cục Xuất nhập cảnh và gửi mã visa (e-visa) cho bạn ngay khi được duyệt.",
    tabs: [
      { id: "overview", label: "📋 Tổng quan" },
      { id: "industries", label: "🚫 Ngành hạn chế" },
      { id: "check", label: "✅ Tự kiểm tra" },
      { id: "docs", label: "📄 Hồ sơ" }
    ],
    heroCards: [
      { icon: "💰", label: "Mức đầu tư tối thiểu", value: "Từ 100 triệu KRW trở lên, sở hữu ≥10% cổ phần có quyền biểu quyết (hoặc sở hữu cổ phần kèm hợp đồng cử/bổ nhiệm quản lý)" },
      { icon: "👤", label: "Đối tượng áp dụng", value: "Nhân lực chuyên môn thiết yếu (lãnh đạo, quản lý cấp cao, chuyên gia) làm việc tại pháp nhân đầu tư nước ngoài ở Hàn Quốc (không áp dụng người tuyển tại Hàn Quốc)" },
      { icon: "👥", label: "Hạn mức nhân sự", value: "1 người / 100 triệu KRW đầu tư (Cấp thêm: 1 người / 100 triệu KRW nộp thuế/năm, 3 lao động Hàn Quốc làm ≥6 tháng, 1 tỷ KRW doanh thu/năm hoặc đầu tư thiết bị)" },
      { icon: "🛂", label: "Quy trình cấp visa", value: "Xin Giấy xác nhận cấp thị thực (사증발급인정서 · visa code). Hộ chiếu cần còn hạn ít nhất 6 tháng khi nộp tại Đại sứ quán" }
    ],
    reqSectionTitle: "📌 Điều kiện cốt lõi & Lưu ý",
    requirements: [
      { code: "1", title: "Pháp nhân đã thành lập + Hoàn tất góp vốn ≥100 triệu KRW", desc: "Chỉ áp dụng cho pháp nhân Hàn Quốc đã hoàn thành thủ tục thành lập theo Luật Xúc tiến Đầu tư Nước ngoài và đã chuyển đủ vốn từ 100 triệu KRW." },
      { code: "2", title: "Sở hữu ≥10% cổ phần hoặc hợp đồng bổ nhiệm quản lý", desc: "Nắm giữ từ 10% tổng số cổ phần có quyền biểu quyết trở lên, hoặc có cổ phần kèm hợp đồng cử/bổ nhiệm điều hành." },
      { code: "3", title: "Trụ sở khu vực & Trung tâm R&D", desc: "Trụ sở khu vực: ≥50% cổ phần và ≥10 nhân sự chuyên trách. Trung tâm R&D: ≥30% cổ phần và ≥5 nhà nghiên cứu (cử nhân + 3 năm KN hoặc thạc sĩ+)." },
      { code: "4", title: "Đầu tư cá nhân dưới 300 triệu KRW", desc: "Phải nộp thêm chứng từ sử dụng vốn (hóa đơn mua sắm, nội thất, sao kê ngân hàng), chứng minh văn phòng thực tế (hợp đồng thuê, ảnh biển hiệu/nội thất) và kinh nghiệm ngành." },
      { code: "5", title: "Nộp thay qua đại diện & Khám lao phổi", desc: "Khi ủy quyền nộp hồ sơ cần giấy ủy quyền, xác nhận công tác, bản sao CMND của người đại diện. Nộp tại ĐSQ có thể cần giấy khám lao phổi tại bệnh viện chỉ định." }
    ],
    tipTitle: "💡 Chứng minh nguồn vốn đầu tư",
    tips: [
      "Góp vốn tiền mặt: Giấy phép chuyển ngoại tệ của nước sở tại (nếu có), giấy xác nhận chuyển tiền, chứng nhận mua ngoại tệ, tờ khai hải quan.",
      "Góp vốn bằng hiện vật: Bản sao giấy xác nhận hoàn tất góp vốn hiện vật (Tổng cục Hải quan cấp) và tờ khai nhập khẩu.",
      "Cơ quan xét duyệt có thể hạn chế nộp thay hoặc yêu cầu bổ sung/giảm bớt giấy tờ tùy hồ sơ thực tế."
    ],
    indTitle: "🚫 Ngành nghề bị cấm & hạn chế đối với nhà đầu tư nước ngoài",
    indIntro: "Theo Luật Xúc tiến Đầu tư Nước ngoài và Thông báo hợp nhất của Bộ Công Thương Hàn Quốc, các ngành sau bị loại trừ hoặc giới hạn tỷ lệ vốn:",
    indGroups: [
      {
        tone: "red",
        title: "⛔ Ngành bị loại trừ & Chưa mở cửa (Phụ lục 1 · Hơn 50 ngành)",
        items: [
          "Bưu chính & Tài chính: Bưu chính công (61100), Ngân hàng trung ương (64110), Ngân hàng phát triển (KDB, Eximbank), Quỹ tương trợ cá nhân/doanh nghiệp (65301·65302), Quỹ hưu trí (84620), Quản lý thị trường tài chính (66110), Dịch vụ thanh toán hối phiếu (66199)",
          "Cơ quan nhà nước & Quốc tế: Lập pháp (84111), Hành chính trung ương·bộ ngành (84112~84229), Ngoại giao (84310), Quốc phòng (84320), Tòa án (84401), Viện kiểm sát (84402), Trại giam (trừ trại giam tư nhân), Công an (84404), Cứu hỏa (84405), An sinh xã hội (84500), Đại sứ quán & tổ chức quốc tế (99001·99009)",
          "Giáo dục chính quy: Mầm non (85110), Tiểu học (85120), THCS (85211), THPT & trường nghề (85212~85229), Cao đẳng (85301), Đại học (85302), Sau đại học (85303), Trường chuyên biệt (85410). (Trừ học viện/trung tâm đào tạo người lớn tư nhân)",
          "Nghệ thuật·Tôn giáo·Đoàn thể: Nghệ sĩ biểu diễn/không biểu diễn (90131·90132), Công đoàn (94200), Hiệp hội ngành nghề (94110·94120), Tổ chức tôn giáo (94911~94919), Đảng phái chính trị (94920), Tổ chức môi trường·dân sự (94931·94939)",
          "3 ngành chưa mở cửa tuyệt đối: Phát điện hạt nhân (35111), Phát thanh radio (60100), Truyền hình mặt đất (60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ Ngành hạn chế tỷ lệ vốn nước ngoài (Phụ lục 2)",
        items: [
          "Nông nghiệp & Thực phẩm: Chăn nuôi bò thịt <50% (01212), Bán buôn thịt <50% (46313), Trồng cây lương thực (01110 — trừ trồng lúa gạo và lúa mạch)",
          "Năng lượng·Hóa chất·Ngân hàng: Truyền tải·phân phối·bán điện <50% và thấp hơn cổ đông lớn nhất Hàn Quốc (35120·35130), Thủy/nhiệt/điện mặt trời/gió (mua KEPCO <30% tổng công suất), Cấm nhiên liệu hạt nhân & quản lý chất thải phóng xạ (20129·24219·38240), Ngân hàng nội địa (trừ NongHyup·Suhyup TW)",
          "Vận tải biển & Hàng không: Vận tải thủy nội địa <50% và phải liên doanh công ty Hàn Quốc (50121·50122), Hàng không quốc tế/nội địa/nhỏ <50% (51)",
          "Báo chí & Tin tức: Xuất bản báo <50% (báo ngày <30%, 58121), Tạp chí <50% (58122), Hãng thông tấn <25% (63910)",
          "Truyền hình & Viễn thông: Cung cấp chương trình ≤49% (kênh tổng hợp ≤20%, tin tức ≤10%, 60221), Truyền hình cáp ≤49% (tiếp sóng ≤20%, 60222), Vệ tinh/IPTV ≤49% (tổng hợp/tin tức ≤20%, 60229), Viễn thông có dây/không dây/vệ tinh ≤49% (61210·61220·61299 — dịch vụ giá trị gia tăng không hạn chế)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 Ngành bị siết chặt khi xét visa D-8-1 thực tế",
        items: [
          "Kinh doanh giải trí người lớn, cờ bạc hoặc ngành ảnh hưởng trật tự công cộng và thuần phong mỹ tục",
          "Lập công ty ma hoặc chỉ cho thuê/mua bán bất động sản đơn thuần để lấy visa mà không có hoạt động thực tế",
          "Đầu tư cá nhân dưới 300 triệu KRW vào nhà hàng nhỏ, bán lẻ bị kiểm tra rất kỹ về mặt bằng, vốn sử dụng và kinh nghiệm"
        ]
      }
    ],
    checkTitle: "✅ Tự kiểm tra điều kiện Visa D-8-1",
    checkIntro: "Chọn Có / Không cho 7 câu hỏi dưới đây để đánh giá nhanh khả năng đậu visa.",
    questions: [
      { id: "q1", text: "1. Pháp nhân (công ty) tại Hàn Quốc đã được thành lập hoàn tất chưa?" },
      { id: "q2", text: "2. Tổng vốn đầu tư đạt từ 100 triệu KRW trở lên và đã chuyển/góp đủ chưa?" },
      { id: "q3", text: "3. Bạn sở hữu ≥10% cổ phần có quyền biểu quyết (hoặc có cổ phần kèm hợp đồng bổ nhiệm quản lý)?" },
      { id: "q4", text: "4. Công ty đã được cấp Giấy chứng nhận doanh nghiệp đầu tư nước ngoài (외국인투자기업등록증) chưa?" },
      { id: "q5", text: "5. Ngành nghề kinh doanh không thuộc danh mục cấm hoặc vượt giới hạn vốn nước ngoài?" },
      { id: "q6", text: "6. Nếu đầu tư cá nhân dưới 300 triệu KRW, bạn có đủ hợp đồng thuê văn phòng, ảnh và chứng từ sử dụng vốn?" },
      { id: "q7", text: "7. Hộ chiếu của bạn còn hạn ít nhất 6 tháng trở lên không?" }
    ],
    yesLabel: "Có",
    noLabel: "Không",
    resultPassTitle: "🎉 Bạn đáp ứng các điều kiện cơ bản của visa D-8-1!",
    resultPassDesc: "Chúng tôi có thể chuẩn bị toàn bộ hồ sơ, thay mặt bạn nộp xin visa tại Cục Xuất nhập cảnh và gửi mã visa khi được duyệt.",
    resultFailTitle: "⚠️ Cần kiểm tra hoặc bổ sung thêm điều kiện",
    resultFailDesc: "Hãy liên hệ tư vấn để kiểm tra mục còn thiếu (ngành nghề hạn chế, chứng từ vốn dưới 300 triệu KRW hoặc đăng ký doanh nghiệp FDI).",
    resultProgress: "Đã trả lời:",
    docsTitle: "📄 Danh sách hồ sơ cần chuẩn bị",
    docsIntro: "Chạm để đánh dấu hồ sơ đã chuẩn bị xong và xem hướng dẫn chi tiết.",
    documents: [
      { id: "d1", title: "① Đơn xin cấp Giấy xác nhận thị thực (Mẫu số 21)", tip: "Dán 1 ảnh thẻ 3.5×4.5cm nền trắng, điền bằng tiếng Hàn hoặc tiếng Anh." },
      { id: "d2", title: "② Bản sao hộ chiếu (Người được mời)", tip: "Hộ chiếu phải còn hạn tối thiểu 6 tháng khi nộp tại Đại sứ quán." },
      { id: "d3", title: "③ ĐKKD · Đăng ký pháp nhân · Sổ cổ đông", tip: "Bản sao ĐKKD, Giấy chứng nhận đăng ký pháp nhân toàn phần, Bản gốc sao kê biến động cổ phần." },
      { id: "d4", title: "④ Giấy chứng nhận doanh nghiệp ĐTNN (외국인투자기업등록증)", tip: "Bản sao giấy chứng nhận cấp sau khi hoàn tất đăng ký đầu tư." },
      { id: "d5", title: "⑤ Quyết định cử công tác & Xác nhận việc làm (Nếu là nhân sự biệt phái)", tip: "Do công ty mẹ ở nước ngoài hoặc chi nhánh nước thứ 3 cấp, ghi rõ thời hạn biệt phái." },
      { id: "d6", title: "⑥ Chứng từ chuyển vốn đầu tư", tip: "Tiền mặt: giấy phép ngoại hối, giấy chuyển tiền, chứng nhận đổi ngoại tệ, tờ khai hải quan. Hiện vật: xác nhận hải quan & tờ khai nhập khẩu." },
      { id: "d7", title: "⑦ Hồ sơ bổ sung cho nhà đầu tư cá nhân dưới 300 triệu KRW", tip: "Chứng từ sử dụng vốn + Hợp đồng thuê văn phòng & ảnh chụp + Giấy tờ kinh nghiệm ngành liên quan (nếu yêu cầu)." },
      { id: "d8", title: "⑧ Hồ sơ ủy quyền đại diện & Giấy khám lao phổi (Nếu áp dụng)", tip: "Giấy ủy quyền, xác nhận công tác, bản sao CMND người nộp thay. Khám lao phổi tại bệnh viện chỉ định khi nộp tại ĐSQ." }
    ],
    footerTitle: "다온행정사 · Tư vấn Visa & Pháp lý",
    footerDesc: "Hỗ trợ thành lập công ty, đăng ký FDI và xin mã visa D-8-1 trọn gói.",
    callKr: "📞 Tiếng Hàn: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Tiếng Mông Cổ: 7212-0021 / 7255-1345",
    fbBtn: "📘 Trang Facebook Солонгос улсын хууль дүрэм"
  },

  en: {
    langName: "English",
    flag: "🇺🇸",
    badge: "📘 DAON Visa",
    title: "D-8-1 Corporate Investor Visa Guide",
    subtitle: "Visa guide for foreign investment in a Korean corporation",
    agencyBanner: "💼 If you meet the investment requirements, we prepare all documents on your behalf, apply to Korean Immigration for you, and send your visa grant code (e-visa) once approved.",
    tabs: [
      { id: "overview", label: "📋 Overview" },
      { id: "industries", label: "🚫 Restricted Sectors" },
      { id: "check", label: "✅ Self-Check" },
      { id: "docs", label: "📄 Documents" }
    ],
    heroCards: [
      { icon: "💰", label: "Minimum Investment", value: "KRW 100M+ with ≥10% of voting shares (or owning shares plus an executive dispatch/appointment agreement)" },
      { icon: "👤", label: "Eligible Applicants", value: "Essential skilled personnel (executives, senior managers, specialists) in management, production, tech, or R&D at an FDI Korean corporation (hires inside Korea excluded)" },
      { icon: "👥", label: "Quota per Investment", value: "1 person per KRW 100M invested (Additional quota: +1 per KRW 100M annual tax paid, +1 per 3 Korean staff employed 6+ mos, +1 per KRW 1B annual sales or facility investment)" },
      { icon: "🛂", label: "Visa Issuance", value: "Apply for Certificate of Visa Eligibility (visa code). Passport must be valid for at least 6 months when applying at an embassy" }
    ],
    reqSectionTitle: "📌 Key Requirements & Notes",
    requirements: [
      { code: "1", title: "Established Corporation + Completed KRW 100M+ Investment", desc: "Applies only to a Korean corporation whose establishment is complete under the Foreign Investment Promotion Act, after KRW 100M+ investment is completed." },
      { code: "2", title: "10%+ Voting Shares or Executive Appointment", desc: "Must hold at least 10% of voting shares, or hold shares with a contract dispatching/appointing an executive." },
      { code: "3", title: "Regional HQ & R&D Facility Standards", desc: "Regional HQ: ≥50% shares, ≥10 full-time staff. R&D Facility: ≥30% shares, ≥5 researchers (Bachelor's + 3 yrs exp or Master's+)." },
      { code: "4", title: "Extra Review for Individual Investors Under KRW 300M", desc: "Must submit proof of capital spending (equipment, interior, bank statements), proof of real office (lease, exterior/interior/signage photos), and relevant industry experience." },
      { code: "5", title: "Proxy Filing & TB Certificate", desc: "Proxy filing requires Power of Attorney, employment certificate, and proxy ID. When applying at an embassy, a TB test from a designated hospital may be required." }
    ],
    tipTitle: "💡 Proof of Investment Capital",
    tips: [
      "Cash investment: Foreign exchange export permit from home bank/customs (if applicable), remittance confirmation, FX purchase certificate, customs declaration.",
      "In-kind investment: Copy of completed in-kind investment confirmation (Korea Customs Service) and import declaration certificate.",
      "Immigration may restrict proxy filing or adjust required documents based on individual screening."
    ],
    indTitle: "🚫 Excluded & Restricted Business Sectors for Foreign Investors",
    indIntro: "Under Korea's Foreign Investment Promotion Act and Consolidated Public Notice, the following sectors are excluded or subject to foreign equity caps:",
    indGroups: [
      {
        tone: "red",
        title: "⛔ Excluded & Unopened Sectors (Schedule 1 · 50+ Sectors)",
        items: [
          "Postal & Finance: Public postal services (61100), Central bank (64110), Development banks (KDB·Eximbank), Personal/business mutual aid (65301·65302), Pension funds (84620), Financial market admin (66110), Bill clearing & exchange services (66199)",
          "Government & International Bodies: Legislature (84111), Central/ministry administration (84112~84229), Foreign affairs (84310), Defense (84320), Courts (84401), Prosecution (84402), Prisons (private prisons allowed), Police (84404), Fire (84405), Social security (84500), Foreign embassies & intl agencies (99001·99009)",
          "Formal Education: Kindergarten (85110), Elementary (85120), Middle (85211), High & vocational schools (85212~85229), Junior colleges (85301), Universities (85302), Graduate schools (85303), Special schools (85410). (Adult private academies & lifelong education allowed)",
          "Arts, Religion & Associations: Performing/non-performing artists (90131·90132), Labor unions (94200), Industry/professional groups (94110·94120), Religious groups (94911~94919), Political parties (94920), Environmental & civic groups (94931·94939)",
          "3 Unopened Sectors (Strictly Prohibited): Nuclear power generation (35111), Radio broadcasting (60100), Terrestrial TV broadcasting (60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ Restricted Sectors & Foreign Equity Caps (Schedule 2)",
        items: [
          "Agriculture & Livestock: Beef cattle farming <50% (01212), Meat wholesale <50% (46313), Grain & food crops (01110 — rice & barley farming excluded)",
          "Energy, Chemicals & Banking: Power transmission/distribution/sales <50% & below largest Korean shareholder (35120·35130), Hydro/thermal/solar/wind power (KEPCO purchases <30% of national capacity), Nuclear fuel & radioactive waste management excluded (20129·24219·38240), Domestic banks (NongHyup·Suhyup federations excluded)",
          "Shipping & Aviation: Coastal passenger/cargo shipping <50% & must JV with Korean shipping firm (50121·50122), International/domestic/small air transport <50% (51)",
          "Publishing & News: Newspaper publishing <50% (daily newspapers <30%, 58121), Magazines & periodicals <50% (58122), News agencies <25% (63910)",
          "Broadcasting & Telecom: Program providers ≤49% (general ≤20%, news ≤10%, 60221), Cable TV ≤49% (relay ≤20%, 60222), Satellite/IPTV ≤49% (general/news ≤20%, 60229), Wired/wireless/satellite telecom ≤49% (61210·61220·61299 — value-added telecom unrestricted)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 Practical D-8-1 Immigration Scrutiny Sectors",
        items: [
          "Adult entertainment, gambling, or businesses harmful to public order, health, or morals",
          "Pure real estate leasing/trading or paper companies formed solely to obtain a visa without real operations",
          "Small retail/restaurants under KRW 300M face strict scrutiny on real office presence, actual capital usage, and prior experience"
        ]
      }
    ],
    checkTitle: "✅ D-8-1 Visa Self-Check",
    checkIntro: "Answer Yes / No to the 7 questions below to check your readiness.",
    questions: [
      { id: "q1", text: "1. Is the Korean corporation's legal establishment fully completed?" },
      { id: "q2", text: "2. Is the total investment at least KRW 100 million and fully remitted/contributed?" },
      { id: "q3", text: "3. Do you own ≥10% of voting shares (or own shares with an executive dispatch/appointment contract)?" },
      { id: "q4", text: "4. Has the company obtained its Foreign-Invested Enterprise Registration Certificate?" },
      { id: "q5", text: "5. Is your business sector outside Korea's excluded or restricted foreign-investment categories?" },
      { id: "q6", text: "6. If investing under KRW 300M as an individual, can you provide office lease, photos, and capital spending proof?" },
      { id: "q7", text: "7. Is your passport valid for at least 6 months?" }
    ],
    yesLabel: "Yes",
    noLabel: "No",
    resultPassTitle: "🎉 You meet the core D-8-1 visa requirements!",
    resultPassDesc: "We can prepare all paperwork, apply to Korean Immigration on your behalf, and send you the visa grant code once approved.",
    resultFailTitle: "⚠️ Some requirements need attention",
    resultFailDesc: "Please consult with us to review missing items (restricted industry check, <KRW 300M documents, or FDI registration).",
    resultProgress: "Answered:",
    docsTitle: "📄 Required Documents Checklist",
    docsIntro: "Tap to check off prepared items and view detailed tips.",
    documents: [
      { id: "d1", title: "① Application for Certificate of Visa Eligibility (Form No. 21)", tip: "Attach one 3.5×4.5cm white-background photo; complete in Korean or English." },
      { id: "d2", title: "② Passport Copy (Invitee)", tip: "Must have at least 6 months validity remaining when applying at an embassy." },
      { id: "d3", title: "③ Business Registration · Corporate Registry · Shareholder Statement", tip: "Copies of Business Registration & Corporate Registry, plus original Statement of Changes in Shares." },
      { id: "d4", title: "④ Foreign-Invested Enterprise Registration Certificate", tip: "Copy of 외국인투자기업등록증 issued after FDI registration." },
      { id: "d5", title: "⑤ Dispatch Order & Employment Certificate (For intra-company transferees)", tip: "Issued by overseas HQ or third-country affiliate, stating dispatch period." },
      { id: "d6", title: "⑥ Proof of Investment Capital Transfer", tip: "Cash: FX export permit, remittance confirmation, FX purchase cert, customs declaration. In-kind: customs confirmation & import declaration." },
      { id: "d7", title: "⑦ Extra Documents for Individual Investors Under KRW 300M", tip: "Capital usage proof (receipts, bank statements) + Office lease & photos + Prior industry experience docs (if requested)." },
      { id: "d8", title: "⑧ Proxy Documents & TB Certificate (If applicable)", tip: "Power of Attorney, proxy's employment cert & ID copy. TB test from designated hospital if required at embassy." }
    ],
    footerTitle: "다온행정사 · Visa & Legal Consulting",
    footerDesc: "Full support for Korean company setup, FDI registration, and D-8-1 visa code filing.",
    callKr: "📞 Korean: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Mongolian: 7212-0021 / 7255-1345",
    fbBtn: "📘 Visit Солонгос улсын хууль дүрэм Facebook Page"
  },

  ru: {
    langName: "Русский",
    flag: "🇷🇺",
    badge: "📘 DAON Visa",
    title: "Гид по визе инвестора D-8-1",
    subtitle: "Инвестиции в юридическое лицо (компанию) в Республике Корея",
    agencyBanner: "💼 Если вы соответствуете условиям инвестирования, мы подготовим все документы за вас, подадим заявление в иммиграционную службу и после одобрения отправим вам визовый код (e-visa).",
    tabs: [
      { id: "overview", label: "📋 Обзор" },
      { id: "industries", label: "🚫 Ограничения" },
      { id: "check", label: "✅ Проверка" },
      { id: "docs", label: "📄 Документы" }
    ],
    heroCards: [
      { icon: "💰", label: "Минимальная сумма инвестиций", value: "От 100 млн вон, владение ≥10% голосующих акций (либо владение долей с контрактом о назначении руководителя)" },
      { icon: "👤", label: "Кто может получить", value: "Ключевые специалисты (руководители, топ-менеджеры, эксперты) в сфере управления, производства, технологий или НИОКР в компании с ИИ в Корее" },
      { icon: "👥", label: "Квота на сотрудников", value: "1 человек на каждые 100 млн вон инвестиций (дополнительно: +1 за 100 млн вон налогов/год, +1 за 3 корейских сотрудников от 6 мес., +1 за 1 млрд вон выручки/оборудования)" },
      { icon: "🛂", label: "Порядок получения", value: "Оформление визового кода (사증발급인정서). При подаче в посольстве паспорт должен действовать не менее 6 месяцев" }
    ],
    reqSectionTitle: "📌 Основные требования",
    requirements: [
      { code: "1", title: "Зарегистрированное юрлицо + Внесенные 100 млн вон", desc: "Только для завершенного юрлица по Закону о содействии иностранным инвестициям после полного внесения инвестиций от 100 млн вон." },
      { code: "2", title: "Доля от 10% или договор назначения руководителя", desc: "Владение не менее 10% голосующих акций либо долей с договором о командировании/назначении руководителя." },
      { code: "3", title: "Региональные штаб-квартиры и R&D центры", desc: "Штаб-квартира: доля ≥50%, ≥10 постоянных сотрудников. R&D центр: доля ≥30%, ≥5 исследователей (бакалавр + 3 года опыта или магистр+)." },
      { code: "4", title: "Доп. проверка для частных инвесторов до 300 млн вон", desc: "Нужны чеки и выписки по расходованию капитала, договор аренды и фото реального офиса, подтверждение опыта работы в данной сфере." },
      { code: "5", title: "Подача через представителя и справка о туберкулезе", desc: "При подаче через представителя нужны доверенность, справка с работы и ID представителя. В посольстве может требоваться справка об отсутствии туберкулеза." }
    ],
    tipTitle: "💡 Подтверждение перевода капитала",
    tips: [
      "Денежный вклад: разрешение на вывоз валюты (если применимо), подтверждение перевода, справка о покупке валюты, таможенная декларация.",
      "Имущественный вклад: подтверждение завершения имущественного вклада от Таможенной службы и импортная декларация.",
      "Иммиграция вправе ограничить подачу через представителя и изменить список документов."
    ],
    indTitle: "🚫 Запрещенные и ограниченные сферы бизнеса для иностранцев",
    indIntro: "Согласно Закону о содействии иностранным инвестициям, в Корее действуют запреты и квоты на долю иностранного капитала:",
    indGroups: [
      {
        tone: "red",
        title: "⛔ Исключенные и закрытые сферы (Приложение 1 · более 50 сфер)",
        items: [
          "Почта и финансы: Гос. почта (61100), ЦБ (64110), Банки развития (KDB·Eximbank), Фонды взаимопомощи (65301·65302), Пенсионные фонды (84620), Управление финрынком (66110), Клиринговые услуги (66199)",
          "Госорганы и дипмиссии: Законодательная власть (84111), Министерства (84112~84229), МИД (84310), Оборона (84320), Суды (84401), Прокуратура (84402), Тюрьмы (кроме частных), Полиция (84404), Пожарная (84405), Соцзащита (84500), Посольства и международные организации (99001·99009)",
          "Формальное образование: Детсады (85110), Начальные/средние/старшие школы (85120~85229), Колледжи (85301), Университеты (85302), Аспирантура (85303), Спецшколы (85410). (Курсы для взрослых разрешены)",
          "Искусство, религия и НКО: Артисты (90131·90132), Профсоюзы (94200), Отраслевые ассоциации (94110·94120), Религиозные группы (94911~94919), Политические партии (94920), Экологические и гражданские движения (94931·94939)",
          "3 закрытые сферы: Атомная энергетика (35111), Радиовещание (60100), Эфирное ТВ (60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ Ограниченные сферы и квоты иностранного капитала (Приложение 2)",
        items: [
          "Сельское хозяйство и мясо: Разведение мясного КРС <50% (01212), Оптовая торговля мясом <50% (46313), Зерновые культуры (01110 — кроме риса и ячменя)",
          "Энергетика, химия и банки: Передача/распределение/продажа электроэнергии <50% и ниже 1-го корейского акционера (35120·35130), ГЭС/ТЭС/СЭС/ВЭС (покупка у KEPCO <30% мощности), Ядерное топливо и радиоактивные отходы запрещены (20129·24219·38240), Банки (кроме NongHyup·Suhyup)",
          "Судоходство и авиация: Каботажные перевозки <50% и только СП с корейской компанией (50121·50122), Международные/внутренние/малые авиаперевозки <50% (51)",
          "Пресса и новости: Газеты <50% (ежедневные <30%, 58121), Журналы <50% (58122), Информагентства <25% (63910)",
          "ТВ и телеком: Провайдеры программ ≤49% (общие ≤20%, новостные ≤10%, 60221), Кабельное ТВ ≤49% (ретрансляция ≤20%, 60222), Спутниковое/IPTV ≤49% (общие/новости ≤20%, 60229), Связь ≤49% (61210·61220·61299 — дополнительные услуги связи без ограничений)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 Сферы повышенного контроля при проверке D-8-1",
        items: [
          "Развлекательный бизнес, азартные игры и сферы, нарушающие общественный порядок и мораль",
          "Фиктивные компании или простая сдача недвижимости в аренду ради визы без реальной деятельности",
          "Малый бизнес (кафе, розница) до 300 млн вон строго проверяется на наличие офиса, расход средств и опыт"
        ]
      }
    ],
    checkTitle: "✅ Самопроверка на визу D-8-1",
    checkIntro: "Ответьте Да / Нет на 7 вопросов ниже.",
    questions: [
      { id: "q1", text: "1. Компания в Корее уже официально зарегистрирована?" },
      { id: "q2", text: "2. Сумма инвестиций составляет от 100 млн вон и полностью внесена?" },
      { id: "q3", text: "3. Вы владеете ≥10% голосующих акций (или долей с контрактом руководителя)?" },
      { id: "q4", text: "4. Получено ли свидетельство предприятия с иностранными инвестициями (외국인투자기업등록증)?" },
      { id: "q5", text: "5. Вид деятельности не входит в запрещенные или ограниченные сферы?" },
      { id: "q6", text: "6. При инвестиции до 300 млн вон есть договор аренды офиса, фото и чеки расхода капитала?" },
      { id: "q7", text: "7. Срок действия вашего паспорта составляет не менее 6 месяцев?" }
    ],
    yesLabel: "Да",
    noLabel: "Нет",
    resultPassTitle: "🎉 Вы соответствуете основным требованиям визы D-8-1!",
    resultPassDesc: "Мы подготовим все документы, подадим заявление от вашего имени и отправим вам визовый код после одобрения.",
    resultFailTitle: "⚠️ Есть пункты, требующие уточнения",
    resultFailDesc: "Свяжитесь с нами для проверки недостающих условий (ограниченная сфера, документы до 300 млн вон или регистрация ПИИ).",
    resultProgress: "Отвечено:",
    docsTitle: "📄 Чек-лист документов",
    docsIntro: "Отметьте готовые документы, чтобы отслеживать прогресс.",
    documents: [
      { id: "d1", title: "① Заявление на выдачу визового кода (Форма №21)", tip: "1 фото 3.5×4.5 см на белом фоне; заполняется на корейском или английском." },
      { id: "d2", title: "② Копия паспорта приглашаемого", tip: "Срок действия при подаче в посольстве — от 6 месяцев." },
      { id: "d3", title: "③ Свидетельство о регистрации бизнеса · Выписка из реестра юрлиц · Реестр акционеров", tip: "Копии 사업자등록증 и 법인등기사항전부증명서, оригинал 주식변동상황명세서." },
      { id: "d4", title: "④ Свидетельство предприятия с ИИ (외국인투자기업등록증)", tip: "Копия свидетельства, выданного после регистрации инвестиций." },
      { id: "d5", title: "⑤ Приказ о командировании и справка с работы (при переводе)", tip: "Выдается головной компанией или зарубежным филиалом с указанием срока." },
      { id: "d6", title: "⑥ Подтверждение ввода капитала", tip: "Наличные: разрешение на вывоз валюты, подтверждение перевода, справка об обмене, таможенная декларация." },
      { id: "d7", title: "⑦ Доп. документы для частных инвесторов до 300 млн вон", tip: "Подтверждение расхода капитала + Договор аренды и фото офиса + Документы об опыте работы." },
      { id: "d8", title: "⑧ Документы представителя и справка о туберкулезе (при необходимости)", tip: "Доверенность, справка с работы и ID представителя; медсправка для посольства." }
    ],
    footerTitle: "다온행정사 · Визовая и юридическая консультация",
    footerDesc: "Помощь в открытии компании, регистрации ПИИ и получении визового кода D-8-1.",
    callKr: "📞 Корея: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 Монголия: 7212-0021 / 7255-1345",
    fbBtn: "📘 Страница Facebook Солонгос улсын хууль дүрэм"
  },

  ko: {
    langName: "한국어",
    flag: "🇰🇷",
    badge: "📘 다온행정사 안내",
    title: "D-8-1 (법인에 투자) 비자 가이드",
    subtitle: "대한민국 외국인투자법인 투자자 사증발급인정서(코드 비자) 안내",
    agencyBanner: "💼 투자 요건을 충족하시면 저희가 대신 모든 서류를 준비해 출입국에 비자를 신청해 드리며, 비자가 허가되면 전자비자(코드 비자)를 바로 보내드립니다.",
    tabs: [
      { id: "overview", label: "📋 핵심 요건" },
      { id: "industries", label: "🚫 제한 업종" },
      { id: "check", label: "✅ 자가진단" },
      { id: "docs", label: "📄 제출서류" }
    ],
    heroCards: [
      { icon: "💰", label: "최소 투자 기준", value: "1억 원 이상 투자 + 의결권 있는 주식 총수의 10% 이상 소유 (또는 주식 소유 + 임원파견·선임 계약 체결)" },
      { icon: "👤", label: "적용 대상", value: "설립 완료된 외국인투자기업 대한민국 법인의 경영·관리 또는 생산·기술·연구 분야 필수 전문인력 (국내 채용자 제외)" },
      { icon: "👥", label: "투자금별 허용 인원", value: "투자금 1억 원당 1명 원칙 (추가 허용: 연 납세실적 1억당 1명, 6개월+ 고용 국민 3명당 1명, 연 매출액·설비투자 10억당 1명)" },
      { icon: "🛂", label: "발급 절차 및 유효기간", value: "사증발급인정서(코드 비자) 발급 후 재외공관 접수. 재외공관 신청 시 여권 잔여 유효기간 6개월 이상 필수" }
    ],
    reqSectionTitle: "📌 대상 요건 및 주의사항",
    requirements: [
      { code: "1", title: "설립 완료 법인 + 1억 원 이상 투자 완료", desc: "「외국인투자촉진법」상 설립이 완료된 법인이어야 하며, 1억 원 이상 투자를 실제로 완료한 경우에 한해 허용됩니다." },
      { code: "2", title: "지분 10% 이상 또는 임원파견·선임 계약", desc: "의결권 있는 주식 10% 이상을 소유하거나, 주식을 소유하면서 임원파견·선임 계약을 체결해야 합니다." },
      { code: "3", title: "지역본부 · 연구개발시설 특례 기준", desc: "지역본부: 주식 50% 이상, 상시·연구인력 10명 이상. 연구개발시설: 주식 30% 이상, 학사+3년 경력 또는 석사+ 연구인력 5명 이상." },
      { code: "4", title: "3억 원 미만 개인투자자 추가 심사", desc: "자본금 사용내역(물품·인테리어·계좌 입출금), 사업장 존재(임대차계약서·전경/사무공간/간판 사진), 해당 업종 사업 경험 서류를 추가 제출합니다." },
      { code: "5", title: "대리 신청 및 결핵진단서", desc: "대리인 신청 시 위임장, 대리인 재직증명서·신분증 사본이 필요합니다. 심사에 따라 대리 신청이 제한될 수 있으며, 재외공관 지정병원 결핵진단서 대상자는 별도 제출합니다." }
    ],
    tipTitle: "💡 투자자금 도입 입증 안내",
    tips: [
      "현금출자: 본국 세관·은행 외화반출허가(신고)서(해당자), 송금확인증, 외국환 매입증명서, 세관신고서 등.",
      "현물출자: 관세청 발행 현물출자완료 확인서 사본, 세관 수입신고필증 사본.",
      "재외공관 사증발급 신청 시 여권 잔여 유효기간이 6개월 이상이어야 접수가 가능합니다."
    ],
    indTitle: "🚫 외국인투자 제외·제한 업종 안내",
    indIntro: "「외국인투자 촉진법」 및 「외국인투자 통합공고」에 따라 아래 업종은 외국인투자가 원천 제외되거나 지분 한도가 제한됩니다.",
    indGroups: [
      {
        tone: "red",
        title: "⛔ 외국인투자 제외 업종 및 미개방 업종 (별표 1 · 50여 개 업종)",
        items: [
          "우편·금융·공제·연금: 공영우편업(61100), 중앙은행(64110), 개발금융기관(산업은행·수출입은행 등, 64912), 개인·사업공제업(65301·65302), 연금업(84620), 금융시장 관리업(66110), 어음교환 등 금융상품 교환서비스(66199)",
          "입법·사법·행정·공공기관: 입법기관(84111), 중앙최고집행기관 및 각 부처 행정(84112~84229), 외무(84310), 국방(84320), 법원(84401), 검찰(84402), 교도기관(84403, 민영교도소 제외), 경찰(84404), 소방서(84405), 사회보장 행정(84500), 주한 외국공관·국제기관(99001·99009)",
          "정규 교육기관: 유아교육기관(85110), 초등학교(85120), 중학교(85211), 일반·특성화 고등학교(85212~85229), 전문대(85301), 대학교(85302), 대학원(85303), 특수학교(85410). (단, 학원법상 일반 학원·성인 평생교육시설 일부 가능)",
          "예술·종교·정치·단체: 공연·비공연 예술가(90131·90132), 산업·전문가 단체(94110·94120), 노동조합(94200), 불교·기독교·천주교·민족·기타 종교단체(94911~94919), 정치단체(94920), 환경·시민운동·기타 협회(94931~94990)",
          "미개방 3개 업종 (전면 불가): 원자력 발전업(35111), 라디오 방송업(60100), 지상파 방송업(60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ 외국인투자 제한 업종 및 허용 기준 (별표 2 · 25개+ 업종)",
        items: [
          "농업·축산·도매: 육우 사육업 50% 미만(01212), 육류 도매업 50% 미만(46313), 곡물·식량작물 재배업(01110 — 벼·보리 재배 제외 허용)",
          "에너지·화학·폐기물·금융: 송전·배전·전기판매업 50% 미만 및 내국인 제1주주 미만(35120·35130), 수력·화력·태양력·풍력·기타 발전업(한전 매입분 전체 30% 미만), 기초 무기화학물질·비철금속 제련(원자력 연료 제외 허용, 20129·24219), 방사성 폐기물 처리(관리사업 제외, 38240), 국내은행(농협·수협 중앙회 금융 제외, 64121)",
          "해운·항공 운송: 내항 여객·화물 운송업 50% 미만·한국 선박회사 합작·남북한 간 허용(50121·50122), 국제·국내·소형 항공운송사업 50% 미만(51)",
          "출판·언론: 신문 발행업 50% 미만(일간신문 30% 미만, 58121), 잡지·정기간행물 발행업 50% 미만(58122), 뉴스 제공업 25% 미만(63910)",
          "방송·통신: 프로그램 공급업 49% 이하(종편 20%, 보도전문 10% 이하, 60221), 유선방송업 49% 이하(중계유선 20% 이하, 60222), 위성·IPTV 49% 이하(종편·보도 20% 이하, 60229), 유선·무선·위성·기타 전기통신업 49% 이하(61210·61220·61299 — 부가통신업 제한 없음)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 D-8-1 출입국 심사 시 실무상 유의·제한 분야",
        items: [
          "유흥·사행성 등 미풍양속이나 공공질서·보건위생에 반하는 업종",
          "실질적 사업 활동 없이 비자 취득 목적의 페이퍼컴퍼니나 단순 부동산 임대·매매 형태",
          "3억 원 미만 개인투자자의 소규모 음식점·도소매업 등은 실제 사무실·자본금 소진 내역·관련 경력을 엄격히 심사합니다."
        ]
      }
    ],
    checkTitle: "✅ D-8-1 비자 자가진단",
    checkIntro: "아래 7개 문항에 예 / 아니오로 답해 준비 상태를 확인해 보세요.",
    questions: [
      { id: "q1", text: "1. 대한민국 내 법인 설립이 이미 완료되었나요?" },
      { id: "q2", text: "2. 총 투자금액이 1억 원 이상이며 실제 송금·출자가 완료되었나요?" },
      { id: "q3", text: "3. 의결권 있는 주식 10% 이상을 소유(또는 주식 소유 + 임원파견·선임 계약)하고 있나요?" },
      { id: "q4", text: "4. 외국인투자기업등록증을 발급받았나요?" },
      { id: "q5", text: "5. 사업 업종이 외국인투자 제외·미개방·제한 기준에 위반되지 않나요?" },
      { id: "q6", text: "6. 3억 원 미만 개인투자자라면 사무실 임대차계약서·사진·자본금 사용내역을 제출할 수 있나요?" },
      { id: "q7", text: "7. 피초청인의 여권 잔여 유효기간이 6개월 이상 남아 있나요?" }
    ],
    yesLabel: "예",
    noLabel: "아니오",
    resultPassTitle: "🎉 D-8-1 비자 신청의 기본 요건을 충족합니다!",
    resultPassDesc: "요건이 충족되었으므로 저희가 모든 서류를 준비해 출입국에 대리 신청하고, 허가 시 코드 비자를 보내드릴 수 있습니다.",
    resultFailTitle: "⚠️ 확인하거나 보완해야 할 항목이 있습니다",
    resultFailDesc: "미충족 항목(제한 업종 여부, 3억 미만 소명서류, 외투기업 등록 등)은 상담을 통해 해결 방법을 확인해 주세요.",
    resultProgress: "응답 완료:",
    docsTitle: "📄 제출서류 체크리스트",
    docsIntro: "준비한 서류를 체크해 보세요. 항목을 누르면 세부 안내가 펼쳐집니다.",
    documents: [
      { id: "d1", title: "① 사증발급인정신청서 (별지 제21호 서식)", tip: "피초청인 여권용 사진(3.5×4.5cm, 흰색 바탕) 1장 부착, 한글 또는 영문 작성." },
      { id: "d2", title: "② 피초청인 여권 사본", tip: "재외공관 사증발급 신청 시 여권 잔여 유효기간 6개월 이상 필요." },
      { id: "d3", title: "③ 사업자등록증 · 법인등기사항전부증명서 · 주식변동상황명세서", tip: "사업자등록증 사본, 법인등기사항전부증명서, 주식변동상황명세서 원본." },
      { id: "d4", title: "④ 외국인투자기업등록증 사본", tip: "투자금 납입 및 외국인투자기업 등록 완료 후 발급된 등록증 사본." },
      { id: "d5", title: "⑤ 파견명령서 및 재직증명서 (주재활동의 경우)", tip: "해외 본사 또는 제3국 현지 법인에서 발급(파견기간 명시)." },
      { id: "d6", title: "⑥ 투자자금 도입 관련 입증서류", tip: "현금출자: 외화반출허가서, 송금확인증, 외국환매입증명서, 세관신고서 등. 현물출자: 현물출자완료 확인서, 수입신고필증." },
      { id: "d7", title: "⑦ 투자금액 3억 원 미만 개인투자자 추가서류", tip: "자본금 사용내역 입증서류 + 사업장 임대차계약서·전경/사무공간/간판 사진 + 관련 업종 경력 서류(필요시)." },
      { id: "d8", title: "⑧ 대리인 신청 서류 및 결핵진단서 (해당자)", tip: "위임장, 대리인 재직증명서·신분증 사본. 재외공관 지정병원 결핵진단서(해당자에 한함)." }
    ],
    footerTitle: "다온행정사 · 비자 및 체류 전문 상담",
    footerDesc: "법인 설립, 외투기업 등록, D-8-1 코드 비자 대행까지 한 번에 도와드립니다.",
    callKr: "📞 한국어: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 몽골어: 7212-0021 / 7255-1345",
    fbBtn: "📘 Солонгос улсын хууль дүрэм 페이스북 페이지"
  },

  my: {
    langName: "မြန်မာ",
    flag: "🇲🇲",
    badge: "📘 DAON Visa",
    title: "D-8-1 ကော်ပိုရိတ် ရင်းနှီးမြှုပ်နှံမှု ဗီဇာ",
    subtitle: "ကိုရီးယားနိုင်ငံတွင် ကုမ္ပဏီတည်ထောင် ရင်းနှီးမြှုပ်နှံသူများအတွက် လမ်းညွှန်",
    agencyBanner: "💼 ရင်းနှီးမြှုပ်နှံမှု သတ်မှတ်ချက်များနှင့် ကိုက်ညီပါက ကျွန်ုပ်တို့မှ စာရွက်စာတမ်းအားလုံး ပြင်ဆင်ပြီး လူဝင်မှုကြီးကြပ်ရေးသို့ ကိုယ်စားလျှောက်ထားပေးကာ ခွင့်ပြုချက်ရရှိပါက Visa Code (e-visa) ပေးပို့ပေးပါမည်။",
    tabs: [
      { id: "overview", label: "📋 အကျဉ်းချုပ်" },
      { id: "industries", label: "🚫 ကန့်သတ်လုပ်ငန်း" },
      { id: "check", label: "✅ ကိုယ်တိုင်စစ်ဆေး" },
      { id: "docs", label: "📄 စာရွက်စာတမ်း" }
    ],
    heroCards: [
      { icon: "💰", label: "အနည်းဆုံး ရင်းနှီးမြှုပ်နှံမှု", value: "ဝမ် သန်း ၁၀၀ နှင့်အထက် + မဲပေးခွင့်ရှိ ရှယ်ယာ ၁၀% နှင့်အထက် ပိုင်ဆိုင်ခြင်း (သို့မဟုတ် အမှုဆောင်ခန့်အပ်စာချုပ်)" },
      { icon: "👤", label: "လျှောက်ထားနိုင်သူ", value: "ကိုရီးယားရှိ FDI ကုမ္ပဏီ၏ စီမံခန့်ခွဲမှု၊ ထုတ်လုပ်မှု၊ နည်းပညာ၊ R&D ဆိုင်ရာ အရေးပါသော ကျွမ်းကျင်ပညာရှင်" },
      { icon: "👥", label: "လူဦးရေ ခွင့်ပြုချက်", value: "ဝမ် သန်း ၁၀၀ လျှင် ၁ ဦး (အခွန်/ဝန်ထမ်း/ရောင်းအားပေါ်မူတည်၍ ထပ်တိုးနိုင်)" },
      { icon: "🛂", label: "ဗီဇာ ထုတ်ပေးခြင်း", value: "Visa Code (사증발급인정서) လျှောက်ထားရမည်။ သံရုံးတွင် လျှောက်ချိန် နိုင်ငံကူးလက်မှတ် သက်တမ်း ၆ လအထက် ရှိရမည်" }
    ],
    reqSectionTitle: "📌 အဓိက လိုအပ်ချက်များ",
    requirements: [
      { code: "1", title: "တည်ထောင်ပြီး ကုမ္ပဏီ + ဝမ် သန်း ၁၀၀+ ရင်းနှီးမြှုပ်နှံမှု", desc: "နိုင်ငံခြားရင်းနှီးမြှုပ်နှံမှု မြှင့်တင်ရေးဥပဒေအရ တည်ထောင်ပြီး ကုမ္ပဏီဖြစ်ပြီး ဝမ် သန်း ၁၀၀ နှင့်အထက် အပြည့်အဝ ထည့်ဝင်ပြီးဖြစ်ရမည်။" },
      { code: "2", title: "ရှယ်ယာ ၁၀%+ သို့မဟုတ် အမှုဆောင် ခန့်အပ်စာချုပ်", desc: "မဲပေးခွင့်ရှိ ရှယ်ယာ ၁၀% နှင့်အထက် ပိုင်ဆိုင်ခြင်း သို့မဟုတ် အမှုဆောင်စေလွှတ်/ခန့်အပ်စာချုပ် ရှိရမည်။" },
      { code: "3", title: "ဒေသဆိုင်ရာရုံးချုပ် နှင့် R&D စင်တာ", desc: "ရုံးချုပ်: ရှယ်ယာ ၅၀%+၊ ဝန်ထမ်း ၁၀+ ဦး။ R&D: ရှယ်ယာ ၃၀%+၊ သုတေသီ ၅+ ဦး။" },
      { code: "4", title: "ဝမ် သန်း ၃၀၀ အောက် တစ်ဦးချင်း ရင်းနှီးမြှုပ်နှံသူ", desc: "ငွေကြေးအသုံးပြုမှု အထောက်အထား၊ ရုံးခန်းအငှားစာချုပ်နှင့် ဓာတ်ပုံများ၊ လုပ်ငန်းအတွေ့အကြုံ စာရွက်စာတမ်း ထပ်မံတင်ပြရမည်။" },
      { code: "5", title: "ကိုယ်စားလျှောက်ထားခြင်း နှင့် TB စစ်ဆေးချက်", desc: "ကိုယ်စားလျှောက်ပါက ကိုယ်စားလှယ်လွှဲစာ၊ အလုပ်ထောက်ခံစာ၊ မှတ်ပုံတင်မိတ္တူ လိုအပ်သည်။ သံရုံးတွင် TB စစ်ဆေးချက် လိုအပ်နိုင်သည်။" }
    ],
    tipTitle: "💡 ငွေလွှဲ အထောက်အထား",
    tips: [
      "ငွေသား: နိုင်ငံခြားငွေထုတ်ယူခွင့်၊ ငွေလွှဲပြေစာ၊ နိုင်ငံခြားငွေဝယ်ယူမှုလက်မှတ်၊ အကောက်ခွန်ကြေညာလွှာ။",
      "ပစ္စည်းဖြင့်: အကောက်ခွန်ဦးစီးဌာန၏ ရင်းနှီးမြှုပ်နှံမှုပြီးစီးကြောင်း အတည်ပြုချက်နှင့် သွင်းကုန်ကြေညာလွှာ။"
    ],
    indTitle: "🚫 နိုင်ငံခြားသား ရင်းနှီးမြှုပ်နှံမှု တားမြစ်/ကန့်သတ် လုပ်ငန်းများ",
    indIntro: "ကိုရီးယား နိုင်ငံခြားရင်းနှီးမြှုပ်နှံမှု ဥပဒေအရ အောက်ပါလုပ်ငန်းများကို ခွင့်မပြုပါ သို့မဟုတ် ရှယ်ယာကန့်သတ်ထားပါသည်။",
    indGroups: [
      {
        tone: "red",
        title: "⛔ လုံးဝခွင့်မပြုသော / ဖွင့်လှစ်ထားခြင်းမရှိသော လုပ်ငန်းများ (ဇယား ၁ · ၅၀+ မျိုး)",
        items: [
          "စာတိုက်နှင့် ဘဏ္ဍာရေး: အများပြည်သူစာတိုက် (61100)၊ ဗဟိုဘဏ် (64110)၊ ဖွံ့ဖြိုးရေးဘဏ် (KDB·Eximbank)၊ ပင်စင်နှင့် အာမခံရန်ပုံငွေ (65301·65302·84620)၊ ငွေကြေးဈေးကွက်စီမံခန့်ခွဲမှု (66110·66199)",
          "အစိုးရနှင့် နိုင်ငံတကာအဖွဲ့အစည်း: ဥပဒေပြု (84111)၊ ဝန်ကြီးဌာနအုပ်ချုပ်ရေး (84112~84229)၊ နိုင်ငံခြားရေး (84310)၊ ကာကွယ်ရေး (84320)၊ တရားရုံး·ရှေ့နေချုပ်·အကျဉ်းထောင်·ရဲ·မီးသတ် (84401~84405)၊ သံရုံးများ (99001·99009)",
          "တရားဝင်ကျောင်းများ: မူကြို·မူလတန်း·အလယ်တန်း·အထက်တန်း (85110~85229)၊ ကောလိပ်·တက္ကသိုလ် (85301~85303)၊ အထူးကျောင်း (85410)။ (လူကြီးသင်တန်းကျောင်းများ ခွင့်ပြု)",
          "အနုပညာ·ဘာသာရေး·အသင်းအဖွဲ့: အနုပညာရှင် (90131·90132)၊ အလုပ်သမားသမဂ္ဂ (94200)၊ ဘာသာရေး (94911~94919)၊ နိုင်ငံရေးပါတီ (94920)၊ သဘာဝပတ်ဝန်းကျင်·အရပ်ဘက်အဖွဲ့ (94931~94990)",
          "ဖွင့်လှစ်ထားခြင်းမရှိသော ၃ မျိုး: နျူကလီးယားလျှပ်စစ် (35111)၊ ရေဒီယို (60100)၊ မြေပြင်ရုပ်သံထုတ်လွှင့်မှု (60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ ရှယ်ယာရာခိုင်နှုန်း ကန့်သတ်ထားသော လုပ်ငန်းများ (ဇယား ၂)",
        items: [
          "စိုက်ပျိုး·မွေးမြူ·လက်ကား: အသားစားနွား <၅၀% (01212)၊ အသားလက်ကား <၅၀% (46313)၊ ကောက်ပဲသီးနှံ (01110 — ဆန်နှင့်ဘာလီ မပါ)",
          "စွမ်းအင်·ဓာတု·ဘဏ်: လျှပ်စစ်ဖြန့်ဖြူး/ရောင်းချ <၅၀% (35120·35130)၊ ရေ/အပူ/နေ/လေ လျှပ်စစ် (KEPCO <၃၀%)၊ နျူကလီးယားလောင်စာ/စွန့်ပစ်ပစ္စည်း မပါ (20129·24219·38240)၊ ပြည်တွင်းဘဏ် (NongHyup·Suhyup မပါ)",
          "ရေကြောင်း·လေကြောင်း: ပြည်တွင်းရေကြောင်း <၅၀% + ကိုရီးယားကုမ္ပဏီနှင့် ဖက်စပ် (50121·50122)၊ လေကြောင်းပို့ဆောင်ရေး <၅၀% (51)",
          "သတင်းစာ·မဂ္ဂဇင်း: သတင်းစာ <၅၀% (နေ့စဉ် <၃၀%၊ 58121)၊ မဂ္ဂဇင်း <၅၀% (58122)၊ သတင်းအေဂျင်စီ <၂၅% (63910)",
          "ရုပ်သံ·ဆက်သွယ်ရေး: ပရိုဂရမ် ≤၄၉% (အထွေထွေ ≤၂၀%၊ သတင်း ≤၁၀%၊ 60221)၊ ကေဘယ်·ဂြိုဟ်တု·IPTV ≤၄၉% (60222·60229)၊ ဆက်သွယ်ရေး ≤၄၉% (61210~61299)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 D-8-1 စစ်ဆေးမှုတွင် တင်းကျပ်သော လုပ်ငန်းများ",
        items: [
          "အပန်းဖြေဖျော်ဖြေရေး၊ လောင်းကစားနှင့် အများပြည်သူ ကိုယ်ကျင့်တရား ထိခိုက်စေသော လုပ်ငန်းများ",
          "အမှန်တကယ် လုပ်ငန်းမရှိဘဲ ဗီဇာအတွက်သာ ဖွဲ့စည်းသော ကုမ္ပဏီ သို့မဟုတ် အိမ်ခြံမြေငှားရမ်းခြင်းသက်သက်",
          "ဝမ် သန်း ၃၀၀ အောက် အသေးစား စားသောက်ဆိုင်/လက်လီဆိုင်များကို ရုံးခန်းနှင့် အတွေ့အကြုံ တင်းကျပ်စွာ စစ်ဆေးသည်"
        ]
      }
    ],
    checkTitle: "✅ D-8-1 ဗီဇာ ကိုယ်တိုင်စစ်ဆေးရန်",
    checkIntro: "အောက်ပါ မေးခွန်း ၇ ခုကို ဟုတ်/မဟုတ် ဖြေဆိုပါ။",
    questions: [
      { id: "q1", text: "၁။ ကိုရီးယားတွင် ကုမ္ပဏီတည်ထောင်မှု ပြီးစီးပါပြီလား?" },
      { id: "q2", text: "၂။ စုစုပေါင်း ရင်းနှီးမြှုပ်နှံမှု ဝမ် သန်း ၁၀၀ နှင့်အထက် အပြည့်အဝ ထည့်ဝင်ပြီးပြီလား?" },
      { id: "q3", text: "၃။ မဲပေးခွင့်ရှိ ရှယ်ယာ ၁၀% နှင့်အထက် ပိုင်ဆိုင်ပါသလား (သို့မဟုတ် အမှုဆောင်စာချုပ်)?" },
      { id: "q4", text: "၄။ FDI ကုမ္ပဏီမှတ်ပုံတင်လက်မှတ် (외국인투자기업등록증) ရရှိပြီးပြီလား?" },
      { id: "q5", text: "၅။ လုပ်ငန်းအမျိုးအစားသည် တားမြစ်/ကန့်သတ်စာရင်းတွင် မပါဝင်ပါသလား?" },
      { id: "q6", text: "၆။ ဝမ် သန်း ၃၀၀ အောက်ဖြစ်ပါက ရုံးခန်းစာချုပ်၊ ဓာတ်ပုံနှင့် ငွေသုံးစွဲမှု အထောက်အထား ရှိပါသလား?" },
      { id: "q7", text: "၇။ နိုင်ငံကူးလက်မှတ် သက်တမ်း ၆ လနှင့်အထက် ကျန်ရှိပါသလား?" }
    ],
    yesLabel: "ဟုတ်",
    noLabel: "မဟုတ်",
    resultPassTitle: "🎉 D-8-1 ဗီဇာ အခြေခံသတ်မှတ်ချက်များနှင့် ကိုက်ညီပါသည်!",
    resultPassDesc: "ကျွန်ုပ်တို့မှ စာရွက်စာတမ်းအားလုံး ပြင်ဆင်ပြီး ကိုယ်စားလျှောက်ထားကာ Visa Code ပေးပို့ပေးနိုင်ပါသည်။",
    resultFailTitle: "⚠️ စစ်ဆေးရန် လိုအပ်သော အချက်များ ရှိနေပါသည်",
    resultFailDesc: "လိုအပ်နေသော အချက်များအတွက် ကျွန်ုပ်တို့နှင့် ဆက်သွယ်တိုင်ပင်ပါ။",
    resultProgress: "ဖြေဆိုပြီး:",
    docsTitle: "📄 လိုအပ်သော စာရွက်စာတမ်းများ",
    docsIntro: "ပြင်ဆင်ပြီးသော စာရွက်စာတမ်းများကို အမှတ်ခြစ်ပါ။",
    documents: [
      { id: "d1", title: "① Visa Code လျှောက်လွှာ (Form No. 21)", tip: "ဓာတ်ပုံ 3.5×4.5cm ၁ ပုံကပ်၍ ကိုရီးယား/အင်္ဂလိပ်ဖြင့် ဖြည့်ပါ။" },
      { id: "d2", title: "② နိုင်ငံကူးလက်မှတ် မိတ္တူ", tip: "သံရုံးတွင် လျှောက်ချိန် သက်တမ်း ၆ လအထက် ရှိရမည်။" },
      { id: "d3", title: "③ လုပ်ငန်းလိုင်စင် · ကုမ္ပဏီမှတ်ပုံတင် · ရှယ်ယာစာရင်း", tip: "사업자등록증, 법인등기사항전부증명서, 주식변동상황명세서 မူရင်း။" },
      { id: "d4", title: "④ FDI ကုမ္ပဏီမှတ်ပုံတင်လက်မှတ် (외국인투자기업등록증)", tip: "ရင်းနှီးမြှုပ်နှံမှု မှတ်ပုံတင်ပြီးနောက် ထုတ်ပေးသော လက်မှတ်မိတ္တူ။" },
      { id: "d5", title: "⑤ တာဝန်ခန့်အပ်စာ နှင့် အလုပ်ထောက်ခံစာ", tip: "ပြည်ပရုံးချုပ်မှ ထုတ်ပေးသော စာရွက်စာတမ်း။" },
      { id: "d6", title: "⑥ ရင်းနှီးမြှုပ်နှံငွေ လွှဲပြောင်းမှု အထောက်အထား", tip: "ငွေလွှဲပြေစာ၊ နိုင်ငံခြားငွေလဲလှယ်လက်မှတ်၊ အကောက်ခွန်ကြေညာလွှာ။" },
      { id: "d7", title: "⑦ ဝမ် သန်း ၃၀၀ အောက် ထပ်ဆောင်းစာရွက်စာတမ်း", tip: "ငွေသုံးစွဲမှုပြေစာ + ရုံးခန်းစာချုပ်နှင့် ဓာတ်ပုံ + အတွေ့အကြုံအထောက်အထား။" },
      { id: "d8", title: "⑧ ကိုယ်စားလှယ် စာရွက်စာတမ်း နှင့် TB ဆေးစစ်ချက်", tip: "ကိုယ်စားလှယ်လွှဲစာ၊ အလုပ်ထောက်ခံစာ၊ မှတ်ပုံတင်မိတ္တူ။" }
    ],
    footerTitle: "다온행정사 · ဗီဇာနှင့် ဥပဒေ အကြံပေး",
    footerDesc: "ကုမ္ပဏီတည်ထောင်ခြင်းနှင့် D-8-1 Visa Code လျှောက်ထားခြင်းအတွက် ဆက်သွယ်နိုင်ပါသည်။",
    callKr: "📞 ကိုရီးယား: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 မွန်ဂိုလီးယား: 7212-0021 / 7255-1345",
    fbBtn: "📘 Солонгос улсын хууль дүрэм Facebook စာမျက်နှာ"
  },

  bn: {
    langName: "বাংলা",
    flag: "🇧🇩",
    badge: "📘 DAON Visa",
    title: "D-8-1 কর্পোরেট বিনিয়োগকারী ভিসা গাইড",
    subtitle: "দক্ষিণ কোরিয়ায় কোম্পানি প্রতিষ্ঠা ও বিনিয়োগের ভিসা নির্দেশিকা",
    agencyBanner: "💼 আপনি বিনিয়োগের শর্ত পূরণ করলে আমরাই আপনার পক্ষ থেকে সব কাগজপত্র প্রস্তুত করে ইমিগ্রেশনে ভিসার আবেদন করব এবং ভিসা অনুমোদিত হলে ই-ভিসা (কোড ভিসা) পাঠিয়ে দেব।",
    tabs: [
      { id: "overview", label: "📋 সারসংক্ষেপ" },
      { id: "industries", label: "🚫 সীমাবদ্ধ খাত" },
      { id: "check", label: "✅ যোগ্যতা যাচাই" },
      { id: "docs", label: "📄 কাগজপত্র" }
    ],
    heroCards: [
      { icon: "💰", label: "ন্যূনতম বিনিয়োগ", value: "১০০ মিলিয়ন ওন+ এবং ভোটিং শেয়ারের ≥১০% মালিকানা (অথবা শেয়ারসহ নির্বাহী নিয়োগ চুক্তি)" },
      { icon: "👤", label: "আবেদনযোগ্য ব্যক্তি", value: "কোরিয়ান FDI কোম্পানির ব্যবস্থাপনা, উৎপাদন, প্রযুক্তি বা গবেষণা খাতের অপরিহার্য বিশেষজ্ঞ" },
      { icon: "👥", label: "জনবল কোটা", value: "প্রতি ১০০ মিলিয়ন ওনে ১ জন (কর, স্থানীয় কর্মী বা বিক্রয়ের ওপর ভিত্তি করে অতিরিক্ত কোটা)" },
      { icon: "🛂", label: "ভিসা পদ্ধতি", value: "ভিসা কোড (사증발급인정서) সংগ্রহ। দূতাবাসে আবেদনের সময় পাসপোর্টের মেয়াদ ≥৬ মাস থাকতে হবে" }
    ],
    reqSectionTitle: "📌 মূল শর্ত ও নিয়মাবলি",
    requirements: [
      { code: "1", title: "প্রতিষ্ঠিত কোম্পানি + ১০০ মিলিয়ন ওন+ বিনিয়োগ", desc: "বৈদেশিক বিনিয়োগ উন্নয়ন আইনের অধীনে নিবন্ধিত কোরিয়ান কোম্পানি হতে হবে এবং ১০০ মিলিয়ন ওন+ বিনিয়োগ সম্পন্ন হতে হবে।" },
      { code: "2", title: "১০%+ শেয়ার বা নির্বাহী নিয়োগ চুক্তি", desc: "ভোটিং শেয়ারের ১০% বা তার বেশি মালিকানা, অথবা শেয়ারসহ নির্বাহী নিয়োগ চুক্তি থাকতে হবে।" },
      { code: "3", title: "আঞ্চলিক সদর দপ্তর ও R&D কেন্দ্র", desc: "সদর দপ্তর: ≥৫০% শেয়ার ও ≥১০ কর্মী। R&D: ≥৩০% শেয়ার ও ≥৫ গবেষক।" },
      { code: "4", title: "৩০০ মিলিয়ন ওনের কম ব্যক্তিগত বিনিয়োগকারী", desc: "মূলধন ব্যয়ের প্রমাণ, অফিস ভাড়ার চুক্তি ও ছবি এবং সংশ্লিষ্ট খাতের অভিজ্ঞতার প্রমাণ জমা দিতে হবে।" },
      { code: "5", title: "প্রতিনিধির মাধ্যমে আবেদন ও টিবি পরীক্ষা", desc: "প্রতিনিধির মাধ্যমে আবেদনে পাওয়ার অব অ্যাটর্নি, চাকরির সনদ ও আইডি কপি লাগবে। দূতাবাসে টিবি সনদ লাগতে পারে।" }
    ],
    tipTitle: "💡 মূলধন স্থানান্তরের প্রমাণ",
    tips: [
      "নগদ বিনিয়োগ: বৈদেশিক মুদ্রা ছাড়পত্র, রেমিট্যান্স কনফার্মেশন, এক্সচেঞ্জ সনদ, কাস্টমস ঘোষণা।",
      "পণ্য বিনিয়োগ: কাস্টমস সার্ভিসের সম্পন্ন সনদ ও আমদানি ঘোষণা পত্র।"
    ],
    indTitle: "🚫 বিদেশি বিনিয়োগের জন্য নিষিদ্ধ ও সীমাবদ্ধ খাত",
    indIntro: "কোরিয়ার বৈদেশিক বিনিয়োগ আইন অনুযায়ী নিচের খাতগুলোতে বিনিয়োগ নিষিদ্ধ বা শেয়ার সীমাবদ্ধ:",
    indGroups: [
      {
        tone: "red",
        title: "⛔ সম্পূর্ণ নিষিদ্ধ ও উন্মুক্ত নয় এমন খাত (তালিকা ১ · ৫০+ খাত)",
        items: [
          "ডাক ও অর্থ: সরকারি ডাক সেবা (61100), কেন্দ্রীয় ব্যাংক (64110), উন্নয়ন ব্যাংক (KDB·Eximbank), পেনশন ও মিউচুয়াল ফান্ড (65301·65302·84620), আর্থিক বাজার পরিচালনা (66110·66199)",
          "সরকারি ও আন্তর্জাতিক সংস্থা: আইনসভা (84111), মন্ত্রণালয় প্রশাসন (84112~84229), পররাষ্ট্র (84310), প্রতিরক্ষা (84320), আদালত·প্রসিকিউশন·কারাগার·পুলিশ·ফায়ার (84401~84405), দূতাবাস ও আন্তর্জাতিক সংস্থা (99001·99009)",
          "আনুষ্ঠানিক শিক্ষা: কিন্ডারগার্টেন·প্রাথমিক·মাধ্যমিক·উচ্চ বিদ্যালয় (85110~85229), কলেজ·বিশ্ববিদ্যালয় (85301~85303), বিশেষ স্কুল (85410)। (প্রাপ্তবয়স্কদের কোচিং/প্রশিক্ষণ অনুমোদিত)",
          "শিল্প, ধর্ম ও সংগঠন: শিল্পী (90131·90132), শ্রমিক ইউনিয়ন (94200), ধর্মীয় সংগঠন (94911~94919), রাজনৈতিক দল (94920), পরিবেশ ও নাগরিক সংগঠন (94931~94990)",
          "সম্পূর্ণ বন্ধ ৩টি খাত: পারমাণবিক বিদ্যুৎ উৎপাদন (35111), রেডিও সম্প্রচার (60100), টেরেস্ট্রিয়াল টিভি সম্প্রচার (60210)"
        ]
      },
      {
        tone: "amber",
        title: "⚠️ শেয়ার সীমাবদ্ধ খাত ও শর্তাবলি (তালিকা ২)",
        items: [
          "কৃষি ও পশুপালন: গবাদি পশু পালন <৫০% (01212), মাংস পাইকারি <৫০% (46313), শস্য চাষ (01110 — ধান ও যব বাদে)",
          "জ্বালানি, রাসায়নিক ও ব্যাংক: বিদ্যুৎ সঞ্চালন/বিক্রয় <৫০% (35120·35130), জল/তাপ/সৌর/বায়ু বিদ্যুৎ (KEPCO <৩০%), পারমাণবিক জ্বালানি/বর্জ্য নিষিদ্ধ (20129·24219·38240), দেশীয় ব্যাংক (NongHyup·Suhyup বাদে)",
          "নৌ ও বিমান পরিবহন: অভ্যন্তরীণ নৌ পরিবহন <৫০% + কোরিয়ান কোম্পানির সাথে যৌথ উদ্যোগ (50121·50122), বিমান পরিবহন <৫০% (51)",
          "সংবাদপত্র ও সংবাদ সংস্থা: সংবাদপত্র <৫০% (দৈনিক <৩০%, 58121), ম্যাগাজিন <৫০% (58122), সংবাদ সংস্থা <২৫% (63910)",
          "সম্প্রচার ও টেলিকম: প্রোগ্রাম সরবরাহকারী ≤৪৯% (সাধারণ ≤২০%, সংবাদ ≤১০%, 60221), কেবল/স্যাটেলাইট/IPTV ≤৪৯% (60222·60229), টেলিকম ≤৪৯% (61210~61299)"
        ]
      },
      {
        tone: "blue",
        title: "🔍 D-8-1 যাচাইয়ে কঠোরভাবে দেখা হয় এমন খাত",
        items: [
          "বিনোদন, জুয়া বা জনশৃঙ্খলা ও নৈতিকতার পরিপন্থী ব্যবসা",
          "বাস্তব কার্যক্রম ছাড়া শুধু ভিসার জন্য কাগুজে কোম্পানি বা সাধারণ রিয়েল এস্টেট ভাড়া ব্যবসা",
          "৩০০ মিলিয়ন ওনের কম বিনিয়োগে ছোট রেস্তোরাঁ বা খুচরা দোকানে অফিস ও অভিজ্ঞতা কঠোরভাবে যাচাই করা হয়"
        ]
      }
    ],
    checkTitle: "✅ D-8-1 ভিসা যোগ্যতা যাচাই",
    checkIntro: "নিচের ৭টি প্রশ্নের হ্যাঁ / না উত্তর দিন।",
    questions: [
      { id: "q1", text: "১. কোরিয়ায় কোম্পানি নিবন্ধন সম্পূর্ণ হয়েছে কি?" },
      { id: "q2", text: "২. মোট বিনিয়োগ ১০০ মিলিয়ন ওন বা তার বেশি এবং সম্পূর্ণ জমা হয়েছে কি?" },
      { id: "q3", text: "৩. আপনি কি ≥১০% ভোটিং শেয়ারের মালিক (অথবা নির্বাহী নিয়োগ চুক্তিসহ)?" },
      { id: "q4", text: "৪. কোম্পানি কি FDI নিবন্ধন সনদ (외국인투자기업등록증) পেয়েছে?" },
      { id: "q5", text: "৫. আপনার ব্যবসা কি নিষিদ্ধ বা সীমাবদ্ধ খাতের বাইরে?" },
      { id: "q6", text: "৬. ৩০০ মিলিয়ন ওনের কম হলে অফিস ভাড়ার চুক্তি, ছবি ও খরচের প্রমাণ আছে কি?" },
      { id: "q7", text: "৭. আপনার পাসপোর্টের মেয়াদ কমপক্ষে ৬ মাস আছে কি?" }
    ],
    yesLabel: "হ্যাঁ",
    noLabel: "না",
    resultPassTitle: "🎉 আপনি D-8-1 ভিসার মূল শর্ত পূরণ করেছেন!",
    resultPassDesc: "আমরা আপনার পক্ষ থেকে সব কাগজপত্র প্রস্তুত করে ইমিগ্রেশনে আবেদন করব এবং অনুমোদনের পর ভিসা কোড পাঠিয়ে দেব।",
    resultFailTitle: "⚠️ কিছু বিষয় যাচাই বা সম্পূর্ণ করা প্রয়োজন",
    resultFailDesc: "অপূর্ণ শর্তগুলো সমাধান করতে আমাদের পরামর্শকের সাথে যোগাযোগ করুন।",
    resultProgress: "উত্তর দেওয়া হয়েছে:",
    docsTitle: "📄 প্রয়োজনীয় কাগজপত্রের তালিকা",
    docsIntro: "প্রস্তুতকৃত কাগজপত্র টিক দিয়ে চিহ্নিত করুন।",
    documents: [
      { id: "d1", title: "① ভিসা কোড আবেদনপত্র (ফর্ম নং ২১)", tip: "১টি 3.5×4.5cm সাদা ব্যাকগ্রাউন্ডের ছবিসহ কোরিয়ান বা ইংরেজিতে পূরণ করুন।" },
      { id: "d2", title: "② পাসপোর্টের কপি", tip: "দূতাবাসে আবেদনের সময় অন্তত ৬ মাস মেয়াদ থাকতে হবে।" },
      { id: "d3", title: "③ বিজনেস রেজিস্ট্রেশন · কর্পোরেট রেজিস্ট্রি · শেয়ারহোল্ডার তালিকা", tip: "사업자등록증, 법인등기사항전부증명서 এবং 주식변동상황명세서 মূল কপি।" },
      { id: "d4", title: "④ FDI কোম্পানি নিবন্ধন সনদ (외국인투자기업등록증)", tip: "বিনিয়োগ নিবন্ধনের পর প্রাপ্ত সনদের কপি।" },
      { id: "d5", title: "⑤ ডিসপ্যাচ অর্ডার ও চাকরির সনদ", tip: "বিদেশি মূল কোম্পানি বা শাখা কর্তৃক প্রদত্ত।" },
      { id: "d6", title: "⑥ মূলধন স্থানান্তরের প্রমাণ", tip: "রেমিট্যান্স কনফার্মেশন, বৈদেশিক মুদ্রা ক্রয় সনদ, কাস্টমস ঘোষণা।" },
      { id: "d7", title: "⑦ ৩০০ মিলিয়ন ওনের কম ব্যক্তিগত বিনিয়োগকারীর অতিরিক্ত নথি", tip: "মূলধন ব্যয়ের রসিদ + অফিস চুক্তি ও ছবি + অভিজ্ঞতার সনদ।" },
      { id: "d8", title: "⑧ প্রতিনিধি নথি ও টিবি সনদ (প্রযোজ্য ক্ষেত্রে)", tip: "পাওয়ার অব অ্যাটর্নি, চাকরির সনদ ও আইডি কপি।" }
    ],
    footerTitle: "다온행정사 · ভিসা ও আইনি পরামর্শ",
    footerDesc: "কোরিয়ায় কোম্পানি গঠন, FDI নিবন্ধন ও D-8-1 ভিসা কোডের জন্য যোগাযোগ করুন।",
    callKr: "📞 কোরিয়ান: 010-7501-1345 / 010-8676-3388",
    callMn: "📞 মঙ্গোলীয়: 7212-0021 / 7255-1345",
    fbBtn: "📘 Солонгос улсын хууль дүрэм ফেসবুক পেজ"
  }
};

const LANG_ORDER = ["mn", "vi", "en", "ru", "ko", "my", "bn"];

function detectInitialLang() {
  const path = window.location.pathname.replace(/\//g, "").replace(".html", "");
  if (DATA[path]) return path;
  const params = new URLSearchParams(window.location.search);
  const q = params.get("lang");
  if (q && DATA[q]) return q;
  if (window.DEFAULT_LANG && DATA[window.DEFAULT_LANG]) return window.DEFAULT_LANG;
  return "mn";
}

let state = {
  lang: detectInitialLang(),
  tab: "overview",
  answers: {},
  checkedDocs: {},
  openTips: {}
};

var TAP_HINT = {"mn":"👇 Дарж дэлгэрэнгүй шалгана уу","ko":"👇 항목을 눌러서 확인하세요","en":"👇 Tap each tab to check","vi":"👇 Chạm từng mục để xem","ru":"👇 Нажмите на раздел, чтобы проверить","my":"👇 အသေးစိတ် ကြည့်ရန် နှိပ်ပါ","bn":"👇 দেখতে প্রতিটি ট্যাবে ট্যাপ করুন","uz":"👇 Tekshirish uchun boʻlimga bosing","ur":"👇 دیکھنے کے لیے ہر ٹیب پر ٹیپ کریں","th":"👇 แตะแต่ละหัวข้อเพื่อตรวจสอบ","km":"👇 ចុចលើផ្នែកនីមួយៗដើម្បីពិនិត្យ","tl":"👇 Pindutin ang bawat tab para tingnan"};
function render() {
  const t = DATA[state.lang] || DATA.mn;
  const app = document.getElementById("app");
  if (!app) return;

  const langButtons = LANG_ORDER.map((code) => {
    const item = DATA[code];
    const active = state.lang === code ? "active" : "";
    return `<button class="lang-btn ${active}" data-lang="${code}">${item.flag} ${item.langName}</button>`;
  }).join("");

  const tabButtons = t.tabs.map((tab) => {
    const active = state.tab === tab.id ? "active" : "";
    return `<button class="tab-btn ${active}" data-tab="${tab.id}">${tab.label}</button>`;
  }).join("");

  let bodyHtml = "";

  if (state.tab === "overview") {
    const cards = t.heroCards.map((c) => `
      <div class="info-card">
        <div class="info-head"><span>${c.icon}</span><strong>${c.label}</strong></div>
        <div class="info-val">${c.value}</div>
      </div>
    `).join("");

    const reqs = t.requirements.map((r) => `
      <div class="req-item">
        <div class="req-num">${r.code}</div>
        <div>
          <div class="req-title">${r.title}</div>
          <div class="req-desc">${r.desc}</div>
        </div>
      </div>
    `).join("");

    const tips = t.tips.map((p) => `<li>${p}</li>`).join("");

    bodyHtml = `
      <div class="grid-cards">${cards}</div>
      <h2 class="sec-title">${t.reqSectionTitle}</h2>
      <div class="req-list">${reqs}</div>
      <div class="tip-box">
        <h3>${t.tipTitle}</h3>
        <ul>${tips}</ul>
      </div>
    `;
  } else if (state.tab === "industries") {
    const groups = t.indGroups.map((g) => {
      const items = g.items.map((it) => `<li>${it}</li>`).join("");
      return `
        <div class="restrict-group ${g.tone}">
          <div class="restrict-head">${g.title}</div>
          <ul class="restrict-list">${items}</ul>
        </div>
      `;
    }).join("");

    bodyHtml = `
      <div class="panel">
        <h2>${t.indTitle}</h2>
        <p class="muted">${t.indIntro}</p>
        ${groups}
      </div>
    `;
  } else if (state.tab === "check") {
    const qs = t.questions.map((q) => {
      const val = state.answers[q.id];
      return `
        <div class="q-card">
          <div class="q-text">${q.text}</div>
          <div class="q-actions">
            <button class="ans-btn yes ${val === true ? "selected" : ""}" data-q="${q.id}" data-val="true">${t.yesLabel}</button>
            <button class="ans-btn no ${val === false ? "selected" : ""}" data-q="${q.id}" data-val="false">${t.noLabel}</button>
          </div>
        </div>
      `;
    }).join("");

    const total = t.questions.length;
    const answeredCount = t.questions.filter((q) => state.answers[q.id] !== undefined).length;
    const allYes = answeredCount === total && t.questions.every((q) => state.answers[q.id] === true);
    const hasNo = t.questions.some((q) => state.answers[q.id] === false);

    let resultHtml = `<p class="muted" style="margin-top:14px;margin-bottom:0">${t.resultProgress} ${answeredCount}/${total}</p>`;
    if (allYes) {
      resultHtml = `
        <div class="result-box pass">
          <h3>${t.resultPassTitle}</h3>
          <p>${t.resultPassDesc}</p>
        </div>
      `;
    } else if (hasNo || answeredCount === total) {
      resultHtml = `
        <div class="result-box warn">
          <h3>${t.resultFailTitle}</h3>
          <p>${t.resultFailDesc}</p>
        </div>
      `;
    }

    bodyHtml = `
      <div class="panel">
        <h2>${t.checkTitle}</h2>
        <p class="muted">${t.checkIntro}</p>
        <div class="q-list">${qs}</div>
        ${resultHtml}
      </div>
    `;
  } else if (state.tab === "docs") {
    const doneCount = t.documents.filter((d) => !!state.checkedDocs[d.id]).length;
    const docs = t.documents.map((d) => {
      const checked = !!state.checkedDocs[d.id];
      const tipOpen = !!state.openTips[d.id];
      return `
        <div class="doc-card ${checked ? "done" : ""}">
          <div class="doc-row">
            <input type="checkbox" id="${d.id}" data-doc="${d.id}" ${checked ? "checked" : ""} />
            <label class="doc-title" for="${d.id}">${d.title}</label>
            <button class="tip-toggle" data-tip="${d.id}">${tipOpen ? "▲" : "▼"}</button>
          </div>
          ${tipOpen ? `<div class="doc-tip">${d.tip}</div>` : ""}
        </div>
      `;
    }).join("");

    bodyHtml = `
      <div class="panel">
        <h2>${t.docsTitle}</h2>
        <p class="muted">${t.docsIntro}</p>
        <div class="doc-progress">${doneCount} / ${t.documents.length}</div>
        <div class="doc-list">${docs}</div>
      </div>
    `;
  }

  app.innerHTML = `
    <div class="topbar">
      <a class="fb-badge" href="https://www.facebook.com/MonKoreaLaw" target="_blank" rel="noopener">${t.badge}</a>
      <div class="lang-hint">Tap a flag to change language 👇</div>
      <div class="lang-switch">${langButtons}</div>
    </div>

    <div class="hero">
      <h1>${t.title}</h1>
      <p>${t.subtitle}</p>
    </div>

    <div class="agency-banner">${t.agencyBanner}</div>

    <div class="tap-hint">${TAP_HINT[state.lang] || TAP_HINT.en}</div>
    <div class="tabs">${tabButtons}</div>

    ${bodyHtml}

    <div class="footer-cta">
      <div class="footer-title">${t.footerTitle}</div>
      <div class="footer-desc">${t.footerDesc}</div>
      <div class="footer-lines">
        <div>${t.callKr}</div>
        <div>${t.callMn}</div>
      </div>
      <a class="cta-btn" href="https://m.me/112705039476845" target="_blank" rel="noopener">${t.fbBtn}</a>
    </div>
  `;

  app.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      if (DATA[next]) {
        state.lang = next;
        try {
          history.replaceState(null, "", "/" + next);
        } catch (e) {}
        render();
      }
    });
  });

  app.querySelectorAll("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.getAttribute("data-tab");
      render();
    });
  });

  app.querySelectorAll("[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.getAttribute("data-q");
      const val = btn.getAttribute("data-val") === "true";
      state.answers[q] = val;
      render();
    });
  });

  app.querySelectorAll("[data-doc]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const id = chk.getAttribute("data-doc");
      state.checkedDocs[id] = chk.checked;
      render();
    });
  });

  app.querySelectorAll("[data-tip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-tip");
      state.openTips[id] = !state.openTips[id];
      render();
    });
  });
}

render();
