(() => {
  'use strict';
  // Visible labels are translated; submitted option values remain canonical English.
  const translations = {};
  function add(en, te, hi) { translations[en] = {te, hi}; }
  add("PM SHRI Exposure Visit Registration | Edutrip","పీఎం శ్రీ అధ్యయన పర్యటన నమోదు | ఎడ్యుట్రిప్","पीएम श्री शैक्षिक भ्रमण पंजीकरण | एडुट्रिप");
  add("PM SHRI · TELANGANA","పీఎం శ్రీ · తెలంగాణ","पीएम श्री · तेलंगाना");
  add("Capacity Building &","సామర్థ్య వికాసం మరియు","क्षमता निर्माण एवं");
  add("Exposure Visit","అధ్యయన పర్యటన","शैक्षिक भ्रमण");
  add("Participant Registration","పాల్గొనేవారి నమోదు","प्रतिभागी पंजीकरण");
  add("Register for the PM SHRI capacity building and exposure visit. Your details help us arrange travel, meals, accommodation, ID cards and venue entry passes.","పీఎం శ్రీ సామర్థ్య వికాసం మరియు అధ్యయన పర్యటన కోసం నమోదు చేసుకోండి. ప్రయాణం, భోజనం, వసతి, గుర్తింపు కార్డులు మరియు ప్రాంగణ ప్రవేశ పాసులు ఏర్పాటు చేయడానికి మీ వివరాలు ఉపయోగపడతాయి.","पीएम श्री क्षमता निर्माण एवं शैक्षिक भ्रमण के लिए पंजीकरण करें। आपके विवरण से यात्रा, भोजन, आवास, पहचान पत्र और संस्थान प्रवेश पास की व्यवस्था करने में सहायता मिलेगी।");
  add("Final trip dates shall be shared with the respective DEO office’s coordinating official. Registration does not confirm a travel booking.","తుది పర్యటన తేదీలను సంబంధిత డీఈఓ కార్యాలయ సమన్వయ అధికారికి తెలియజేస్తాము. నమోదు చేసుకోవడం వల్ల ప్రయాణ బుకింగ్ ఖరారు కాదు.","अंतिम यात्रा तिथियाँ संबंधित डीईओ कार्यालय के समन्वय अधिकारी को बताई जाएँगी। पंजीकरण से यात्रा बुकिंग की पुष्टि नहीं होती है।");
  add("Registration is being set up. Please contact Edutrip on","నమోదు సదుపాయం సిద్ధమవుతోంది. ఎడ్యుట్రిప్‌ను ఈ నంబరులో సంప్రదించండి:","पंजीकरण सुविधा तैयार की जा रही है। एडुट्रिप से इस नंबर पर संपर्क करें:");
  add("before entering your details.","మీ వివరాలను నమోదు చేసే ముందు.","अपने विवरण भरने से पहले।");
  add("Complete one form per traveller. Fields marked","ప్రతి ప్రయాణికుడికి ఒక ఫారమ్ నింపండి. ఈ గుర్తు ఉన్న వివరాలు","प्रत्येक यात्री के लिए एक फॉर्म भरें। इस चिह्न वाले विवरण");
  add("are required.","తప్పనిసరి.","अनिवार्य हैं।");
  add("Participant details","పాల్గొనేవారి వివరాలు","प्रतिभागी का विवरण");
  add("Full name (as per Aadhaar) *","పూర్తి పేరు (ఆధార్ ప్రకారం) *","पूरा नाम (आधार के अनुसार) *");
  add("Use the spelling shown on your Aadhaar card.","మీ ఆధార్ కార్డులో ఉన్న విధంగానే పేరు రాయండి.","आधार कार्ड पर लिखे अनुसार ही नाम भरें।");
  add("Date of birth *","పుట్టిన తేదీ *","जन्म तिथि *");
  add("Tap the calendar or enter your date of birth.","క్యాలెండర్‌ను నొక్కండి లేదా మీ పుట్టిన తేదీని నమోదు చేయండి.","कैलेंडर पर टैप करें या अपनी जन्म तिथि भरें।");
  add("Gender *","లింగం *","लिंग *");
  add("Select gender","లింగాన్ని ఎంచుకోండి","लिंग चुनें");
  add("Female","స్త్రీ","महिला");
  add("Male","పురుషుడు","पुरुष");
  add("Other","ఇతర","अन्य");
  add("Prefer not to say","తెలియజేయడానికి ఇష్టపడటం లేదు","बताना नहीं चाहते");
  add("Mobile number *","మొబైల్ నంబర్ *","मोबाइल नंबर *");
  add("10-digit Indian mobile number.","10 అంకెల భారతీయ మొబైల్ నంబర్.","10 अंकों का भारतीय मोबाइल नंबर।");
  add("My WhatsApp Number is different","నా వాట్సాప్ నంబర్ వేరుగా ఉంది","मेरा व्हाट्सऐप नंबर अलग है");
  add("WhatsApp number *","వాట్సాప్ నంబర్ *","व्हाट्सऐप नंबर *");
  add("Enter your separate 10-digit WhatsApp number.","మీ వేరే 10 అంకెల వాట్సాప్ నంబర్ నమోదు చేయండి.","अपना अलग 10 अंकों का व्हाट्सऐप नंबर भरें।");
  add("Email (optional)","ఈమెయిల్ (ఐచ్ఛికం)","ईमेल (वैकल्पिक)");
  add("District *","జిల్లా *","जिला *");
  add("Select district","జిల్లాను ఎంచుకోండి","जिला चुनें");
  add("Vikarabad","వికారాబాద్","विकाराबाद");
  add("Jogulamba Gadwal","జోగులాంబ గద్వాల","जोगुलाम्बा गडवाल");
  add("Participant role *","పాల్గొనేవారి హోదా *","प्रतिभागी की भूमिका *");
  add("Select role","హోదాను ఎంచుకోండి","भूमिका चुनें");
  add("Headmaster / Headmistress","ప్రధానోపాధ్యాయుడు / ప్రధానోపాధ్యాయురాలు","प्रधानाध्यापक / प्रधानाध्यापिका");
  add("Principal","ప్రిన్సిపాల్","प्राचार्य");
  add("School Complex Headmaster","స్కూల్ కాంప్లెక్స్ ప్రధానోపాధ్యాయుడు","स्कूल कॉम्प्लेक्स प्रधानाध्यापक");
  add("DEO / Department Official","డీఈఓ / శాఖ అధికారి","डीईओ / विभागीय अधिकारी");
  add("Accompanying Visitor","వెంట వచ్చే సందర్శకుడు","साथ आने वाले आगंतुक");
  add("Please specify your role *","మీ హోదాను పేర్కొనండి *","अपनी भूमिका बताएँ *");
  add("School / institution / department name *","పాఠశాల / సంస్థ / శాఖ పేరు *","विद्यालय / संस्थान / विभाग का नाम *");
  add("Health & emergency contact","ఆరోగ్యం మరియు అత్యవసర సంప్రదింపు","स्वास्थ्य एवं आपातकालीन संपर्क");
  add("Any medical condition or support need relevant to travel? *","ప్రయాణానికి సంబంధించి ఏదైనా ఆరోగ్య సమస్య లేదా సహాయం అవసరమా? *","क्या यात्रा से संबंधित कोई स्वास्थ्य समस्या या सहायता की आवश्यकता है? *");
  add("Select an answer","సమాధానాన్ని ఎంచుకోండి","उत्तर चुनें");
  add("None to declare","తెలియజేయవలసినవి ఏవీ లేవు","बताने के लिए कुछ नहीं");
  add("Yes","అవును","हाँ");
  add("I will discuss privately with the coordinator","సమన్వయకర్తతో వ్యక్తిగతంగా మాట్లాడతాను","मैं समन्वयक से निजी तौर पर चर्चा करूँगा/करूँगी");
  add("Medical condition and relevant care instructions *","ఆరోగ్య సమస్య మరియు అవసరమైన సంరక్షణ సూచనలు *","स्वास्थ्य समस्या और संबंधित देखभाल के निर्देश *");
  add("Share only what the trip coordinator needs for your safety.","మీ భద్రత కోసం పర్యటన సమన్వయకర్తకు అవసరమైన సమాచారం మాత్రమే తెలియజేయండి.","अपनी सुरक्षा के लिए यात्रा समन्वयक को केवल आवश्यक जानकारी दें।");
  add("Please call","దయచేసి ఈ నంబరుకు కాల్ చేయండి:","कृपया इस नंबर पर कॉल करें:");
  add("before travel to share the necessary information privately.","అవసరమైన సమాచారాన్ని వ్యక్తిగతంగా తెలియజేయడానికి ప్రయాణానికి ముందే సంప్రదించండి.","यात्रा से पहले आवश्यक जानकारी निजी तौर पर साझा करने के लिए।");
  add("Accessibility / mobility assistance (optional)","ప్రాప్యత / నడవడానికి సహాయం (ఐచ్ఛికం)","सुगम्यता / चलने-फिरने में सहायता (वैकल्पिक)");
  add("For example: assistance with stairs or walking longer distances.","ఉదాహరణకు: మెట్లు ఎక్కడానికి లేదా ఎక్కువ దూరం నడవడానికి సహాయం.","उदाहरण: सीढ़ियाँ चढ़ने या अधिक दूरी तक चलने में सहायता।");
  add("Emergency contact name *","అత్యవసర సమయంలో సంప్రదించవలసిన వ్యక్తి పేరు *","आपातकालीन संपर्क व्यक्ति का नाम *");
  add("Relationship to you *","మీతో సంబంధం *","आपसे संबंध *");
  add("Emergency contact number *","అత్యవసర సంప్రదింపు నంబర్ *","आपातकालीन संपर्क नंबर *");
  add("Please give a contact who will not be travelling with you.","మీతో ప్రయాణించని వ్యక్తి సంప్రదింపు వివరాలు ఇవ్వండి.","ऐसे व्यक्ति का संपर्क दें जो आपके साथ यात्रा नहीं कर रहा हो।");
  add("Photo for your ID & entry pass","మీ గుర్తింపు కార్డు మరియు ప్రవేశ పాస్ కోసం ఫోటో","पहचान पत्र एवं प्रवेश पास के लिए फोटो");
  add("Upload a passport-size photograph *","పాస్‌పోర్ట్ సైజు ఫోటోను అప్‌లోడ్ చేయండి *","पासपोर्ट आकार का फोटो अपलोड करें *");
  add("JPG or PNG, up to 2 MB. Use a clear, recent, front-facing photo with a plain background.","JPG లేదా PNG, గరిష్ఠంగా 2 MB. సాదా నేపథ్యంతో, ముఖం స్పష్టంగా కనిపించే ఇటీవలి ఫోటోను ఉపయోగించండి.","JPG या PNG, अधिकतम 2 MB। सादे बैकग्राउंड वाला हाल का स्पष्ट, सामने से लिया गया फोटो चुनें।");
  add("Preview of your selected passport photograph","మీరు ఎంచుకున్న పాస్‌పోర్ట్ ఫోటో ముందస్తు వీక్షణ","आपके चुने हुए पासपोर्ट फोटो का पूर्वावलोकन");
  add("Aadhaar document","ఆధార్ పత్రం","आधार दस्तावेज़");
  add("Upload a masked Aadhaar copy *","మాస్క్ చేసిన ఆధార్ ప్రతిని అప్‌లోడ్ చేయండి *","मास्क की हुई आधार प्रति अपलोड करें *");
  add("Required under the government project instructions. Before uploading, mask the first eight Aadhaar digits and cover the QR code. Do not upload an unmasked Aadhaar. PDF, JPG or PNG, up to 5 MB.","ప్రభుత్వ ప్రాజెక్ట్ సూచనల ప్రకారం ఇది తప్పనిసరి. అప్‌లోడ్ చేసే ముందు ఆధార్‌లోని మొదటి ఎనిమిది అంకెలను మరియు QR కోడ్‌ను కప్పివేయండి. మాస్క్ చేయని ఆధార్‌ను అప్‌లోడ్ చేయవద్దు. PDF, JPG లేదా PNG, గరిష్ఠంగా 5 MB.","सरकारी परियोजना के निर्देशों के अनुसार अनिवार्य। अपलोड से पहले आधार के पहले आठ अंक और QR कोड छिपाएँ। बिना मास्क की हुई आधार प्रति अपलोड न करें। PDF, JPG या PNG, अधिकतम 5 MB।");
  add("I give consent to use this masked Aadhaar copy only for flight tickets and venue entry. *","ఈ మాస్క్ చేసిన ఆధార్ ప్రతిని విమాన టికెట్లు మరియు ప్రాంగణ ప్రవేశం కోసం మాత్రమే ఉపయోగించడానికి నేను సమ్మతిస్తున్నాను. *","मैं इस मास्क की हुई आधार प्रति का उपयोग केवल विमान टिकट और संस्थान में प्रवेश के लिए करने की सहमति देता/देती हूँ। *");
  add("Before you submit","సమర్పించే ముందు","जमा करने से पहले");
  add("Meal timings may vary by up to one hour earlier or later due to unforeseen circumstances.","అనుకోని పరిస్థితుల వల్ల భోజన సమయాలు ఒక గంట వరకు ముందుగా లేదా ఆలస్యంగా ఉండవచ్చు.","अप्रत्याशित परिस्थितियों के कारण भोजन का समय एक घंटे तक पहले या बाद में हो सकता है।");
  add("Arrival times and schedules may vary due to traffic and other circumstances beyond our control.","ట్రాఫిక్ మరియు మా నియంత్రణలో లేని ఇతర పరిస్థితుల వల్ల చేరుకునే సమయాలు మరియు షెడ్యూల్ మారవచ్చు.","यातायात और हमारे नियंत्रण से बाहर की अन्य परिस्थितियों के कारण आगमन का समय और कार्यक्रम बदल सकते हैं।");
  add("The menus of meals served at the institutions are not controlled by Edutrip.","సంస్థల్లో అందించే భోజన మెనూలు ఎడ్యుట్రిప్ నియంత్రణలో ఉండవు.","संस्थानों में परोसे जाने वाले भोजन का मेन्यू एडुट्रिप के नियंत्रण में नहीं है।");
  add("Your details, ID photo and masked Aadhaar copy will be stored privately for this programme. Aadhaar is collected as required by the government project instructions and will be used only for flight tickets and venue entry. Access to masked Aadhaar copies is restricted to the designated founder account; other registration details are available to authorised operations staff. Necessary details may be shared with authorised travel providers, accommodation providers, host institutions and emergency responders. Health information is for travel support and emergencies. Contact","ఈ కార్యక్రమం కోసం మీ వివరాలు, గుర్తింపు ఫోటో మరియు మాస్క్ చేసిన ఆధార్ ప్రతిని గోప్యంగా భద్రపరుస్తాము. ప్రభుత్వ ప్రాజెక్ట్ సూచనల ప్రకారం ఆధార్ సేకరిస్తాము; విమాన టికెట్లు మరియు ప్రాంగణ ప్రవేశం కోసం మాత్రమే ఉపయోగిస్తాము. మాస్క్ చేసిన ఆధార్ ప్రతులకు అనుమతి నిర్దేశిత వ్యవస్థాపక ఖాతాకు మాత్రమే ఉంటుంది; ఇతర నమోదు వివరాలు అధీకృత నిర్వహణ సిబ్బందికి అందుబాటులో ఉంటాయి. అవసరమైన వివరాలను అధీకృత ప్రయాణ, వసతి సేవాదారులు, ఆతిథ్య సంస్థలు మరియు అత్యవసర సహాయకులతో పంచుకోవచ్చు. ఆరోగ్య సమాచారం ప్రయాణ సహాయం మరియు అత్యవసర అవసరాల కోసం ఉపయోగిస్తాము. సంప్రదించండి:","इस कार्यक्रम के लिए आपके विवरण, पहचान फोटो और मास्क की हुई आधार प्रति निजी तौर पर सुरक्षित रखे जाएँगे। आधार सरकारी परियोजना के निर्देशों के अनुसार लिया जाता है और केवल विमान टिकट तथा संस्थान में प्रवेश के लिए उपयोग होगा। आधार प्रतियों तक पहुँच केवल निर्दिष्ट संस्थापक खाते को है; अन्य पंजीकरण विवरण अधिकृत संचालन कर्मचारियों को उपलब्ध हैं। आवश्यक जानकारी अधिकृत यात्रा व आवास प्रदाताओं, मेज़बान संस्थानों और आपातकालीन सेवाओं के साथ साझा की जा सकती है। स्वास्थ्य जानकारी यात्रा सहायता और आपातकालीन आवश्यकताओं के लिए है। संपर्क करें:");
  add("for corrections or deletion requests.","వివరాల సవరణ లేదా తొలగింపు అభ్యర్థనల కోసం.","विवरण में सुधार या हटाने के अनुरोध के लिए।");
  add("Your data, including the masked Aadhaar copy, will be processed securely and removed from Edutrip’s active registration database and private file storage 30 days after the trip concludes. Read our","మాస్క్ చేసిన ఆధార్ ప్రతితో సహా మీ సమాచారాన్ని సురక్షితంగా నిర్వహిస్తాము. పర్యటన ముగిసిన 30 రోజుల తర్వాత ఎడ్యుట్రిప్ క్రియాశీల నమోదు డేటాబేస్ మరియు ప్రైవేట్ ఫైల్ నిల్వ నుంచి తొలగిస్తాము. మా విధానాన్ని చదవండి:","मास्क की हुई आधार प्रति सहित आपके डेटा को सुरक्षित रूप से संसाधित किया जाएगा और यात्रा समाप्त होने के 30 दिन बाद एडुट्रिप के सक्रिय पंजीकरण डेटाबेस तथा निजी फाइल संग्रह से हटा दिया जाएगा। हमारी नीति पढ़ें:");
  add("Data Handling Policy","సమాచార నిర్వహణ విధానం","डेटा प्रबंधन नीति");
  add("I confirm the details are accurate, have informed my emergency contact, and consent to Edutrip’s stated use and secure storage of my details, photo and masked Aadhaar copy under the Data Handling Policy. *","వివరాలు సరైనవని, నా అత్యవసర సంప్రదింపు వ్యక్తికి సమాచారం ఇచ్చానని ధృవీకరిస్తున్నాను. సమాచార నిర్వహణ విధానం ప్రకారం నా వివరాలు, ఫోటో మరియు మాస్క్ చేసిన ఆధార్ ప్రతిని పేర్కొన్న అవసరాలకు ఉపయోగించడానికి, సురక్షితంగా భద్రపరచడానికి ఎడ్యుట్రిప్‌కు సమ్మతిస్తున్నాను. *","मैं पुष्टि करता/करती हूँ कि विवरण सही हैं और मैंने अपने आपातकालीन संपर्क व्यक्ति को सूचित किया है। डेटा प्रबंधन नीति के अनुसार अपने विवरण, फोटो और मास्क की हुई आधार प्रति के बताए गए उपयोग एवं सुरक्षित संग्रह के लिए एडुट्रिप को सहमति देता/देती हूँ। *");
  add("Leave empty","ఖాళీగా ఉంచండి","खाली छोड़ें");
  add("Submit registration","నమోదును సమర్పించండి","पंजीकरण जमा करें");
  add("Loading registration… If this message remains, refresh the page or call 7989054712.","నమోదు లోడ్ అవుతోంది… ఈ సందేశం అలాగే ఉంటే పేజీని రిఫ్రెష్ చేయండి లేదా 7989054712కు కాల్ చేయండి.","पंजीकरण लोड हो रहा है… यदि यह संदेश बना रहे तो पेज रीफ्रेश करें या 7989054712 पर कॉल करें।");
  add("DETAILS RECEIVED","వివరాలు అందాయి","विवरण प्राप्त हुए");
  add("Thank you for registering.","నమోదు చేసుకున్నందుకు ధన్యవాదాలు.","पंजीकरण के लिए धन्यवाद।");
  add("Your registration reference is","మీ నమోదు సూచన సంఖ్య","आपकी पंजीकरण संदर्भ संख्या है");
  add(". Save this reference for any corrections.",". ఏవైనా సవరణల కోసం ఈ సంఖ్యను భద్రపరచండి.","। किसी भी सुधार के लिए यह संख्या सुरक्षित रखें।");
  add("Final trip dates shall be shared with the respective DEO office’s coordinating official.","తుది పర్యటన తేదీలను సంబంధిత డీఈఓ కార్యాలయ సమన్వయ అధికారికి తెలియజేస్తాము.","अंतिम यात्रा तिथियाँ संबंधित डीईओ कार्यालय के समन्वय अधिकारी को बताई जाएँगी।");
  add("Contact Edutrip: 7989054712","ఎడ్యుట్రిప్‌ను సంప్రదించండి: 7989054712","एडुट्रिप से संपर्क करें: 7989054712");
  add("Coordinated by Edutrip · PM SHRI Exposure Visit 2026","సమన్వయం: ఎడ్యుట్రిప్ · పీఎం శ్రీ అధ్యయన పర్యటన 2026","समन्वय: एडुट्रिप · पीएम श्री शैक्षिक भ्रमण 2026");
  add("Language","భాష","भाषा");
  add("Edutrip home","ఎడ్యుట్రిప్ హోమ్","एडुट्रिप मुख्य पृष्ठ");
  add("Edutrip","ఎడ్యుట్రిప్","एडुट्रिप");
  add("PM SHRI — Pradhan Mantri Schools for Rising India","పీఎం శ్రీ — ప్రధాన మంత్రి స్కూల్స్ ఫర్ రైజింగ్ ఇండియా","पीएम श्री — प्रधानमंत्री स्कूल्स फॉर राइजिंग इंडिया");
  add("Samagra Shiksha","సమగ్ర శిక్ష","समग्र शिक्षा");
  add("Please complete this required field.","దయచేసి ఈ తప్పనిసరి వివరాన్ని నింపండి.","कृपया यह अनिवार्य विवरण भरें।");
  add("Please confirm this declaration.","దయచేసి ఈ ప్రకటనకు సమ్మతి తెలపండి.","कृपया इस घोषणा की पुष्टि करें।");
  add("Please enter a valid email address.","దయచేసి సరైన ఈమెయిల్ చిరునామా నమోదు చేయండి.","कृपया सही ईमेल पता भरें।");
  add("Please enter a valid 10-digit Indian mobile number.","దయచేసి సరైన 10 అంకెల భారతీయ మొబైల్ నంబర్ నమోదు చేయండి.","कृपया सही 10 अंकों का भारतीय मोबाइल नंबर भरें।");
  add("Please enter a valid date of birth.","దయచేసి సరైన పుట్టిన తేదీ నమోదు చేయండి.","कृपया सही जन्म तिथि भरें।");
  add("Please check this field.","దయచేసి ఈ వివరాన్ని తనిఖీ చేయండి.","कृपया इस विवरण की जाँच करें।");
  add("Registration could not start. Please refresh or use an up-to-date browser. For assistance, call 7989054712.","నమోదు ప్రారంభం కాలేదు. పేజీని రిఫ్రెష్ చేయండి లేదా తాజా బ్రౌజర్‌ను ఉపయోగించండి. సహాయం కోసం 7989054712కు కాల్ చేయండి.","पंजीकरण शुरू नहीं हो सका। पेज रीफ्रेश करें या नया ब्राउज़र उपयोग करें। सहायता के लिए 7989054712 पर कॉल करें।");
  add("Choose a JPG or PNG photograph up to 2 MB.","గరిష్ఠంగా 2 MB పరిమాణంలో JPG లేదా PNG ఫోటోను ఎంచుకోండి.","अधिकतम 2 MB का JPG या PNG फोटो चुनें।");
  add("Choose a PDF, JPG or PNG masked Aadhaar copy up to 5 MB.","గరిష్ఠంగా 5 MB పరిమాణంలో PDF, JPG లేదా PNG మాస్క్ చేసిన ఆధార్ ప్రతిని ఎంచుకోండి.","अधिकतम 5 MB की PDF, JPG या PNG मास्क की हुई आधार प्रति चुनें।");
  add("Submitting your registration…","మీ నమోదు సమర్పించబడుతోంది…","आपका पंजीकरण जमा किया जा रहा है…");
  add("Preparing your files…","మీ ఫైళ్లు సిద్ధం చేస్తున్నాము…","आपकी फाइलें तैयार की जा रही हैं…");
  add("Uploading your registration. Please keep this page open…","మీ నమోదు అప్‌లోడ్ అవుతోంది. దయచేసి ఈ పేజీ తెరిచి ఉంచండి…","आपका पंजीकरण अपलोड हो रहा है। कृपया यह पेज खुला रखें…");
  add("Connection interrupted. Retrying your registration safely…","కనెక్షన్‌కు అంతరాయం కలిగింది. మీ నమోదును సురక్షితంగా మళ్లీ ప్రయత్నిస్తున్నాము…","कनेक्शन बाधित हुआ। आपका पंजीकरण सुरक्षित रूप से दोबारा भेजा जा रहा है…");
  add("Support code:","సహాయ కోడ్:","सहायता कोड:");
  add("We could not read your photograph. Please select that file again. Your other details remain in this form.","మీ ఫోటోను చదవలేకపోయాము. దయచేసి ఆ ఫైలును మళ్లీ ఎంచుకోండి. మీ ఇతర వివరాలు ఈ ఫారమ్‌లోనే ఉన్నాయి.","आपका फोटो पढ़ा नहीं जा सका। कृपया फाइल दोबारा चुनें। आपके अन्य विवरण इस फॉर्म में सुरक्षित हैं।");
  add("We could not read your masked Aadhaar copy. Please select that file again. Your other details remain in this form.","మీ మాస్క్ చేసిన ఆధార్ ప్రతిని చదవలేకపోయాము. దయచేసి ఆ ఫైలును మళ్లీ ఎంచుకోండి. మీ ఇతర వివరాలు ఈ ఫారమ్‌లోనే ఉన్నాయి.","आपकी मास्क की हुई आधार प्रति पढ़ी नहीं जा सकी। कृपया फाइल दोबारा चुनें। आपके अन्य विवरण इस फॉर्म में सुरक्षित हैं।");
  add("Please check the required details and uploaded files, then try again.","తప్పనిసరి వివరాలు మరియు అప్‌లోడ్ చేసిన ఫైళ్లను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.","कृपया अनिवार्य विवरण और अपलोड की गई फाइलों की जाँच करके दोबारा प्रयास करें।");
  add("Use a photo up to 2 MB and masked Aadhaar up to 5 MB.","గరిష్ఠంగా 2 MB ఫోటో మరియు 5 MB మాస్క్ చేసిన ఆధార్ ప్రతిని ఉపయోగించండి.","अधिकतम 2 MB का फोटो और 5 MB की मास्क की हुई आधार प्रति उपयोग करें।");
  add("Too many submissions. Please wait a few minutes before retrying.","చాలా నమోదులు సమర్పించబడ్డాయి. కొన్ని నిమిషాలు వేచి ఉండి మళ్లీ ప్రయత్నించండి.","बहुत अधिक पंजीकरण भेजे गए हैं। कृपया कुछ मिनट बाद दोबारा प्रयास करें।");
  add("We could not confirm your submission. Your details remain in this form. Please retry or call 7989054712.","మీ నమోదు సమర్పణను నిర్ధారించలేకపోయాము. మీ వివరాలు ఈ ఫారమ్‌లోనే ఉన్నాయి. మళ్లీ ప్రయత్నించండి లేదా 7989054712కు కాల్ చేయండి.","आपका पंजीकरण जमा होने की पुष्टि नहीं हो सकी। आपके विवरण इस फॉर्म में सुरक्षित हैं। दोबारा प्रयास करें या 7989054712 पर कॉल करें।");
  add("The upload took too long. Your details remain in this form. Please retry on a stable connection.","అప్‌లోడ్‌కు ఎక్కువ సమయం పట్టింది. మీ వివరాలు ఈ ఫారమ్‌లోనే ఉన్నాయి. స్థిరమైన ఇంటర్నెట్ కనెక్షన్‌తో మళ్లీ ప్రయత్నించండి.","अपलोड में अधिक समय लगा। आपके विवरण इस फॉर्म में सुरक्षित हैं। स्थिर इंटरनेट कनेक्शन पर दोबारा प्रयास करें।");
  add("The upload connection failed. Your details remain in this form. Please retry; if it continues, call 7989054712.","అప్‌లోడ్ కనెక్షన్ విఫలమైంది. మీ వివరాలు ఈ ఫారమ్‌లోనే ఉన్నాయి. మళ్లీ ప్రయత్నించండి; సమస్య కొనసాగితే 7989054712కు కాల్ చేయండి.","अपलोड कनेक्शन विफल हुआ। आपके विवरण इस फॉर्म में सुरक्षित हैं। दोबारा प्रयास करें; समस्या बनी रहे तो 7989054712 पर कॉल करें।");
  let language = 'en';
  const textNodes = [], attributes = [];
  const t = text => translations[text]?.[language] || text;
  function collect(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script,style,noscript,[data-no-translate],#status,#reference')) continue;
      if (node.textContent.trim()) textNodes.push({node, original:node.textContent});
    }
    root.querySelectorAll('[placeholder],[alt],[aria-label]').forEach(element => {
      for (const name of ['placeholder','alt','aria-label']) {
        if (element.hasAttribute(name)) attributes.push({element, name, original:element.getAttribute(name)});
      }
    });
  }
  function renderMessage(element) {
    element.textContent = t(element.dataset.i18nMessage);
    if (element.dataset.i18nSupport) element.textContent += ` ${t('Support code:')} ${element.dataset.i18nSupport}`;
  }
  function message(element, source, support = '') {
    element.dataset.i18nMessage = source;
    element.dataset.i18nSupport = support;
    renderMessage(element);
  }
  function validity(element, source) {
    element.dataset.i18nError = source;
    element.setCustomValidity(t(source));
  }
  function apply(next) {
    if (!['en','te','hi'].includes(next)) return;
    language = next;
    document.documentElement.lang = next;
    document.title = t('PM SHRI Exposure Visit Registration | Edutrip');
    textNodes.forEach(({node,original}) => { node.textContent = original.replace(original.trim(),t(original.trim())); });
    attributes.forEach(({element,name,original}) => element.setAttribute(name,t(original)));
    document.querySelectorAll('[data-i18n-message]').forEach(renderMessage);
    document.querySelectorAll('[data-i18n-error]').forEach(element => element.setCustomValidity(t(element.dataset.i18nError)));
    document.querySelector('#language-switch').value = next;
  }
  function errorMessage(error) {
    if (translations[error.message] || language === 'en') return error.message;
    if (error.code === 'FILE_PHOTO') return 'We could not read your photograph. Please select that file again. Your other details remain in this form.';
    if (error.code === 'FILE_AADHAAR') return 'We could not read your masked Aadhaar copy. Please select that file again. Your other details remain in this form.';
    if (error.status === 400 || error.status === 422) return 'Please check the required details and uploaded files, then try again.';
    if (error.status === 413) return 'Use a photo up to 2 MB and masked Aadhaar up to 5 MB.';
    if (error.status === 429) return 'Too many submissions. Please wait a few minutes before retrying.';
    return 'We could not confirm your submission. Your details remain in this form. Please retry or call 7989054712.';
  }
  window.REGISTRATION_I18N = {t,message,validity,errorMessage,apply,translations};
  document.querySelectorAll('#registration option').forEach(option => {
    if (!option.hasAttribute('value')) option.value = option.textContent;
  });
  collect(document.querySelector('body'));
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
    apply(button.dataset.language);
    document.querySelector('#language-choice').hidden = true;
    document.querySelector('#registration-content').hidden = false;
    document.querySelector('#language-switch').focus();
  }));
  document.querySelector('#language-switch').addEventListener('change', event => apply(event.target.value));
  // Translate browser validation while preserving standard required/pattern/date checks.
  const form = document.querySelector('#registration');
  form.addEventListener('invalid', event => {
    const input = event.target;
    if (input.validity.customError) return;
    const key = input.validity.valueMissing ? (input.type === 'checkbox' ? 'Please confirm this declaration.' : 'Please complete this required field.')
      : input.type === 'email' ? 'Please enter a valid email address.'
      : input.type === 'tel' ? 'Please enter a valid 10-digit Indian mobile number.'
      : input.type === 'date' ? 'Please enter a valid date of birth.' : 'Please check this field.';
    validity(input,key);
  },true);
  for (const event of ['input','change']) form.addEventListener(event, e => {
    // File validation is owned by the file-change handler.
    if (e.target.type !== 'file' && e.target.setCustomValidity) validity(e.target,'');
  });
})();
