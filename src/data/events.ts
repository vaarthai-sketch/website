export interface ChurchEvent {
  id: string;
  title: string;
  englishTitle: string;
  date: string;
  endDate?: string;
  startTimeIso?: string;
  endTimeIso?: string;
  time: string;
  englishTime: string;
  location: string;
  englishLocation: string;
  venueName?: string;
  venueAddress?: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  mapLink?: string;
  livestreamUrl?: string;
  livestreamEmbedId?: string;
  contactPhone?: string;
  showCountdown?: boolean;
  category: "Community" | "Youth" | "Children" | "Worship" | "All-Church" | "Groups";
  englishCategory: string;
  description: string;
  englishDescription: string;
  scripture?: string;
  englishScripture?: string;
  organizer: string;
  englishOrganizer: string;
  organizerEmail: string;
  image: string;
  youtubeVideoId?: string;
  registrationUrl?: string;
  isFeatured?: boolean;
  imageHasText?: boolean;
}

function formatLocalYmd(d: Date): string {
  const year = d.getFullYear();
  const monthStr = String(d.getMonth() + 1).padStart(2, '0');
  const dayStr = String(d.getDate()).padStart(2, '0');
  return `${year}-${monthStr}-${dayStr}`;
}

function getBrisbaneNow(): Date {
  const now = new Date();
  const brisbaneTimeStr = now.toLocaleString("en-US", { timeZone: "Australia/Brisbane" });
  return new Date(brisbaneTimeStr);
}

function getNextSunday(): string {
  const today = getBrisbaneNow();
  const d = new Date(today);
  d.setDate(today.getDate() + ((7 + 0 - today.getDay()) % 7));
  return formatLocalYmd(d);
}

function getNextWednesday(): string {
  const today = getBrisbaneNow();
  const d = new Date(today);
  d.setDate(today.getDate() + ((7 + 3 - today.getDay()) % 7));
  // Keep it as today if today is Wednesday. It will roll over to the next Wednesday on Thursday morning.
  return formatLocalYmd(d);
}

function getNextFourthSunday(): string {
  const now = new Date();
  const brisbaneTimeStr = now.toLocaleString("en-US", { timeZone: "Australia/Brisbane" });
  const today = new Date(brisbaneTimeStr);
  
  let y = today.getFullYear();
  let m = today.getMonth();
  
  const getFourth = (year: number, month: number) => {
    const d = new Date(year, month, 1);
    const offset = (7 - d.getDay()) % 7;
    d.setDate(1 + offset + 21);
    return d;
  };
  
  let fs = getFourth(y, m);
  // Add 1 day to fs so that it rolls over on Monday morning instead of Sunday morning
  const fsRollover = new Date(fs);
  fsRollover.setDate(fs.getDate() + 1);
  
  if (today >= fsRollover) {
    if (m === 11) { m = 0; y++; }
    else m++;
    fs = getFourth(y, m);
  }
  
  const year = fs.getFullYear();
  const monthStr = String(fs.getMonth() + 1).padStart(2, '0');
  const dayStr = String(fs.getDate()).padStart(2, '0');
  
  return `${year}-${monthStr}-${dayStr}`;
}

