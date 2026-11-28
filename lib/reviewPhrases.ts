// Words for the review helper page (/review).
//
// The customer taps what they bought, which car it was for, and ticks a few
// short lines that are true for them. The page joins those into a review they
// copy, paste on Google, give stars and post themselves.
//
// Rules for these lines (Google bans reviews the customer didn't mean):
// - each line is something a real buyer can say from their own visit;
// - only things the shop already says on this site (lib/faq.ts): fit check,
//   courier across India, returns for a genuine reason, any way to pay;
// - plain and short, the way a mechanic talks; no "best shop!!!" lines;
// - nothing is ticked for the customer.
// Lines are in order of how much they help people find the shop on Google
// (part, car, Kolkata, electrical parts, wholesale, delivery first).
// Hindi and Bengali wording should be checked by a native speaker in the shop.

export type Lang = "en" | "hinglish" | "hi" | "bn";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "hinglish", label: "Hinglish" },
  { id: "hi", label: "हिन्दी" },
  { id: "bn", label: "বাংলা" },
];

/// Car makers sold in India, so a car the shop's list doesn't have yet can
/// still be tapped. The shop's own makers come first, busiest first.
export const COMMON_MAKERS = [
  "Maruti Suzuki", "Hyundai", "Tata", "Mahindra", "Honda", "Toyota", "Kia", "Renault",
  "Volkswagen", "Skoda", "MG", "Nissan", "Ford", "Chevrolet", "Datsun", "Fiat", "Jeep",
];

export const UI: Record<
  Lang,
  {
    title: string;
    sub: string;
    bought: string;
    allTypes: string;
    fewerTypes: string;
    car: string;
    model: string;
    brand: string;
    other: string;
    typePart: string;
    typeCar: string;
    typeModel: string;
    typeBrand: string;
    lines: string;
    linesHint: string;
    more: (n: number) => string;
    less: string;
    box: string;
    boxHint: string;
    go: string;
    goStars: string;
    goHint: string;
    goHintStars: string;
    copied: string;
    tip: string;
    problem: string;
    clear: string;
  }
