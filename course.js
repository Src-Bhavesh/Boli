const course = [
  [
    'First words',
    [
      ['Hello', 'नमस्ते', 'வணக்கம்', 'নমস্কার'],
      ['Thank you', 'धन्यवाद', 'நன்றி', 'ধন্যবাদ'],
      ['Yes', 'हाँ', 'ஆம்', 'হ্যাঁ'],
      ['No', 'नहीं', 'இல்லை', 'না'],
    ],
  ],
  [
    'At the café',
    [
      ['Water', 'पानी', 'தண்ணீர்', 'জল'],
      ['Tea', 'चाय', 'தேநீர்', 'চা'],
      ['Milk', 'दूध', 'பால்', 'দুধ'],
      ['Rice (cooked)', 'चावल', 'சோறு', 'ভাত'],
    ],
  ],
  [
    'Getting around',
    [
      ['Where is the station?', 'स्टेशन कहाँ है?', 'நிலையம் எங்கே?', 'স্টেশন কোথায়?'],
      ['Turn left', 'बाएँ मुड़िए', 'இடப்பக்கம் திரும்புங்கள்', 'বাঁ দিকে ঘুরুন'],
      ['Go straight', 'सीधे जाइए', 'நேராகச் செல்லுங்கள்', 'সোজা যান'],
      ['Stop here', 'यहाँ रुकिए', 'இங்கே நிறுத்துங்கள்', 'এখানে থামুন'],
    ],
  ],
]

