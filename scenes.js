const scenes=[
 {
  "title": "A seat on the train",
  "goal": "Ask politely before taking a seat.",
  "focus": "Polite requests",
  "notes": [
   null,
   "बैठिए is a respectful command. बैठ सकता हूँ asks permission for a male speaker. A female speaker says बैठ सकती हूँ.",
   "The ending லாமா in உட்காரலாமா asks permission. The speaker can omit நான் when the context is clear. Use உட்காருங்கள் to invite politely.",
   "বসতে পারি asks whether I may sit. বসুন invites someone to sit respectfully. The form does not change with the speaker’s gender."
  ],
  "q": "Which seat does the passenger end up taking?",
  "answers": [
   "The window seat",
   "A seat by the door",
   "A reserved seat"
  ],
  "challenge": "The window seat is taken. Ask for an aisle seat and thank the passenger.",
  "turns": [
   [
    "Are you looking for a seat?",
    "क्या आप सीट ढूँढ रहे हैं?",
    "நீங்கள் இருக்கை தேடுகிறீர்களா?",
    "আপনি কি আসন খুঁজছেন?",
    "seat",
    "सीट",
    "இருக்கை",
    "আসন"
   ],
   [
    "May I sit here?",
    "क्या मैं यहाँ बैठ सकता हूँ?",
    "நான் இங்கே உட்காரலாமா?",
    "আমি কি এখানে বসতে পারি?",
    "here",
    "यहाँ",
    "இங்கே",
    "এখানে"
   ],
   [
    "Yes, please sit down.",
    "हाँ, बैठिए।",
    "ஆம், உட்காருங்கள்.",
    "হ্যাঁ, বসুন।",
    "please sit",
    "बैठिए",
    "உட்காருங்கள்",
    "বসুন"
   ],
   [
    "Is the window seat free too?",
    "क्या खिड़की वाली सीट भी खाली है?",
    "சன்னல் ஓர இருக்கையும் காலியா?",
    "জানালার পাশের আসনটাও কি খালি?",
    "free",
    "खाली",
    "காலி",
    "খালি"
   ],
   [
    "Yes, both are free.",
    "हाँ, दोनों खाली हैं।",
    "ஆம், இரண்டும் காலி.",
    "হ্যাঁ, দুটোই খালি।",
    "both",
    "दोनों",
    "இரண்டும்",
    "দুটোই"
   ],
   [
    "Then I’ll sit by the window. Thank you!",
    "तो मैं खिड़की के पास बैठूँगा। धन्यवाद!",
    "அப்படியானால் சன்னல் ஓரத்தில் உட்காருகிறேன். நன்றி!",
    "তাহলে জানালার পাশে বসব। ধন্যবাদ!",
    "then",
    "तो",
    "அப்படியானால்",
    "তাহলে"
   ]
  ],
  "message": [
   "Please sit here. That seat is taken.",
   "कृपया यहाँ बैठिए। वह सीट खाली नहीं है।",
   "தயவுசெய்து இங்கே உட்காருங்கள். அந்த இருக்கை காலியாக இல்லை.",
   "দয়া করে এখানে বসুন। ওই আসনটা খালি নেই।",
   "Where should you sit?",
   "By the speaker",
   "In the other seat",
   "Nowhere"
  ]
 },
 {
  "title": "Breakfast together",
  "goal": "Specify what to include and leave out.",
  "focus": "With and without",
  "notes": [
   null,
   "के साथ follows the thing included. बिना … के surrounds the thing omitted. दूध के बिना also means without milk.",
   "உடன் attaches to a noun to mean with. இல்லாமல் follows what you want left out. Notice the link in பாலுடன்.",
   "সঙ্গে follows an associated noun. ছাড়া follows the thing you want omitted. No separate word for “the” is needed here."
  ],
  "q": "What should the server leave out?",
  "answers": [
   "Sugar",
   "Milk",
   "Tea"
  ],
  "challenge": "Order a different drink without milk and add a snack.",
  "turns": [
   [
    "What would you like for breakfast?",
    "नाश्ते में क्या लेंगे?",
    "காலை உணவுக்கு என்ன வேண்டும்?",
    "সকালের খাবারে কী নেবেন?",
    "breakfast",
    "नाश्ते",
    "காலை உணவு",
    "সকালের খাবার"
   ],
   [
    "Tea with milk, please.",
    "दूध के साथ चाय दीजिए।",
    "பாலுடன் தேநீர் கொடுங்கள்.",
    "দুধ দিয়ে চা দিন।",
    "milk",
    "दूध",
    "பால்",
    "দুধ"
   ],
   [
    "How much sugar?",
    "कितनी चीनी?",
    "எவ்வளவு சர்க்கரை?",
    "কতটা চিনি?",
    "sugar",
    "चीनी",
    "சர்க்கரை",
    "চিনি"
   ],
   [
    "Without sugar, please.",
    "बिना चीनी के, कृपया।",
    "சர்க்கரை இல்லாமல் கொடுங்கள்.",
    "চিনি ছাড়া দিন।",
    "without",
    "बिना",
    "இல்லாமல்",
    "ছাড়া"
   ],
   [
    "Would you like bread with that?",
    "साथ में ब्रेड लेंगे?",
    "கூட ரொட்டி வேண்டுமா?",
    "সঙ্গে পাউরুটি নেবেন?",
    "bread",
    "ब्रेड",
    "ரொட்டி",
    "পাউরুটি"
   ],
   [
    "Yes, two slices please.",
    "हाँ, दो स्लाइस दीजिए।",
    "ஆம், இரண்டு துண்டுகள் கொடுங்கள்.",
    "হ্যাঁ, দুটো স্লাইস দিন।",
    "two",
    "दो",
    "இரண்டு",
    "দুটো"
   ]
  ],
  "message": [
   "Two teas, one without milk.",
   "दो चाय, एक बिना दूध की।",
   "இரண்டு தேநீர், ஒன்று பால் இல்லாமல்.",
   "দুই কাপ চা, এক কাপ দুধ ছাড়া।",
   "How many cups need milk?",
   "One",
   "Two",
   "None"
  ]
 },
 {
  "title": "At the fruit stall",
  "goal": "Buy by weight and ask about freshness.",
  "focus": "Quantities",
  "notes": [
   null,
   "आधा किलो means half a kilo. Use कितने with masculine plural आम. Compare feminine plural कितनी with चीज़ें.",
   "அரை precedes the measure. With a number, the unit கிலோ stays unchanged. Add ஆ to ask a yes or no question.",
   "Place the unit after the amount. Use টা to count individual items, as in চারটা. Do not add it to আধা কিলো."
  ],
  "q": "Why does the buyer want a small amount?",
  "answers": [
   "They only need four",
   "The fruit is spoiled",
   "The shop is closing"
  ],
  "challenge": "Buy a kilo of a different fruit and ask for a bag.",
  "turns": [
   [
    "Which fruit do you want?",
    "कौन सा फल चाहिए?",
    "எந்தப் பழம் வேண்டும்?",
    "কোন ফল চান?",
    "fruit",
    "फल",
    "பழம்",
    "ফল"
   ],
   [
    "Are these mangoes ripe?",
    "क्या ये आम पके हैं?",
    "இந்த மாம்பழங்கள் பழுத்தவையா?",
    "এই আমগুলো কি পাকা?",
    "ripe",
    "पके",
    "பழுத்த",
    "পাকা"
   ],
   [
    "Yes. One kilo?",
    "हाँ। एक किलो?",
    "ஆம். ஒரு கிலோவா?",
    "হ্যাঁ। এক কিলো?",
    "kilo",
    "किलो",
    "கிலோ",
    "কিলো"
   ],
   [
    "Half a kilo is enough.",
    "आधा किलो काफ़ी है।",
    "அரை கிலோ போதும்.",
    "আধা কিলোই যথেষ্ট।",
    "half",
    "आधा",
    "அரை",
    "আধা"
   ],
   [
    "How many do you need?",
    "कितने चाहिए?",
    "எத்தனை வேண்டும்?",
    "কটা লাগবে?",
    "how many",
    "कितने",
    "எத்தனை",
    "কটা"
   ],
   [
    "I only need four.",
    "मुझे सिर्फ़ चार चाहिए।",
    "எனக்கு நான்கு மட்டும் வேண்டும்.",
    "আমার শুধু চারটা লাগবে।",
    "only",
    "सिर्फ़",
    "மட்டும்",
    "শুধু"
   ]
  ],
  "message": [
   "Give me half a kilo of grapes and one kilo of apples.",
   "आधा किलो अंगूर और एक किलो सेब दीजिए।",
   "அரை கிலோ திராட்சையும் ஒரு கிலோ ஆப்பிளும் கொடுங்கள்.",
   "আধা কিলো আঙুর আর এক কিলো আপেল দিন।",
   "Which fruit weighs more in this order?",
   "Apples",
   "Grapes",
   "Both weigh the same"
  ]
 },
 {
  "title": "Finding the library",
  "goal": "Follow two directions and confirm a landmark.",
  "focus": "Location and direction",
  "notes": [
   null,
   "के सामने and के पीछे follow the landmark. पुल के बाद means after the bridge. Turn the question into a statement by removing क्या.",
   "The landmark takes a linking ending before a position word. Compare பாலத்திற்குப் பிறகு and வங்கிக்கு எதிரே. The final ஏ can emphasise the precise place.",
   "A landmark often takes the possessive ending before সামনে or পরে. Compare ব্যাংকের সামনে and সেতুর পরে."
  ],
  "q": "Where should you turn?",
  "answers": [
   "After the bridge",
   "At the station",
   "Before the bridge"
  ],
  "challenge": "Give directions to a park using two landmarks. Ask the listener to repeat them.",
  "turns": [
   [
    "Where do you want to go?",
    "आप कहाँ जाना चाहते हैं?",
    "நீங்கள் எங்கே போக வேண்டும்?",
    "আপনি কোথায় যেতে চান?",
    "to go",
    "जाना",
    "போக",
    "যেতে"
   ],
   [
    "I’m looking for the library.",
    "मैं पुस्तकालय ढूँढ रही हूँ।",
    "நான் நூலகத்தைத் தேடுகிறேன்.",
    "আমি লাইব্রেরি খুঁজছি।",
    "library",
    "पुस्तकालय",
    "நூலகம்",
    "লাইব্রেরি"
   ],
   [
    "Turn right after the bridge.",
    "पुल के बाद दाएँ मुड़िए।",
    "பாலத்திற்குப் பிறகு வலப்பக்கம் திரும்புங்கள்.",
    "সেতুর পরে ডান দিকে ঘুরুন।",
    "right",
    "दाएँ",
    "வலப்பக்கம்",
    "ডান দিকে"
   ],
   [
    "Is it opposite the bank?",
    "क्या वह बैंक के सामने है?",
    "அது வங்கிக்கு எதிரே இருக்கிறதா?",
    "ওটা কি ব্যাংকের উল্টো দিকে?",
    "opposite",
    "के सामने",
    "எதிரே",
    "উল্টো দিকে"
   ],
   [
    "Yes, next to the school.",
    "हाँ, स्कूल के बगल में।",
    "ஆம், பள்ளிக்குப் பக்கத்தில்.",
    "হ্যাঁ, স্কুলের পাশে।",
    "next to",
    "के बगल में",
    "பக்கத்தில்",
    "পাশে"
   ],
   [
    "Now I understand.",
    "अब समझ में आया।",
    "இப்போது புரிகிறது.",
    "এখন বুঝেছি।",
    "now",
    "अब",
    "இப்போது",
    "এখন"
   ]
  ],
  "message": [
   "There is a pharmacy opposite the school. The bus stops there.",
   "स्कूल के सामने दवा की दुकान है। बस वहीं रुकती है।",
   "பள்ளிக்கு எதிரே மருந்துக் கடை இருக்கிறது. பேருந்து அங்கேதான் நிற்கும்.",
   "স্কুলের উল্টো দিকে ওষুধের দোকান আছে। বাস সেখানেই থামে।",
   "Where should you wait?",
   "At the pharmacy",
   "Behind the school",
   "Inside the school"
  ]
 },
 {
  "title": "A phone number",
  "goal": "Catch a mistake and confirm a detail.",
  "focus": "Negation and correction",
  "notes": [
   null,
   "Put नहीं after the rejected number in छह नहीं, सात. Use मत before a command to tell someone not to do something.",
   "Use இல்லை to reject a proposed number. In a correction, say the rejected item, இல்லை, then the replacement. வேண்டாம் declines an offer.",
   "In a contrast, put নয় after the wrong item. Use না after a finite verb for an ordinary negative statement."
  ],
  "q": "Which digit is correct?",
  "answers": [
   "Seven",
   "Six",
   "Nine"
  ],
  "challenge": "Correct two digits in a made-up booking number. Ask Miso to read it back.",
  "turns": [
   [
    "Did you hear the last digit?",
    "आख़िरी अंक सुना आपने?",
    "கடைசி எண்ணைக் கேட்டீர்களா?",
    "শেষ অঙ্কটা শুনেছেন?",
    "last",
    "आख़िरी",
    "கடைசி",
    "শেষ"
   ],
   [
    "Was it six?",
    "क्या वह छह था?",
    "அது ஆறா?",
    "ওটা কি ছয় ছিল?",
    "six",
    "छह",
    "ஆறு",
    "ছয়"
   ],
   [
    "Not six, seven.",
    "छह नहीं, सात।",
    "ஆறு இல்லை, ஏழு.",
    "ছয় নয়, সাত।",
    "seven",
    "सात",
    "ஏழு",
    "সাত"
   ],
   [
    "Please repeat the whole number.",
    "पूरा नंबर फिर से बताइए।",
    "முழு எண்ணையும் மீண்டும் சொல்லுங்கள்.",
    "পুরো নম্বরটা আবার বলুন।",
    "whole",
    "पूरा",
    "முழு",
    "পুরো"
   ],
   [
    "Two, five, seven.",
    "दो, पाँच, सात।",
    "இரண்டு, ஐந்து, ஏழு.",
    "দুই, পাঁচ, সাত।",
    "five",
    "पाँच",
    "ஐந்து",
    "পাঁচ"
   ],
   [
    "That’s right. Thanks.",
    "सही है। धन्यवाद।",
    "சரிதான். நன்றி.",
    "ঠিক আছে। ধন্যবাদ।",
    "right",
    "सही",
    "சரி",
    "ঠিক"
   ]
  ],
  "message": [
   "Come on Friday, not Thursday, at four.",
   "गुरुवार को नहीं, शुक्रवार को चार बजे आइए।",
   "வியாழக்கிழமை இல்லை, வெள்ளிக்கிழமை நான்கு மணிக்கு வாருங்கள்.",
   "বৃহস্পতিবার নয়, শুক্রবার চারটেয় আসুন।",
   "When is the appointment?",
   "Friday at four",
   "Thursday at four",
   "Friday at five"
  ]
 },
 {
  "title": "An invitation home",
  "goal": "Accept an invitation and agree on a time.",
  "focus": "Time ranges",
  "notes": [
   null,
   "से marks a starting time and तक an endpoint. बजे follows a clock number. For half past use साढ़े before most hours from three onward.",
   "Attach the time ending to மணி. முதல் marks the start of a range and வரை the end. அரை adds half an hour.",
   "থেকে introduces the starting point, পর্যন্ত the end. Compare ছয়টা for six o’clock with সাড়ে ছয়টা for half past six."
  ],
  "q": "When is the guest coming?",
  "answers": [
   "Half past six",
   "Before five",
   "At eight"
  ],
  "challenge": "You cannot arrive before eight. Negotiate a later visit or another day.",
  "turns": [
   [
    "Can you come this evening?",
    "क्या आप आज शाम आ सकते हैं?",
    "இன்று மாலை வர முடியுமா?",
    "আজ সন্ধ্যায় আসতে পারবেন?",
    "evening",
    "शाम",
    "மாலை",
    "সন্ধ্যা"
   ],
   [
    "What time will you be home?",
    "आप कितने बजे घर पर होंगे?",
    "எத்தனை மணிக்கு வீட்டில் இருப்பீர்கள்?",
    "কটা থেকে বাড়িতে থাকবেন?",
    "at home",
    "घर पर",
    "வீட்டில்",
    "বাড়িতে"
   ],
   [
    "From six until eight.",
    "छह से आठ बजे तक।",
    "ஆறு மணி முதல் எட்டு மணி வரை.",
    "ছটা থেকে আটটা পর্যন্ত।",
    "until",
    "तक",
    "வரை",
    "পর্যন্ত"
   ],
   [
    "Is half past six okay?",
    "साढ़े छह ठीक है?",
    "ஆறரை மணி சரியா?",
    "সাড়ে ছটা ঠিক হবে?",
    "half past six",
    "साढ़े छह",
    "ஆறரை",
    "সাড়ে ছটা"
   ],
   [
    "Yes. Bring your friend too.",
    "हाँ। अपने दोस्त को भी लाइए।",
    "ஆம். உங்கள் நண்பரையும் அழைத்து வாருங்கள்.",
    "হ্যাঁ। আপনার বন্ধুকেও নিয়ে আসুন।",
    "friend",
    "दोस्त",
    "நண்பர்",
    "বন্ধু"
   ],
   [
    "We’ll both come.",
    "हम दोनों आएँगे।",
    "நாங்கள் இருவரும் வருவோம்.",
    "আমরা দুজনেই আসব।",
    "will come",
    "आएँगे",
    "வருவோம்",
    "আসব"
   ]
  ],
  "message": [
   "The shop is closed from one to three. Come at four.",
   "दुकान एक से तीन बजे तक बंद है। चार बजे आइए।",
   "கடை ஒரு மணி முதல் மூன்று மணி வரை மூடியிருக்கும். நான்கு மணிக்கு வாருங்கள்.",
   "দোকান একটা থেকে তিনটে পর্যন্ত বন্ধ। চারটেয় আসুন।",
   "What time is suggested?",
   "Four",
   "Three",
   "One"
  ]
 },
 {
  "title": "A delayed delivery",
  "goal": "Describe a problem that has continued up to now.",
  "focus": "Ongoing actions",
  "notes": [
   null,
   "रहा, रही and रहे agree with the subject of an ongoing action. Add हूँ for I. Use से for the time since it began.",
   "The present ending in காத்திருக்கிறேன் identifies the speaker. A duration plus ஆக, as in நேரமாக, tells how long the wait has lasted.",
   "The ending ছি in অপেক্ষা করছি marks an ongoing action by the speaker. Add ধরে after a duration to express how long it has continued."
  ],
  "q": "What caused the wait?",
  "answers": [
   "Traffic",
   "A wrong address",
   "A cancelled order"
  ],
  "challenge": "Your delivery is late and you have to leave. Ask for another time.",
  "turns": [
   [
    "Has your parcel arrived?",
    "क्या आपका पार्सल आ गया?",
    "உங்கள் பார்சல் வந்துவிட்டதா?",
    "আপনার পার্সেল এসেছে?",
    "parcel",
    "पार्सल",
    "பார்சல்",
    "পার্সেল"
   ],
   [
    "No, I’ve been waiting for an hour.",
    "नहीं, मैं एक घंटे से इंतज़ार कर रही हूँ।",
    "இல்லை, ஒரு மணி நேரமாகக் காத்திருக்கிறேன்.",
    "না, এক ঘণ্টা ধরে অপেক্ষা করছি।",
    "an hour",
    "एक घंटे",
    "ஒரு மணி நேரம்",
    "এক ঘণ্টা"
   ],
   [
    "The driver is stuck in traffic.",
    "चालक ट्रैफ़िक में फँसा है।",
    "ஓட்டுநர் போக்குவரத்து நெரிசலில் சிக்கியுள்ளார்.",
    "চালক যানজটে আটকে আছেন।",
    "driver",
    "चालक",
    "ஓட்டுநர்",
    "চালক"
   ],
   [
    "How much longer will it take?",
    "और कितना समय लगेगा?",
    "இன்னும் எவ்வளவு நேரம் ஆகும்?",
    "আর কত সময় লাগবে?",
    "time",
    "समय",
    "நேரம்",
    "সময়"
   ],
   [
    "Another twenty minutes.",
    "और बीस मिनट।",
    "இன்னும் இருபது நிமிடங்கள்.",
    "আর কুড়ি মিনিট।",
    "twenty",
    "बीस",
    "இருபது",
    "কুড়ি"
   ],
   [
    "Please call me when you arrive.",
    "पहुँचकर मुझे फ़ोन कीजिए।",
    "வந்ததும் என்னை அழையுங்கள்.",
    "পৌঁছে আমাকে ফোন করুন।",
    "on arriving",
    "पहुँचकर",
    "வந்ததும்",
    "পৌঁছে"
   ]
  ],
  "message": [
   "I am waiting outside. My sister is still packing.",
   "मैं बाहर इंतज़ार कर रही हूँ। मेरी बहन अभी भी सामान बाँध रही है।",
   "நான் வெளியே காத்திருக்கிறேன். என் தங்கை இன்னும் பொருட்களைப் பையில் வைக்கிறாள்.",
   "আমি বাইরে অপেক্ষা করছি। আমার বোন এখনও ব্যাগ গোছাচ্ছে।",
   "Who is still packing?",
   "The sister",
   "The speaker",
   "The driver"
  ]
 },
 {
  "title": "Returning a purchase",
  "goal": "Explain a completed action and request an exchange.",
  "focus": "Past agreement",
  "notes": [
   null,
   "In मैंने … खरीदी, ने marks the buyer and खरीदी agrees with feminine घड़ी. With masculine फ़ोन use खरीदा. This pattern applies to many completed transitive actions.",
   "வாங்கினேன் marks a past purchase by me. The verb follows the object. வாங்கினீர்கள் changes the ending to address someone respectfully.",
   "কিনেছিলাম locates the purchase in the past and marks the first person. কিনেছিলেন is the respectful form when asking the customer. Neither form changes with gender."
  ],
  "q": "What does the customer prefer?",
  "answers": [
   "An exchange",
   "A repair",
   "Cash back"
  ],
  "challenge": "The receipt is missing. Explain when you bought the item and offer evidence.",
  "turns": [
   [
    "What happened to the watch?",
    "घड़ी को क्या हुआ?",
    "கடிகாரத்திற்கு என்ன ஆயிற்று?",
    "ঘড়িটার কী হয়েছে?",
    "watch",
    "घड़ी",
    "கடிகாரம்",
    "ঘড়ি"
   ],
   [
    "I bought it yesterday.",
    "मैंने यह कल खरीदी थी।",
    "நேற்று இதை வாங்கினேன்.",
    "গতকাল এটা কিনেছিলাম।",
    "bought",
    "खरीदी",
    "வாங்கினேன்",
    "কিনেছিলাম"
   ],
   [
    "Did it stop working?",
    "क्या यह बंद हो गई?",
    "இது நின்றுவிட்டதா?",
    "এটা কি বন্ধ হয়ে গেছে?",
    "stopped",
    "बंद हो गई",
    "நின்றுவிட்டது",
    "বন্ধ হয়ে গেছে"
   ],
   [
    "Yes, and I have the receipt.",
    "हाँ, और मेरे पास रसीद है।",
    "ஆம், என்னிடம் ரசீதும் இருக்கிறது.",
    "হ্যাঁ, আর আমার কাছে রসিদ আছে।",
    "receipt",
    "रसीद",
    "ரசீது",
    "রসিদ"
   ],
   [
    "Would you like a refund?",
    "क्या आपको पैसे वापस चाहिए?",
    "பணத்தைத் திரும்பப் பெற விரும்புகிறீர்களா?",
    "আপনি কি টাকা ফেরত চান?",
    "back",
    "वापस",
    "திரும்ப",
    "ফেরত"
   ],
   [
    "Please give me another watch instead.",
    "इसके बदले दूसरी घड़ी दीजिए।",
    "இதற்குப் பதிலாக வேறு கடிகாரம் கொடுங்கள்.",
    "এর বদলে আরেকটা ঘড়ি দিন।",
    "instead",
    "बदले",
    "பதிலாக",
    "বদলে"
   ]
  ],
  "message": [
   "I returned the shoes yesterday but the money has not arrived yet.",
   "मैंने कल जूते लौटा दिए लेकिन पैसे अभी तक नहीं आए।",
   "நேற்று காலணிகளைத் திருப்பிக் கொடுத்தேன். ஆனால் பணம் இன்னும் வரவில்லை.",
   "কাল জুতো ফেরত দিয়েছি কিন্তু টাকা এখনও আসেনি।",
   "What is outstanding?",
   "A refund",
   "Returning the shoes",
   "Collecting a parcel"
  ]
 },
 {
  "title": "Renting a flat",
  "goal": "Check obligations before agreeing to rent.",
  "focus": "Necessity",
  "notes": [
   null,
   "देना होगा means will have to pay. The person responsible can take को. Contrast दे सकते हैं for an option.",
   "வேண்டும் follows an infinitive to express necessity. வேண்டுமா asks whether it is required. முடியுமா asks whether something is possible.",
   "দিতে হবে states an obligation. Put the responsible person in a form like আমাকে. দিতে পারি means I can pay."
  ],
  "q": "Which cost is separate?",
  "answers": [
   "Electricity",
   "Water",
   "Maintenance"
  ],
  "challenge": "Ask about internet charges and negotiate a smaller deposit.",
  "turns": [
   [
    "What would you like to know?",
    "आप क्या जानना चाहते हैं?",
    "என்ன தெரிந்துகொள்ள விரும்புகிறீர்கள்?",
    "আপনি কী জানতে চান?",
    "to know",
    "जानना",
    "தெரிந்துகொள்ள",
    "জানতে"
   ],
   [
    "Does the rent include water?",
    "क्या किराए में पानी शामिल है?",
    "வாடகையில் தண்ணீர் கட்டணம் அடங்குமா?",
    "ভাড়ার মধ্যে কি জলের খরচ আছে?",
    "rent",
    "किराया",
    "வாடகை",
    "ভাড়া"
   ],
   [
    "Water and maintenance are included.",
    "पानी और रखरखाव शामिल हैं।",
    "தண்ணீரும் பராமரிப்பும் அடங்கும்.",
    "জল আর রক্ষণাবেক্ষণের খরচ আছে।",
    "maintenance",
    "रखरखाव",
    "பராமரிப்பு",
    "রক্ষণাবেক্ষণ"
   ],
   [
    "Do I have to pay separately for electricity?",
    "क्या मुझे बिजली का बिल अलग से देना होगा?",
    "மின்சாரத்துக்குத் தனியாகக் கட்டணம் செலுத்த வேண்டுமா?",
    "বিদ্যুতের বিল কি আলাদা করে দিতে হবে?",
    "separately",
    "अलग से",
    "தனியாக",
    "আলাদা করে"
   ],
   [
    "Yes, every month.",
    "हाँ, हर महीने।",
    "ஆம், ஒவ்வொரு மாதமும்.",
    "হ্যাঁ, প্রতি মাসে।",
    "every month",
    "हर महीने",
    "ஒவ்வொரு மாதமும்",
    "প্রতি মাসে"
   ],
   [
    "Can I see the agreement first?",
    "क्या मैं पहले समझौता देख सकती हूँ?",
    "முதலில் ஒப்பந்தத்தைப் பார்க்கலாமா?",
    "আমি কি আগে চুক্তিটা দেখতে পারি?",
    "agreement",
    "समझौता",
    "ஒப்பந்தம்",
    "চুক্তি"
   ]
  ],
  "message": [
   "You must bring a photo. The form is available here.",
   "फ़ोटो लानी होगी। फ़ॉर्म यहीं मिल जाएगा।",
   "புகைப்படம் கொண்டு வர வேண்டும். படிவம் இங்கேயே கிடைக்கும்.",
   "ছবি আনতে হবে। ফর্ম এখানেই পাওয়া যাবে।",
   "What must you bring?",
   "A photograph",
   "A printed form",
   "A receipt"
  ]
 },
 {
  "title": "A missed connection",
  "goal": "Sequence events and explain what went wrong.",
  "focus": "Before and after",
  "notes": [
   null,
   "Use the infinitive ending ने before के बाद or से पहले. पहुँचने के बाद means after arriving. जाने से पहले means before leaving.",
   "Use the past relative form with பிறகு for after. The future relative form with முன் expresses before, as in புறப்படும் முன்.",
   "Use the verbal noun before আগে or পরে. পৌঁছানোর পরে and ছাড়ার আগে put the event before the time relation."
  ],
  "q": "What had already left?",
  "answers": [
   "The connecting bus",
   "The last train",
   "The taxi"
  ],
  "challenge": "Retell the journey from the driver’s point of view and propose a solution.",
  "turns": [
   [
    "Why are you still at the station?",
    "आप अभी तक स्टेशन पर क्यों हैं?",
    "இன்னும் ஏன் நிலையத்தில் இருக்கிறீர்கள்?",
    "আপনি এখনও স্টেশনে কেন?",
    "still",
    "अभी तक",
    "இன்னும்",
    "এখনও"
   ],
   [
    "The train arrived late.",
    "ट्रेन देर से आई।",
    "ரயில் தாமதமாக வந்தது.",
    "ট্রেন দেরিতে এসেছে।",
    "late",
    "देर से",
    "தாமதமாக",
    "দেরিতে"
   ],
   [
    "What did you do after arriving?",
    "पहुँचने के बाद आपने क्या किया?",
    "வந்த பிறகு என்ன செய்தீர்கள்?",
    "পৌঁছানোর পরে কী করলেন?",
    "after",
    "के बाद",
    "பிறகு",
    "পরে"
   ],
   [
    "I ran, but the bus had already left.",
    "मैं दौड़ी, लेकिन बस जा चुकी थी।",
    "ஓடினேன், ஆனால் பேருந்து ஏற்கெனவே சென்றுவிட்டது.",
    "দৌড়েছিলাম, কিন্তু বাস আগেই চলে গিয়েছিল।",
    "but",
    "लेकिन",
    "ஆனால்",
    "কিন্তু"
   ],
   [
    "When is the next one?",
    "अगली बस कब है?",
    "அடுத்த பேருந்து எப்போது?",
    "পরের বাস কখন?",
    "next",
    "अगली",
    "அடுத்த",
    "পরের"
   ],
   [
    "In an hour. I’ll wait here.",
    "एक घंटे में। मैं यहीं रुकूँगी।",
    "ஒரு மணி நேரத்தில். இங்கேயே காத்திருப்பேன்.",
    "এক ঘণ্টা পরে। এখানেই অপেক্ষা করব।",
    "right here",
    "यहीं",
    "இங்கேயே",
    "এখানেই"
   ]
  ],
  "message": [
   "Call me before you leave. Send a message after you arrive.",
   "निकलने से पहले मुझे फ़ोन करना। पहुँचने के बाद संदेश भेजना।",
   "கிளம்பும் முன் என்னை அழை. சென்ற பிறகு செய்தி அனுப்பு.",
   "বেরোনোর আগে আমাকে ফোন কোরো। পৌঁছানোর পরে বার্তা পাঠিও।",
   "Which action comes first?",
   "Make a call",
   "Send a message",
   "Leave home"
  ]
 },
 {
  "title": "Dividing the work",
  "goal": "Agree on responsibilities and a deadline.",
  "focus": "Future and ability",
  "notes": [
   null,
   "कर दूँगी offers to complete something. कर सकती हूँ only says it is possible. A male speaker uses कर दूँगा and कर सकता हूँ.",
   "முடியும் expresses ability. The future ending வேன் signals a commitment by the speaker. Compare செய்ய முடியும் and செய்வேன்.",
   "পারব expresses future ability. করে দেব promises to finish something for someone. Use মধ্যে after a time to set a deadline."
  ],
  "q": "Who will check the figures?",
  "answers": [
   "The learner",
   "Miso",
   "A client"
  ],
  "challenge": "Your teammate cannot finish today. Divide the remaining work and confirm tomorrow’s deadline.",
  "turns": [
   [
    "Can we finish the report today?",
    "क्या हम आज रिपोर्ट पूरी कर सकते हैं?",
    "இன்று அறிக்கையை முடிக்க முடியுமா?",
    "আমরা কি আজ প্রতিবেদনটা শেষ করতে পারব?",
    "report",
    "रिपोर्ट",
    "அறிக்கை",
    "প্রতিবেদন"
   ],
   [
    "I can check the figures.",
    "मैं आँकड़े जाँच सकती हूँ।",
    "என்னால் புள்ளிவிவரங்களைச் சரிபார்க்க முடியும்.",
    "আমি সংখ্যাগুলো যাচাই করতে পারব।",
    "figures",
    "आँकड़े",
    "புள்ளிவிவரங்கள்",
    "সংখ্যাগুলো"
   ],
   [
    "I’ll write the summary.",
    "मैं सारांश लिखूँगा।",
    "நான் சுருக்கத்தை எழுதுவேன்.",
    "আমি সারাংশ লিখব।",
    "summary",
    "सारांश",
    "சுருக்கம்",
    "সারাংশ"
   ],
   [
    "When do you need the figures?",
    "आपको आँकड़े कब चाहिए?",
    "புள்ளிவிவரங்கள் எப்போது வேண்டும்?",
    "সংখ্যাগুলো কখন দরকার?",
    "when",
    "कब",
    "எப்போது",
    "কখন"
   ],
   [
    "By three, if possible.",
    "हो सके तो तीन बजे तक।",
    "முடிந்தால் மூன்று மணிக்குள்.",
    "সম্ভব হলে তিনটার মধ্যে।",
    "if possible",
    "हो सके तो",
    "முடிந்தால்",
    "সম্ভব হলে"
   ],
   [
    "I’ll send them before lunch.",
    "मैं दोपहर के खाने से पहले भेज दूँगी।",
    "மதிய உணவுக்கு முன் அனுப்பிவிடுவேன்.",
    "দুপুরের খাবারের আগে পাঠিয়ে দেব।",
    "before",
    "से पहले",
    "முன்",
    "আগে"
   ]
  ],
  "message": [
   "I can read it today but I will send corrections tomorrow.",
   "मैं आज पढ़ सकती हूँ लेकिन सुधार कल भेजूँगी।",
   "என்னால் இன்று படிக்க முடியும். ஆனால் திருத்தங்களை நாளை அனுப்புவேன்.",
   "আজ পড়তে পারি কিন্তু সংশোধনগুলো কাল পাঠাব।",
   "What has been promised?",
   "Corrections tomorrow",
   "Corrections today",
   "A meeting tomorrow"
  ]
 },
 {
  "title": "A festival memory",
  "goal": "Contrast a childhood habit with a single event.",
  "focus": "Habitual past",
  "notes": [
   null,
   "मनाते थे describes a recurring past celebration. मनाया points to one completed occasion. The habitual ending reflects the subject.",
   "Use வழக்கம் to describe a custom. A past form like செய்தேன் describes a particular event. Add அப்போது to place it in the past.",
   "The ending তাম in যেতাম expresses a past habit for I or we. গেলাম describes a single trip. Context distinguishes I and we."
  ],
  "q": "What changed this year?",
  "answers": [
   "Where they celebrated",
   "The date",
   "The food they cooked"
  ],
  "challenge": "Tell a two-minute story about a tradition, one exception and what changed afterward.",
  "turns": [
   [
    "Where did you celebrate as a child?",
    "बचपन में आप त्योहार कहाँ मनाते थे?",
    "சிறுவயதில் எங்கே பண்டிகை கொண்டாடுவது வழக்கம்?",
    "ছোটবেলায় কোথায় উৎসব করতেন?",
    "childhood",
    "बचपन",
    "சிறுவயது",
    "ছোটবেলা"
   ],
   [
    "We used to visit our grandmother.",
    "हम दादी के घर जाते थे।",
    "பாட்டி வீட்டுக்குப் போவது வழக்கம்.",
    "আমরা ঠাকুমার বাড়ি যেতাম।",
    "grandmother",
    "दादी",
    "பாட்டி",
    "ঠাকুমা"
   ],
   [
    "What do you remember most?",
    "आपको सबसे ज़्यादा क्या याद है?",
    "எது மிகவும் நினைவில் இருக்கிறது?",
    "কোন কথা সবচেয়ে বেশি মনে আছে?",
    "remember",
    "याद है",
    "நினைவில் இருக்கிறது",
    "মনে আছে"
   ],
   [
    "We used to make sweets together.",
    "हम साथ मिलकर मिठाइयाँ बनाते थे।",
    "சேர்ந்து இனிப்பு செய்வது வழக்கம்.",
    "আমরা একসঙ্গে মিষ্টি বানাতাম।",
    "together",
    "साथ मिलकर",
    "சேர்ந்து",
    "একসঙ্গে"
   ],
   [
    "Did you go there this year too?",
    "इस साल भी वहाँ गए थे?",
    "இந்த ஆண்டும் அங்கே சென்றீர்களா?",
    "এ বছরও সেখানে গিয়েছিলেন?",
    "this year",
    "इस साल",
    "இந்த ஆண்டு",
    "এ বছর"
   ],
   [
    "No, this time everyone came to our home.",
    "नहीं, इस बार सब हमारे घर आए।",
    "இல்லை, இந்த முறை எல்லோரும் எங்கள் வீட்டிற்கு வந்தார்கள்.",
    "না, এবার সবাই আমাদের বাড়িতে এসেছিল।",
    "this time",
    "इस बार",
    "இந்த முறை",
    "এবার"
   ]
  ],
  "message": [
   "We used to walk to school every day. Once we went by boat.",
   "हम रोज़ पैदल स्कूल जाते थे। एक बार नाव से गए थे।",
   "தினமும் பள்ளிக்கு நடந்து செல்வோம். ஒருமுறை படகில் சென்றோம்.",
   "আমরা রোজ হেঁটে স্কুলে যেতাম। একবার নৌকায় গিয়েছিলাম।",
   "Which trip was unusual?",
   "The boat ride",
   "Walking",
   "Taking a bus"
  ]
 },
 {
  "title": "An unclear message",
  "goal": "Report what another person said and verify it.",
  "focus": "Reported speech",
  "notes": [
   null,
   "Use कहा कि before the report. With indirect speech, update pronouns and time words to match the new speaker. In उसने कहा कि वह आएगा, वह points back to him.",
   "Put the reported words before என்று, then the reporting verb. In மாறிவிட்டது என்று சொன்னார், the change comes before the act of telling.",
   "বলেছেন যে introduces a report. The clause after যে contains the information. Use বলেছেন for a respected person and বলেছে for a familiar one."
  ],
  "q": "What needs checking?",
  "answers": [
   "The meeting room",
   "The starting time",
   "The guest list"
  ],
  "challenge": "Relay a message about a changed venue to a different colleague. Identify one detail you still need to verify.",
  "turns": [
   [
    "What did the coordinator say?",
    "संयोजक ने क्या कहा?",
    "ஒருங்கிணைப்பாளர் என்ன சொன்னார்?",
    "সমন্বয়কারী কী বললেন?",
    "coordinator",
    "संयोजक",
    "ஒருங்கிணைப்பாளர்",
    "সমন্বয়কারী"
   ],
   [
    "She said the room had changed.",
    "उन्होंने कहा कि कमरा बदल गया है।",
    "அறை மாறிவிட்டது என்று சொன்னார்.",
    "তিনি বলেছেন যে ঘর বদলেছে।",
    "room",
    "कमरा",
    "அறை",
    "ঘর"
   ],
   [
    "Did she mention a number?",
    "क्या उन्होंने कोई नंबर बताया?",
    "எண் ஏதாவது சொன்னாரா?",
    "কোনও নম্বর বলেছিলেন কি?",
    "number",
    "नंबर",
    "எண்",
    "নম্বর"
   ],
   [
    "I heard fifteen, but I’m not sure.",
    "मैंने पंद्रह सुना, पर मुझे यक़ीन नहीं है।",
    "பதினைந்து என்று கேட்டேன், ஆனால் உறுதியாகத் தெரியவில்லை.",
    "পনেরো শুনেছি, কিন্তু আমি নিশ্চিত নই।",
    "fifteen",
    "पंद्रह",
    "பதினைந்து",
    "পনেরো"
   ],
   [
    "The message says fifty.",
    "संदेश में पचास लिखा है।",
    "செய்தியில் ஐம்பது என்று உள்ளது.",
    "বার্তায় পঞ্চাশ লেখা আছে।",
    "fifty",
    "पचास",
    "ஐம்பது",
    "পঞ্চাশ"
   ],
   [
    "Let’s confirm before telling everyone.",
    "सबको बताने से पहले पुष्टि कर लें।",
    "அனைவருக்கும் சொல்லும் முன் உறுதி செய்வோம்.",
    "সবাইকে বলার আগে নিশ্চিত হই।",
    "confirm",
    "पुष्टि",
    "உறுதி",
    "নিশ্চিত"
   ]
  ],
  "message": [
   "Rani said she would be late. She asked us to start without her.",
   "रानी ने कहा कि उसे देर होगी। उसने हमें उसके बिना शुरू करने को कहा।",
   "தாமதமாகும் என்று ராணி சொன்னார். அவருக்காகக் காத்திருக்காமல் தொடங்கச் சொன்னார்.",
   "রানি বলল যে তার দেরি হবে। ওকে ছাড়াই শুরু করতে বলল।",
   "What should the group do?",
   "Begin now",
   "Wait for Rani",
   "Cancel"
  ]
 },
 {
  "title": "Finding the right person",
  "goal": "Identify a person through a defining detail.",
  "focus": "Relative clauses",
  "notes": [
   null,
   "Pair जो with वह or वही. The clause starting with जो describes the person. वही singles them out as the exact person sought.",
   "A relative participle precedes the person it describes. பேசியவர் combines the past modifier பேசிய with a respectful person ending. No separate “who” is needed.",
   "Pair যিনি with তিনি for a respected person. With a familiar person the corresponding pair is যে and সে. The description belongs to the first clause."
  ],
  "q": "How can the organiser be recognised?",
  "answers": [
   "By the blue folder",
   "By a red shirt",
   "By a name badge"
  ],
  "challenge": "Identify a lost item without naming it. Describe where it was left and who last handled it.",
  "turns": [
   [
    "Who is organising the workshop?",
    "कार्यशाला कौन आयोजित कर रहा है?",
    "பயிற்சிப் பட்டறையை யார் நடத்துகிறார்கள்?",
    "কর্মশালার আয়োজন কে করছেন?",
    "workshop",
    "कार्यशाला",
    "பயிற்சிப் பட்டறை",
    "কর্মশালা"
   ],
   [
    "The person who spoke yesterday.",
    "वही जो कल बोले थे।",
    "நேற்று பேசியவர்தான்.",
    "যিনি কাল কথা বলেছিলেন, তিনিই।",
    "spoke",
    "बोले थे",
    "பேசியவர்",
    "কথা বলেছিলেন"
   ],
   [
    "I wasn’t there yesterday.",
    "मैं कल वहाँ नहीं था।",
    "நேற்று நான் அங்கே இல்லை.",
    "আমি কাল সেখানে ছিলাম না।",
    "yesterday",
    "कल",
    "நேற்று",
    "কাল"
   ],
   [
    "Look for the person with the blue folder.",
    "नीली फ़ाइल वाले व्यक्ति को ढूँढिए।",
    "நீலக் கோப்பு வைத்திருப்பவரைத் தேடுங்கள்.",
    "যাঁর হাতে নীল ফাইল, তাঁকে খুঁজুন।",
    "folder",
    "फ़ाइल",
    "கோப்பு",
    "ফাইল"
   ],
   [
    "The one near the entrance?",
    "जो प्रवेश द्वार के पास हैं?",
    "நுழைவாயில் அருகில் இருப்பவரா?",
    "যিনি প্রবেশপথের কাছে আছেন?",
    "entrance",
    "प्रवेश द्वार",
    "நுழைவாயில்",
    "প্রবেশপথ"
   ],
   [
    "Exactly. They can help you register.",
    "बिलकुल। वे पंजीकरण में मदद कर सकते हैं।",
    "ஆம். பதிவு செய்ய அவர் உதவலாம்.",
    "ঠিক তাই। তিনি নাম লেখাতে সাহায্য করতে পারেন।",
    "register",
    "पंजीकरण",
    "பதிவு செய்ய",
    "নাম লেখাতে"
   ]
  ],
  "message": [
   "Give the key to the person who brought the books yesterday, not the one collecting them today.",
   "जो कल किताबें लाया था उसे चाबी देना, आज जो लेने आ रहा है उसे नहीं।",
   "நேற்று புத்தகங்களைக் கொண்டு வந்தவரிடம் சாவியைக் கொடு. இன்று வாங்க வருபவரிடம் கொடுக்காதே.",
   "যিনি কাল বই এনেছিলেন তাঁকে চাবি দিও, আজ যিনি নিতে আসছেন তাঁকে নয়।",
   "Who gets the key?",
   "Yesterday’s delivery person",
   "Today’s collector",
   "Both visitors"
  ]
 },
 {
  "title": "A backup plan",
  "goal": "Give alternatives under changing conditions.",
  "focus": "Conditions and exceptions",
  "notes": [
   null,
   "अगर sets a condition and तो introduces the result. Use नहीं only in the clause being negated. अगर … नहीं हुआ means if it does not happen.",
   "The suffix ஆல் marks a condition. In பெய்தால் it attaches to a verb. இல்லாவிட்டால் introduces the alternative when the condition fails.",
   "Use যদি before a condition and তাহলে for its result. A shorter form uses a verb ending in লে, as in হলে. না হলে means otherwise."
  ],
  "q": "When will the final decision be made?",
  "answers": [
   "In the morning",
   "At midnight",
   "After the match"
  ],
  "challenge": "An indoor option becomes unavailable. Propose two alternatives and a deadline for deciding.",
  "turns": [
   [
    "Will the match go ahead if it rains?",
    "अगर बारिश हुई तो मैच होगा?",
    "மழை பெய்தால் போட்டி நடக்குமா?",
    "বৃষ্টি হলে কি খেলা হবে?",
    "match",
    "मैच",
    "போட்டி",
    "খেলা"
   ],
   [
    "Only if the field is dry.",
    "मैदान सूखा हो तभी।",
    "மைதானம் உலர்ந்திருந்தால் மட்டுமே.",
    "মাঠ শুকনো থাকলেই হবে।",
    "field",
    "मैदान",
    "மைதானம்",
    "মাঠ"
   ],
   [
    "What if it’s too wet?",
    "अगर मैदान बहुत गीला हुआ तो?",
    "மைதானம் மிகவும் ஈரமாக இருந்தால்?",
    "মাঠ খুব ভিজে থাকলে?",
    "wet",
    "गीला",
    "ஈரமாக",
    "ভিজে"
   ],
   [
    "We could practise indoors instead.",
    "हम अंदर अभ्यास कर सकते हैं।",
    "அதற்குப் பதிலாக உள்ளே பயிற்சி செய்யலாம்.",
    "তার বদলে ভেতরে অনুশীলন করতে পারি।",
    "practice",
    "अभ्यास",
    "பயிற்சி",
    "অনুশীলন"
   ],
   [
    "Should I inform the team now?",
    "क्या मैं टीम को अभी बता दूँ?",
    "அணிக்கு இப்போதே சொல்லட்டுமா?",
    "দলকে কি এখনই জানাব?",
    "team",
    "टीम",
    "அணி",
    "দল"
   ],
   [
    "Let’s decide in the morning first.",
    "पहले सुबह फ़ैसला कर लें।",
    "முதலில் காலையில் முடிவு செய்வோம்.",
    "আগে সকালে সিদ্ধান্ত নিই।",
    "decision",
    "फ़ैसला",
    "முடிவு",
    "সিদ্ধান্ত"
   ]
  ],
  "message": [
   "If the hall is unavailable we will meet online unless the power goes out.",
   "अगर हॉल नहीं मिला तो हम ऑनलाइन मिलेंगे, बशर्ते बिजली न जाए।",
   "அரங்கம் கிடைக்காவிட்டால் இணையத்தில் சந்திப்போம், மின்சாரம் தடைப்படாமல் இருந்தால்.",
   "হল না পেলে আমরা অনলাইনে মিলিত হব, যদি বিদ্যুৎ না যায়।",
   "Which risk affects the backup plan?",
   "A power cut",
   "An empty hall",
   "Rain alone"
  ]
 },
 {
  "title": "A difficult apology",
  "goal": "Acknowledge harm and offer a repair.",
  "focus": "Unintended actions",
  "notes": [
   null,
   "मुझसे गलती हुई frames an error as unintended. मैंने गलती की is a direct admission. Both can be followed by a specific repair.",
   "தவறுதலாக marks an accident. The ending விட்டேன் in அனுப்பிவிட்டேன் emphasises that the action is complete, sometimes with regret.",
   "ভুল করে marks a mistake. The compound পাঠিয়ে ফেলেছি often adds a sense of finality or regret. Compare the neutral পাঠিয়েছি."
  ],
  "q": "What has already been done?",
  "answers": [
   "The file was deleted",
   "A refund was issued",
   "The meeting was cancelled"
  ],
  "challenge": "Apologise for attaching the wrong document. Explain what you have done and how you will prevent a repeat.",
  "turns": [
   [
    "Why did you send the old file?",
    "आपने पुरानी फ़ाइल क्यों भेजी?",
    "பழைய கோப்பை ஏன் அனுப்பினீர்கள்?",
    "পুরোনো ফাইলটা কেন পাঠালেন?",
    "old",
    "पुरानी",
    "பழைய",
    "পুরোনো"
   ],
   [
    "I sent it by mistake. I’m sorry.",
    "मैंने गलती से भेज दी। माफ़ कीजिए।",
    "தவறுதலாக அனுப்பிவிட்டேன். மன்னிக்கவும்.",
    "ভুল করে পাঠিয়ে ফেলেছি। দুঃখিত।",
    "by mistake",
    "गलती से",
    "தவறுதலாக",
    "ভুল করে"
   ],
   [
    "It caused a lot of confusion.",
    "इससे बहुत उलझन हुई।",
    "இதனால் நிறையக் குழப்பம் ஏற்பட்டது.",
    "এতে অনেক বিভ্রান্তি হয়েছে।",
    "confusion",
    "उलझन",
    "குழப்பம்",
    "বিভ্রান্তি"
   ],
   [
    "I’ve already deleted it.",
    "मैंने उसे पहले ही हटा दिया है।",
    "அதை ஏற்கெனவே நீக்கிவிட்டேன்.",
    "আমি আগেই সেটা মুছে দিয়েছি।",
    "already",
    "पहले ही",
    "ஏற்கெனவே",
    "আগেই"
   ],
   [
    "How will you prevent this next time?",
    "अगली बार आप इसे कैसे रोकेंगे?",
    "அடுத்த முறை இதை எப்படித் தடுப்பீர்கள்?",
    "পরের বার এটা কীভাবে ঠেকাবেন?",
    "prevent",
    "रोकना",
    "தடுப்பது",
    "ঠেকানো"
   ],
   [
    "I’ll check the date before sending anything.",
    "कुछ भी भेजने से पहले तारीख़ जाँचूँगी।",
    "எதையும் அனுப்பும் முன் தேதியைச் சரிபார்ப்பேன்.",
    "কিছু পাঠানোর আগে তারিখ দেখব।",
    "date",
    "तारीख़",
    "தேதி",
    "তারিখ"
   ]
  ],
  "message": [
   "I sent the old address by mistake. I have now sent the correct one to everyone.",
   "मुझसे गलती से पुराना पता भेजा गया। अब मैंने सबको सही पता भेज दिया है।",
   "தவறுதலாகப் பழைய முகவரியை அனுப்பிவிட்டேன். இப்போது அனைவருக்கும் சரியான முகவரியை அனுப்பிவிட்டேன்.",
   "ভুল করে পুরোনো ঠিকানা পাঠিয়েছিলাম। এখন সবাইকে সঠিক ঠিকানা পাঠিয়েছি।",
   "What repair has already happened?",
   "A corrected address went out",
   "A move was cancelled",
   "A new venue was booked"
  ]
 },
 {
  "title": "Giving directions at work",
  "goal": "Explain a procedure without blaming anyone.",
  "focus": "Passive and impersonal forms",
  "notes": [
   null,
   "की जाती है is a habitual passive agreeing with feminine जाँच. Compare masculine किया जाता है. Omit the agent when the process matters most.",
   "The ending படுகிறது forms a formal passive. சரிபார்க்கப்படுகிறது means is checked. In everyday speech a plural verb with an unnamed agent is often more natural.",
   "A verbal noun followed by হয় gives a general procedure. করা হয় means is done. করা হয়েছে reports that the step is complete."
  ],
  "q": "What comes before approval?",
  "answers": [
   "A document check",
   "A payment",
   "A phone interview"
  ],
  "challenge": "Explain how an event application is processed. A document is missing. Explain the next step tactfully.",
  "turns": [
   [
    "What happens after I apply?",
    "आवेदन करने के बाद क्या होता है?",
    "விண்ணப்பித்த பிறகு என்ன நடக்கும்?",
    "আবেদন করার পর কী হয়?",
    "application",
    "आवेदन",
    "விண்ணப்பம்",
    "আবেদন"
   ],
   [
    "First, the documents are checked.",
    "पहले दस्तावेज़ों की जाँच की जाती है।",
    "முதலில் ஆவணங்கள் சரிபார்க்கப்படுகின்றன.",
    "প্রথমে নথিগুলো যাচাই করা হয়।",
    "documents",
    "दस्तावेज़",
    "ஆவணங்கள்",
    "নথি"
   ],
   [
    "Who gives approval?",
    "मंज़ूरी कौन देता है?",
    "யார் ஒப்புதல் அளிப்பார்கள்?",
    "অনুমোদন কে দেন?",
    "approval",
    "मंज़ूरी",
    "ஒப்புதல்",
    "অনুমোদন"
   ],
   [
    "The committee decides within a week.",
    "समिति एक हफ़्ते में निर्णय लेती है।",
    "குழு ஒரு வாரத்திற்குள் முடிவு செய்கிறது.",
    "কমিটি এক সপ্তাহের মধ্যে সিদ্ধান্ত নেয়।",
    "committee",
    "समिति",
    "குழு",
    "কমিটি"
   ],
   [
    "How will I know the result?",
    "मुझे नतीजा कैसे पता चलेगा?",
    "முடிவை எப்படி அறிந்துகொள்வது?",
    "ফলাফল কীভাবে জানব?",
    "result",
    "नतीजा",
    "முடிவு",
    "ফলাফল"
   ],
   [
    "You’ll be notified by email.",
    "आपको ईमेल से सूचित किया जाएगा।",
    "மின்னஞ்சல் மூலம் உங்களுக்குத் தெரிவிக்கப்படும்.",
    "আপনাকে ইমেলে জানানো হবে।",
    "by email",
    "ईमेल से",
    "மின்னஞ்சல் மூலம்",
    "ইমেলে"
   ]
  ],
  "message": [
   "Applications are checked on Monday. Only shortlisted people receive a call on Wednesday.",
   "सोमवार को आवेदनों की जाँच की जाती है। बुधवार को सिर्फ़ चुने हुए लोगों को फ़ोन किया जाता है।",
   "திங்கட்கிழமை விண்ணப்பங்கள் சரிபார்க்கப்படுகின்றன. புதன்கிழமை தேர்வானவர்களை மட்டும் அழைக்கிறார்கள்.",
   "সোমবার আবেদনপত্র পরীক্ষা করা হয়। বুধবার শুধু বাছাই করা লোকেদের ফোন করা হয়।",
   "Who can expect a call?",
   "Selected applicants",
   "Every applicant",
   "The reviewers"
  ]
 },
 {
  "title": "A disagreement over noise",
  "goal": "Negotiate a practical compromise with a neighbour.",
  "focus": "Concession",
  "notes": [
   null,
   "हालाँकि introduces a fact you accept. फिर भी signals that the next point still stands. Use the pair to soften disagreement.",
   "The ending ஆலும் in இருந்தாலும் conveys even though. The following clause carries your main request. ஆனாலும் is a separate word meaning even so.",
   "যদিও introduces a concession. তবু or তবুও introduces the point you maintain. Keep the key request in the second clause."
  ],
  "q": "What solution do they agree on?",
  "answers": [
   "Move inside after nine",
   "Cancel the gathering",
   "Start at midnight"
  ],
  "challenge": "You work nights and sleep during the day. Negotiate a different quiet period and explain why.",
  "turns": [
   [
    "Is the music bothering you?",
    "क्या संगीत से आपको परेशानी हो रही है?",
    "இசை உங்களுக்குத் தொந்தரவாக இருக்கிறதா?",
    "গানে কি আপনার অসুবিধা হচ্ছে?",
    "disturbance",
    "परेशानी",
    "தொந்தரவு",
    "অসুবিধা"
   ],
   [
    "I enjoy it, but my child is sleeping.",
    "मुझे अच्छा लग रहा है, पर मेरा बच्चा सो रहा है।",
    "எனக்குப் பிடிக்கிறது, ஆனால் என் குழந்தை தூங்குகிறது.",
    "আমার ভালো লাগছে, কিন্তু আমার বাচ্চা ঘুমাচ্ছে।",
    "sleeping",
    "सो रहा है",
    "தூங்குகிறது",
    "ঘুমাচ্ছে"
   ],
   [
    "It’s a special occasion.",
    "आज एक ख़ास मौक़ा है।",
    "இன்று ஒரு சிறப்பு நிகழ்ச்சி.",
    "আজ একটা বিশেষ অনুষ্ঠান।",
    "occasion",
    "मौक़ा",
    "நிகழ்ச்சி",
    "অনুষ্ঠান"
   ],
   [
    "Even so, could you lower the volume?",
    "फिर भी, क्या आप आवाज़ कम कर सकते हैं?",
    "ஆனாலும், ஒலியைக் குறைக்க முடியுமா?",
    "তবুও আওয়াজটা একটু কমাতে পারবেন?",
    "even so",
    "फिर भी",
    "ஆனாலும்",
    "তবুও"
   ],
   [
    "We’ll move indoors after nine.",
    "नौ बजे के बाद हम अंदर चले जाएँगे।",
    "ஒன்பது மணிக்குப் பிறகு உள்ளே சென்றுவிடுவோம்.",
    "নটার পর আমরা ভেতরে চলে যাব।",
    "indoors",
    "अंदर",
    "உள்ளே",
    "ভেতরে"
   ],
   [
    "That would help a lot. Thank you.",
    "इससे बहुत मदद मिलेगी। धन्यवाद।",
    "அது மிகவும் உதவியாக இருக்கும். நன்றி.",
    "তাতে খুব সুবিধা হবে। ধন্যবাদ।",
    "a lot",
    "बहुत",
    "மிகவும்",
    "খুব"
   ]
  ],
  "message": [
   "Although the rent is lower, the longer commute still makes the move expensive.",
   "हालाँकि किराया कम है, फिर भी लंबा सफ़र करने से वहाँ जाना महँगा पड़ेगा।",
   "வாடகை குறைவாக இருந்தாலும் நீண்ட பயணத்தால் அங்கே குடிபெயர்வது செலவாகும்.",
   "ভাড়া কম হলেও যাতায়াতের পথ লম্বা বলে সেখানে যাওয়া খরচসাপেক্ষ হবে।",
   "What weakens the case for moving?",
   "Travel costs",
   "Higher rent",
   "A smaller room"
  ]
 },
 {
  "title": "A project that went wrong",
  "goal": "Discuss an unreal past and draw a lesson.",
  "focus": "Counterfactuals",
  "notes": [
   null,
   "Use अगर plus a past participle and होता for an unreal past condition. The result often ends in जाता or पाते. Compare अगर पता होता with the factual पता था.",
   "The form இருந்திருந்தால் describes an unreal past condition. A result such as செய்திருப்போம் tells what we would have done. Separate the condition from the actual outcome.",
   "যদি and a past habitual form like জানতাম can introduce an unreal past. পারতাম expresses what would have been possible. Context distinguishes this from a habit."
  ],
  "q": "What change is proposed for future projects?",
  "answers": [
   "An earlier trial",
   "A larger team",
   "A cheaper supplier"
  ],
  "challenge": "You had enough time but lacked information. Explain what would have changed and defend a different prevention strategy.",
  "turns": [
   [
    "Could we have avoided the delay?",
    "क्या हम देरी से बच सकते थे?",
    "தாமதத்தைத் தவிர்த்திருக்க முடியுமா?",
    "আমরা কি দেরি এড়াতে পারতাম?",
    "delay",
    "देरी",
    "தாமதம்",
    "দেরি"
   ],
   [
    "If we had known earlier, we could have changed the plan.",
    "अगर पहले पता होता तो हम योजना बदल सकते थे।",
    "முன்பே தெரிந்திருந்தால் திட்டத்தை மாற்றியிருக்கலாம்.",
    "আগে জানলে আমরা পরিকল্পনা বদলাতে পারতাম।",
    "plan",
    "योजना",
    "திட்டம்",
    "পরিকল্পনা"
   ],
   [
    "But the warning came too late.",
    "लेकिन चेतावनी बहुत देर से मिली।",
    "ஆனால் எச்சரிக்கை மிகவும் தாமதமாக வந்தது.",
    "কিন্তু সতর্কবার্তা অনেক দেরিতে এসেছিল।",
    "warning",
    "चेतावनी",
    "எச்சரிக்கை",
    "সতর্কবার্তা"
   ],
   [
    "Even then, we had another option.",
    "तब भी हमारे पास एक और विकल्प था।",
    "அப்போதும் நமக்கு வேறு வழி இருந்தது.",
    "তখনও আমাদের আরেকটা উপায় ছিল।",
    "option",
    "विकल्प",
    "வழி",
    "উপায়"
   ],
   [
    "What would you do differently now?",
    "अब आप क्या अलग करेंगे?",
    "இப்போது என்ன மாற்றம் செய்வீர்கள்?",
    "এখন আপনি কী আলাদা করবেন?",
    "now",
    "अब",
    "இப்போது",
    "এখন"
   ],
   [
    "Next time I’d run a trial earlier.",
    "अगली बार मैं पहले ही परीक्षण करूँगी।",
    "அடுத்த முறை முன்கூட்டியே சோதனை செய்வேன்.",
    "পরের বার আগেই পরীক্ষা করে দেখব।",
    "trial",
    "परीक्षण",
    "சோதனை",
    "পরীক্ষা"
   ]
  ],
  "message": [
   "Had we asked earlier, we could have changed the date. Now the tickets are booked.",
   "अगर हमने पहले पूछा होता तो तारीख बदल सकते थे। अब टिकट बुक हो चुके हैं।",
   "முன்பே கேட்டிருந்தால் தேதியை மாற்றியிருக்கலாம். இப்போது பயணச்சீட்டுகளை முன்பதிவு செய்துவிட்டோம்.",
   "আগে জিজ্ঞেস করলে তারিখটা বদলাতে পারতাম। এখন টিকিট কাটা হয়ে গেছে।",
   "What does the speaker regret?",
   "Delaying a question",
   "Changing the date",
   "Losing tickets"
  ]
 },
 {
  "title": "Reporting a rumour",
  "goal": "Distinguish a report from a confirmed fact.",
  "focus": "Evidence and uncertainty",
  "notes": [
   null,
   "सुना है कि attributes information to hearsay. Use शायद with a form like हो to express a possibility. तय है makes a stronger claim.",
   "என்று கேள்விப்பட்டேன் reports something heard. The ending லாம் in இருக்கலாம் expresses possibility here. Do not confuse it with a suggestion such as போகலாம்.",
   "নাকি can mark hearsay in a statement. হতে পারে expresses a possibility. শুনেছি explicitly identifies hearing as the source."
  ],
  "q": "What is actually confirmed?",
  "answers": [
   "Only a proposal exists",
   "A date is fixed",
   "The school is closing"
  ],
  "challenge": "A friend repeats an unverified closure date. Separate observation from hearsay and suggest how to verify it.",
  "turns": [
   [
    "I hear the library is moving.",
    "सुना है कि पुस्तकालय दूसरी जगह जा रहा है।",
    "நூலகம் இடம் மாறப் போகிறது என்று கேள்விப்பட்டேன்.",
    "শুনেছি লাইব্রেরি নাকি অন্যত্র যাচ্ছে।",
    "I heard",
    "सुना है",
    "கேள்விப்பட்டேன்",
    "শুনেছি"
   ],
   [
    "Where did you hear that?",
    "आपने यह कहाँ सुना?",
    "அதை எங்கே கேட்டீர்கள்?",
    "কোথায় শুনলেন?",
    "where",
    "कहाँ",
    "எங்கே",
    "কোথায়"
   ],
   [
    "A volunteer mentioned it yesterday.",
    "कल एक स्वयंसेवक ने बताया।",
    "நேற்று ஒரு தன்னார்வலர் சொன்னார்.",
    "কাল একজন স্বেচ্ছাসেবক বলেছিলেন।",
    "volunteer",
    "स्वयंसेवक",
    "தன்னார்வலர்",
    "স্বেচ্ছাসেবক"
   ],
   [
    "It might just be a proposal.",
    "शायद यह सिर्फ़ एक प्रस्ताव हो।",
    "அது ஒரு பரிந்துரை மட்டுமே இருக்கலாம்.",
    "এটা শুধু একটা প্রস্তাবও হতে পারে।",
    "proposal",
    "प्रस्ताव",
    "பரிந்துரை",
    "প্রস্তাব"
   ],
   [
    "The notice confirms only the proposal.",
    "सूचना में सिर्फ़ प्रस्ताव की पुष्टि हुई है।",
    "அறிவிப்பில் பரிந்துரை மட்டுமே உறுதி செய்யப்பட்டுள்ளது.",
    "বিজ্ঞপ্তিতে শুধু প্রস্তাবের কথাই নিশ্চিত করা হয়েছে।",
    "notice",
    "सूचना",
    "அறிவிப்பு",
    "বিজ্ঞপ্তি"
   ],
   [
    "Then let’s wait for a final decision.",
    "तो अंतिम निर्णय का इंतज़ार करते हैं।",
    "அப்படியானால் இறுதி முடிவுக்காகக் காத்திருப்போம்.",
    "তাহলে চূড়ান্ত সিদ্ধান্তের জন্য অপেক্ষা করি।",
    "final",
    "अंतिम",
    "இறுதி",
    "চূড়ান্ত"
   ]
  ],
  "message": [
   "I hear the bridge may close. The council has only confirmed repairs.",
   "सुना है कि पुल शायद बंद हो जाए। परिषद ने सिर्फ़ मरम्मत की पुष्टि की है।",
   "பாலம் மூடப்படலாம் என்று கேள்விப்பட்டேன். மன்றம் உறுதி செய்தது பழுது பார்க்கும் பணியை மட்டும்தான்.",
   "শুনেছি সেতু বন্ধ হতে পারে। পরিষদ শুধু মেরামতের কথা নিশ্চিত করেছে।",
   "What remains unconfirmed?",
   "Closure",
   "Repairs",
   "Both claims"
  ]
 },
 {
  "title": "A public meeting",
  "goal": "Challenge a conclusion without dismissing the evidence.",
  "focus": "Limits on claims",
  "notes": [
   null,
   "सिर्फ़ limits the phrase that follows. ही focuses the preceding phrase. नतीजा निकालना means to draw a conclusion, not to remove a result literally.",
   "மட்டும் limits the preceding item. In மட்டுமே the final ஏ adds emphasis. The phrase அடிப்படையில் names the basis for an argument.",
   "শুধু limits what follows. The suffix ই emphasises the preceding item. ভিত্তিতে identifies what a conclusion rests on."
  ],
  "q": "What is missing from the survey?",
  "answers": [
   "Views from other areas",
   "A larger office",
   "The price of a ticket"
  ],
  "challenge": "Defend a survey with a small sample. Acknowledge a limitation and propose a fairer comparison.",
  "turns": [
   [
    "The survey shows that people prefer cars.",
    "सर्वेक्षण बताता है कि लोग कार पसंद करते हैं।",
    "மக்கள் காரை விரும்புவதாகக் கணக்கெடுப்பு காட்டுகிறது.",
    "সমীক্ষায় দেখা যাচ্ছে মানুষ গাড়ি পছন্দ করেন।",
    "survey",
    "सर्वेक्षण",
    "கணக்கெடுப்பு",
    "সমীক্ষা"
   ],
   [
    "Who took part in it?",
    "इसमें किसने हिस्सा लिया?",
    "இதில் யார் பங்கேற்றார்கள்?",
    "এতে কারা অংশ নিয়েছিলেন?",
    "took part",
    "हिस्सा लिया",
    "பங்கேற்றார்கள்",
    "অংশ নিয়েছিলেন"
   ],
   [
    "Only residents of this area.",
    "सिर्फ़ इस इलाक़े के निवासी।",
    "இந்தப் பகுதி மக்கள் மட்டுமே.",
    "শুধু এই এলাকার বাসিন্দারা।",
    "residents",
    "निवासी",
    "மக்கள்",
    "বাসিন্দারা"
   ],
   [
    "Can we draw a conclusion about the whole city from that?",
    "क्या इससे पूरे शहर के बारे में नतीजा निकाल सकते हैं?",
    "இதன் அடிப்படையில் முழு நகரத்தைப் பற்றியும் முடிவு செய்ய முடியுமா?",
    "এর ভিত্তিতে কি গোটা শহর সম্পর্কে সিদ্ধান্ত নেওয়া যায়?",
    "whole city",
    "पूरा शहर",
    "முழு நகரம்",
    "গোটা শহর"
   ],
   [
    "Perhaps the sample was too narrow.",
    "शायद नमूना बहुत सीमित था।",
    "ஒருவேளை மாதிரி மிகவும் குறுகியதாக இருந்திருக்கலாம்.",
    "হয়তো নমুনা খুব সীমিত ছিল।",
    "sample",
    "नमूना",
    "மாதிரி",
    "নমুনা"
   ],
   [
    "Let’s include other areas before making a recommendation.",
    "सिफ़ारिश करने से पहले दूसरे इलाक़े भी शामिल करें।",
    "பரிந்துரைக்கும் முன் மற்ற பகுதிகளையும் சேர்ப்போம்.",
    "সুপারিশ করার আগে অন্য এলাকাগুলোও অন্তর্ভুক্ত করি।",
    "recommendation",
    "सिफ़ारिश",
    "பரிந்துரை",
    "সুপারিশ"
   ]
  ],
  "message": [
   "We only interviewed passengers in the morning. We cannot speak for night workers.",
   "हमने सिर्फ़ सुबह यात्रियों से बात की। रात की पाली वालों की ओर से हम नहीं बोल सकते।",
   "காலையில் மட்டும் பயணிகளிடம் பேசினோம். இரவில் வேலை செய்பவர்கள் சார்பாக நாம் பேச முடியாது.",
   "আমরা শুধু সকালে যাত্রীদের সঙ্গে কথা বলেছি। রাতের কর্মীদের হয়ে আমরা বলতে পারি না।",
   "What limits this evidence?",
   "The survey time",
   "The ticket price",
   "The interview language"
  ]
 },
 {
  "title": "Mediating a dispute",
  "goal": "Summarise both sides and propose a balanced solution.",
  "focus": "Parallel contrasts",
  "notes": [
   null,
   "एक ओर and दूसरी ओर frame two perspectives. Use भी after each item to include both. Repeating the same verb structure helps listeners follow the contrast.",
   "ஒருபுறம் and மறுபுறம் balance perspectives. Adding உம் to both nouns includes both groups, as in கடைகளும் வீடுகளும்.",
   "একদিকে and অন্যদিকে frame opposing views. Pair ও with each group to mean both. Use অথচ to signal an unexpected contrast."
  ],
  "q": "What compromise is proposed?",
  "answers": [
   "Separate delivery hours",
   "A permanent ban",
   "Moving residents away"
  ],
  "challenge": "Represent the shopkeepers. Restate the residents’ concern fairly and propose a compromise with a review date.",
  "turns": [
   [
    "Why are residents opposing deliveries?",
    "निवासी सामान की आपूर्ति का विरोध क्यों कर रहे हैं?",
    "சரக்கு விநியோகத்தை மக்கள் ஏன் எதிர்க்கிறார்கள்?",
    "বাসিন্দারা পণ্য সরবরাহের বিরোধিতা করছেন কেন?",
    "opposition",
    "विरोध",
    "எதிர்ப்பு",
    "বিরোধিতা"
   ],
   [
    "On one hand, the shops need supplies.",
    "एक ओर दुकानों को सामान चाहिए।",
    "ஒருபுறம் கடைகளுக்குப் பொருட்கள் தேவை.",
    "একদিকে দোকানগুলোর পণ্য দরকার।",
    "on one hand",
    "एक ओर",
    "ஒருபுறம்",
    "একদিকে"
   ],
   [
    "On the other, families need quiet.",
    "दूसरी ओर परिवारों को शांति चाहिए।",
    "மறுபுறம் குடும்பங்களுக்கு அமைதி தேவை.",
    "অন্যদিকে পরিবারগুলোর শান্তি দরকার।",
    "quiet",
    "शांति",
    "அமைதி",
    "শান্তি"
   ],
   [
    "Both concerns are reasonable.",
    "दोनों चिंताएँ जायज़ हैं।",
    "இரு தரப்பினரின் கவலைகளும் நியாயமானவை.",
    "দুই পক্ষের উদ্বেগই যুক্তিসঙ্গত।",
    "reasonable",
    "जायज़",
    "நியாயமான",
    "যুক্তিসঙ্গত"
   ],
   [
    "What compromise would you suggest?",
    "आप क्या समझौता सुझाएँगे?",
    "என்ன சமரசத்தைப் பரிந்துரைப்பீர்கள்?",
    "আপনি কী আপসের প্রস্তাব দেবেন?",
    "compromise",
    "समझौता",
    "சமரசம்",
    "আপস"
   ],
   [
    "Let’s set aside specific hours for deliveries.",
    "सामान पहुँचाने के लिए अलग समय तय करें।",
    "சரக்கு விநியோகத்திற்குத் தனி நேரம் ஒதுக்குவோம்.",
    "পণ্য সরবরাহের জন্য আলাদা সময় ঠিক করি।",
    "set aside",
    "तय करें",
    "ஒதுக்குவோம்",
    "আলাদা রাখি"
   ]
  ],
  "message": [
   "Longer hours help customers, but without extra staff the burden falls on existing workers.",
   "एक ओर लंबे समय तक दुकान खुलने से ग्राहकों को लाभ है, दूसरी ओर नए कर्मचारी न रखने से पुराने कर्मचारियों पर बोझ बढ़ेगा।",
   "கூடுதல் நேரம் கடை திறந்திருப்பது வாடிக்கையாளர்களுக்கு உதவும். மறுபுறம் புதிய ஆட்கள் இல்லாமல் தற்போதைய ஊழியர்களின் சுமை அதிகரிக்கும்.",
   "একদিকে বেশি সময় দোকান খোলা থাকলে ক্রেতাদের সুবিধা হয়। অন্যদিকে নতুন কর্মী না নিলে বর্তমান কর্মীদের চাপ বাড়ে।",
   "Which change could address both interests?",
   "Hire more staff",
   "Extend hours alone",
   "Reduce staff"
  ]
 },
 {
  "title": "Reading between the lines",
  "goal": "Respond to an indirect refusal without pressuring someone.",
  "focus": "Register and implication",
  "notes": [
   null,
   "The conditional हो सके तो softens a request. देखेंगे can mean a real promise to consider something or a polite hesitation. Check before treating it as consent.",
   "பார்க்கலாம் can be a suggestion to consider something or a way to delay agreement. வேண்டுமென்றால் offers a choice. Tone and relationship matter.",
   "দেখা যাক leaves the outcome open. চাইলে offers a choice. Compare a firm আসব with the much less definite চেষ্টা করব."
  ],
  "q": "What did the guest actually promise?",
  "answers": [
   "To try",
   "To attend for sure",
   "To bring another person"
  ],
  "challenge": "A senior colleague gives a vague answer about a deadline. Clarify politely, then paraphrase the same exchange for a close friend.",
  "turns": [
   [
    "Will you definitely come on Saturday?",
    "क्या आप शनिवार को ज़रूर आएँगे?",
    "சனிக்கிழமை கண்டிப்பாக வருவீர்களா?",
    "শনিবার কি আপনি নিশ্চয়ই আসবেন?",
    "definitely",
    "ज़रूर",
    "கண்டிப்பாக",
    "নিশ্চয়ই"
   ],
   [
    "I’ll try, but I can’t promise.",
    "कोशिश करूँगी, पर वादा नहीं कर सकती।",
    "முயற்சி செய்கிறேன், ஆனால் உறுதி அளிக்க முடியாது.",
    "চেষ্টা করব, তবে কথা দিতে পারছি না।",
    "try",
    "कोशिश",
    "முயற்சி",
    "চেষ্টা"
   ],
   [
    "Should I reserve a place for you?",
    "क्या मैं आपके लिए जगह रखूँ?",
    "உங்களுக்காக ஓர் இடம் ஒதுக்கட்டுமா?",
    "আপনার জন্য কি জায়গা রাখব?",
    "place",
    "जगह",
    "இடம்",
    "জায়গা"
   ],
   [
    "Please don’t change your plans on my account.",
    "मेरी वजह से अपनी योजना मत बदलिए।",
    "எனக்காக உங்கள் திட்டத்தை மாற்ற வேண்டாம்.",
    "আমার জন্য আপনার পরিকল্পনা বদলাবেন না।",
    "on my account",
    "मेरी वजह से",
    "எனக்காக",
    "আমার জন্য"
   ],
   [
    "Would another day suit you better?",
    "क्या कोई और दिन आपके लिए बेहतर रहेगा?",
    "வேறு நாள் உங்களுக்கு வசதியாக இருக்குமா?",
    "অন্য দিন কি আপনার বেশি সুবিধা হবে?",
    "another day",
    "और दिन",
    "வேறு நாள்",
    "অন্য দিন"
   ],
   [
    "Possibly. Let me check and get back to you.",
    "शायद। देखकर आपको बताती हूँ।",
    "இருக்கலாம். பார்த்துவிட்டுச் சொல்கிறேன்.",
    "হয়তো। দেখে আপনাকে জানাচ্ছি।",
    "possibly",
    "शायद",
    "இருக்கலாம்",
    "হয়তো"
   ]
  ],
  "message": [
   "They said they would see. I would confirm again before printing their name.",
   "उन्होंने कहा कि देखेंगे। उनका नाम छापने से पहले मैं फिर से पूछूँगी।",
   "பார்க்கலாம் என்று சொன்னார். அவருடைய பெயரை அச்சிடும் முன் மறுபடியும் கேட்பேன்.",
   "উনি বলেছেন দেখবেন। ওঁর নাম ছাপার আগে আমি আবার জিজ্ঞেস করব।",
   "What is the safest interpretation?",
   "Consent is unclear",
   "Permission was explicit",
   "They demanded publication"
  ]
 },
 {
  "title": "Defending a proposal",
  "goal": "Weigh trade-offs, revise a claim and define success.",
  "focus": "Purpose and consequence",
  "notes": [
   null,
   "ताकि introduces a purpose and is often followed by a subjunctive such as मिल सके. इसलिए introduces a result or reasoned conclusion. Switching them changes the argument.",
   "The ending வதற்காக names a purpose. இதனால் introduces a consequence. In கிடைக்கும்படி the desired outcome shapes how an action is done.",
   "যাতে introduces the intended outcome. তাই gives a conclusion. The verb পারে in যাতে সবাই আসতে পারে expresses the possibility you want to create."
  ],
  "q": "What would justify continuing the trial?",
  "answers": [
   "More visits without higher costs",
   "A larger building",
   "Fewer volunteers"
  ],
  "challenge": "Pitch a different use for the same budget. Respond to two objections, revise one detail and explain how you would measure success.",
  "turns": [
   [
    "Why should the library open later?",
    "पुस्तकालय देर तक क्यों खुला रहना चाहिए?",
    "நூலகம் ஏன் அதிக நேரம் திறந்திருக்க வேண்டும்?",
    "লাইব্রেরি কেন আরও রাত পর্যন্ত খোলা রাখা উচিত?",
    "should",
    "चाहिए",
    "வேண்டும்",
    "উচিত"
   ],
   [
    "So that people who work can visit too.",
    "ताकि काम करने वाले लोग भी आ सकें।",
    "வேலை செய்பவர்களும் வருவதற்காக.",
    "যাতে কর্মজীবী মানুষও আসতে পারেন।",
    "people who work",
    "काम करने वाले लोग",
    "வேலை செய்பவர்கள்",
    "কর্মজীবী মানুষ"
   ],
   [
    "But the budget is limited.",
    "लेकिन बजट सीमित है।",
    "ஆனால் நிதி குறைவாக இருக்கிறது.",
    "কিন্তু বাজেট সীমিত।",
    "budget",
    "बजट",
    "நிதி",
    "বাজেট"
   ],
   [
    "Then let’s try just two evenings a week.",
    "तो हफ़्ते में सिर्फ़ दो शाम आज़माकर देखें।",
    "அப்படியானால் வாரத்தில் இரண்டு மாலைகள் மட்டும் முயன்று பார்ப்போம்.",
    "তাহলে সপ্তাহে শুধু দুটো সন্ধ্যায় চেষ্টা করে দেখি।",
    "a week",
    "हफ़्ते में",
    "வாரத்தில்",
    "সপ্তাহে"
   ],
   [
    "How would you judge the outcome?",
    "आप परिणाम का आकलन कैसे करेंगे?",
    "விளைவை எப்படி மதிப்பிடுவீர்கள்?",
    "ফলাফল কীভাবে মূল্যায়ন করবেন?",
    "assess",
    "आकलन",
    "மதிப்பிடு",
    "মূল্যায়ন"
   ],
   [
    "If visits rise without costs increasing, we should continue.",
    "अगर खर्च बढ़े बिना पाठकों की संख्या बढ़े तो इसे जारी रखना चाहिए।",
    "செலவு அதிகரிக்காமல் வருகை அதிகரித்தால் தொடர வேண்டும்.",
    "খরচ না বাড়িয়ে পাঠকসংখ্যা বাড়লে চালিয়ে যাওয়া উচিত।",
    "continue",
    "जारी रखना",
    "தொடர",
    "চালিয়ে যাওয়া"
   ]
  ],
  "message": [
   "We extended the trial so rural families could participate. As a result, costs rose too.",
   "हमने परीक्षण की अवधि बढ़ाई ताकि गाँव के परिवार भाग ले सकें। इसलिए खर्च भी बढ़ा।",
   "கிராமக் குடும்பங்கள் பங்கேற்கச் சோதனைக் காலத்தை நீட்டித்தோம். அதனால் செலவும் அதிகரித்தது.",
   "গ্রামের পরিবারগুলো যাতে অংশ নিতে পারে তাই পরীক্ষার সময় বাড়ালাম। ফলে খরচও বেড়েছে।",
   "What was the intended outcome?",
   "Wider participation",
   "Higher costs",
   "A shorter trial"
  ]
 }
]
if(typeof module!=="undefined")module.exports=scenes