> = {
  en: {
    title: "Review Rahul Motors",
    sub: "Tap a few boxes. We write it, you post it.",
    bought: "1. What did you buy?",
    allTypes: "All part types",
    fewerTypes: "Fewer",
    car: "2. Which car?",
    model: "Model",
    brand: "Make of the part (if you know)",
    other: "Type",
    typePart: "Type the part",
    typeCar: "Type the car company",
    typeModel: "Type the model",
    typeBrand: "Type the make (Bosch, Minda…)",
    lines: "3. Tick what is true",
    linesHint: "Up to 3. Only what really happened.",
    more: (n) => `${n} more lines`,
    less: "Fewer lines",
    box: "Your review",
    boxHint: "You can change any word.",
    go: "Copy & open Google",
    goStars: "Give stars on Google",
    goHint: "On Google: tap the stars, paste, press Post",
    goHintStars: "Or tap a few boxes above to add words",
    copied: "Copied ✓ On Google: tap the stars, press and hold in the box, Paste, Post",
    tip: "Don't want to write? Only stars also help us. Or tap the mic on your keyboard and speak.",
    problem: "Problem with a part? Tell us on WhatsApp",
    clear: "Start again",
  },
  hinglish: {
    title: "Rahul Motors ko review dijiye",
    sub: "Bas kuch box dabaiye. Hum likh denge, aap post kijiye.",
    bought: "1. Kya liya?",
    allTypes: "Saare part",
    fewerTypes: "Kam",
    car: "2. Kaunsi gaadi?",
    model: "Model",
    brand: "Part ki company (pata ho to)",
    other: "Likhiye",
    typePart: "Part ka naam likhiye",
    typeCar: "Gaadi ki company likhiye",
    typeModel: "Model likhiye",
    typeBrand: "Company likhiye (Bosch, Minda…)",
    lines: "3. Jo sach hai uspe tick kijiye",
    linesHint: "3 tak. Sirf jo sach mein hua.",
    more: (n) => `${n} aur lines`,
    less: "Kam lines",
    box: "Aapka review",
    boxHint: "Koi bhi shabd badal sakte hain.",
    go: "Copy karke Google kholiye",
    goStars: "Google par stars dijiye",
    goHint: "Google par: stars dabaiye, paste kijiye, Post dabaiye",
    goHintStars: "Ya upar kuch box dabakar shabd jodiye",
    copied: "Copy ho gaya ✓ Google par: stars dabaiye, box mein dabakar rakhiye, Paste, Post",
    tip: "Likhna nahi hai? Sirf stars bhi madad karte hain. Ya keyboard ka mic dabakar bol dijiye.",
    problem: "Part mein dikkat? WhatsApp par bataiye",
    clear: "Phir se",
  },
  hi: {
    title: "राहुल मोटर्स को रिव्यू दीजिए",
    sub: "बस कुछ बॉक्स दबाइए। हम लिख देंगे, आप पोस्ट कीजिए।",
    bought: "1. क्या लिया?",
    allTypes: "सारे पार्ट",
    fewerTypes: "कम",
    car: "2. कौन-सी गाड़ी?",
    model: "मॉडल",
    brand: "पार्ट की कंपनी (पता हो तो)",
    other: "लिखिए",
    typePart: "पार्ट का नाम लिखिए",
    typeCar: "गाड़ी की कंपनी लिखिए",
    typeModel: "मॉडल लिखिए",
    typeBrand: "कंपनी लिखिए (Bosch, Minda…)",
    lines: "3. जो सच है उस पर टिक कीजिए",
    linesHint: "3 तक। सिर्फ़ जो सच में हुआ।",
    more: (n) => `${n} और लाइनें`,
    less: "कम लाइनें",
    box: "आपका रिव्यू",
    boxHint: "कोई भी शब्द बदल सकते हैं।",
    go: "कॉपी करके Google खोलिए",
    goStars: "Google पर स्टार दीजिए",
    goHint: "Google पर: स्टार दबाइए, पेस्ट कीजिए, Post दबाइए",
    goHintStars: "या ऊपर कुछ बॉक्स दबाकर शब्द जोड़िए",
    copied: "कॉपी हो गया ✓ Google पर: स्टार दबाइए, बॉक्स में दबाकर रखिए, Paste, Post",
    tip: "लिखना नहीं है? सिर्फ़ स्टार भी मदद करते हैं। या कीबोर्ड का माइक दबाकर बोल दीजिए।",
    problem: "पार्ट में दिक्कत? WhatsApp पर बताइए",
    clear: "फिर से",
  },
  bn: {
    title: "রাহুল মোটরসকে রিভিউ দিন",
    sub: "শুধু কয়েকটা বক্সে চাপুন। আমরা লিখে দেব, আপনি পোস্ট করবেন।",
    bought: "১. কী কিনলেন?",
    allTypes: "সব পার্টস",
    fewerTypes: "কম",
    car: "২. কোন গাড়ি?",
    model: "মডেল",
    brand: "পার্টসের কোম্পানি (জানা থাকলে)",
    other: "লিখুন",
    typePart: "পার্টসের নাম লিখুন",
    typeCar: "গাড়ির কোম্পানি লিখুন",
    typeModel: "মডেল লিখুন",
    typeBrand: "কোম্পানি লিখুন (Bosch, Minda…)",
    lines: "৩. যেটা সত্যি সেটায় টিক দিন",
    linesHint: "৩টে পর্যন্ত। শুধু যা সত্যিই হয়েছে।",
    more: (n) => `আরও ${n}টা লাইন`,
    less: "কম লাইন",
    box: "আপনার রিভিউ",
    boxHint: "যেকোনো শব্দ বদলাতে পারেন।",
    go: "কপি করে Google খুলুন",
    goStars: "Google-এ স্টার দিন",
    goHint: "Google-এ: স্টার দিন, পেস্ট করুন, Post চাপুন",
    goHintStars: "অথবা ওপরে কয়েকটা বক্সে চেপে কথা জুড়ুন",
    copied: "কপি হয়েছে ✓ Google-এ: স্টার দিন, বক্সে চেপে ধরে Paste, Post",
    tip: "লিখতে চান না? শুধু স্টার দিলেও উপকার হয়। অথবা কিবোর্ডের মাইক চেপে বলে দিন।",
    problem: "পার্টসে সমস্যা? WhatsApp-এ জানান",
    clear: "আবার শুরু",
  },
};

/// What a line can mention: the customer's own part, car and make, or null.
export type Ctx = { part: string | null; car: string | null; brand: string | null };

type Opener = (what: string, car: string | null) => string;

