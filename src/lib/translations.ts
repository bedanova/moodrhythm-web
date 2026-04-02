export type Lang = 'en' | 'cs'

export const translations = {
  en: {
    header: {
      features: 'Features',
      tracker: 'Tracker & AI',
      pregnancy: 'Pregnancy',
      privacy: 'Privacy',
      pricing: 'Pricing',
      getStarted: 'Get started',
      toggleMenu: 'Toggle menu',
    },
    hero: {
      badge: 'Cycle · Mood · Symptoms · Pregnancy',
      headline: 'Understand your body.',
      headlineAccent: 'Not guess it.',
      subheadline:
        'MoodRhythm connects your daily emotional and physical data to your cycle — so you stop being surprised by how you feel and start understanding why.',
      ctaPrimary: "Get started — it's free",
      ctaSecondary: 'See how it works',
      trust: ['EU data storage', 'No ads, no tracking', 'Delete your data anytime'],
      launchBadge: 'Launching April 15 · Google Play',
    },
    featuresOverview: {
      eyebrow: 'What you get',
      headline: 'Know yourself. Understand your fluctuations.',
      subheadline:
        'Most apps track either mood or cycle — never both, and rarely with enough depth to be useful. MoodRhythm does both, and connects them through AI-powered analysis that reveals the patterns behind how you feel.',
      freeLabel: 'Free',
      premiumLabel: 'Premium',
      items: [
        {
          tier: 'free' as const,
          title: 'Custom daily tracking',
          body: 'Create your own variables or choose from system ones: mood, energy, anxiety, concentration, self-doubt. Log with intuitive sliders in under two minutes.',
        },
        {
          tier: 'free' as const,
          title: 'Clinical-grade symptom log',
          body: 'Track bleeding intensity, cramps, headache, discharge, skin, digestion, medications and basal temperature — structured data your gynaecologist can actually use.',
        },
        {
          tier: 'free' as const,
          title: 'Gynaecologist PDF report',
          body: 'Generate a structured medical report from your symptom history. Built entirely on-device — your data never leaves your phone during export.',
        },
        {
          tier: 'premium' as const,
          title: 'AI pattern insights',
          body: 'After 60+ days of data, AI surfaces your personal cycle map: which phase raises your anxiety, when your energy peaks, and what shifts month over month.',
        },
        {
          tier: 'premium' as const,
          title: 'Phase-based guidance',
          body: 'Each week, receive recommendations tailored to your current cycle phase and your personal patterns — not generic advice, but insights drawn from your own history.',
        },
        {
          tier: 'premium' as const,
          title: 'Pregnancy Mode',
          body: 'A dedicated companion for every week of pregnancy. Week-by-week development, body changes, wellness guidance and a maternity ward report — added seamlessly on top.',
        },
      ],
    },
    trackerAI: {
      eyebrow: 'Tracker & AI Analysis',
      headline: 'Two minutes a day. A map of yourself over time.',
      subheadline:
        'You log. The AI connects the dots. After two full cycles, MoodRhythm has enough data to show you patterns that are invisible in the day-to-day.',
      howTitle: 'What you track',
      howItems: [
        { label: 'Mood, energy, anxiety, concentration', sub: 'System variables — or create your own' },
        { label: 'Pain, bleeding, discharge, skin', sub: 'Clinical symptom categories' },
        { label: 'Medications & supplements', sub: 'With dose and time — for medical context' },
        { label: 'Basal body temperature', sub: 'Optional — supports fertility awareness' },
      ],
      outputsTitle: 'What AI reveals',
      outputs: [
        {
          title: 'Your cycle phase map',
          body: 'How each variable moves across your four phases — with numbers. "Anxiety 2.4× higher in luteal. Energy peaks at ovulation."',
        },
        {
          title: 'Recurring pattern alerts',
          body: 'Flags patterns that repeat across cycles — so you can anticipate tough weeks and plan around your high-energy phases.',
        },
        {
          title: 'Symptom correlations',
          body: '"Headaches on day 2 correlate with higher cramps the day before." Connections your doctor can\'t see without the data.',
        },
        {
          title: 'Month-over-month progress',
          body: 'How your patterns shift over time. Are symptoms improving? Is mood variability decreasing? Data becomes a mirror.',
        },
      ],
      ctaNote: 'Pattern insights unlock after 60+ days of tracking.',
    },
    pregnancy: {
      badge: 'Included in Premium',
      headline: 'Pregnancy Mode',
      subheadline:
        'When you activate Pregnancy Mode, MoodRhythm becomes a week-by-week companion. Your cycle history stays intact — pregnancy tracking layers on top.',
      cta: 'Unlock Pregnancy Mode',
      highlights: [
        {
          title: 'Week-by-week development',
          body: 'Fetal size, key milestones, what is forming inside — illustrated with clinical accuracy.',
        },
        {
          title: 'Body changes guide',
          body: 'Understand what your body is going through each week, with a visual belly progress indicator.',
        },
        {
          title: 'Tailored recommendations',
          body: 'Nutrition, exercise and what to avoid — adjusted for your current week and personal history.',
        },
        {
          title: 'Maternity report',
          body: 'Symptom summary by week, weight curve and flagged days — exportable PDF for your maternity ward.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Privacy',
      headline: 'Your health data is not a product',
      subheadline:
        'Menstrual health data falls under Special Category under GDPR Article 9 — the strictest data protection classification. We built MoodRhythm\'s architecture around that fact from day one.',
      claims: [
        {
          title: 'EU-hosted, GDPR-regulated',
          body: 'All data lives on servers in Frankfurt, Germany. You are protected by the strictest data law in the world — not as a marketing claim, but as a legal obligation.',
        },
        {
          title: 'Zero analytics, zero ads',
          body: 'No Firebase, no Amplitude, no advertising SDKs. We have no mechanism to profile you or sell your data — because we built it that way.',
        },
        {
          title: 'Encrypted at rest',
          body: 'Health data is AES-256 encrypted at rest and cached locally in an encrypted store. Even in a breach, your data is not readable.',
        },
        {
          title: 'You control your data',
          body: 'Export everything as JSON. Delete your account and every row is permanently removed within seconds — no soft deletes, no retention delays.',
        },
      ],
      contact: 'Questions about our privacy architecture?',
      privacyPolicy: 'Full privacy policy coming soon.',
    },
    pricing: {
      eyebrow: 'Pricing',
      headline: 'Simple, honest pricing',
      subheadline: "Start free. Upgrade when you're ready.",
      trialBannerPrefix: 'Try Premium free for',
      trialDays: '14 days',
      trialBannerSuffix: '— no credit card required.',
      freePlanName: 'Free',
      freePeriod: '/ always',
      freeCta: 'Download free',
      premiumPlanName: 'Premium',
      premiumPeriod: '/ month',
      premiumTrial: '14-day free trial included',
      premiumCta: 'Start free trial',
      yearlyPlanName: 'Premium Yearly',
      yearlyPeriod: '/ year',
      yearlySavings: '~€3.33/month · save €8/year',
      yearlyTrial: '14-day free trial included',
      yearlyBadge: 'Recommended — best value',
      yearlyCta: 'Start free trial',
      freeFeatures: [
        'Cycle and mood tracking',
        'Custom tracking variables',
        'Symptom logging',
        'Basic cycle overview',
        'Basic gynaecologist report',
        'Data export (JSON)',
      ],
      premiumFeatures: [
        'Everything in Free',
        'Pregnancy Mode',
        'Full gynaecologist PDF report',
        'AI pattern insights',
        'Phase-based guidance',
        'Month-over-month trends',
      ],
      footnote1:
        '14-day free trial · No credit card required · Cancel anytime · Your data always stays yours.',
      footnote2: 'Pricing is listed in EUR. Local taxes may apply.',
    },
    footer: {
      tagline:
        'Cycle awareness, mood tracking and pregnancy support — private by design.',
      product: 'Product',
      legal: 'Legal',
      contact: 'Contact',
      links: {
        features: 'Features',
        tracker: 'Tracker & AI',
        pregnancyMode: 'Pregnancy Mode',
        privacy: 'Privacy',
        pricing: 'Pricing',
        privacyPolicy: 'Privacy Policy',
        terms: 'Terms of Service',
        gdpr: 'GDPR & Data',
      },
      copyright: 'All rights reserved.',
      hostedNote: 'EU-hosted · No tracking · GDPR compliant',
    },
    phone: {
      goodMorning: 'Good morning',
      cycleDay: 'Cycle day 14',
      ovulatory: 'Ovulatory',
      ovulatoryPhase: 'Ovulatory phase',
      peakEnergy: 'Peak energy, high sociability',
      todayLog: "Today's log",
      symptoms: 'Symptoms',
      pain: 'Pain',
      cramps: 'Cramps',
      headache: 'Headache',
      bleeding: 'Bleeding',
      flow: 'Flow',
      flagForDoctor: 'Flag for doctor',
      pregnancyMode: 'Pregnancy mode',
      week: 'Week 14 + 2',
      lemon: 'Lemon',
      development: 'Development',
      facialFeatures: 'Facial features forming. Baby can make expressions.',
      thisWeek: 'This week',
      tips: ['Stay hydrated', 'Gentle walks', 'Folic acid'],
    },
  },

  cs: {
    header: {
      features: 'Funkce',
      tracker: 'Tracker & AI',
      pregnancy: 'Těhotenství',
      privacy: 'Soukromí',
      pricing: 'Ceny',
      getStarted: 'Začít',
      toggleMenu: 'Přepnout menu',
    },
    hero: {
      badge: 'Cyklus · Nálada · Příznaky · Těhotenství',
      headline: 'Poznej své tělo.',
      headlineAccent: 'Přestaň hádat.',
      subheadline:
        'MoodRhythm propojuje tvá denní emocionální a fyzická data s cyklem — aby tě přestalo překvapovat, jak se cítíš, a začala jsi rozumět proč.',
      ctaPrimary: 'Začít zdarma',
      ctaSecondary: 'Jak to funguje',
      trust: ['Data uložena v EU', 'Bez reklam a sledování', 'Smazat data kdykoliv'],
      launchBadge: 'Vychází 15. dubna · Google Play',
    },
    featuresOverview: {
      eyebrow: 'Co získáš',
      headline: 'Poznej sebe. Rozuměj svým výkyvům.',
      subheadline:
        'Většina aplikací sleduje buď náladu, nebo cyklus — nikdy obojí a zřídka s dostatečnou hloubkou. MoodRhythm dělá obojí a spojuje je AI analýzou, která odhaluje vzorce za tím, jak se cítíš.',
      freeLabel: 'Zdarma',
      premiumLabel: 'Premium',
      items: [
        {
          tier: 'free' as const,
          title: 'Vlastní denní sledování',
          body: 'Vytvoř si vlastní proměnné nebo vyber ze systémových: nálada, energie, úzkost, soustředění, pochybnosti o sobě. Zaznamenávej posuvníky za méně než dvě minuty.',
        },
        {
          tier: 'free' as const,
          title: 'Klinický záznam příznaků',
          body: 'Sleduj intenzitu krvácení, křeče, bolest hlavy, výtok, pleť, trávení, léky a bazální teplotu — strukturovaná data, která tvůj gynekolog skutečně využije.',
        },
        {
          tier: 'free' as const,
          title: 'PDF zpráva pro gynekologa',
          body: 'Vygeneruj strukturovanou lékařskou zprávu z historie příznaků. Vytvořena přímo v telefonu — tvá data při exportu neopustí zařízení.',
        },
        {
          tier: 'premium' as const,
          title: 'AI analýza vzorců',
          body: 'Po 60+ dnech dat AI odhalí tvou osobní mapu cyklu: která fáze zvyšuje tvou úzkost, kdy vrcholí energie a co se mění měsíc po měsíci.',
        },
        {
          tier: 'premium' as const,
          title: 'Doporučení podle fáze',
          body: 'Každý týden dostaneš doporučení přizpůsobená tvé aktuální fázi cyklu a tvým osobním vzorcům — ne obecné rady, ale přehledy z tvé vlastní historie.',
        },
        {
          tier: 'premium' as const,
          title: 'Režim těhotenství',
          body: 'Dedikovaný průvodce pro každý týden těhotenství. Vývoj po týdnech, změny těla, wellness průvodce a zpráva pro porodnici — přidáno plynule navrch.',
        },
      ],
    },
    trackerAI: {
      eyebrow: 'Tracker & AI analýza',
      headline: 'Dvě minuty denně. Mapa sama sebe v průběhu času.',
      subheadline:
        'Zaznamenáváš. AI spojuje tečky. Po dvou plných cyklech má MoodRhythm dostatek dat, aby ti ukázal vzorce, které jsou v každodenním životě neviditelné.',
      howTitle: 'Co sleduješ',
      howItems: [
        { label: 'Nálada, energie, úzkost, soustředění', sub: 'Systémové proměnné — nebo si vytvoř vlastní' },
        { label: 'Bolest, krvácení, výtok, pleť', sub: 'Klinické kategorie příznaků' },
        { label: 'Léky a doplňky stravy', sub: 'S dávkou a časem — pro lékařský kontext' },
        { label: 'Bazální teplota těla', sub: 'Volitelné — podporuje sledování fertility' },
      ],
      outputsTitle: 'Co AI odhalí',
      outputs: [
        {
          title: 'Tvoje mapa fází cyklu',
          body: 'Jak se každá proměnná chová napříč čtyřmi fázemi — s čísly. „Úzkost 2,4× vyšší v luteální fázi. Energie vrcholí při ovulaci."',
        },
        {
          title: 'Upozornění na opakující se vzorce',
          body: 'Označuje vzorce opakující se napříč cykly — abys mohla anticipovat náročné týdny a využít fáze s vysokou energií.',
        },
        {
          title: 'Korelace příznaků',
          body: '„Bolesti hlavy ve 2. dni korelují s vyšší intenzitou křečí den předtím." Spojitosti, které lékař bez dat nevidí.',
        },
        {
          title: 'Porovnání měsíc po měsíci',
          body: 'Jak se tvoje vzorce mění v čase. Zlepšují se příznaky? Klesá variabilita nálady? Data se stávají zrcadlem.',
        },
      ],
      ctaNote: 'Přehledy vzorců se odemknou po 60+ dnech sledování.',
    },
    pregnancy: {
      badge: 'Součástí Prémia',
      headline: 'Režim těhotenství',
      subheadline:
        'Když aktivuješ Režim těhotenství, MoodRhythm se stane průvodcem týden po týdnu. Historie tvého cyklu zůstane nedotčena — sledování těhotenství se přidá navrch.',
      cta: 'Odemknout režim těhotenství',
      highlights: [
        {
          title: 'Vývoj týden po týdnu',
          body: 'Velikost plodu, klíčové milníky, co se tvoří uvnitř — ilustrováno s klinickou přesností.',
        },
        {
          title: 'Průvodce změnami těla',
          body: 'Pochop, čím tvé tělo prochází každý týden, s vizuálním indikátorem vývoje bříška.',
        },
        {
          title: 'Přizpůsobená doporučení',
          body: 'Výživa, cvičení a čemu se vyhýbat — přizpůsobeno tvému aktuálnímu týdnu a osobní historii.',
        },
        {
          title: 'Zpráva pro porodnici',
          body: 'Přehled příznaků po týdnech, křivka hmotnosti a označené dny — exportovatelné PDF pro porodnici.',
        },
      ],
    },
    privacy: {
      eyebrow: 'Soukromí',
      headline: 'Tvá zdravotní data nejsou produkt',
      subheadline:
        'Data o menstruačním zdraví spadají pod zvláštní kategorii dle článku 9 GDPR — nejpřísnější klasifikaci ochrany dat. Architekturu MoodRhythmu jsme kolem toho postavili od prvního dne.',
      claims: [
        {
          title: 'Hostováno v EU, regulováno GDPR',
          body: 'Veškerá data jsou na serverech ve Frankfurtu v Německu. Chránítě nejpřísnějším datovým zákonem na světě — nejen jako marketingové tvrzení, ale jako zákonná povinnost.',
        },
        {
          title: 'Nulová analytika, nulové reklamy',
          body: 'Žádný Firebase, žádný Amplitude, žádné reklamní SDK. Nemáme mechanismus, jak tě profilovat nebo prodat tvá data — protože jsme to tak postavili.',
        },
        {
          title: 'Šifrováno v klidu',
          body: 'Zdravotní data jsou šifrována AES-256 v klidu a lokálně cachována v šifrovaném úložišti. I při úniku dat jsou tvá data nečitelná.',
        },
        {
          title: 'Ty ovládáš svá data',
          body: 'Exportuj vše jako JSON. Smaž účet a každý řádek je trvale odstraněn během sekund — žádné měkké mazání, žádné prodlevy.',
        },
      ],
      contact: 'Dotazy k naší architektuře ochrany soukromí?',
      privacyPolicy: 'Plné zásady ochrany soukromí brzy k dispozici.',
    },
    pricing: {
      eyebrow: 'Ceník',
      headline: 'Jednoduché, transparentní ceny',
      subheadline: 'Začni zdarma. Upgraduj, až budeš připravena.',
      trialBannerPrefix: 'Vyzkoušej Premium zdarma po dobu',
      trialDays: '14 dní',
      trialBannerSuffix: '— bez platební karty.',
      freePlanName: 'Zdarma',
      freePeriod: '/ navždy',
      freeCta: 'Stáhnout zdarma',
      premiumPlanName: 'Premium',
      premiumPeriod: '/ měsíc',
      premiumTrial: '14denní zkušební verze v ceně',
      premiumCta: 'Zahájit zkušební verzi',
      yearlyPlanName: 'Premium Roční',
      yearlyPeriod: '/ rok',
      yearlySavings: '~3,33 €/měsíc · ušetři 8 €/rok',
      yearlyTrial: '14denní zkušební verze v ceně',
      yearlyBadge: 'Doporučeno — nejlepší hodnota',
      yearlyCta: 'Zahájit zkušební verzi',
      freeFeatures: [
        'Sledování cyklu a nálady',
        'Vlastní sledovací proměnné',
        'Záznam příznaků',
        'Základní přehled cyklu',
        'Základní gynekologická zpráva',
        'Export dat (JSON)',
      ],
      premiumFeatures: [
        'Vše ze Zdarma',
        'Režim těhotenství',
        'Kompletní gynekologická PDF zpráva',
        'AI analýza vzorců',
        'Doporučení podle fáze',
        'Trendy měsíc po měsíci',
      ],
      footnote1:
        '14denní zkušební verze · Bez platební karty · Zrušení kdykoliv · Tvá data zůstávají vždy tvá.',
      footnote2: 'Ceny jsou uvedeny v EUR. Místní daně se mohou lišit.',
    },
    footer: {
      tagline:
        'Uvědomování o cyklu, sledování nálady a podpora těhotenství — soukromí od základu.',
      product: 'Produkt',
      legal: 'Právní informace',
      contact: 'Kontakt',
      links: {
        features: 'Funkce',
        tracker: 'Tracker & AI',
        pregnancyMode: 'Režim těhotenství',
        privacy: 'Soukromí',
        pricing: 'Ceny',
        privacyPolicy: 'Zásady ochrany soukromí',
        terms: 'Podmínky služby',
        gdpr: 'GDPR a data',
      },
      copyright: 'Všechna práva vyhrazena.',
      hostedNote: 'Hostováno v EU · Bez sledování · Soulad s GDPR',
    },
    phone: {
      goodMorning: 'Dobré ráno',
      cycleDay: 'Den cyklu 14',
      ovulatory: 'Ovulační',
      ovulatoryPhase: 'Ovulační fáze',
      peakEnergy: 'Špičková energie, vysoká sociabilita',
      todayLog: 'Dnešní záznam',
      symptoms: 'Příznaky',
      pain: 'Bolest',
      cramps: 'Křeče',
      headache: 'Bolest hlavy',
      bleeding: 'Krvácení',
      flow: 'Intenzita',
      flagForDoctor: 'Označit pro lékaře',
      pregnancyMode: 'Režim těhotenství',
      week: 'Týden 14 + 2',
      lemon: 'Citrón',
      development: 'Vývoj',
      facialFeatures: 'Tvoří se rysy obličeje. Miminko umí tvořit výrazy.',
      thisWeek: 'Tento týden',
      tips: ['Pij dostatek tekutin', 'Lehké procházky', 'Kyselina listová'],
    },
  },
}