course.push(
  ...[
    [
      'Introducing yourself',
      [
        ['What is your name?', 'आपका नाम क्या है?', 'உங்கள் பெயர் என்ன?', 'আপনার নাম কী?'],
        ['My name is Riya.', 'मेरा नाम रिया है।', 'என் பெயர் ரியா.', 'আমার নাম রিয়া।'],
        ['Where are you from?', 'आप कहाँ से हैं?', 'நீங்கள் எங்கிருந்து வருகிறீர்கள்?', 'আপনি কোথা থেকে এসেছেন?'],
        ['I am from Delhi.', 'मैं दिल्ली से हूँ।', 'நான் டெல்லியைச் சேர்ந்தவர்.', 'আমি দিল্লি থেকে এসেছি।'],
      ],
    ],
    [
      'Ask for help',
      [
        ['Please speak slowly.', 'कृपया धीरे बोलिए।', 'தயவுசெய்து மெதுவாகப் பேசுங்கள்.', 'দয়া করে আস্তে বলুন।'],
        ['Please say that again.', 'कृपया फिर से कहिए।', 'மீண்டும் சொல்லுங்கள்.', 'আবার বলুন।'],
        ['I did not understand.', 'मुझे समझ नहीं आया।', 'எனக்குப் புரியவில்லை.', 'আমি বুঝতে পারিনি।'],
        ['What does this mean?', 'इसका मतलब क्या है?', 'இதற்கு என்ன அர்த்தம்?', 'এর মানে কী?'],
      ],
    ],
    [
      'Counting to four',
      [
        ['One', 'एक', 'ஒன்று', 'এক'],
        ['Two', 'दो', 'இரண்டு', 'দুই'],
        ['Three', 'तीन', 'மூன்று', 'তিন'],
        ['Four', 'चार', 'நான்கு', 'চার'],
      ],
    ],
    [
      'At the market',
      [
        ['How much is this?', 'यह कितने का है?', 'இது எவ்வளவு?', 'এটার দাম কত?'],
        ['It is expensive.', 'यह महँगा है।', 'இதன் விலை அதிகம்.', 'এটার দাম বেশি।'],
        ['Please reduce the price.', 'दाम कम कीजिए।', 'விலையைக் குறையுங்கள்.', 'দাম কমান।'],
        ['Give me two.', 'मुझे दो दीजिए।', 'எனக்கு இரண்டு கொடுங்கள்.', 'আমাকে দুটো দিন।'],
      ],
    ],
    [
      'Ordering lunch',
      [
        ['I am hungry.', 'मुझे भूख लगी है।', 'எனக்குப் பசிக்கிறது.', 'আমার খিদে পেয়েছে।'],
        ['Please bring the menu.', 'मेन्यू लाइए।', 'உணவுப் பட்டியலைக் கொண்டு வாருங்கள்.', 'মেনুটা আনুন।'],
        ['I want rice.', 'मुझे चावल चाहिए।', 'எனக்குச் சோறு வேண்டும்.', 'আমার ভাত চাই।'],
        ['Please bring the bill.', 'बिल लाइए।', 'பில்லைக் கொண்டு வாருங்கள்.', 'বিলটা আনুন।'],
      ],
    ],
    [
      'On the bus',
      [
        ['Where is the bus stop?', 'बस स्टॉप कहाँ है?', 'பேருந்து நிறுத்தம் எங்கே?', 'বাসস্টপ কোথায়?'],
        ['One ticket, please.', 'एक टिकट दीजिए।', 'ஒரு பயணச்சீட்டு கொடுங்கள்.', 'একটা টিকিট দিন।'],
        ['Is this my stop?', 'क्या यह मेरा स्टॉप है?', 'இது என் நிறுத்தமா?', 'এটা কি আমার স্টপ?'],
        ['I will get off here.', 'मैं यहाँ उतरूँगा।', 'நான் இங்கே இறங்குவேன்.', 'আমি এখানে নামব।'],
      ],
    ],
    [
      'Making plans',
      [
        ['Today', 'आज', 'இன்று', 'আজ'],
        ['Tomorrow', 'कल', 'நாளை', 'আগামীকাল'],
        ['What time is it?', 'कितने बजे हैं?', 'மணி என்ன?', 'কটা বাজে?'],
        ['Let us meet at five.', 'पाँच बजे मिलते हैं।', 'ஐந்து மணிக்குச் சந்திப்போம்.', 'পাঁচটায় দেখা করি।'],
      ],
    ],
    [
      'My family',
      [
        ['This is my mother.', 'यह मेरी माँ हैं।', 'இவர் என் அம்மா.', 'ইনি আমার মা।'],
        ['This is my father.', 'यह मेरे पिता हैं।', 'இவர் என் அப்பா.', 'ইনি আমার বাবা।'],
        [
          'I have an older sister.',
          'मेरी एक बड़ी बहन है।',
          'எனக்கு ஒரு அக்கா இருக்கிறார்.',
          'আমার একজন দিদি আছে।',
        ],
        [
          'How is your family?',
          'आपके घर में सब कैसे हैं?',
          'உங்கள் வீட்டில் எல்லோரும் எப்படி இருக்கிறார்கள்?',
          'আপনার বাড়ির সবাই কেমন আছেন?',
        ],
      ],
    ],
    [
      'Around the house',
      [
        ['Door', 'दरवाज़ा', 'கதவு', 'দরজা'],
        ['Window', 'खिड़की', 'சன்னல்', 'জানালা'],
        ['Please open the door.', 'दरवाज़ा खोलिए।', 'கதவைத் திறக்கவும்.', 'দরজা খুলুন।'],
        ['Please close the window.', 'खिड़की बंद कीजिए।', 'சன்னலை மூடவும்.', 'জানালা বন্ধ করুন।'],
      ],
    ],
    [
      'Colours and clothes',
      [
        ['Red shirt', 'लाल कमीज़', 'சிவப்புச் சட்டை', 'লাল জামা'],
        ['Blue bag', 'नीला बैग', 'நீலப் பை', 'নীল ব্যাগ'],
        ['Green leaf', 'हरा पत्ता', 'பச்சை இலை', 'সবুজ পাতা'],
        ['Yellow flower', 'पीला फूल', 'மஞ்சள் பூ', 'হলুদ ফুল'],
      ],
    ],
    [
      'Weather report',
      [
        ['It is raining.', 'बारिश हो रही है।', 'மழை பெய்கிறது.', 'বৃষ্টি হচ্ছে।'],
        ['It is hot today.', 'आज गर्मी है।', 'இன்று வெயில் அதிகம்.', 'আজ গরম পড়েছে।'],
        ['It is cold.', 'ठंड है।', 'குளிராக இருக்கிறது.', 'ঠান্ডা পড়েছে।'],
        ['Take an umbrella.', 'छाता ले जाइए।', 'குடை எடுத்துச் செல்லுங்கள்.', 'ছাতা নিয়ে যান।'],
      ],
    ],
    [
      'How you feel',
      [
        ['How are you?', 'आप कैसे हैं?', 'நீங்கள் எப்படி இருக்கிறீர்கள்?', 'আপনি কেমন আছেন?'],
        ['I am fine.', 'मैं ठीक हूँ।', 'நான் நலமாக இருக்கிறேன்.', 'আমি ভালো আছি।'],
        ['I am happy.', 'मैं खुश हूँ।', 'நான் மகிழ்ச்சியாக இருக்கிறேன்.', 'আমি খুশি।'],
        ['I am sleepy.', 'मुझे नींद आ रही है।', 'எனக்குத் தூக்கம் வருகிறது.', 'আমার ঘুম পাচ্ছে।'],
      ],
    ],
    [
      'What you like',
      [
        ['I like tea.', 'मुझे चाय पसंद है।', 'எனக்குத் தேநீர் பிடிக்கும்.', 'আমার চা ভালো লাগে।'],
        [
          'I do not like coffee.',
          'मुझे कॉफ़ी पसंद नहीं है।',
          'எனக்குக் காபி பிடிக்காது.',
          'আমার কফি ভালো লাগে না।',
        ],
        [
          'Do you like music?',
          'क्या आपको संगीत पसंद है?',
          'உங்களுக்கு இசை பிடிக்குமா?',
          'আপনার কি গান ভালো লাগে?',
        ],
        [
          'I love books.',
          'मुझे किताबें बहुत पसंद हैं।',
          'எனக்குப் புத்தகங்கள் மிகவும் பிடிக்கும்.',
          'আমার বই খুব ভালো লাগে।',
        ],
      ],
    ],
    [
      'Daily routines',
      [
        ['I wake up early.', 'मैं जल्दी उठती हूँ।', 'நான் சீக்கிரம் எழுகிறேன்.', 'আমি তাড়াতাড়ি উঠি।'],
        ['I drink tea.', 'मैं चाय पीती हूँ।', 'நான் தேநீர் குடிக்கிறேன்.', 'আমি চা খাই।'],
        ['I read a book.', 'मैं एक किताब पढ़ती हूँ।', 'நான் ஒரு புத்தகம் படிக்கிறேன்.', 'আমি একটা বই পড়ি।'],
        [
          'I go to sleep at ten.',
          'मैं दस बजे सोती हूँ।',
          'நான் பத்து மணிக்குத் தூங்குகிறேன்.',
          'আমি দশটায় ঘুমাতে যাই।',
        ],
      ],
    ],
    [
      'Where things are',
      [
        ['Where is the bag?', 'बैग कहाँ है?', 'பை எங்கே?', 'ব্যাগটা কোথায়?'],
        ['It is on the table.', 'यह मेज़ पर है।', 'அது மேசையின் மேல் இருக்கிறது.', 'ওটা টেবিলের ওপর আছে।'],
        [
          'It is under the chair.',
          'यह कुर्सी के नीचे है।',
          'அது நாற்காலியின் கீழே இருக்கிறது.',
          'ওটা চেয়ারের নিচে আছে।',
        ],
        [
          'It is near the door.',
          'यह दरवाज़े के पास है।',
          'அது கதவுக்கு அருகில் இருக்கிறது.',
          'ওটা দরজার কাছে আছে।',
        ],
      ],
    ],
    [
      'What happened yesterday',
      [
        [
          'Yesterday I went to the market.',
          'कल मैं बाज़ार गई।',
          'நேற்று நான் சந்தைக்குச் சென்றேன்.',
          'গতকাল আমি বাজারে গিয়েছিলাম।',
        ],
        ['I bought fruit.', 'मैंने फल खरीदे।', 'நான் பழங்கள் வாங்கினேன்.', 'আমি ফল কিনলাম।'],
        ['I saw a friend.', 'मैंने एक दोस्त को देखा।', 'நான் ஒரு நண்பரைப் பார்த்தேன்.', 'আমি একজন বন্ধুকে দেখলাম।'],
        ['We came home.', 'हम घर आए।', 'நாங்கள் வீட்டிற்கு வந்தோம்.', 'আমরা বাড়ি ফিরলাম।'],
      ],
    ],
    [
      'Tomorrow’s journey',
      [
        ['I will leave tomorrow.', 'मैं कल निकलूँगी।', 'நான் நாளை புறப்படுவேன்.', 'আমি আগামীকাল রওনা হব।'],
        ['I will go by train.', 'मैं ट्रेन से जाऊँगी।', 'நான் ரயிலில் செல்வேன்.', 'আমি ট্রেনে যাব।'],
        ['We will meet there.', 'हम वहाँ मिलेंगे।', 'நாம் அங்கே சந்திப்போம்.', 'আমরা সেখানে দেখা করব।'],
        ['When will you return?', 'आप कब लौटेंगे?', 'நீங்கள் எப்போது திரும்புவீர்கள்?', 'আপনি কবে ফিরবেন?'],
      ],
    ],
    [
      'On the phone',
      [
        [
          'Can you hear me?',
          'क्या आपको मेरी आवाज़ आ रही है?',
          'என் குரல் கேட்கிறதா?',
          'আপনি কি আমার কথা শুনতে পাচ্ছেন?',
        ],
        [
          'I cannot hear you.',
          'मुझे आपकी आवाज़ नहीं आ रही है।',
          'உங்கள் குரல் கேட்கவில்லை.',
          'আমি আপনার কথা শুনতে পাচ্ছি না।',
        ],
        ['Send me a message.', 'मुझे संदेश भेजिए।', 'எனக்குச் செய்தி அனுப்புங்கள்.', 'আমাকে মেসেজ পাঠান।'],
        ['I will call later.', 'मैं बाद में फ़ोन करूँगी।', 'நான் பிறகு அழைப்பேன்.', 'আমি পরে ফোন করব।'],
      ],
    ],
    [
      'At the clinic',
      [
        ['I need a doctor.', 'मुझे डॉक्टर की ज़रूरत है।', 'எனக்கு மருத்துவர் தேவை.', 'আমার ডাক্তার দরকার।'],
        ['My head hurts.', 'मेरे सिर में दर्द है।', 'எனக்குத் தலை வலிக்கிறது.', 'আমার মাথা ব্যথা করছে।'],
        ['I have a fever.', 'मुझे बुखार है।', 'எனக்குக் காய்ச்சல் இருக்கிறது.', 'আমার জ্বর হয়েছে।'],
        ['Where is the pharmacy?', 'दवा की दुकान कहाँ है?', 'மருந்தகம் எங்கே?', 'ওষুধের দোকান কোথায়?'],
      ],
    ],
    [
      'School and work',
      [
        ['Where do you work?', 'आप कहाँ काम करते हैं?', 'நீங்கள் எங்கே வேலை செய்கிறீர்கள்?', 'আপনি কোথায় কাজ করেন?'],
        [
          'I work from home.',
          'मैं घर से काम करती हूँ।',
          'நான் வீட்டிலிருந்து வேலை செய்கிறேன்.',
          'আমি বাড়ি থেকে কাজ করি।',
        ],
        ['When is the class?', 'कक्षा कब है?', 'வகுப்பு எப்போது?', 'ক্লাস কখন?'],
        ['I cannot come today.', 'मैं आज नहीं आ सकती।', 'என்னால் இன்று வர முடியாது.', 'আমি আজ আসতে পারব না।'],
      ],
    ],
    [
      'Inviting a friend',
      [
        [
          'Are you free tomorrow?',
          'क्या आप कल खाली हैं?',
          'நாளை உங்களுக்கு நேரம் இருக்கிறதா?',
          'আগামীকাল কি আপনার সময় আছে?',
        ],
        ['Let us watch a film.', 'फ़िल्म देखते हैं।', 'திரைப்படம் பார்க்கலாம்.', 'চলুন সিনেমা দেখি।'],
        ['That is a good idea.', 'यह अच्छा विचार है।', 'அது நல்ல யோசனை.', 'এটা ভালো বুদ্ধি।'],
        ['Maybe next time.', 'शायद अगली बार।', 'அடுத்த முறை பார்க்கலாம்.', 'হয়তো পরের বার।'],
      ],
    ],
    [
      'Making comparisons',
      [
        ['This road is shorter.', 'यह रास्ता छोटा है।', 'இந்தப் பாதை குறுகியது.', 'এই পথটা ছোট।'],
        [
          'The train is faster than the bus.',
          'ट्रेन बस से तेज़ है।',
          'பேருந்தை விட ரயில் வேகமானது.',
          'বাসের চেয়ে ট্রেন দ্রুত চলে।',
        ],
        [
          'This ticket is cheaper.',
          'यह टिकट सस्ता है।',
          'இந்தப் பயணச்சீட்டின் விலை குறைவு.',
          'এই টিকিটটা সস্তা।',
        ],
        ['Which is better?', 'कौन सा बेहतर है?', 'எது சிறந்தது?', 'কোনটা ভালো?'],
      ],
    ],
    [
      'Reasons and choices',
      [
        ['Why are you late?', 'आप देर से क्यों आए?', 'நீங்கள் ஏன் தாமதமாக வந்தீர்கள்?', 'আপনি দেরি করে এলেন কেন?'],
        ['Because it was raining.', 'क्योंकि बारिश हो रही थी।', 'ஏனென்றால் மழை பெய்தது.', 'কারণ বৃষ্টি হচ্ছিল।'],
        [
          'I was tired, so I rested.',
          'मैं थकी थी, इसलिए मैंने आराम किया।',
          'நான் சோர்வாக இருந்ததால் ஓய்வெடுத்தேன்.',
          'আমি ক্লান্ত ছিলাম, তাই বিশ্রাম নিলাম।',
        ],
        [
          'I wanted to go, but I was busy.',
          'मैं जाना चाहती थी, लेकिन मैं व्यस्त थी।',
          'நான் செல்ல விரும்பினேன், ஆனால் வேலை இருந்தது.',
          'আমি যেতে চেয়েছিলাম, কিন্তু ব্যস্ত ছিলাম।',
        ],
      ],
    ],
    [
      'What if?',
      [
        [
          'If it rains, we will stay home.',
          'अगर बारिश हुई तो हम घर पर रहेंगे।',
          'மழை பெய்தால் நாம் வீட்டில் இருப்போம்.',
          'বৃষ্টি হলে আমরা বাড়িতে থাকব।',
        ],
        [
          'Call me if you need help.',
          'अगर मदद चाहिए तो मुझे फ़ोन कीजिए।',
          'உதவி தேவைப்பட்டால் என்னை அழையுங்கள்.',
          'সাহায্য লাগলে আমাকে ফোন করুন।',
        ],
        ['If you have time, come over.', 'समय हो तो आइए।', 'நேரம் இருந்தால் வாருங்கள்.', 'সময় থাকলে আসুন।'],
        [
          'What happens if we miss the train?',
          'अगर ट्रेन छूट गई तो क्या होगा?',
          'ரயிலைத் தவறவிட்டால் என்ன ஆகும்?',
          'ট্রেন ছুটে গেলে কী হবে?',
        ],
      ],
    ],
    [
      'Sharing an opinion',
      [
        ['What do you think?', 'आप क्या सोचते हैं?', 'நீங்கள் என்ன நினைக்கிறீர்கள்?', 'আপনি কী মনে করেন?'],
        ['I agree with you.', 'मैं आपसे सहमत हूँ।', 'உங்கள் கருத்தை ஏற்கிறேன்.', 'আমি আপনার সঙ্গে একমত।'],
        ['I think differently.', 'मेरी राय अलग है।', 'என் கருத்து வேறு.', 'আমার মত আলাদা।'],
        [
          'Can you give an example?',
          'क्या आप एक उदाहरण दे सकते हैं?',
          'ஒரு உதாரணம் சொல்ல முடியுமா?',
          'আপনি কি একটা উদাহরণ দিতে পারেন?',
        ],
      ],
    ],
    [
      'A lost bag',
      [
        [
          'I left my bag on the bus.',
          'मैं अपना बैग बस में भूल गई।',
          'நான் என் பையைப் பேருந்தில் மறந்துவிட்டேன்.',
          'আমি বাসে আমার ব্যাগ ফেলে এসেছিলাম।',
        ],
        [
          'A student found it.',
          'एक छात्र को वह मिला।',
          'ஒரு மாணவர் அதைக் கண்டெடுத்தார்.',
          'একজন ছাত্র সেটা খুঁজে পেল।',
        ],
        ['He called me.', 'उसने मुझे फ़ोन किया।', 'அவர் என்னை அழைத்தார்.', 'সে আমাকে ফোন করল।'],
        ['I thanked him.', 'मैंने उसे धन्यवाद दिया।', 'நான் அவருக்கு நன்றி சொன்னேன்.', 'আমি তাকে ধন্যবাদ জানালাম।'],
      ],
    ],
    [
      'Find a compromise',
      [
        [
          'Can we change the time?',
          'क्या हम समय बदल सकते हैं?',
          'நாம் நேரத்தை மாற்றலாமா?',
          'আমরা কি সময় বদলাতে পারি?',
        ],
        [
          'Six is too early for me.',
          'मेरे लिए छह बजे बहुत जल्दी है।',
          'எனக்கு ஆறு மணி மிகவும் சீக்கிரம்.',
          'আমার জন্য ছটা খুব তাড়াতাড়ি।',
        ],
        ['How about seven?', 'सात बजे कैसा रहेगा?', 'ஏழு மணி எப்படி இருக்கும்?', 'সাতটা হলে কেমন হয়?'],
        [
          'All right, see you then.',
          'ठीक है, तब मिलते हैं।',
          'சரி, அப்போது சந்திப்போம்.',
          'ঠিক আছে, তখন দেখা হবে।',
        ],
      ],
    ],
  ],
)
const tips = [
  'Use a greeting to open the conversation and thank someone to close it.',
  'Choose a drink, then ask for it at the café.',
  'Give one direction at a time and pause between steps.',
  'Swap the name and city to introduce yourself.',
  'Ask someone to slow down before switching to English.',
  'Count four objects aloud, then count backwards.',
  'Practise asking the price before deciding to buy.',
  'Listen for the repeated form in the two requests.',
  'Imagine a journey. Buy a ticket and check where to get off.',
  'Change just the day and keep the rest of the plan.',
  'Notice how the words for my and your fit around family names.',
  'Point at objects at home as you name them.',
  'Say the colour before the object, then try a different pairing.',
  'Describe what you see outside your window.',
  'Combine a question about feelings with a reason.',
  'Turn a positive preference into a negative one.',
  'Describe an ordinary day in the present tense.',
  'Use the same subject with three different locations.',
  'Track a trip through four completed actions.',
  'Use future forms to explain a plan.',
  'Repair a conversation when the connection is poor.',
  'Use a short request and describe a symptom.',
  'Ask for information and explain an absence.',
  'Build a friendly invitation, then accept or decline.',
  'Compare two journeys using distance, speed and cost.',
  'Join a situation and its consequence.',
  'Imagine a different outcome by changing the condition.',
  'Give an opinion and invite a different view.',
  'Retell this short story in order without looking.',
  'Negotiate a new plan and confirm the result.',
]
const chapters = [
  'First conversations',
  'Everyday errands',
  'Home & family',
  'Daily life',
  'Out in the world',
  'Tell your story',
]
const scriptSets = [
  null,
  [
    'Devanagari',
    'अ आ इ ई उ ऊ ए ऐ ओ औ',
    'क ख ग घ च छ ज झ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह',
    'क का कि की कु कू के कै को कौ',
    'In कि the short i mark appears on the left but sounds after the consonant. Compare कि and की.',
  ],
  [
    'Tamil',
    'அ ஆ இ ஈ உ ஊ எ ஏ ஐ ஒ ஓ ஔ',
    'க ங ச ஞ ட ண த ந ப ம ய ர ல வ ழ ள ற ன',
    'க கா கி கீ கு கூ கெ கே கை கொ கோ கௌ',
    'Look for the dot above க். It removes the vowel from க. Compare கல் and கால்.',
  ],
  [
    'Bengali',
    'অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ',
    'ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন প ফ ব ভ ম য র ল শ ষ স হ',
    'ক কা কি কী কু কূ কে কৈ কো কৌ',
    'In কি the vowel sign appears on the left. Read the consonant first. Listen for how the vowel in ক differs from কা.',
  ],
]
const grammar = [
  null,
  [
    'आप is a respectful “you”. Try adding जी after a name. In a question, कहाँ means “where”.',
    'In मुझे चावल चाहिए, replace चावल with चाय or पानी to order something else. In the bus example उतरूँगा is masculine. A woman can use उतरूँगी.',
    'Notice मेरा नाम and मेरी माँ. The possessive changes with the thing or person named. हम means “we”.',
    'मैं चाय पीती हूँ follows subject, object, verb order. A masculine speaker can use पीता हूँ. Compare गई with गया for “went”.',
    'Look for नहीं in a negative sentence. Compare जा सकती हूँ and नहीं जा सकती. A masculine speaker can say जा सकता हूँ.',
    'अगर introduces a condition and तो introduces its result. Try replacing the second half of the rain example with हम नहीं जाएँगे।',
  ],
  [
    'நீங்கள் is a respectful “you”. Notice the question word என்ன at the end of உங்கள் பெயர் என்ன?',
    'Add வேண்டும் after the item to say you want it. Compare தேநீர் வேண்டும் with சோறு வேண்டும்.',
    'என் means “my”. Compare என் அம்மா and என் அப்பா. Use இவர் to introduce someone respectfully.',
    'Read நான் தேநீர் குடிக்கிறேன் as “I / tea / drink”. The verb usually comes last. Compare the past சென்றேன் with the future செல்வேன்.',
    'Compare இன்று வர முடியாது with இன்று வர முடியும். The ending changes “cannot” to “can”.',
    'The ending in பெய்தால் expresses a condition. Compare மழை பெய்கிறது with மழை பெய்தால், “if it rains”.',
  ],
  [
    'আপনি is a respectful “you”. Compare আপনার নাম with আমার নাম, “your name” and “my name”.',
    'Place চাই after the item you want. Replace ভাত in আমার ভাত চাই with চা.',
    'আমার means “my”. Compare আমার মা and আমার বাবা. Use ইনি to introduce a person respectfully.',
    'আমি একটা বই পড়ি follows “I / a book / read”. Compare যাই, “I go”, with যাব, “I will go”.',
    'না can follow the verb to make a negative sentence. Compare পারব and পারব না.',
    'হলে signals a condition. Compare বৃষ্টি হচ্ছে with বৃষ্টি হলে, “if it rains”.',
  ],
]
const stories = [
  [3, 'Where is Riya from?', ['Delhi', 'Mumbai', 'Kolkata']],
  [8, 'How many tickets does the passenger request?', ['One', 'Two', 'Three']],
  [13, 'What should you take outside?', ['An umbrella', 'A ticket', 'A book']],
  [18, 'What did the narrator buy?', ['Fruit', 'A shirt', 'Tea']],
  [20, 'What will the speaker do later?', ['Call back', 'Take a train', 'See a doctor']],
  [28, 'Who found the missing bag?', ['A student', 'A driver', 'A shopkeeper']],
]
// One transfer task per chapter. Each asks for a new use of a taught pattern.
const transfer = [
  ['My name is Ravi.', 'मेरा नाम रवि है।', 'என் பெயர் ரவி.', 'আমার নাম রবি।'],
  ['I want tea.', 'मुझे चाय चाहिए।', 'எனக்குத் தேநீர் வேண்டும்.', 'আমার চা চাই।'],
  ['This is my older sister.', 'यह मेरी बड़ी बहन हैं।', 'இவர் என் அக்கா.', 'ইনি আমার দিদি।'],
  ['I went home yesterday.', 'मैं कल घर गई।', 'நான் நேற்று வீட்டிற்குச் சென்றேன்.', 'আমি গতকাল বাড়ি গিয়েছিলাম।'],
  [
    'I cannot come tomorrow.',
    'मैं कल नहीं आ सकती।',
    'என்னால் நாளை வர முடியாது.',
    'আমি আগামীকাল আসতে পারব না।',
  ],
  [
    'If you have time, call me.',
    'समय हो तो मुझे फ़ोन कीजिए।',
    'நேரம் இருந்தால் என்னை அழையுங்கள்.',
    'সময় থাকলে আমাকে ফোন করুন।',
  ],
]