/// "Rahul Motors, Mullick Bazar" goes in the first line in every language.
/// Three ways to say it, picked at random, so not every review opens the same.
export const OPENERS: Record<Lang, Opener[]> = {
  en: [
    (p, c) => (c ? `Bought ${p} for a ${c} from Rahul Motors, Mullick Bazar.` : `Bought ${p} from Rahul Motors, Mullick Bazar.`),
    (p, c) => (c ? `Took ${p} for a ${c} from Rahul Motors in Mullick Bazar, Kolkata.` : `Took ${p} from Rahul Motors in Mullick Bazar, Kolkata.`),
    (p, c) => (c ? `Got ${p} for a ${c} at Rahul Motors, Mullick Bazar.` : `Got ${p} at Rahul Motors, Mullick Bazar.`),
  ],
  hinglish: [
    (p, c) => (c ? `Rahul Motors, Mullick Bazar se ${c} ke liye ${p} liya.` : `Rahul Motors, Mullick Bazar se ${p} liya.`),
    (p, c) => (c ? `${c} ke liye ${p} Rahul Motors (Mullick Bazar, Kolkata) se liya.` : `${p} Rahul Motors (Mullick Bazar, Kolkata) se liya.`),
    (p, c) => (c ? `Mullick Bazar ke Rahul Motors se ${c} ka ${p} liya.` : `Mullick Bazar ke Rahul Motors se ${p} liya.`),
  ],
  hi: [
    (p, c) => (c ? `राहुल मोटर्स, मल्लिक बाज़ार से ${c} के लिए ${p} लिया।` : `राहुल मोटर्स, मल्लिक बाज़ार से ${p} लिया।`),
    (p, c) => (c ? `${c} के लिए ${p} राहुल मोटर्स (मल्लिक बाज़ार, कोलकाता) से लिया।` : `${p} राहुल मोटर्स (मल्लिक बाज़ार, कोलकाता) से लिया।`),
    (p, c) => (c ? `मल्लिक बाज़ार के राहुल मोटर्स से ${c} का ${p} लिया।` : `मल्लिक बाज़ार के राहुल मोटर्स से ${p} लिया।`),
  ],
  bn: [
    (p, c) => (c ? `রাহুল মোটরস, মল্লিক বাজার থেকে ${c}-এর জন্য ${p} নিলাম।` : `রাহুল মোটরস, মল্লিক বাজার থেকে ${p} নিলাম।`),
    (p, c) => (c ? `${c}-এর ${p} মল্লিক বাজারের রাহুল মোটরস থেকে কিনেছি।` : `${p} মল্লিক বাজারের রাহুল মোটরস থেকে কিনেছি।`),
    (p, c) => (c ? `কলকাতার মল্লিক বাজারে রাহুল মোটরস থেকে ${c}-এর ${p} নিয়েছি।` : `কলকাতার মল্লিক বাজারে রাহুল মোটরস থেকে ${p} নিয়েছি।`),
  ],
};

