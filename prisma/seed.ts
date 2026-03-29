import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.postVote.deleteMany();
  await prisma.communityReply.deleteMany();
  await prisma.communityPost.deleteMany();
  await prisma.guideComment.deleteMany();
  await prisma.paddyGuide.deleteMany();
  await prisma.pestScan.deleteMany();

  const guideCount = await prisma.paddyGuide.createMany({
    data: [
      {
        slug: "shwebo-pawsan",
        title: "ရွှေဘိုပေါစန်",
        titleEn: "Shwebo Pawsan",
        advice:
          "စိုက်ပျိုးပြီး ၂၀ ရက်အကြာတွင် NPK 15-15-15 မြေသြဇာကို အသုံးပြုပါ။",
        adviceEn: "Use NPK 15-15-15 fertilizer at 20 days after planting.",
        upvotes: 120,
        downvotes: 8,
        rating: 4.8,
        paddyType: "shwebo-pawsan",
        verified: true,
      },
      {
        slug: "manaw-thukha",
        title: "မနောသုခ",
        titleEn: "Manaw Thukha",
        advice:
          "ပိုးမွှားကာကွယ်ရေးအတွက် နင်းသီးဆိပ်ကို ၁၀ ရက်တစ်ကြိမ် ဖြန်းပါ။",
        adviceEn: "Spray neem oil every 10 days for pest prevention.",
        upvotes: 89,
        downvotes: 5,
        rating: 4.7,
        paddyType: "manaw-thukha",
        verified: true,
      },
      {
        slug: "90-day",
        title: "၉၀ ရက် (ရက်ကိုးဆယ်)",
        titleEn: "90-Day (Yetkoese)",
        advice:
          "ရေကို အမြဲတမ်း ၃ လက်မအထက် မထားပါနှင့်။ အမြစ်ပုပ်နိုင်ပါတယ်။",
        adviceEn: "Never keep water above 3 inches. Root rot may occur.",
        upvotes: 156,
        downvotes: 12,
        rating: 4.6,
        paddyType: "90-day",
        verified: false,
      },
      {
        slug: "sinthukha",
        title: "စင်သုခ",
        titleEn: "Sinthukha",
        advice:
          "ပန်းပွင့်ချိန်တွင် ရေကို တစ်ပတ်လျှင် ၂ ကြိမ် လျှော့ချပေးပါ။",
        adviceEn: "Drain water twice per week during flowering stage.",
        upvotes: 74,
        downvotes: 3,
        rating: 4.9,
        paddyType: "sinthukha",
        verified: true,
      },
      {
        slug: "climate-resilient",
        title: "ရာသီဥတုခံနိုင်ရည် မြင့်သောမျိုးများ",
        titleEn: "Climate-Resilient Varieties",
        advice:
          "မိုးခေါင်ရာသီအတွက် ရွှေဘိုပေါစန်နှင့် မနောသုခ အကောင်းဆုံးဖြစ်ပါတယ်။",
        adviceEn:
          "Shwebo Pawsan and Manaw Thukha are best for dry season.",
        upvotes: 203,
        downvotes: 7,
        rating: 5.0,
        paddyType: "all",
        verified: true,
      },
    ],
  });

  const shwebo = await prisma.paddyGuide.findUniqueOrThrow({
    where: { slug: "shwebo-pawsan" },
  });

  await prisma.guideComment.createMany({
    data: [
      {
        guideId: shwebo.id,
        authorName: "U Tin Maung",
        authorNameEn: "U Tin Maung",
        content:
          "အရမ်းကောင်းတဲ့ အကြံပြုချက်ပါ။ စမ်းသုံးကြည့်ပြီး အောင်မြင်ပါတယ်။",
        contentEn: "Excellent advice! I tried it and it worked well.",
        verified: true,
      },
      {
        guideId: shwebo.id,
        authorName: "Daw Aye Aye",
        authorNameEn: "Daw Aye Aye",
        content:
          "အပူချိန် ၃၅ ဒဂရီအထက်တက်ရင် မြေသြဇာပေးချိန်ကို ပြောင်းလဲရမလား?",
        contentEn:
          "Should I change fertilizer timing when temperature goes above 35°C?",
        verified: false,
      },
    ],
  });

  const p1 = await prisma.communityPost.create({
    data: {
      authorName: "ဦးမျိုးမင်း",
      authorNameEn: "U Myo Min",
      isExpert: true,
      content:
        "မနော်သုခမျိုး အတွက် ယူရီယာ မြေသြဇာ အကြိမ်ပေါင်း ၃ ကြိမ် ထည့်ပေးရန် လိုအပ်ပါသည်။",
      contentEn:
        "For Manaw Thukha variety, apply Urea fertilizer three times during the season.",
      upvotes: 24,
      downvotes: 2,
    },
  });
  await prisma.communityReply.create({
    data: {
      postId: p1.id,
      authorName: "မမရီတာ",
      authorNameEn: "Ma Rita",
      isExpert: false,
      content: "အလွန်အသုံးဝင်ပါတယ်ဆရာ။ ကျေးဇူးတင်ပါတယ်။",
      contentEn: "Very useful, thank you teacher!",
      upvotes: 8,
      downvotes: 0,
    },
  });

  const p2 = await prisma.communityPost.create({
    data: {
      authorName: "ကိုအောင်ကျော်",
      authorNameEn: "Ko Aung Kyaw",
      isExpert: false,
      content:
        "အညိုရောင် ပေါက်စားပိုး များအတွက် ဘယ်ဆေးမျိုး အကောင်းဆုံးလဲ ခင်ဗျာ?",
      contentEn: "What's the best pesticide for brown planthoppers?",
      upvotes: 15,
      downvotes: 1,
    },
  });
  await prisma.communityReply.createMany({
    data: [
      {
        postId: p2.id,
        authorName: "ဒေါ်ခင်မာ",
        authorNameEn: "Daw Khin Ma",
        isExpert: true,
        content:
          "Buprofezin 25% SC ကို အသုံးပြုပါ။ ရေ ၂၀ လီတာလျှင် ၄၀ ml နှုန်းဖြင့် ဖျန်းပေးပါ။",
        contentEn: "Use Buprofezin 25% SC at 40ml per 20 liters of water.",
        upvotes: 18,
        downvotes: 0,
      },
      {
        postId: p2.id,
        authorName: "ကိုထွန်းမြင့်",
        authorNameEn: "Ko Htun Myint",
        isExpert: false,
        content:
          "ကျွန်တော်လည်း တူညီတဲ့ပြဿနာ ကြုံနေရပါတယ်။ တစ်ပတ်အကြာ ထပ်ဖျန်းရမလား?",
        contentEn:
          "I have the same problem. Should I spray again after a week?",
        upvotes: 5,
        downvotes: 0,
      },
    ],
  });

  const p3 = await prisma.communityPost.create({
    data: {
      authorName: "မအေးအေးမြင့်",
      authorNameEn: "Ma Aye Aye Myint",
      isExpert: false,
      content:
        "ရွှေဘိုပေါ်ဆန် အတွက် မြေဆီလွှာ pH ဘယ်လောက်ထားရမလဲ?",
      contentEn: "What soil pH is needed for Shwebo Pawsan?",
      upvotes: 12,
      downvotes: 0,
    },
  });
  await prisma.communityReply.create({
    data: {
      postId: p3.id,
      authorName: "ဦးစိုးမြင့်",
      authorNameEn: "U Soe Myint",
      isExpert: true,
      content:
        "pH ၅.၅ မှ ၆.၅ အကြား ထားပေးရမည်။ မြေဆီလွှာ pH စစ်ဆေးရန် အရေးကြီးပါသည်။",
      contentEn:
        "Maintain pH between 5.5 and 6.5. Soil pH testing is important.",
      upvotes: 16,
      downvotes: 1,
    },
  });

  const p4 = await prisma.communityPost.create({
    data: {
      authorName: "ကိုဇော်လင်း",
      authorNameEn: "Ko Zaw Lin",
      isExpert: false,
      content: "မိုးကြီးတဲ့အခါ မြေသြဇာထည့်ပေးရင် ရလား မရဘူးလား?",
      contentEn: "Can I apply fertilizer during heavy rain?",
      upvotes: 20,
      downvotes: 3,
    },
  });
  await prisma.communityReply.create({
    data: {
      postId: p4.id,
      authorName: "ဒေါ်နု၀င်း",
      authorNameEn: "Daw Nu Win",
      isExpert: true,
      content:
        "မိုးကြီးတဲ့အချိန် မြေသြဇာမထည့်သင့်ပါ။ မြေသြဇာ ရေနဲ့စီးသွားနိုင်ပြီး ထိရောက်မှု နည်းပါးသွားမည်။",
      contentEn:
        "Don't apply fertilizer during heavy rain. It will wash away and be ineffective.",
      upvotes: 25,
      downvotes: 0,
    },
  });

  await prisma.pestScan.create({
    data: {
      pestName: "Brown Planthopper",
      pestNameMM: "ပိုးညို (သွားကောင်)",
      confidence: 87,
      treatment: {
        en: [
          "Apply Imidacloprid 17.8% SL",
          "Spray in the evening (4-6 PM)",
          "Repeat after 7 days if needed",
        ],
        mm: [
          "Imidacloprid 17.8% SL ဖြန်းပါ",
          "ညနေ ၄-၆ နာရီတွင် ဖြန်းပါ",
          "လိုအပ်ရင် ၇ ရက်အကြာ ထပ်ဖြန်းပါ",
        ],
      },
    },
  });

  console.log(
    `Seeded ${guideCount.count} guides, community posts, replies, and sample scan.`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