const situations = [
  ['You’ve just met your new neighbour. How would you greet them?', 0],
  ['I’m taking your order. Ask me for tea in just one word.', 1],
  ['You’re in a taxi and you’ve arrived. Tell me to stop here.', 3],
  ['I’m introducing myself to you. Ask me my name.', 0],
  ['I’m speaking a little too fast. Ask me to slow down.', 0],
  ['Two friends join you for lunch. How many people are there now, including you?', 2],
  ['I’ve just shown you a scarf at my shop. Ask me how much it costs.', 0],
  ['You’ve finished lunch and want to pay. What do you ask the waiter to bring?', 3],
  ['You’re travelling alone. Ask the conductor for one ticket.', 1],
  ['We’re making plans for this evening. Suggest meeting at five.', 3],
  ['You’re introducing your mother to a friend. What would you say?', 0],
  ['It’s stuffy in here. Ask me to open the door.', 2],
  ['You’re packing a bag. How would you describe a blue bag?', 1],
  ['I’m heading out in the rain. Remind me to take an umbrella.', 3],
  ['You’re checking in on a friend. Ask how they are.', 0],
  ['I’m offering tea or coffee. Tell me you like tea.', 0],
  ['Tell me about your morning routine. Say you wake up early.', 0],
  ['I’ve lost my bag. Tell me it’s under the chair.', 2],
  ['We’re talking about yesterday’s shopping. Tell me you bought fruit.', 1],
  ['I’m planning a visit. Ask me when I’ll return.', 3],
  ['The phone connection keeps breaking up. Ask if I can hear you.', 0],
  ['You need to buy medicine. Ask where the pharmacy is.', 3],
  ['We’ve just met. Ask me where I work.', 0],
  ['We’re arranging a day out. Ask if I’m free tomorrow.', 0],
  ['We have two choices. Ask me which is better.', 3],
  ['I’ve arrived late for class. Ask me why I’m late.', 0],
  ['I’m travelling alone. Tell me to call if I need help.', 1],
  ['I’ve made a point but it’s a bit vague. Ask me for an example.', 3],
  ['You got your bag back. How would you say that you thanked him?', 3],
  ['Six is too early. Suggest seven instead.', 2],
]
if (typeof module !== 'undefined') module.exports = { course, situations }
