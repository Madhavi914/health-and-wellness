export const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ" },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া" },
  { code: "ur", name: "Urdu", nativeName: "اردو" },
] as const;

export type Language = (typeof LANGUAGES)[number]["code"];

type TranslationSet = {
  dashboard: {
    goodMorning: string;
    goodAfternoon: string;
    goodEvening: string;
    welcomeBack: string;
    wellnessOverview: string;
    language: string;
  };
  bmi: {
    title: string;
    height: string;
    weight: string;
    calculate: string;
    category: string;
    dailyCalories: string;
  };
  water: {
    title: string;
    ofGlasses: string;
  };
  mood: {
    title: string;
    howFeeling: string;
    thisWeek: string;
    awful: string;
    bad: string;
    okay: string;
    good: string;
    great: string;
    logged: string;
  };
  steps: {
    title: string;
    goal: string;
    calories: string;
    distance: string;
    addSteps: string;
    thisWeek: string;
  };
  workout: {
    title: string;
    exercise: string;
    sets: string;
    reps: string;
    min: string;
    save: string;
    noWorkouts: string;
  };
};

export const translations: Record<Language, TranslationSet> = {
  en: {
    dashboard: { goodMorning: "Good morning", goodAfternoon: "Good afternoon", goodEvening: "Good evening", welcomeBack: "there", wellnessOverview: "Here's your wellness overview for today.", language: "Language" },
    bmi: { title: "BMI & BMR Calculator", height: "Height (cm)", weight: "Weight (kg)", calculate: "Calculate", category: "Category", dailyCalories: "Daily Calories" },
    water: { title: "Water Intake", ofGlasses: "of {goal} glasses" },
    mood: { title: "Mood Tracker", howFeeling: "How are you feeling today?", thisWeek: "This week", awful: "Awful", bad: "Bad", okay: "Okay", good: "Good", great: "Great", logged: "Mood logged!" },
    steps: { title: "Step Counter", goal: "Goal", calories: "Calories", distance: "Distance", addSteps: "Add steps...", thisWeek: "This Week" },
    workout: { title: "Workout Log", exercise: "Exercise", sets: "Sets", reps: "Reps", min: "Min", save: "Save Workout", noWorkouts: "No workouts yet. Start logging!" },
  },
  hi: {
    dashboard: { goodMorning: "शुभ प्रभात", goodAfternoon: "शुभ दोपहर", goodEvening: "शुभ संध्या", welcomeBack: "वहाँ", wellnessOverview: "आज का आपका स्वास्थ्य अवलोकन यहाँ है।", language: "भाषा" },
    bmi: { title: "BMI और BMR कैलकुलेटर", height: "ऊँचाई (सेमी)", weight: "वजन (किग्रा)", calculate: "गणना करें", category: "श्रेणी", dailyCalories: "दैनिक कैलोरी" },
    water: { title: "पानी का सेवन", ofGlasses: "{goal} गिलास में से" },
    mood: { title: "मूड ट्रैकर", howFeeling: "आज आप कैसा महसूस कर रहे हैं?", thisWeek: "इस सप्ताह", awful: "बहुत बुरा", bad: "बुरा", okay: "ठीक", good: "अच्छा", great: "बहुत अच्छा", logged: "मूड दर्ज!" },
    steps: { title: "कदम गिनती", goal: "लक्ष्य", calories: "कैलोरी", distance: "दूरी", addSteps: "कदम जोड़ें...", thisWeek: "इस सप्ताह" },
    workout: { title: "व्यायाम लॉग", exercise: "व्यायाम", sets: "सेट", reps: "रेप्स", min: "मिनट", save: "व्यायाम सहेजें", noWorkouts: "अभी तक कोई व्यायाम नहीं। लॉगिंग शुरू करें!" },
  },
  bn: {
    dashboard: { goodMorning: "সুপ্রভাত", goodAfternoon: "শুভ অপরাহ্ণ", goodEvening: "শুভ সন্ধ্যা", welcomeBack: "সেখানে", wellnessOverview: "আজকের আপনার সুস্থতার সারসংক্ষেপ এখানে।", language: "ভাষা" },
    bmi: { title: "BMI ও BMR ক্যালকুলেটর", height: "উচ্চতা (সেমি)", weight: "ওজন (কেজি)", calculate: "গণনা করুন", category: "শ্রেণী", dailyCalories: "দৈনিক ক্যালোরি" },
    water: { title: "পানি গ্রহণ", ofGlasses: "{goal} গ্লাসের মধ্যে" },
    mood: { title: "মেজাজ ট্র্যাকার", howFeeling: "আজ আপনি কেমন অনুভব করছেন?", thisWeek: "এই সপ্তাহ", awful: "খুব খারাপ", bad: "খারাপ", okay: "ঠিক আছে", good: "ভালো", great: "দারুণ", logged: "মেজাজ লগ হয়েছে!" },
    steps: { title: "পদক্ষেপ গণনা", goal: "লক্ষ্য", calories: "ক্যালোরি", distance: "দূরত্ব", addSteps: "পদক্ষেপ যোগ করুন...", thisWeek: "এই সপ্তাহ" },
    workout: { title: "ব্যায়াম লগ", exercise: "ব্যায়াম", sets: "সেট", reps: "রেপ্স", min: "মিনিট", save: "ব্যায়াম সংরক্ষণ", noWorkouts: "এখনো কোনো ব্যায়াম নেই। লগিং শুরু করুন!" },
  },
  ta: {
    dashboard: { goodMorning: "காலை வணக்கம்", goodAfternoon: "மதிய வணக்கம்", goodEvening: "மாலை வணக்கம்", welcomeBack: "அங்கே", wellnessOverview: "இன்றைய உங்கள் ஆரோக்கிய மேலோட்டம் இங்கே.", language: "மொழி" },
    bmi: { title: "BMI & BMR கணிப்பான்", height: "உயரம் (செமீ)", weight: "எடை (கிகி)", calculate: "கணக்கிடு", category: "வகை", dailyCalories: "தினசரி கலோரிகள்" },
    water: { title: "நீர் உட்கொள்ளல்", ofGlasses: "{goal} கிளாஸ் இல்" },
    mood: { title: "மனநிலை கண்காணிப்பு", howFeeling: "இன்று நீங்கள் எப்படி உணர்கிறீர்கள்?", thisWeek: "இந்த வாரம்", awful: "மிகக் கெட்டது", bad: "கெட்டது", okay: "சரி", good: "நல்லது", great: "அருமை", logged: "மனநிலை பதிவாகியது!" },
    steps: { title: "அடி எண்ணி", goal: "இலக்கு", calories: "கலோரிகள்", distance: "தூரம்", addSteps: "அடிகளைச் சேர்...", thisWeek: "இந்த வாரம்" },
    workout: { title: "உடற்பயிற்சி பதிவு", exercise: "உடற்பயிற்சி", sets: "செட்கள்", reps: "ரெப்ஸ்", min: "நிமிடம்", save: "பயிற்சி சேமி", noWorkouts: "இன்னும் பயிற்சி இல்லை. பதிவு செய்யத் தொடங்குங்கள்!" },
  },
  te: {
    dashboard: { goodMorning: "శుభోదయం", goodAfternoon: "శుభ మధ్యాహ్నం", goodEvening: "శుభ సాయంత్రం", welcomeBack: "అక్కడ", wellnessOverview: "ఈ రోజు మీ ఆరోగ్య సమీక్ష ఇక్కడ ఉంది.", language: "భాష" },
    bmi: { title: "BMI & BMR కాలిక్యులేటర్", height: "ఎత్తు (సెం.మీ)", weight: "బరువు (కేజీ)", calculate: "లెక్కించు", category: "వర్గం", dailyCalories: "రోజువారీ కేలరీలు" },
    water: { title: "నీటి తీసుకోవడం", ofGlasses: "{goal} గ్లాసులలో" },
    mood: { title: "మూడ్ ట్రాకర్", howFeeling: "ఈ రోజు మీరు ఎలా భావిస్తున్నారు?", thisWeek: "ఈ వారం", awful: "చాలా చెడ్డ", bad: "చెడ్డ", okay: "ఓకే", good: "బాగుంది", great: "అద్భుతం", logged: "మూడ్ నమోదైంది!" },
    steps: { title: "అడుగుల లెక్క", goal: "లక్ష్యం", calories: "కేలరీలు", distance: "దూరం", addSteps: "అడుగులు జోడించు...", thisWeek: "ఈ వారం" },
    workout: { title: "వ్యాయామ లాగ్", exercise: "వ్యాయామం", sets: "సెట్లు", reps: "రెప్స్", min: "నిమిషం", save: "వ్యాయామం సేవ్", noWorkouts: "ఇంకా వ్యాయామాలు లేవు. లాగింగ్ ప్రారంభించండి!" },
  },
  kn: {
    dashboard: { goodMorning: "ಶುಭೋದಯ", goodAfternoon: "ಶುಭ ಮಧ್ಯಾಹ್ನ", goodEvening: "ಶುಭ ಸಂಜೆ", welcomeBack: "ಅಲ್ಲಿ", wellnessOverview: "ಇಂದಿನ ನಿಮ್ಮ ಆರೋಗ್ಯ ಅವಲೋಕನ ಇಲ್ಲಿದೆ.", language: "ಭಾಷೆ" },
    bmi: { title: "BMI ಮತ್ತು BMR ಕ್ಯಾಲ್ಕುಲೇಟರ್", height: "ಎತ್ತರ (ಸೆಂ.ಮೀ)", weight: "ತೂಕ (ಕೆಜಿ)", calculate: "ಲೆಕ್ಕ ಹಾಕಿ", category: "ವರ್ಗ", dailyCalories: "ದೈನಂದಿನ ಕ್ಯಾಲೊರಿಗಳು" },
    water: { title: "ನೀರು ಸೇವನೆ", ofGlasses: "{goal} ಗ್ಲಾಸ್‌ಗಳಲ್ಲಿ" },
    mood: { title: "ಮನಸ್ಥಿತಿ ಟ್ರ್ಯಾಕರ್", howFeeling: "ಇಂದು ನೀವು ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ?", thisWeek: "ಈ ವಾರ", awful: "ತುಂಬಾ ಕೆಟ್ಟ", bad: "ಕೆಟ್ಟ", okay: "ಸರಿ", good: "ಒಳ್ಳೆಯ", great: "ಅದ್ಭುತ", logged: "ಮನಸ್ಥಿತಿ ದಾಖಲಾಯಿತು!" },
    steps: { title: "ಹೆಜ್ಜೆ ಎಣಿಕೆ", goal: "ಗುರಿ", calories: "ಕ್ಯಾಲೊರಿಗಳು", distance: "ದೂರ", addSteps: "ಹೆಜ್ಜೆಗಳನ್ನು ಸೇರಿಸಿ...", thisWeek: "ಈ ವಾರ" },
    workout: { title: "ವ್ಯಾಯಾಮ ಲಾಗ್", exercise: "ವ್ಯಾಯಾಮ", sets: "ಸೆಟ್‌ಗಳು", reps: "ರೆಪ್ಸ್", min: "ನಿಮಿಷ", save: "ವ್ಯಾಯಾಮ ಉಳಿಸಿ", noWorkouts: "ಇನ್ನೂ ವ್ಯಾಯಾಮಗಳಿಲ್ಲ. ಲಾಗಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ!" },
  },
  ml: {
    dashboard: { goodMorning: "സുപ്രഭാതം", goodAfternoon: "ശുഭ ഉച്ചതിരിഞ്ഞ്", goodEvening: "ശുഭ സായാഹ്നം", welcomeBack: "അവിടെ", wellnessOverview: "ഇന്നത്തെ നിങ്ങളുടെ ആരോഗ്യ അവലോകനം ഇതാ.", language: "ഭാഷ" },
    bmi: { title: "BMI & BMR കാൽക്കുലേറ്റർ", height: "ഉയരം (സെ.മീ)", weight: "ഭാരം (കി.ഗ്രാം)", calculate: "കണക്കാക്കുക", category: "വിഭാഗം", dailyCalories: "ദൈനംദിന കാലറികൾ" },
    water: { title: "വെള്ളം കുടിക്കൽ", ofGlasses: "{goal} ഗ്ലാസിൽ" },
    mood: { title: "മാനസികാവസ്ഥ ട്രാക്കർ", howFeeling: "ഇന്ന് നിങ്ങൾക്ക് എങ്ങനെ തോന്നുന്നു?", thisWeek: "ഈ ആഴ്ച", awful: "വളരെ മോശം", bad: "മോശം", okay: "ശരി", good: "നല്ലത്", great: "മികച്ചത്", logged: "മാനസികാവസ്ഥ രേഖപ്പെടുത്തി!" },
    steps: { title: "കാൽ എണ്ണൽ", goal: "ലക്ഷ്യം", calories: "കാലറികൾ", distance: "ദൂരം", addSteps: "കാലടികൾ ചേർക്കുക...", thisWeek: "ഈ ആഴ്ച" },
    workout: { title: "വ്യായാമ ലോഗ്", exercise: "വ്യായാമം", sets: "സെറ്റുകൾ", reps: "റെപ്സ്", min: "മിനിറ്റ്", save: "വ്യായാമം സേവ് ചെയ്യുക", noWorkouts: "ഇതുവരെ വ്യായാമങ്ങളില്ല. ലോഗിംഗ് ആരംഭിക്കുക!" },
  },
  mr: {
    dashboard: { goodMorning: "शुभ प्रभात", goodAfternoon: "शुभ दुपार", goodEvening: "शुभ संध्याकाळ", welcomeBack: "तिथे", wellnessOverview: "आजचा तुमचा आरोग्य आढावा येथे आहे.", language: "भाषा" },
    bmi: { title: "BMI आणि BMR कॅल्क्युलेटर", height: "उंची (सेमी)", weight: "वजन (किग्रॅ)", calculate: "गणना करा", category: "श्रेणी", dailyCalories: "दैनिक कॅलरी" },
    water: { title: "पाणी सेवन", ofGlasses: "{goal} ग्लासपैकी" },
    mood: { title: "मूड ट्रॅकर", howFeeling: "आज तुम्हाला कसे वाटते?", thisWeek: "या आठवड्यात", awful: "अत्यंत वाईट", bad: "वाईट", okay: "ठीक", good: "चांगले", great: "उत्तम", logged: "मूड नोंदवला!" },
    steps: { title: "पावलांची मोजणी", goal: "ध्येय", calories: "कॅलरी", distance: "अंतर", addSteps: "पावले जोडा...", thisWeek: "या आठवड्यात" },
    workout: { title: "व्यायाम लॉग", exercise: "व्यायाम", sets: "सेट", reps: "रेप्स", min: "मिनिटे", save: "व्यायाम जतन करा", noWorkouts: "अद्याप व्यायाम नाही. लॉगिंग सुरू करा!" },
  },
  gu: {
    dashboard: { goodMorning: "શુભ સવાર", goodAfternoon: "શુભ બપોર", goodEvening: "શુભ સાંજ", welcomeBack: "ત્યાં", wellnessOverview: "આજનો તમારો આરોગ્ય સારાંશ અહીં છે.", language: "ભાષા" },
    bmi: { title: "BMI અને BMR કેલ્ક્યુલેટર", height: "ઊંચાઈ (સેમી)", weight: "વજન (કિગ્રા)", calculate: "ગણતરી કરો", category: "શ્રેણી", dailyCalories: "દૈનિક કેલરી" },
    water: { title: "પાણી પીવું", ofGlasses: "{goal} ગ્લાસમાંથી" },
    mood: { title: "મૂડ ટ્રેકર", howFeeling: "આજે તમને કેવું લાગે છે?", thisWeek: "આ અઠવાડિયે", awful: "ખૂબ ખરાબ", bad: "ખરાબ", okay: "ઠીક", good: "સારું", great: "ઉત્તમ", logged: "મૂડ નોંધાયો!" },
    steps: { title: "ડગલા ગણતરી", goal: "લક્ષ્ય", calories: "કેલરી", distance: "અંતર", addSteps: "ડગલા ઉમેરો...", thisWeek: "આ અઠવાડિયે" },
    workout: { title: "કસરત લોગ", exercise: "કસરત", sets: "સેટ", reps: "રેપ્સ", min: "મિનિટ", save: "કસરત સાચવો", noWorkouts: "હજુ કોઈ કસરત નથી. લોગિંગ શરૂ કરો!" },
  },
  pa: {
    dashboard: { goodMorning: "ਸ਼ੁਭ ਸਵੇਰ", goodAfternoon: "ਸ਼ੁਭ ਦੁਪਹਿਰ", goodEvening: "ਸ਼ੁਭ ਸ਼ਾਮ", welcomeBack: "ਉੱਥੇ", wellnessOverview: "ਅੱਜ ਦਾ ਤੁਹਾਡਾ ਸਿਹਤ ਸਾਰ ਇੱਥੇ ਹੈ.", language: "ਭਾਸ਼ਾ" },
    bmi: { title: "BMI ਅਤੇ BMR ਕੈਲਕੁਲੇਟਰ", height: "ਕੱਦ (ਸੈਂ.ਮੀ)", weight: "ਭਾਰ (ਕਿ.ਗ੍ਰਾ)", calculate: "ਗਣਨਾ ਕਰੋ", category: "ਸ਼੍ਰੇਣੀ", dailyCalories: "ਰੋਜ਼ਾਨਾ ਕੈਲੋਰੀ" },
    water: { title: "ਪਾਣੀ ਦਾ ਸੇਵਨ", ofGlasses: "{goal} ਗਲਾਸ ਵਿੱਚੋਂ" },
    mood: { title: "ਮੂਡ ਟਰੈਕਰ", howFeeling: "ਅੱਜ ਤੁਸੀਂ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ?", thisWeek: "ਇਸ ਹਫ਼ਤੇ", awful: "ਬਹੁਤ ਮਾੜਾ", bad: "ਮਾੜਾ", okay: "ਠੀਕ", good: "ਵਧੀਆ", great: "ਬਹੁਤ ਵਧੀਆ", logged: "ਮੂਡ ਦਰਜ ਹੋਇਆ!" },
    steps: { title: "ਕਦਮ ਗਿਣਤੀ", goal: "ਟੀਚਾ", calories: "ਕੈਲੋਰੀ", distance: "ਦੂਰੀ", addSteps: "ਕਦਮ ਜੋੜੋ...", thisWeek: "ਇਸ ਹਫ਼ਤੇ" },
    workout: { title: "ਕਸਰਤ ਲਾਗ", exercise: "ਕਸਰਤ", sets: "ਸੈੱਟ", reps: "ਰੈਪਸ", min: "ਮਿੰਟ", save: "ਕਸਰਤ ਸੇਵ ਕਰੋ", noWorkouts: "ਅਜੇ ਕੋਈ ਕਸਰਤ ਨਹੀਂ। ਲਾਗਿੰਗ ਸ਼ੁਰੂ ਕਰੋ!" },
  },
  or: {
    dashboard: { goodMorning: "ସୁପ୍ରଭାତ", goodAfternoon: "ଶୁଭ ଅପରାହ୍ନ", goodEvening: "ଶୁଭ ସନ୍ଧ୍ୟା", welcomeBack: "ସେଠାରେ", wellnessOverview: "ଆଜିର ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମୀକ୍ଷା ଏଠାରେ ଅଛି।", language: "ଭାଷା" },
    bmi: { title: "BMI ଏବଂ BMR କ୍ୟାଲକୁଲେଟର", height: "ଉଚ୍ଚତା (ସେ.ମି)", weight: "ଓଜନ (କେଜି)", calculate: "ଗଣନା କରନ୍ତୁ", category: "ଶ୍ରେଣୀ", dailyCalories: "ଦୈନିକ କ୍ୟାଲୋରୀ" },
    water: { title: "ଜଳ ସେବନ", ofGlasses: "{goal} ଗ୍ଲାସରୁ" },
    mood: { title: "ମନୋଭାବ ଟ୍ରାକର", howFeeling: "ଆଜି ଆପଣ କେମିତି ଅନୁଭବ କରୁଛନ୍ତି?", thisWeek: "ଏହି ସପ୍ତାହ", awful: "ବହୁତ ଖରାପ", bad: "ଖରାପ", okay: "ଠିକ", good: "ଭଲ", great: "ଅଦ୍ଭୁତ", logged: "ମନୋଭାବ ନୋଟ ହେଲା!" },
    steps: { title: "ପାଦ ଗଣନା", goal: "ଲକ୍ଷ୍ୟ", calories: "କ୍ୟାଲୋରୀ", distance: "ଦୂରତା", addSteps: "ପାଦ ଯୋଡ଼ନ୍ତୁ...", thisWeek: "ଏହି ସପ୍ତାହ" },
    workout: { title: "ବ୍ୟାୟାମ ଲଗ", exercise: "ବ୍ୟାୟାମ", sets: "ସେଟ", reps: "ରେପ୍ସ", min: "ମିନିଟ", save: "ବ୍ୟାୟାମ ସେଭ୍ କରନ୍ତୁ", noWorkouts: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବ୍ୟାୟାମ ନାହିଁ। ଲଗିଂ ଆରମ୍ଭ କରନ୍ତୁ!" },
  },
  as: {
    dashboard: { goodMorning: "শুভ ৰাতিপুৱা", goodAfternoon: "শুভ অপৰাহ্ণ", goodEvening: "শুভ সন্ধিয়া", welcomeBack: "তাত", wellnessOverview: "আজিৰ আপোনাৰ স্বাস্থ্য সাৰাংশ ইয়াত আছে।", language: "ভাষা" },
    bmi: { title: "BMI আৰু BMR কেলকুলেটৰ", height: "উচ্চতা (ছেমি)", weight: "ওজন (কেজি)", calculate: "গণনা কৰক", category: "শ্ৰেণী", dailyCalories: "দৈনিক কেলৰি" },
    water: { title: "পানী গ্ৰহণ", ofGlasses: "{goal} গিলাচৰ ভিতৰত" },
    mood: { title: "মেজাজ ট্ৰেকাৰ", howFeeling: "আজি আপুনি কেনে অনুভৱ কৰিছে?", thisWeek: "এই সপ্তাহ", awful: "বৰ বেয়া", bad: "বেয়া", okay: "ঠিকেই", good: "ভাল", great: "অসাধাৰণ", logged: "মেজাজ লগ হৈছে!" },
    steps: { title: "খোজ গণনা", goal: "লক্ষ্য", calories: "কেলৰি", distance: "দূৰত্ব", addSteps: "খোজ যোগ কৰক...", thisWeek: "এই সপ্তাহ" },
    workout: { title: "ব্যায়াম লগ", exercise: "ব্যায়াম", sets: "ছেট", reps: "ৰেপ্‌চ", min: "মিনিট", save: "ব্যায়াম সংৰক্ষণ", noWorkouts: "এতিয়ালৈকে কোনো ব্যায়াম নাই। লগিং আৰম্ভ কৰক!" },
  },
  ur: {
    dashboard: { goodMorning: "صبح بخیر", goodAfternoon: "دوپہر بخیر", goodEvening: "شام بخیر", welcomeBack: "وہاں", wellnessOverview: "آج کا آپ کا صحت کا جائزہ یہاں ہے۔", language: "زبان" },
    bmi: { title: "BMI اور BMR کیلکولیٹر", height: "قد (سینٹی میٹر)", weight: "وزن (کلو گرام)", calculate: "حساب لگائیں", category: "زمرہ", dailyCalories: "روزانہ کیلوریز" },
    water: { title: "پانی کی مقدار", ofGlasses: "{goal} گلاس میں سے" },
    mood: { title: "موڈ ٹریکر", howFeeling: "آج آپ کیسا محسوس کر رہے ہیں؟", thisWeek: "اس ہفتے", awful: "بہت برا", bad: "برا", okay: "ٹھیک", good: "اچھا", great: "بہترین", logged: "موڈ درج ہو گیا!" },
    steps: { title: "قدموں کی گنتی", goal: "ہدف", calories: "کیلوریز", distance: "فاصلہ", addSteps: "قدم شامل کریں...", thisWeek: "اس ہفتے" },
    workout: { title: "ورزش لاگ", exercise: "ورزش", sets: "سیٹ", reps: "ریپس", min: "منٹ", save: "ورزش محفوظ کریں", noWorkouts: "ابھی تک کوئی ورزش نہیں۔ لاگنگ شروع کریں!" },
  },
};