export const getEventsData = (): ChurchEvent[] => [
    {
    id: "sunday-worship-service",
    title: "அவர் நாமம் | His Name Shall Be — கிறிஸ்துமஸ் கால புதிய போதனைத் தொடர்",
    englishTitle: "His Name Shall Be (அவர் நாமம்) — Christmas Sermon Series · Isaiah 9:6",
    date: getNextSunday(),
    startTimeIso: "10:00:00+10:00",
    endTimeIso: "12:00:00+10:00",
    time: "ஞாயிறு காலை 10:00 மணி (29 நவம்பர் முதல் தொடங்குகிறது)",
    englishTime: "Sundays at 10:00 AM (Christmas Sermon Series)",
    location: "389 Old Logan Rd, Springfield, QLD 4300",
    englishLocation: "389 Old Logan Rd, Springfield, QLD 4300",
    venueName: "Westside Community Centre",
    venueAddress: {
      streetAddress: "389 Old Logan Road",
      addressLocality: "Springfield",
      addressRegion: "QLD",
      postalCode: "4300",
      addressCountry: "AU",
    },
    mapLink: "https://www.google.com/maps/search/?api=1&query=Westside+Community+Centre+389+Old+Logan+Rd+Springfield+QLD+4300",
    contactPhone: "0423 424 948",
    category: "Worship",
    englishCategory: "Christmas Sermon Series · Sundays 10 AM",
    scripture: "\"நமக்கு ஒரு பாலகன் பிறந்தார், நமக்கு ஒரு குமாரன் கொடுக்கப்பட்டார்; கர்த்தத்துவம் அவர் தோளின்மேலிருக்கும்; அவர் நாமம் அதிசயமானவர், ஆலோசனைக்கர்த்தா, வல்லமையுள்ள தேவன், நித்திய பிதா, சமாதானப்பிரபு என்னப்படும்.\" – ஏசாயா 9:6",
    englishScripture: "\"For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.\" – Isaiah 9:6",
    description: "\"நமக்கு ஒரு பாலகன் பிறந்தார்…\" இந்தக் கிறிஸ்துமஸ் காலத்தில், ஒவ்வொரு ஞாயிறு காலை 10:00 மணிக்கும் வார்த்தை சுவிசேஷ திருச்சபையில் நடைபெறும் புதிய போதனைத் தொடரில், இயேசுவின் நாமங்களை ஒவ்வொரு வாரமும் ஒன்றாகத் தியானிப்போம்: அதிசயமான ஆலோசனைக் கர்த்தர் • வல்லமையுள்ள தேவன் • நித்திய பிதா • சமாதானப்பிரபு • இம்மானுவேல்.\n\nதொடர் செய்திகளின் வரிசை:\n* வாரம் 1 (29 நவம்பர்): அதிசயமான ஆலோசனைக் கர்த்தர் (Wonderful Counsellor) — Ps Weslyn\n* வாரம் 2 (6 டிசம்பர்): வல்லமையுள்ள தேவன் (Mighty God) — Bro Varghese Rayar\n* வாரம் 3 (13 டிசம்பர்): நித்திய பிதா (Everlasting Father) — Ps Weslyn\n* வாரம் 4 (20 டிசம்பர்): சமாதானப்பிரபு (Prince of Peace) — Ps Weslyn\n* கிறிஸ்துமஸ் தினம் (25 டிசம்பர்): இம்மானுவேல் – தேவன் நம்மோடிருக்கிறார் (Emmanuel – God With Us) — Ps Weslyn\n\nஅனைவரையும் அன்புடன் அழைக்கிறோம்!",
    englishDescription: "\"For unto us a child is born…\" This Christmas season, join us every Sunday at 10:00 AM at Vaarthai Evangelical Church as we discover who Jesus is through the names He was given in Isaiah 9:6:\n\nSeries Schedule:\n* Week 1 (29 Nov): Wonderful Counsellor (அதிசயமான ஆலோசனைக் கர்த்தர்) — Ps Weslyn\n* Week 2 (6 Dec): Mighty God (வல்லமையுள்ள தேவன்) — Bro Varghese Rayar\n* Week 3 (13 Dec): Everlasting Father (நித்திய பிதா) — Ps Weslyn\n* Week 4 (20 Dec): Prince of Peace (சமாதானப்பிரபு) — Ps Weslyn\n* Christmas Day (25 Dec): Emmanuel – God With Us (இம்மானுவேல் – தேவன் நம்மோடிருக்கிறார்) — Ps Weslyn\n\nEveryone is welcome. Bring a friend!",
    organizer: "Pastor Weslyn (0423 424 948)",
    englishOrganizer: "Pastor Weslyn (0423 424 948)",
    organizerEmail: "pastor@vaarthai.org.au",
    image: "/event-christmas-series-og.jpg",
    youtubeVideoId: "nnevIyxP7MM",
    isFeatured: true
  },
  {
    id: "mid-week-online-prayer",
    title: "வாராந்திர ஆன்லைன் ஜெபம் (Mid-Week Online Prayer)",
    englishTitle: "Mid-Week Online Prayer",
    date: getNextWednesday(),
    startTimeIso: "19:30:00+10:00",
    endTimeIso: "21:00:00+10:00",
    time: "புதன்கிழமை இரவுகள்",
    englishTime: "Wednesday Nights",
    location: "ஆன்லைன் (Zoom வழியாக - இணைப்பிற்கு எங்களைத் தொடர்பு கொள்ளவும்)",
    englishLocation: "Online via Zoom (Contact us for the meeting link)",
    category: "Groups",
    englishCategory: "Prayer & Fellowship",
    scripture: "\"தம்மை நோக்கிக் கூப்பிடுகிற யாவருக்கும், உண்மையாய்த் தம்மை நோக்கிக் கூப்பிடுகிற யாவருக்கும், கர்த்தர் சமீபமாயிருக்கிறார்.\" – சங்கீதம் 145:18",
    englishScripture: "\"The Lord is near to all who call on Him, to all who call on Him in truth.\" – Psalm 145:18",
    description: "\"தம்மை நோக்கிக் கூப்பிடுகிற யாவருக்கும், உண்மையாய்த் தம்மை நோக்கிக் கூப்பிடுகிற யாவருக்கும், கர்த்தர் சமீபமாயிருக்கிறார்.\" – சங்கீதம் 145:18\n\nஒவ்வொரு புதன்கிழமை இரவும் எங்கள் வாராந்திர ஆன்லைன் ஜெபக் கூட்டத்தில் கலந்து கொள்ள உங்களை அன்புடன் அழைக்கிறோம். தற்போது, நாங்கள் சங்கீதப் புத்தகத்தின் வழியாகப் பயணம் செய்து கொண்டிருக்கிறோம்—தேவனுடைய வார்த்தையை ஆழமாகத் தியானிக்கவும், சங்கீதங்களின் வழியாக இணைந்து ஜெபிக்கவும் நேரம் ஒதுக்குகிறோம். உங்களுக்கு ஒரு குறிப்பிட்ட ஜெப விண்ணப்பம் இருந்தாலும், வார நடுவில் ஆன்மீகப் புத்துணர்ச்சி தேவைப்பட்டாலும், அல்லது சபையாரோடு இணைந்து தேவனைத் தேட விரும்பினாலும், எங்களோடு ஜெபத்தில் இணைய உங்களை அன்புடன் வரவேற்கிறோம்.\n\nநிகழ்வு விவரங்கள்:\n* எப்பொழுது: புதன்கிழமை இரவுகள்\n* எங்கே: ஆன்லைன் (Zoom வழியாக - இணைப்பிற்கு எங்களைத் தொடர்பு கொள்ளவும்)\n* நோக்கம்: சங்கீதங்களைத் தியானித்தல் மற்றும் ஜெபித்தல்.",
    englishDescription: "\"The Lord is near to all who call on Him, to all who call on Him in truth.\" – Psalm 145:18\n\nJoin us every Wednesday night for our Mid-Week Online Prayer meeting. Currently, we are journeying through the book of Psalms—taking time to meditate deeply on God's Word and to pray through the Psalms together. Whether you have a specific prayer request, need a mid-week spiritual refresh, or simply want to seek the Lord in community, we warmly invite you to join us in prayer.\n\nEvent Details:\n* When: Wednesday Nights\n* Where: Online via Zoom (Contact us for the meeting link)\n* Focus: Meditating on and praying through the Psalms.",
    organizer: "Ps Weslyn",
    englishOrganizer: "Ps Weslyn",
    organizerEmail: "info@vaarthai.org.au",
    image: "/event-mid-week-prayer.jpg",
  },
  {
    id: "monthly-after-church-lunch",
    title: "மாதாந்திர ஆராதனைக்குப் பிந்தைய மதிய உணவு (Monthly After-Church Lunch)",
    englishTitle: "Monthly After-Church Lunch",
    date: getNextFourthSunday(),
    startTimeIso: "12:00:00+10:00",
    endTimeIso: "14:30:00+10:00",
    time: "ஒவ்வொரு மாதமும் 4-வது ஞாயிறு (ஞாயிறு ஆராதனை முடிந்த உடனே)",
    englishTime: "The 4th Sunday of each month (Immediately following the Sunday Service)",
    location: "லயன்ஸ் பார்க் (Lions Park), ஸ்பிரிங்ஃபீல்ட் லேக்ஸ்",
    englishLocation: "Lions Park, Springfield Lakes",
    category: "Community",
    englishCategory: "Community & Fellowship",
    scripture: "\"வீடுகள்தோறும் அப்பம்பிட்டு, மகிழ்ச்சியோடும் கபடமற்ற இருதயத்தோடும் போஜனம் பண்ணி...\" – அப்போஸ்தலர் 2:46",
    englishScripture: "\"They broke bread in their homes and ate together with glad and sincere hearts.\" – Acts 2:46",
    description: "\"வீடுகள்தோறும் அப்பம்பிட்டு, மகிழ்ச்சியோடும் கபடமற்ற இருதயத்தோடும் போஜனம் பண்ணி...\" – அப்போஸ்தலர் 2:46\n\nஞாயிறு ஆராதனை முடிந்தவுடன் நமது ஐக்கியம் முடிந்துவிடுவதில்லை! ஒவ்வொரு மாதத்தின் நான்காவது ஞாயிற்றுக்கிழமையிலும், எங்கள் மாதாந்திர ஆராதனைக்குப் பிந்தைய மதிய உணவு ஒன்றுகூடலுடன் அந்த மகிழ்ச்சியைத் தொடர்கிறோம். ஸ்பிரிங்ஃபீல்ட் லேக்ஸில் உள்ள லயன்ஸ் பார்க்கிற்குச் சென்று, உணவைப் பகிர்ந்து கொண்டு, அழகான இயற்கைச் சூழலை ரசித்து, நமது திருச்சபைக் குடும்பத்திற்குள் நிலையான நட்பை உருவாக்குகிறோம். பழைய நண்பர்களோடு இணையவும் புதியவர்களை வரவேற்கவும் இது ஒரு அற்புதமான, நிதானமான நேரம்.\n\nநிகழ்வு விவரங்கள்:\n* எப்பொழுது: ஒவ்வொரு மாதமும் 4-வது ஞாயிறு (ஞாயிறு ஆராதனை முடிந்த உடனே)\n* எங்கே: லயன்ஸ் பார்க் (Lions Park), ஸ்பிரிங்ஃபீல்ட் லேக்ஸ்\n* கொண்டு வர வேண்டியவை: மகிழ்ச்சியான இருதயம் மற்றும் பகிர்ந்து கொள்ள உங்களுக்குப் பிடித்த உணவு அல்லது தின்பண்டங்கள்!",
    englishDescription: "\"They broke bread in their homes and ate together with glad and sincere hearts.\" – Acts 2:46\n\nFellowship doesn't have to end when the Sunday service is over! On the fourth Sunday of every month, we keep the joy going with our Monthly After-Church Lunch get-together. We head over to Lions Park in Springfield Lakes to share a meal, enjoy the beautiful outdoors, and build lasting friendships within our church family. It is a wonderful, relaxed time to connect with old friends and welcome new ones.\n\nEvent Details:\n* When: The 4th Sunday of each month (Immediately following the Sunday Service)\n* Where: Lions Park, Springfield Lakes\n* What to Bring: A joyful heart and your favourite dish or snacks to share!",
    organizer: "Mr Devairakkam Paul",
    englishOrganizer: "Mr Devairakkam Paul",
    organizerEmail: "info@vaarthai.org.au",
    image: "/event-after-church-lunch.jpg",
  },
  {
    id: "christmas-service-2026",
    title: "கிறிஸ்துமஸ் ஆராதனை (Christmas Service)",
    englishTitle: "Christmas Service",
    date: "2026-12-25",
    startTimeIso: "10:00:00+10:00",
    endTimeIso: "13:00:00+10:00",
    time: "வெள்ளிக்கிழமை, 25 டிசம்பர் 2026 · காலை 10:00 மணி முதல் மதியம் 1:00 மணி வரை (10:00 AM – 1:00 PM)",
    englishTime: "Friday, 25 December 2026 · 10:00 AM to 1:00 PM",
    location: "389 Old Logan Rd, Springfield, QLD 4300",
    englishLocation: "389 Old Logan Rd, Springfield, QLD 4300",
    venueName: "Westside Community Centre",
    venueAddress: {
      streetAddress: "389 Old Logan Road",
      addressLocality: "Springfield",
      addressRegion: "QLD",
      postalCode: "4300",
      addressCountry: "AU",
    },
    mapLink: "https://www.google.com/maps/search/?api=1&query=Westside+Community+Centre+389+Old+Logan+Rd+Springfield+QLD+4300",
    contactPhone: "0423 424 948",
    showCountdown: true,
    category: "Worship",
    englishCategory: "Christmas Day Worship",
    scripture: "\"இதோ, ஒரு கன்னிகை கர்ப்பவதியாகி ஒரு குமாரனைப் பெறுவாள்; அவருக்கு இம்மானுவேல் என்று பேரிடுவார்கள்... இம்மானுவேல் என்பதற்குத் தேவன் நம்மோடிருக்கிறார் என்று அர்த்தமாம்.\" – மத்தேயு 1:23",
    englishScripture: "\"Behold, the virgin shall conceive and bear a son, and they shall call his name Immanuel (which means, God with us).\" – Matthew 1:23",
    description: "இரட்சகராகிய இயேசு கிறிஸ்துவின் பிறப்பைக் கொண்டாடும் எங்கள் சிறப்பு கிறிஸ்துமஸ் ஆராதனைக்கு (Christmas Service) உங்களை குடும்பத்தோடும் நண்பர்களோடும் அன்புடன் அழைக்கிறோம். 'இம்மானுவேல் — தேவன் நம்மோடிருக்கிறார்' என்ற நற்செய்தியைத் தியானித்து, கிறிஸ்துமஸ் கீதங்களோடும் நன்றியோடும் தேவனை ஆராதிக்க எங்களோடு இணைந்து கொள்ளுங்கள்.\n\nநிகழ்வு விவரங்கள்:\n* தேதி: வெள்ளிக்கிழமை, 25 டிசம்பர் 2026\n* நேரம்: காலை 10:00 மணி முதல் மதியம் 1:00 மணி வரை (10:00 AM to 1:00 PM)\n* இடம்: வார்த்தை சுவிசேஷ திருச்சபை, 389 Old Logan Rd, Springfield, QLD 4300\n* தொடர்புக்கு: Pastor Weslyn – 0423 424 948",
    englishDescription: "We warmly invite you, your family, and your friends to our special Christmas Service at Vaarthai Evangelical Church as we celebrate the birth of our Lord and Saviour Jesus Christ — Immanuel, God with us!\n\nEvent Details:\n* Date: Friday, 25 December 2026\n* Time: 10:00 AM to 1:00 PM\n* Location: Vaarthai Evangelical Church, 389 Old Logan Rd, Springfield, QLD 4300\n* Contact: Pastor Weslyn – 0423 424 948",
    organizer: "Pastor Weslyn (0423 424 948)",
    englishOrganizer: "Pastor Weslyn (0423 424 948)",
    organizerEmail: "pastor@vaarthai.org.au",
    image: "/event-christmas-day-og.jpg",
  },
  {
    id: "new-year-watchnight-service-2026",
    title: "புத்தாண்டு காத்திருப்பு ஆராதனை (New Year Watchnight Service)",
    englishTitle: "New Year Watchnight Service",
    date: "2026-12-31",
    endDate: "2027-01-01",
    startTimeIso: "23:00:00+10:00",
    endTimeIso: "01:00:00+10:00",
    time: "வியாழன், 31 டிசம்பர் 2026 இரவு 11:00 மணி முதல் வெள்ளி, 1 ஜனவரி 2027 அதிகாலை 1:00 மணி வரை",
    englishTime: "Thursday, 31 December 2026, 11:00 PM to 1:00 AM on Friday, 1 January 2027",
    location: "389 Old Logan Rd, Springfield, QLD 4300",
    englishLocation: "389 Old Logan Rd, Springfield, QLD 4300",
    venueName: "Westside Community Centre",
    venueAddress: {
      streetAddress: "389 Old Logan Road",
      addressLocality: "Springfield",
      addressRegion: "QLD",
      postalCode: "4300",
      addressCountry: "AU",
    },
    mapLink: "https://www.google.com/maps/search/?api=1&query=Westside+Community+Centre+389+Old+Logan+Rd+Springfield+QLD+4300",
    contactPhone: "0423 424 948",
    showCountdown: true,
    category: "Worship",
    englishCategory: "New Year Watchnight Service",
    scripture: "\"இம்மட்டும் கர்த்தர் எங்களுக்கு உதவிசெய்தார்.\" – 1 சாமுவேல் 7:12",
    englishScripture: "\"Thus far the LORD has helped us.\" – 1 Samuel 7:12",
    description: "2026-ஆம் ஆண்டில் தேவன் செய்த சகல நன்மைகளுக்காகவும் நன்றி செலுத்தி, சாட்சிகளைப் பகிர்ந்து, ஜெபத்தோடும் ஆராதனையோடும் 2027 புத்தாண்டிற்குள் பிரவேசிக்கும் புத்தாண்டு காத்திருப்பு ஆராதனைக்கு (New Year Watchnight Service) உங்களை அன்புடன் அழைக்கிறோம்.\n\nநிகழ்வு விவரங்கள்:\n* தொடக்கம்: வியாழக்கிழமை, 31 டிசம்பர் 2026, இரவு 11:00 மணி\n* நிறைவு: வெள்ளிக்கிழமை, 1 ஜனவரி 2027, அதிகாலை 1:00 மணி\n* இடம்: வார்த்தை சுவிசேஷ திருச்சபை, 389 Old Logan Rd, Springfield, QLD 4300\n* தொடர்புக்கு: Pastor Weslyn – 0423 424 948",
    englishDescription: "Join our church family for our New Year Watchnight Service as we give thanks to the Lord for all His faithfulness through 2026, share brief testimonies of answered prayer, and step into 2027 in worship, prayer, and the Word of God.\n\nEvent Details:\n* Starts: Thursday, 31 December 2026 at 11:00 PM\n* Ends: Friday, 1 January 2027 at 1:00 AM\n* Location: Vaarthai Evangelical Church, 389 Old Logan Rd, Springfield, QLD 4300\n* Contact: Pastor Weslyn – 0423 424 948",
    organizer: "Pastor Weslyn (0423 424 948)",
    englishOrganizer: "Pastor Weslyn (0423 424 948)",
    organizerEmail: "pastor@vaarthai.org.au",
    image: "/event-watchnight-og.jpg",
    imageHasText: true,
  }
];