/// "fuel pump, ignition coil and wiper motor"
export function joinParts(lang: Lang, parts: string[]): string {
  const and = { en: "and", hinglish: "aur", hi: "और", bn: "আর" }[lang];
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} ${and} ${parts[parts.length - 1]}`;
}

type Line = { id: string; text: Record<Lang, (c: Ctx) => string> };

const s = (text: string) => () => text;

/// Lines the customer can tick, most useful for search first.
export const LINES: Line[] = [
  {
    id: "right-part",
    text: {
      en: (c) => `Got the right ${c.part ?? "part"} for my ${c.car ?? "car"} on the first try.`,
      hinglish: (c) => `${c.car ?? "Gaadi"} ka sahi ${c.part ?? "part"} pehli baar mein mil gaya.`,
      hi: (c) => `${c.car ?? "गाड़ी"} का सही ${c.part ?? "पार्ट"} पहली बार में मिल गया।`,
      bn: (c) => `${c.car ? `${c.car}-এর` : "গাড়ির"} ঠিক ${c.part ?? "পার্টস"} প্রথমবারেই পেয়ে গেলাম।`,
    },
  },
  {
    id: "kolkata-shop",
    text: {
      en: s("A good shop in Kolkata for car electrical parts, switches and sensors."),
      hinglish: s("Kolkata mein car ke electrical parts, switch aur sensor ke liye achhi dukaan."),
      hi: s("कोलकाता में कार के इलेक्ट्रिकल पार्ट्स, स्विच और सेंसर के लिए अच्छी दुकान।"),
      bn: s("কলকাতায় গাড়ির ইলেকট্রিক্যাল পার্টস, সুইচ আর সেন্সরের জন্য ভালো দোকান।"),
    },
  },
  {
    id: "wholesale",
    text: {
      en: s("Fair rate for garages and mechanics. I buy here regularly."),
      hinglish: s("Garage aur mechanic ke liye sahi rate. Main yahin se regular leta hoon."),
      hi: s("गैराज और मैकेनिक के लिए सही रेट। मैं यहीं से रेगुलर लेता हूँ।"),
      bn: s("গ্যারেজ আর মিস্ত্রিদের জন্য ঠিক রেট। আমি নিয়মিত এখান থেকে নিই।"),
    },
  },
  {
    id: "engine-parts",
    text: {
      en: s("Fuel pumps, ignition coils, radiator fans and wiper motors, all in one place."),
      hinglish: s("Fuel pump, ignition coil, radiator fan, wiper motor, sab ek jagah mil jaata hai."),
      hi: s("फ्यूल पंप, इग्निशन कॉइल, रेडिएटर फ़ैन, वाइपर मोटर, सब एक जगह मिल जाता है।"),
      bn: s("ফুয়েল পাম্প, ইগনিশন কয়েল, রেডিয়েটর ফ্যান, ওয়াইপার মোটর, সব এক জায়গায় পাওয়া যায়।"),
    },
  },
  {
    id: "fit-check",
    text: {
      en: s("They matched it with my old part, the plug and the side, before giving it."),
      hinglish: s("Dene se pehle purane part se plug aur side mila ke dekha."),
      hi: s("देने से पहले पुराने पार्ट से प्लग और साइड मिलाकर देखा।"),
      bn: s("দেওয়ার আগে পুরনো পার্টসের সঙ্গে প্লাগ আর সাইড মিলিয়ে দেখল।"),
    },
  },
  {
    id: "all-cars",
    text: {
      en: s("Parts for Hyundai, Maruti, Mahindra, Honda and Tata cars."),
      hinglish: s("Hyundai, Maruti, Mahindra, Honda, Tata sab gaadiyon ke parts milte hain."),
      hi: s("ह्युंडई, मारुति, महिंद्रा, होंडा, टाटा सब गाड़ियों के पार्ट्स मिलते हैं।"),
      bn: s("হুন্ডাই, মারুতি, মাহিন্দ্রা, হোন্ডা, টাটা সব গাড়ির পার্টস পাওয়া যায়।"),
    },
  },
  {
    id: "fit",
    text: {
      en: (c) => `The ${c.part ?? "part"} fitted and worked properly.`,
      hinglish: (c) => `${c.part ? cap(c.part) : "Part"} sahi fit hua aur theek chal raha hai.`,
      hi: (c) => `${c.part ?? "पार्ट"} सही फिट हुआ और ठीक चल रहा है।`,
      bn: (c) => `${c.part ?? "পার্টস"} ঠিকঠাক ফিট হয়েছে, ভালো চলছে।`,
    },
  },
  {
    id: "delivery",
    text: {
      en: s("They sent the part by courier outside Kolkata and it reached safely."),
      hinglish: s("Kolkata ke bahar courier se part bheja, sahi-salamat pahuncha."),
      hi: s("कोलकाता के बाहर कूरियर से पार्ट भेजा, सही-सलामत पहुँचा।"),
      bn: s("কলকাতার বাইরে কুরিয়ারে পার্টস পাঠিয়েছে, ঠিকঠাক পৌঁছেছে।"),
    },
  },
  {
    id: "whatsapp-price",
    text: {
      en: s("Sent a photo of the old part on WhatsApp and got the price fast."),
      hinglish: s("WhatsApp par purane part ki photo bheji, turant rate bata diya."),
      hi: s("WhatsApp पर पुराने पार्ट की फ़ोटो भेजी, तुरंत रेट बता दिया।"),
      bn: s("WhatsApp-এ পুরনো পার্টসের ছবি পাঠালাম, সঙ্গে সঙ্গে রেট বলে দিল।"),
    },
  },
  {
    id: "brand",
    text: {
      en: (c) => (c.brand ? `They had the ${c.brand} make I wanted.` : "They had the make I wanted."),
      hinglish: (c) => (c.brand ? `Jo ${c.brand} company chahiye thi, woh mil gayi.` : "Jo company chahiye thi, woh mil gayi."),
      hi: (c) => (c.brand ? `जो ${c.brand} कंपनी चाहिए थी, वो मिल गई।` : "जो कंपनी चाहिए थी, वो मिल गई।"),
      bn: (c) => (c.brand ? `যে ${c.brand} কোম্পানির দরকার ছিল, সেটাই পেলাম।` : "যে কোম্পানির দরকার ছিল, সেটাই পেলাম।"),
    },
  },
  {
    id: "exchange",
    text: {
      en: s("One part didn't suit my car and they exchanged it without fuss."),
      hinglish: s("Ek part gaadi mein nahi laga, bina jhanjhat ke badal diya."),
      hi: s("एक पार्ट गाड़ी में नहीं लगा, बिना झंझट के बदल दिया।"),
      bn: s("একটা পার্টস গাড়িতে লাগেনি, কোনো ঝামেলা ছাড়াই বদলে দিল।"),
    },
  },
  {
    id: "quality",
    text: {
      en: s("Good quality part at a fair rate."),
      hinglish: s("Achhi quality ka part, rate bhi theek."),
      hi: s("अच्छी क्वालिटी का पार्ट, रेट भी ठीक।"),
      bn: s("ভালো কোয়ালিটির পার্টস, রেটও ঠিক।"),
    },
  },
  {
    id: "old-model",
    text: {
      en: s("Even the part for an old model was available."),
      hinglish: s("Purane model ka part bhi mil gaya."),
      hi: s("पुराने मॉडल का पार्ट भी मिल गया।"),
      bn: s("পুরনো মডেলের পার্টসও পেয়ে গেলাম।"),
    },
  },
  {
    id: "honest",
    text: {
      en: s("They told me straight when a part wasn't right for my car."),
      hinglish: s("Jo part meri gaadi ka nahi tha, seedha bata diya."),
      hi: s("जो पार्ट मेरी गाड़ी का नहीं था, सीधा बता दिया।"),
      bn: s("যে পার্টস আমার গাড়ির নয়, সেটা সোজাসুজি বলে দিল।"),
    },
  },
  {
    id: "quick-visit",
    text: {
      en: s("No time wasted, I was out in a few minutes."),
      hinglish: s("Time barbaad nahi hua, kuch minute mein kaam ho gaya."),
      hi: s("टाइम बर्बाद नहीं हुआ, कुछ मिनट में काम हो गया।"),
      bn: s("সময় নষ্ট হয়নি, কয়েক মিনিটেই কাজ হয়ে গেল।"),
    },
  },
  {
    id: "kept-ready",
    text: {
      en: s("I called first and they kept the part ready for me."),
      hinglish: s("Pehle phone kiya, unhone part ready rakha."),
      hi: s("पहले फ़ोन किया, उन्होंने पार्ट तैयार रखा।"),
      bn: s("আগে ফোন করেছিলাম, পার্টস রেডি করে রেখেছিল।"),
    },
  },
  {
    id: "upi",
    text: {
      en: s("Paid by UPI, no problem."),
      hinglish: s("UPI se payment kiya, koi dikkat nahi."),
      hi: s("UPI से पेमेंट किया, कोई दिक्कत नहीं।"),
      bn: s("UPI-তে পেমেন্ট করলাম, কোনো সমস্যা নেই।"),
    },
  },
  {
    id: "easy-find",
    text: {
      en: s("Easy to find at 38, A.J.C. Bose Road in Mullick Bazar."),
      hinglish: s("Mullick Bazar mein 38, A.J.C. Bose Road par dukaan aasani se mil gayi."),
      hi: s("मल्लिक बाज़ार में 38, ए.जे.सी. बोस रोड पर दुकान आसानी से मिल गई।"),
      bn: s("মল্লিক বাজারে ৩৮, এ.জে.সি. বোস রোডে দোকানটা সহজেই পেয়ে গেলাম।"),
    },
  },
  {
    id: "polite",
    text: {
      en: s("The staff talk politely and explain things."),
      hinglish: s("Staff aaram se baat karte hain, samjhate bhi hain."),
      hi: s("स्टाफ़ आराम से बात करते हैं, समझाते भी हैं।"),
      bn: s("স্টাফরা ভদ্রভাবে কথা বলেন, বুঝিয়েও দেন।"),
    },
  },
  {
    id: "again",
    text: {
      en: s("Will buy from here again."),
      hinglish: s("Aage bhi yahin se lenge."),
      hi: s("आगे भी यहीं से लेंगे।"),
      bn: s("আবার এখান থেকেই নেব।"),
    },
  },
];

/// How many lines show before "more lines".
export const LINES_SHOWN = 6;

function cap(v: string) {
  return v ? v[0].toUpperCase() + v.slice(1) : v;
}
