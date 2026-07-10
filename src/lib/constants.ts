export const TONE_OPTIONS = [
  { value: "professional" as const, label: "Professional", emoji: "👔" },
  { value: "casual" as const, label: "Casual", emoji: "😎" },
  { value: "humorous" as const, label: "Humorous", emoji: "😂" },
  { value: "controversial" as const, label: "Controversial", emoji: "🔥" },
  { value: "educational" as const, label: "Educational", emoji: "📚" },
];

export const CONTENT_FORMATS = [
  { value: "single-tweet" as const, label: "Tweet" },
  { value: "thread" as const, label: "Thread" },
  { value: "poll" as const, label: "Poll" },
  { value: "quote-tweet" as const, label: "Quote Tweet" },
];

export const COUNTRIES = [
  { code: "global", label: "Global", flag: "🌍" },
  { code: "NG", label: "Nigeria", flag: "🇳🇬" },
  { code: "US", label: "United States", flag: "🇺🇸" },
  { code: "GB", label: "United Kingdom", flag: "🇬🇧" },
  { code: "CA", label: "Canada", flag: "🇨🇦" },
  { code: "GH", label: "Ghana", flag: "🇬🇭" },
  { code: "ZA", label: "South Africa", flag: "🇿🇦" },
  { code: "KE", label: "Kenya", flag: "🇰🇪" },
  { code: "IN", label: "India", flag: "🇮🇳" },
  { code: "AU", label: "Australia", flag: "🇦🇺" },
  { code: "DE", label: "Germany", flag: "🇩🇪" },
  { code: "FR", label: "France", flag: "🇫🇷" },
  { code: "BR", label: "Brazil", flag: "🇧🇷" },
  { code: "JP", label: "Japan", flag: "🇯🇵" },
  { code: "AE", label: "UAE", flag: "🇦🇪" },
] as const;

// WOEID (Where On Earth ID) for v1.1 trends endpoint (if user upgrades to Basic tier)
export const COUNTRY_WOEID: Record<string, number> = {
  global: 1,
  NG: 23424908,
  US: 23424977,
  GB: 23424975,
  CA: 23424775,
  GH: 23424824,
  ZA: 23424942,
  KE: 23424863,
  IN: 23424848,
  AU: 23424748,
  DE: 23424829,
  FR: 23424819,
  BR: 23424768,
  JP: 23424856,
  AE: 23424738,
};

// Map country codes to news API country codes (lowercase for NewsAPI/GNews)
export const COUNTRY_NEWS_CODE: Record<string, string> = {
  global: "us",
  NG: "ng",
  US: "us",
  GB: "gb",
  CA: "ca",
  GH: "gh",
  ZA: "za",
  KE: "ke",
  IN: "in",
  AU: "au",
  DE: "de",
  FR: "fr",
  BR: "br",
  JP: "jp",
  AE: "ae",
};

