/* ============================================================
   ⚡ COACH MOHAMED ALI MECHI — Configuration
   ============================================================
   • Texte en 3 langues : { fr:"", en:"", ar:"" }
   • Texte simple (nom, lien, numéro) : chaîne normale
   • Champ vide ("") = la section/bouton disparaît automatiquement
   ============================================================ */

const PROFILE = {

  /* ===== LANGUE & THÈME PAR DÉFAUT ===== */
  defaultLang:  "fr",     // "fr" | "en" | "ar"
  defaultTheme: "dark",   // "dark" | "light"

  /* ===== IDENTITÉ ===== */
  firstName: "Mohamed Ali",
  lastName:  "Mechi",

  title: {
    fr: "Coach sportif & Préparateur physique",
    en: "Fitness Coach & Personal Trainer",
    ar: "مدرب رياضي ومحضر بدني"
  },

  tagline: {
    fr: "Nouveau souffle, nouveau toi. Entraîne-toi avec passion — on construit ta meilleure version ensemble.",
    en: "New breath, new you. Train with passion — we're building your best version together.",
    ar: "نفس جديد و إنت جديد. تمرّن بشغف — نبنيو أحسن نسخة منك مع بعض."
  },

  location: {
    fr: "Tunisie",
    en: "Tunisia",
    ar: "تونس"
  },

  languages: "FR · EN · AR",

  /* ===== STATS (encadré en haut) =====
     Mets ici ce qui te différencie, pas forcément des années d'expérience.
     Exemples adaptés à un coach qui démarre :
       - "100%"  → engagement / motivation / passion
       - "1-1"   → accompagnement personnel
       - "7j/7"  → disponibilité
       - "24/7"  → support WhatsApp
     Pour masquer la section stats : stats: []  */
  stats: [
    { value: "100%", label: { fr:"Passion & dévouement", en:"Passion & dedication",  ar:"شغف و التزام" } },
    { value: "1-1",  label: { fr:"Suivi personnalisé",   en:"Personal 1-on-1 follow", ar:"متابعة شخصية" } },
    { value: "24/7", label: { fr:"Support WhatsApp",     en:"WhatsApp support",       ar:"دعم واتساب" } }
  ],

  /* ===== PHOTO & CV ===== */
  photo: "images/photo.jpg",
  cv:    "cv.pdf",

  /* ===== CONTACT ===== */
  phone:    "+216 00 000 000",
  whatsapp: "21600000000",      // chiffres seulement, sans + ni espaces

  /* ===== À PROPOS ===== */
  about: {
    fr: "Coach sportif passionné, je mets toute mon énergie à t'aider à atteindre tes objectifs. Que tu veuilles perdre du poids, prendre du muscle ou juste te remettre en forme — je t'accompagne pas à pas avec un programme adapté à ton niveau et à ton rythme de vie. Discipline, motivation et résultats, c'est ça ma devise.",
    en: "Passionate fitness coach — I put all my energy into helping you reach your goals. Whether you want to lose weight, gain muscle, or simply get back in shape, I'll guide you step by step with a program tailored to your level and lifestyle. Discipline, motivation and results — that's my motto.",
    ar: "مدرب رياضي شغوف، نحط كل طاقتي باش تلحق أهدافك. تنجّم تنقص من وزنك، تبني عضلات، ولاّ ترجع تلياقة — نرافقك خطوة خطوة ببرنامج مناسب لمستواك و لوقتك. الانضباط، التحفيز و النتائج — هاكا موطويا."
  },

  /* ===== APPROCHE / MES VALEURS =====
     (anciennement "qualifications" — maintenant utilisé pour montrer
     ce qui te rend unique en tant que coach qui démarre)  */
  qualifications: [
    {
      title: { fr:"Motivation infinie",    en:"Endless motivation",     ar:"تحفيز بلا حدود" },
      sub:   { fr:"Je m'investis à 100%",  en:"I'm 100% invested",      ar:"ننخرط بالكامل" }
    },
    {
      title: { fr:"Programme adapté",      en:"Tailored program",       ar:"برنامج مناسب" },
      sub:   { fr:"Débutant ou confirmé",  en:"Beginner or advanced",   ar:"مبتدئ ولا متقدم" }
    },
    {
      title: { fr:"Suivi continu",         en:"Continuous follow-up",   ar:"متابعة متواصلة" },
      sub:   { fr:"Je reste à ton écoute", en:"I stay by your side",    ar:"نبقى معاك دائماً" }
    }
  ],

  /* ===== COMPÉTENCES (chips) ===== */
  skills: [
    { fr:"Perte de poids",   en:"Weight loss",     ar:"فقدان الوزن" },
    { fr:"Prise de muscle",  en:"Muscle gain",     ar:"بناء العضلات" },
    { fr:"Force",            en:"Strength",        ar:"القوة" },
    { fr:"Endurance",        en:"Endurance",       ar:"التحمل" },
    { fr:"Nutrition",        en:"Nutrition",       ar:"التغذية" },
    { fr:"Mental coaching",  en:"Mental coaching", ar:"الدعم الذهني" }
  ],

  /* ===== CERTIFICATS (images ou PDF) ===== */
  certificates: [
    // "images/cert-1.jpg",
    // "images/cert-2.pdf"
  ],

  /* ===== SERVICES =====
     draft:true pour masquer un service en attendant
     Enlève simplement draft:true pour l'afficher  */
  services: [
    {
      title: { fr:"Coaching en ligne",         en:"Online coaching",          ar:"كوتشينج أونلاين" },
      desc:  { fr:"Programme + suivi WhatsApp", en:"Program + WhatsApp follow", ar:"برنامج + متابعة واتساب" }
    },
    {
      title: { fr:"Programme personnalisé",    en:"Personal program",         ar:"برنامج شخصي" },
      desc:  { fr:"Adapté à ton niveau et à ton objectif", en:"Tailored to your level and goals", ar:"مناسب لمستواك و هدفك" }
    },
    {
      title: { fr:"Conseils nutrition",        en:"Nutrition advice",         ar:"نصائح تغذية" },
      desc:  { fr:"Les bases pour bien manger", en:"Basics for eating right",  ar:"الأساسيات باش تاكل صحيح" }
    }
  ],

  /* ===== TRANSFORMATIONS (avant/après) =====
     Laisser le tableau vide [] tant que tu n'as pas de vraie transformation :
     la section disparaît automatiquement.  */
  transformations: [
    // {
    //   before: "images/before-1.jpg",
    //   after:  "images/after-1.jpg",
    //   label:  { fr:"12 semaines de transformation", en:"12-week transformation", ar:"تحول في 12 أسبوع" }
    // }
  ],

  /* ===== PORTFOLIO (photos, vidéos MP4, YouTube) ===== */
  portfolio: [
    "images/coach-1.jpg",
    "images/coach-2.jpg",
    "images/coach-3.jpg"
    // "https://youtu.be/xxxxxxxxxxx"     // vidéo YouTube
    // "videos/entrainement.mp4"          // vidéo MP4
  ],

  /* ===== CONSULTATION ===== */
  bookText: {
    fr: "Prêt(e) à commencer ? Contacte-moi pour un premier échange gratuit — on parle de tes objectifs et je te propose le programme qui te correspond.",
    en: "Ready to start? Message me for a free first chat — we'll talk about your goals and I'll suggest the right program for you.",
    ar: "مستعد تبدأ؟ راسلني لحوار أولي مجاني — نحكيو على أهدافك و نقترحلك البرنامج المناسب."
  },

  /* ===== RÉSEAUX SOCIAUX ===== */
  social: {
    instagram: "https://www.instagram.com/mouhamed_ali_mechi",
    tiktok:    "",
    facebook:  "",
    youtube:   "",
    whatsapp:  ""      // laissé vide : déjà dans contact principal
  },

  /* ===== CRÉDIT (ne pas enlever pour garder le lien avec @tapora) ===== */
  creator: "tapora"

};

if (typeof module !== "undefined") module.exports = PROFILE;
