const fs = require('fs');

const file = 'c:/Project/volunteer-connect/frontend/assets/js/translations.js';
let content = fs.readFileSync(file, 'utf8');

const translationsToAdd = {
  en: {
    sign_in: "Sign In", forgot_password_tab: "Forgot Password", login_via_otp: "Login via OTP",
    send_reset_link: "Send Reset Link", forgot_note: "We'll send a reset link to your email.",
    send_otp: "Send OTP", verify_otp: "Verify OTP", otp_note: "A 6-digit OTP will be sent to your Mobile Number.",
    admin_dashboard: "Admin Dashboard", volunteer_dashboard: "Volunteer Dashboard", registered_events: "Registered Events",
    event_calendar: "Event Calendar", no_upcoming_events: "No upcoming events yet.", badge_open: "Open",
    badge_registered: "Registered", badge_full: "Full", event_full: "Event Full", register_now: "Register Now",
    description: "Description", total_registrations: "Total Registrations", manage_events: "Manage Events",
    event_title_placeholder: "Event Title", max_registrations_placeholder: "Max Registrations", event_desc_placeholder: "Event Description",
    all_events: "All Events", search_events_placeholder: "Search events by title...", no_events_found: "No events found.",
    registrations: "Registrations", edit: "Edit", update_event: "Update Event",
    loading: "Loading..."
  },
  hi: {
    sign_in: "साइन इन", forgot_password_tab: "पासवर्ड भूल गए", login_via_otp: "ओटीपी के माध्यम से लॉगिन करें",
    send_reset_link: "रीसेट लिंक भेजें", forgot_note: "हम आपके ईमेल पर एक रीसेट लिंक भेजेंगे।",
    send_otp: "ओटीपी भेजें", verify_otp: "ओटीपी सत्यापित करें", otp_note: "आपके मोबाइल नंबर पर 6 अंकों का ओटीपी भेजा जाएगा।",
    admin_dashboard: "एडमिन डैशबोर्ड", volunteer_dashboard: "स्वयंसेवक डैशबोर्ड", registered_events: "पंजीकृत कार्यक्रम",
    event_calendar: "कार्यक्रम का कैलेंडर", no_upcoming_events: "अभी कोई आगामी कार्यक्रम नहीं है।", badge_open: "खुला",
    badge_registered: "पंजीकृत", badge_full: "भरा हुआ", event_full: "कार्यक्रम भरा हुआ", register_now: "अभी पंजीकरण करें",
    description: "विवरण", total_registrations: "कुल पंजीकरण", manage_events: "कार्यक्रम प्रबंधित करें",
    event_title_placeholder: "कार्यक्रम का शीर्षक", max_registrations_placeholder: "अधिकतम पंजीकरण", event_desc_placeholder: "कार्यक्रम का विवरण",
    all_events: "सभी कार्यक्रम", search_events_placeholder: "शीर्षक से कार्यक्रम खोजें...", no_events_found: "कोई कार्यक्रम नहीं मिला।",
    registrations: "पंजीकरण", edit: "संपादित करें", update_event: "कार्यक्रम अपडेट करें",
    loading: "लोड हो रहा है..."
  },
  te: {
    sign_in: "సైన్ ఇన్", forgot_password_tab: "పాస్‌వర్డ్ మర్చిపోయారా", login_via_otp: "OTP ద్వారా లాగిన్ అవ్వండి",
    send_reset_link: "రీసెట్ లింక్ పంపండి", forgot_note: "మేము మీ ఇమెయిల్‌కి రీసెట్ లింక్‌ను పంపుతాము.",
    send_otp: "OTP పంపండి", verify_otp: "OTP ధృవీకరించండి", otp_note: "6-అంకెల OTP మీ మొబైల్ నంబర్‌కు పంపబడుతుంది.",
    admin_dashboard: "అడ్మిన్ డాష్‌బోర్డ్", volunteer_dashboard: "వాలంటీర్ డాష్‌బోర్డ్", registered_events: "నమోదిత ఈవెంట్‌లు",
    event_calendar: "ఈవెంట్ క్యాలెండర్", no_upcoming_events: "ఇంకా రాబోయే ఈవెంట్‌లు లేవు.", badge_open: "ఓపెన్",
    badge_registered: "నమోదు చేయబడింది", badge_full: "ఫుల్", event_full: "ఈవెంట్ ఫుల్", register_now: "ఇప్పుడే నమోదు చేయండి",
    description: "వివరణ", total_registrations: "మొత్తం రిజిస్ట్రేషన్లు", manage_events: "ఈవెంట్‌లను నిర్వహించండి",
    event_title_placeholder: "ఈవెంట్ శీర్షిక", max_registrations_placeholder: "గరిష్ట రిజిస్ట్రేషన్లు", event_desc_placeholder: "ఈవెంట్ వివరణ",
    all_events: "అన్ని ఈవెంట్‌లు", search_events_placeholder: "శీర్షిక ఆధారంగా ఈవెంట్‌లను శోధించండి...", no_events_found: "ఈవెంట్‌లు కనుగొనబడలేదు.",
    registrations: "రిజిస్ట్రేషన్లు", edit: "సవరించు", update_event: "ఈవెంట్‌ను నవీకరించండి",
    loading: "లోడ్ అవుతోంది..."
  },
  ta: {
    sign_in: "உள்நுழை", forgot_password_tab: "கடவுச்சொல் மறந்துவிட்டதா", login_via_otp: "OTP மூலம் உள்நுழைக",
    send_reset_link: "மீட்டமைப்பு இணைப்பை அனுப்பு", forgot_note: "உங்கள் மின்னஞ்சலுக்கு மீட்டமைப்பு இணைப்பை அனுப்புவோம்.",
    send_otp: "OTP அனுப்பு", verify_otp: "OTP சரிபார்", otp_note: "6 இலக்க OTP உங்கள் மொபைல் எண்ணுக்கு அனுப்பப்படும்.",
    admin_dashboard: "நிர்வாக டாஷ்போர்டு", volunteer_dashboard: "தன்னார்வலர் டாஷ்போர்டு", registered_events: "பதிவுசெய்யப்பட்ட நிகழ்வுகள்",
    event_calendar: "நிகழ்வுகள் காலண்டர்", no_upcoming_events: "வரவிருக்கும் நிகழ்வுகள் ஏதுமில்லை.", badge_open: "திறந்த",
    badge_registered: "பதிவுசெய்யப்பட்டது", badge_full: "நிறைந்தது", event_full: "நிகழ்வு நிறைந்தது", register_now: "இப்போது பதிவு செய்யுங்கள்",
    description: "விளக்கம்", total_registrations: "மொத்த பதிவுகள்", manage_events: "நிகழ்வுகளை நிர்வகி",
    event_title_placeholder: "நிகழ்வு தலைப்பு", max_registrations_placeholder: "அதிகபட்ச பதிவுகள்", event_desc_placeholder: "நிகழ்வு விளக்கம்",
    all_events: "அனைத்து நிகழ்வுகள்", search_events_placeholder: "தலைப்பு மூலம் நிகழ்வுகளை தேடுங்கள்...", no_events_found: "நிகழ்வுகள் எதுவும் காணப்படவில்லை.",
    registrations: "பதிவுகள்", edit: "திருத்து", update_event: "நிகழ்வைப் புதுப்பி",
    loading: "ஏற்றுகிறது..."
  },
  bn: {
    sign_in: "সাইন ইন", forgot_password_tab: "পাসওয়ার্ড ভুলে গেছেন", login_via_otp: "ওটিপির মাধ্যমে লগইন করুন",
    send_reset_link: "রিসেট লিঙ্ক পাঠান", forgot_note: "আমরা আপনার ইমেলে একটি রিসেট লিঙ্ক পাঠাব।",
    send_otp: "ওটিপি পাঠান", verify_otp: "ওটিপি যাচাই করুন", otp_note: "আপনার মোবাইল নম্বরে একটি ৬-সংখ্যার ওটিপি পাঠানো হবে।",
    admin_dashboard: "অ্যাডমিন ড্যাশবোর্ড", volunteer_dashboard: "স্বেচ্ছাসেবক ড্যাশবোর্ড", registered_events: "নিবন্ধিত ইভেন্ট",
    event_calendar: "ইভেন্ট ক্যালেন্ডার", no_upcoming_events: "এখনো কোনো আসন্ন ইভেন্ট নেই।", badge_open: "খোলা",
    badge_registered: "নিবন্ধিত", badge_full: "পূর্ণ", event_full: "ইভেন্ট পূর্ণ", register_now: "এখন নিবন্ধন করুন",
    description: "বিবরণ", total_registrations: "মোট নিবন্ধন", manage_events: "ইভেন্ট পরিচালনা করুন",
    event_title_placeholder: "ইভেন্টের শিরোনাম", max_registrations_placeholder: "সর্বাধিক নিবন্ধন", event_desc_placeholder: "ইভেন্টের বিবরণ",
    all_events: "সব ইভেন্ট", search_events_placeholder: "শিরোনাম দ্বারা ইভেন্ট অনুসন্ধান করুন...", no_events_found: "কোনো ইভেন্ট পাওয়া যায়নি।",
    registrations: "নিবন্ধন", edit: "সম্পাদনা", update_event: "ইভেন্ট আপডেট করুন",
    loading: "লোড হচ্ছে..."
  },
  mr: {
    sign_in: "साइन इन करा", forgot_password_tab: "पासवर्ड विसरलात", login_via_otp: "OTP द्वारे लॉगिन करा",
    send_reset_link: "रीसेट लिंक पाठवा", forgot_note: "आम्ही तुमच्या ईमेलवर एक रीसेट लिंक पाठवू.",
    send_otp: "OTP पाठवा", verify_otp: "OTP तपासा", otp_note: "तुमच्या मोबाईल नंबरवर 6-अंकी OTP पाठवला जाईल.",
    admin_dashboard: "प्रशासन डॅशबोर्ड", volunteer_dashboard: "स्वयंसेवक डॅशबोर्ड", registered_events: "नोंदणीकृत कार्यक्रम",
    event_calendar: "कार्यक्रम कॅलेंडर", no_upcoming_events: "सध्या कोणतेही आगामी कार्यक्रम नाहीत.", badge_open: "खुले",
    badge_registered: "नोंदणीकृत", badge_full: "पूर्ण", event_full: "कार्यक्रम पूर्ण", register_now: "आता नोंदणी करा",
    description: "वर्णन", total_registrations: "एकूण नोंदणी", manage_events: "कार्यक्रम व्यवस्थापित करा",
    event_title_placeholder: "कार्यक्रमाचे शीर्षक", max_registrations_placeholder: "कमाल नोंदणी", event_desc_placeholder: "कार्यक्रमाचे वर्णन",
    all_events: "सर्व कार्यक्रम", search_events_placeholder: "शीर्षकानुसार कार्यक्रम शोधा...", no_events_found: "कोणतेही कार्यक्रम आढळले नाहीत.",
    registrations: "नोंदणी", edit: "संपादित करा", update_event: "कार्यक्रम अद्यतनित करा",
    loading: "लोड करत आहे..."
  },
  gu: {
    sign_in: "સાઇન ઇન", forgot_password_tab: "પાસવર્ડ ભૂલી ગયા છો", login_via_otp: "OTP દ્વારા લોગિન કરો",
    send_reset_link: "રીસેટ લિંક મોકલો", forgot_note: "અમે તમારા ઇમેઇલ પર રીસેટ લિંક મોકલીશું.",
    send_otp: "OTP મોકલો", verify_otp: "OTP ચકાસો", otp_note: "તમારા મોબાઇલ નંબર પર 6-અંકનો OTP મોકલવામાં આવશે.",
    admin_dashboard: "એડમિન ડેશબોર્ડ", volunteer_dashboard: "સ્વયંસેવક ડેશબોર્ડ", registered_events: "નોંધાયેલ કાર્યક્રમો",
    event_calendar: "કાર્યક્રમ કેલેન્ડર", no_upcoming_events: "હજી કોઈ આગામી કાર્યક્રમો નથી.", badge_open: "ખુલ્લું",
    badge_registered: "નોંધાયેલ", badge_full: "ભરેલું", event_full: "કાર્યક્રમ ભરેલો છે", register_now: "હવે નોંધણી કરો",
    description: "વર્ણન", total_registrations: "કુલ નોંધણી", manage_events: "કાર્યક્રમો મેનેજ કરો",
    event_title_placeholder: "કાર્યક્રમ શીર્ષક", max_registrations_placeholder: "મહત્તમ નોંધણી", event_desc_placeholder: "કાર્યક્રમ વર્ણન",
    all_events: "તમામ કાર્યક્રમો", search_events_placeholder: "શીર્ષક દ્વારા કાર્યક્રમો શોધો...", no_events_found: "કોઈ કાર્યક્રમો મળ્યા નથી.",
    registrations: "નોંધણી", edit: "ફેરફાર", update_event: "કાર્યક્રમ અપડેટ કરો",
    loading: "લોડ થઈ રહ્યું છે..."
  },
  kn: {
    sign_in: "ಸೈನ್ ಇನ್", forgot_password_tab: "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ", login_via_otp: "OTP ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ",
    send_reset_link: "ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ", forgot_note: "ನಾವು ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸುತ್ತೇವೆ.",
    send_otp: "OTP ಕಳುಹಿಸಿ", verify_otp: "OTP ಪರಿಶೀಲಿಸಿ", otp_note: "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ 6-ಅಂಕಿಯ OTP ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",
    admin_dashboard: "ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", volunteer_dashboard: "ಸ್ವಯಂಸೇವಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", registered_events: "ನೋಂದಾಯಿತ ಕಾರ್ಯಕ್ರಮಗಳು",
    event_calendar: "ಕಾರ್ಯಕ್ರಮ ಕ್ಯಾಲೆಂಡರ್", no_upcoming_events: "ಇನ್ನೂ ಯಾವುದೇ ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ.", badge_open: "ತೆರೆದಿದೆ",
    badge_registered: "ನೋಂದಾಯಿಸಲಾಗಿದೆ", badge_full: "ಭರ್ತಿಯಾಗಿದೆ", event_full: "ಕಾರ್ಯಕ್ರಮ ಭರ್ತಿಯಾಗಿದೆ", register_now: "ಈಗಲೇ ನೋಂದಾಯಿಸಿ",
    description: "ವಿವರಣೆ", total_registrations: "ಒಟ್ಟು ನೋಂದಣಿಗಳು", manage_events: "ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    event_title_placeholder: "ಕಾರ್ಯಕ್ರಮದ ಶೀರ್ಷಿಕೆ", max_registrations_placeholder: "ಗರಿಷ್ಠ ನೋಂದಣಿಗಳು", event_desc_placeholder: "ಕಾರ್ಯಕ್ರಮದ ವಿವರಣೆ",
    all_events: "ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು", search_events_placeholder: "ಶೀರ್ಷಿಕೆಯ ಮೂಲಕ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಹುಡುಕಿ...", no_events_found: "ಯಾವುದೇ ಕಾರ್ಯಕ್ರಮಗಳು ಕಂಡುಬಂದಿಲ್ಲ.",
    registrations: "ನೋಂದಣಿಗಳು", edit: "ಸಂಪಾದಿಸಿ", update_event: "ಕಾರ್ಯಕ್ರಮ ನವೀಕರಿಸಿ",
    loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ..."
  },
  ml: {
    sign_in: "സൈൻ ഇൻ", forgot_password_tab: "പാസ്‌വേഡ് മറന്നു", login_via_otp: "OTP വഴി ലോഗിൻ ചെയ്യുക",
    send_reset_link: "റീസെറ്റ് ലിങ്ക് അയയ്ക്കുക", forgot_note: "നിങ്ങളുടെ ഇമെയിലിലേക്ക് ഞങ്ങൾ ഒരു റീസെറ്റ് ലിങ്ക് അയയ്ക്കും.",
    send_otp: "OTP അയയ്ക്കുക", verify_otp: "OTP പരിശോധിക്കുക", otp_note: "നിങ്ങളുടെ മൊബൈൽ നമ്പറിലേക്ക് 6 അക്ക OTP അയയ്ക്കും.",
    admin_dashboard: "അഡ്മിൻ ഡാഷ്‌ബോർഡ്", volunteer_dashboard: "വോളണ്ടിയർ ഡാഷ്‌ബോർഡ്", registered_events: "രജിസ്റ്റർ ചെയ്ത ഇവന്റുകൾ",
    event_calendar: "ഇവന്റ് കലണ്ടർ", no_upcoming_events: "വരാനിരിക്കുന്ന ഇവന്റുകളൊന്നുമില്ല.", badge_open: "തുറന്നിരിക്കുന്നു",
    badge_registered: "രജിസ്റ്റർ ചെയ്തു", badge_full: "നിറഞ്ഞു", event_full: "ഇവന്റ് നിറഞ്ഞു", register_now: "ഇപ്പോൾ രജിസ്റ്റർ ചെയ്യുക",
    description: "വിവരണം", total_registrations: "മൊത്തം രജിസ്ട്രേഷനുകൾ", manage_events: "ഇവന്റുകൾ കൈകാര്യം ചെയ്യുക",
    event_title_placeholder: "ഇവന്റ് ശീർഷകം", max_registrations_placeholder: "പരമാവധി രജിസ്ട്രേഷനുകൾ", event_desc_placeholder: "ഇവന്റ് വിവരണം",
    all_events: "എല്ലാ ഇവന്റുകളും", search_events_placeholder: "ശീർഷകം ഉപയോഗിച്ച് ഇവന്റുകൾ തിരയുക...", no_events_found: "ഇവന്റുകളൊന്നും കണ്ടെത്തിയില്ല.",
    registrations: "രജിസ്ട്രേഷനുകൾ", edit: "എഡിറ്റ് ചെയ്യുക", update_event: "ഇവന്റ് അപ്ഡേറ്റ് ചെയ്യുക",
    loading: "ലോഡ് ചെയ്യുന്നു..."
  },
  pa: {
    sign_in: "ਸਾਈਨ ਇਨ", forgot_password_tab: "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ", login_via_otp: "OTP ਰਾਹੀਂ ਲੌਗਇਨ ਕਰੋ",
    send_reset_link: "ਰੀਸੈਟ ਲਿੰਕ ਭੇਜੋ", forgot_note: "ਅਸੀਂ ਤੁਹਾਡੀ ਈਮੇਲ 'ਤੇ ਇੱਕ ਰੀਸੈਟ ਲਿੰਕ ਭੇਜਾਂਗੇ।",
    send_otp: "OTP ਭੇਜੋ", verify_otp: "OTP ਤਸਦੀਕ ਕਰੋ", otp_note: "ਤੁਹਾਡੇ ਮੋਬਾਈਲ ਨੰਬਰ 'ਤੇ 6-ਅੰਕੀ OTP ਭੇਜਿਆ ਜਾਵੇਗਾ।",
    admin_dashboard: "ਐਡਮਿਨ ਡੈਸ਼ਬੋਰਡ", volunteer_dashboard: "ਵਲੰਟੀਅਰ ਡੈਸ਼ਬੋਰਡ", registered_events: "ਰਜਿਸਟਰ ਕੀਤੇ ਸਮਾਗਮ",
    event_calendar: "ਸਮਾਗਮ ਕੈਲੰਡਰ", no_upcoming_events: "ਹਾਲੇ ਕੋਈ ਆਗਾਮੀ ਸਮਾਗਮ ਨਹੀਂ ਹੈ।", badge_open: "ਖੁੱਲ੍ਹਾ",
    badge_registered: "ਰਜਿਸਟਰਡ", badge_full: "ਭਰਿਆ ਹੋਇਆ", event_full: "ਸਮਾਗਮ ਭਰਿਆ ਹੋਇਆ", register_now: "ਹੁਣ ਰਜਿਸਟਰ ਕਰੋ",
    description: "ਵੇਰਵਾ", total_registrations: "ਕੁੱਲ ਰਜਿਸਟ੍ਰੇਸ਼ਨਾਂ", manage_events: "ਸਮਾਗਮ ਪ੍ਰਬੰਧਿਤ ਕਰੋ",
    event_title_placeholder: "ਸਮਾਗਮ ਦਾ ਸਿਰਲੇਖ", max_registrations_placeholder: "ਵੱਧ ਤੋਂ ਵੱਧ ਰਜਿਸਟ੍ਰੇਸ਼ਨਾਂ", event_desc_placeholder: "ਸਮਾਗਮ ਦਾ ਵੇਰਵਾ",
    all_events: "ਸਾਰੇ ਸਮਾਗਮ", search_events_placeholder: "ਸਿਰਲੇਖ ਰਾਹੀਂ ਸਮਾਗਮ ਖੋਜੋ...", no_events_found: "ਕੋਈ ਸਮਾਗਮ ਨਹੀਂ ਮਿਲਿਆ।",
    registrations: "ਰਜਿਸਟ੍ਰੇਸ਼ਨਾਂ", edit: "ਸੋਧੋ", update_event: "ਸਮਾਗਮ ਅੱਪਡੇਟ ਕਰੋ",
    loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ..."
  },
  es: {
    sign_in: "Iniciar sesión", forgot_password_tab: "Olvidé mi contraseña", login_via_otp: "Ingresar con OTP",
    send_reset_link: "Enviar enlace", forgot_note: "Enviaremos un enlace de restablecimiento a tu correo.",
    send_otp: "Enviar OTP", verify_otp: "Verificar OTP", otp_note: "Se enviará un OTP de 6 dígitos a su teléfono móvil.",
    admin_dashboard: "Panel de Admin", volunteer_dashboard: "Panel de Voluntario", registered_events: "Eventos Registrados",
    event_calendar: "Calendario de Eventos", no_upcoming_events: "Aún no hay eventos próximos.", badge_open: "Abierto",
    badge_registered: "Inscrito", badge_full: "Lleno", event_full: "Evento Lleno", register_now: "Regístrate Ahora",
    description: "Descripción", total_registrations: "Registros Totales", manage_events: "Gestionar Eventos",
    event_title_placeholder: "Título del Evento", max_registrations_placeholder: "Máx. Registros", event_desc_placeholder: "Descripción del Evento",
    all_events: "Todos los Eventos", search_events_placeholder: "Buscar eventos por título...", no_events_found: "No se encontraron eventos.",
    registrations: "Inscripciones", edit: "Editar", update_event: "Actualizar Evento",
    loading: "Cargando..."
  }
};

Object.keys(translationsToAdd).forEach(lang => {
  const t = translationsToAdd[lang];
  let appendString = `,`;
  let appendEntries = [];
  for(let key in t) {
      appendEntries.push(`\n    ${key}: ${JSON.stringify(t[key])}`);
  }
  appendString += appendEntries.join(',') + '\n  },';
  
  const regex = new RegExp(`(${lang}\\s*:\\s*{[^}]*?)}[\r\n\\s]*,?`);
  // we look for the end of the language block
  // because nested braces might be an issue, but there are no nested braces in translations.js objects
  // actually, let's just do a string replace of the last occurrence of string inside that block
  content = content.replace(regex, (match, p1) => {
    // p1 is "lang: { ... " without the closing brace
    // let's just add the entries to p1, then close the brace
    return p1 + "," + appendEntries.join(',') + '\n  },';
  });
});

fs.writeFileSync(file, content);
console.log('Done!');