export const COUNTRY_TREND_SEEDS: Record<string, Array<{ query: string; category: string }>> = {
  global: [
    { query: "AI -is:retweet", category: "tech" },
    { query: "crypto OR bitcoin -is:retweet", category: "business" },
    { query: "startup OR founder -is:retweet", category: "business" },
    { query: "breaking news -is:retweet", category: "general" },
    { query: "iPhone OR Android -is:retweet", category: "tech" },
    { query: "NBA OR NFL -is:retweet", category: "sports" },
    { query: "climate OR sustainability -is:retweet", category: "science" },
    { query: "marketing OR growth -is:retweet", category: "business" },
    { query: "SpaceX OR NASA -is:retweet", category: "tech" },
    { query: "health OR fitness -is:retweet", category: "health" },
  ],
  NG: [
    { query: "Nigeria -is:retweet", category: "general" },
    { query: "Lagos OR Abuja -is:retweet", category: "general" },
    { query: "Naira OR CBN -is:retweet", category: "business" },
    { query: "Nollywood -is:retweet", category: "entertainment" },
    { query: "NPFL OR Super Eagles -is:retweet", category: "sports" },
    { query: "Afrobeats OR Burna Boy OR Wizkid -is:retweet", category: "entertainment" },
    { query: "ASUU OR JAMB OR WAEC -is:retweet", category: "general" },
    { query: "Tinubu OR APC OR PDP -is:retweet", category: "general" },
    { query: "Fintech OR Paystack OR Flutterwave -is:retweet", category: "tech" },
    { query: "Jollof OR Suya -is:retweet", category: "lifestyle" },
  ],
  US: [
    { query: "AI -is:retweet lang:en", category: "tech" },
    { query: "Wall Street OR stock market -is:retweet lang:en", category: "business" },
    { query: "Congress OR White House -is:retweet lang:en", category: "general" },
    { query: "NFL OR NBA OR MLB -is:retweet lang:en", category: "sports" },
    { query: "startup OR Silicon Valley -is:retweet lang:en", category: "tech" },
    { query: "Tesla OR SpaceX -is:retweet lang:en", category: "tech" },
    { query: "healthcare OR Medicare -is:retweet lang:en", category: "health" },
    { query: "Hollywood OR Netflix -is:retweet lang:en", category: "entertainment" },
  ],
  GB: [
    { query: "UK -is:retweet lang:en", category: "general" },
    { query: "Premier League OR EPL -is:retweet lang:en", category: "sports" },
    { query: "London OR Manchester -is:retweet lang:en", category: "general" },
    { query: "NHS -is:retweet lang:en", category: "health" },
    { query: "Parliament OR Downing Street -is:retweet lang:en", category: "general" },
    { query: "fintech OR startup UK -is:retweet lang:en", category: "tech" },
  ],
  GH: [
    { query: "Ghana -is:retweet", category: "general" },
    { query: "Accra -is:retweet", category: "general" },
    { query: "Black Stars OR GPL -is:retweet", category: "sports" },
    { query: "Cedi OR Bank of Ghana -is:retweet", category: "business" },
    { query: "Ghanaian tech OR startup Ghana -is:retweet", category: "tech" },
  ],
  ZA: [
    { query: "South Africa -is:retweet", category: "general" },
    { query: "Johannesburg OR Cape Town -is:retweet", category: "general" },
    { query: "Rand OR SARB -is:retweet", category: "business" },
    { query: "Springboks OR PSL -is:retweet", category: "sports" },
    { query: "Eskom OR load shedding -is:retweet", category: "general" },
  ],
  KE: [
    { query: "Kenya -is:retweet", category: "general" },
    { query: "Nairobi -is:retweet", category: "general" },
    { query: "M-Pesa OR Safaricom -is:retweet", category: "tech" },
    { query: "Kenyan shilling -is:retweet", category: "business" },
    { query: "Harambee Stars -is:retweet", category: "sports" },
  ],
  IN: [
    { query: "India -is:retweet", category: "general" },
    { query: "Mumbai OR Delhi OR Bangalore -is:retweet", category: "general" },
    { query: "IPL OR cricket India -is:retweet", category: "sports" },
    { query: "Sensex OR Nifty -is:retweet", category: "business" },
    { query: "Bollywood -is:retweet", category: "entertainment" },
    { query: "Indian startup OR UPI -is:retweet", category: "tech" },
  ],
};

export const NEWS_CATEGORIES = [
  "general",
  "technology",
  "business",
  "sports",
  "entertainment",
  "science",
  "health",
] as const;

export const EVENT_CATEGORIES = [
  "sports",
  "tech",
  "holiday",
  "entertainment",
  "business",
  "other",
] as const;

export const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const CALENDAR_EVENT_COLORS: Record<string, string> = {
  post: "bg-blue-500",
  thread: "bg-purple-500",
  "event-reminder": "bg-orange-500",
  milestone: "bg-green-500",
};

// Major recurring events for content planning
export const MAJOR_EVENTS = [
  { name: "New Year's Day", month: 1, day: 1, category: "holiday" as const },
  { name: "Super Bowl", month: 2, day: 9, category: "sports" as const },
  { name: "Valentine's Day", month: 2, day: 14, category: "holiday" as const },
  { name: "March Madness", month: 3, day: 15, category: "sports" as const },
  { name: "St. Patrick's Day", month: 3, day: 17, category: "holiday" as const },
  { name: "April Fool's Day", month: 4, day: 1, category: "entertainment" as const },
  { name: "Earth Day", month: 4, day: 22, category: "other" as const },
  { name: "Mother's Day", month: 5, day: 11, category: "holiday" as const },
  { name: "WWDC", month: 6, day: 9, category: "tech" as const },
  { name: "Father's Day", month: 6, day: 15, category: "holiday" as const },
  { name: "Independence Day (US)", month: 7, day: 4, category: "holiday" as const },
  { name: "Back to School", month: 8, day: 15, category: "other" as const },
  { name: "Labor Day", month: 9, day: 1, category: "holiday" as const },
  { name: "iPhone Launch", month: 9, day: 15, category: "tech" as const },
  { name: "Halloween", month: 10, day: 31, category: "holiday" as const },
  { name: "Black Friday", month: 11, day: 28, category: "business" as const },
  { name: "Cyber Monday", month: 12, day: 1, category: "business" as const },
  { name: "Christmas", month: 12, day: 25, category: "holiday" as const },
  { name: "New Year's Eve", month: 12, day: 31, category: "holiday" as const },
];
