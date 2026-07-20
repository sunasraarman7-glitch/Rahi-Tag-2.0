import { create } from 'zustand';

export type Language = 'en' | 'hi';
export type Theme = 'dark' | 'light';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error' | 'warning';
  text: string;
}

interface AppState {
  theme: Theme;
  language: Language;
  toasts: ToastMessage[];
  showCookieConsent: boolean;
  showLoadingScreen: boolean;
  
  // Actions
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  addToast: (text: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  acceptCookies: () => void;
  dismissLoading: () => void;
  
  // Translation Dictionaries
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    navHome: "Home",
    navFeatures: "Features",
    navHowItWorks: "How It Works",
    navPricing: "Pricing",
    navReviews: "Reviews",
    navFAQ: "FAQ",
    navContact: "Contact",
    navOrderNow: "Order Now",
    navLogin: "Client Portal",
    
    // Hero
    heroTitle1: "One Smart QR.",
    heroTitle2: "Complete Vehicle Protection.",
    heroSub: "Protect your vehicle, ensure parking privacy, and receive emergency alerts securely. Connect with helper citizens instantly without sharing your personal phone number.",
    btnOrderNow: "Order Tag Now",
    btnDemo: "Watch Live Demo",
    btnLearn: "Explore Benefits",
    tagVehicleProtected: "Vehicle Protected",
    tagQRVerified: "QR Sticker Verified",
    tagEmergencyReady: "Emergency Contacts Sync",
    tagStatusActive: "Status Active",
    
    // Stats
    statProtected: "Vehicles Protected",
    statScans: "Successful Scans",
    statUptime: "Service Availability",
    statSupport: "Citizen Care",
    
    // Timeline
    howTitle: "How It Works",
    howSub: "A seamless, secure setup designed to connect you and other road users in under a minute.",
    step1Title: "Order Tag",
    step1Desc: "Select your premium waterproof QR sticker package.",
    step2Title: "Fast Delivery",
    step2Desc: "Receive your security package at your doorstep in 3-5 days.",
    step3Title: "Activate Scan",
    step3Desc: "Scan the QR with your phone and register vehicle details in 30 seconds.",
    step4Title: "Apply Sticker",
    step4Desc: "Stick the reflective premium glass sticker on your car or bike.",
    step5Title: "Citizen Alert",
    step5Desc: "Anyone scanning the QR is guided to a secure contact portal.",
    step6Title: "Privacy Connect",
    step6Desc: "Receive calls or texts immediately without revealing your identity.",
    
    // Simulator
    simTitle: "Scan Simulator",
    simSub: "Test the user experience from both sides: scanning the vehicle QR and receiving the alert.",
    simStickLabel: "Reflective QR Tag on Vehicle",
    simPhoneLabel: "Citizen Smartphone Interface",
    simBtnScan: "Scan QR Sticker",
    simScanning: "Scanning Tag...",
    simSuccess: "Tag Verified! Opening Portal...",
    simReset: "Reset Simulator",
    portalVerified: "Rahi Security Verified",
    portalCall: "Call Owner (Secure)",
    portalAlert: "Send Alert Notification",
    portalEmergency: "Medical Profile",
    portalBlood: "Blood Group",
    portalInsurance: "Emergency Contact",
    portalPrivacyText: "Your phone number is completely hidden from the scanner. Communication is fully routed and encrypted.",
    
    // Order / Checkout
    orderTitle: "Protect Your Vehicle Today",
    orderSub: "Choose a premium reflective sticker bundle. No monthly subscription required.",
    packSingle: "Single Tag Pack",
    packSingleDesc: "Perfect for a single car or motorcycle.",
    packDouble: "Double Pack",
    packDoubleDesc: "Ideal for a multi-vehicle household (2 stickers).",
    packFleet: "Fleet Pack",
    packFleetDesc: "Up to 5 vehicles. Best value for logistics & offices.",
    priceSingle: "₹349",
    priceDouble: "₹599",
    priceFleet: "₹1,299",
    shippingFree: "Free Express Shipping Included",
    formName: "Full Name",
    formPhone: "Mobile Number",
    formAddress: "Shipping Address",
    formPincode: "PIN Code",
    formVehicle: "Vehicle Plate Number (Optional)",
    btnSubmitOrder: "Proceed to Secure Payment",
    orderSuccess: "Order simulation successful! Thank you for purchasing Rahi Tag.",
    
    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqSub: "Everything you need to know about security, activation, and usage.",
    faqQ1: "Will my phone number be visible to anyone who scans?",
    faqA1: "Absolutely not. Rahi Tag functions as a secure gateway. When someone scans your tag, they use our anonymized calling system, meaning they can call or message you, but they will never see your direct contact details.",
    faqQ2: "Do I have to pay a monthly subscription?",
    faqA2: "No. Your Rahi Tag purchase is a one-time charge. It includes the physical reflective tag, the digital portal configuration, and secure routing services for life with no monthly fees.",
    faqQ3: "How does emergency health profiling work?",
    faqA3: "When registering your tag, you can optionally list your blood group and an emergency contact. If an emergency occurs, first responders can scan the QR to view this critical information immediately.",
    faqQ4: "What if I sell my vehicle or lose my tag?",
    faqA4: "You can easily transfer tag ownership or deactivate it from your secure online dashboard in real time.",
  },
  hi: {
    // Navigation
    navHome: "होम",
    navFeatures: "विशेषताएं",
    navHowItWorks: "यह कैसे काम करता है",
    navPricing: "कीमतें",
    navReviews: "समीक्षाएं",
    navFAQ: "अक्सर पूछे जाने वाले सवाल",
    navContact: "संपर्क करें",
    navOrderNow: "अभी खरीदें",
    navLogin: "क्लाइंट पोर्टल",
    
    // Hero
    heroTitle1: "एक स्मार्ट QR।",
    heroTitle2: "वाहन की संपूर्ण सुरक्षा।",
    heroSub: "अपने वाहन की सुरक्षा करें, पार्किंग गोपनीयता सुनिश्चित करें, और आपातकालीन अलर्ट सुरक्षित रूप से प्राप्त करें। अपना व्यक्तिगत नंबर साझा किए बिना अन्य नागरिकों से तुरंत जुड़ें।",
    btnOrderNow: "टैग अभी ऑर्डर करें",
    btnDemo: "लाइव डेमो देखें",
    btnLearn: "फायदे जानें",
    tagVehicleProtected: "वाहन सुरक्षित",
    tagQRVerified: "टैग सत्यापित",
    tagEmergencyReady: "आपातकालीन संपर्क सिंक",
    tagStatusActive: "स्टेटस एक्टिव",
    
    // Stats
    statProtected: "सुरक्षित वाहन",
    statScans: "सफल स्कैन",
    statUptime: "सेवा की उपलब्धता",
    statSupport: "नागरिक सहायता",
    
    // Timeline
    howTitle: "यह कैसे काम करता है",
    howSub: "एक सुरक्षित सेटअप जो आपको और अन्य सड़क उपयोगकर्ताओं को 1 मिनट से भी कम समय में जोड़ता है।",
    step1Title: "टैग ऑर्डर करें",
    step1Desc: "अपना प्रीमियम वॉटरप्रूफ QR स्टिकर पैकेज चुनें।",
    step2Title: "तेज़ डिलीवरी",
    step2Desc: "3-5 दिनों में अपने दरवाजे पर सुरक्षा पैकेज प्राप्त करें।",
    step3Title: "टैग एक्टिवेट करें",
    step3Desc: "फ़ोन से QR स्कैन करें और 30 सेकंड में विवरण दर्ज करें।",
    step4Title: "स्टिकर लगाएं",
    step4Desc: "अपनी कार या बाइक पर परावर्तक ग्लास स्टिकर चिपकाएं।",
    step5Title: "नागरिक अलर्ट",
    step5Desc: "QR स्कैन करने वाले को सीधे सुरक्षित संपर्क पोर्टल पर भेजा जाता।",
    step6Title: "प्राइवेसी कनेक्ट",
    step6Desc: "अपनी पहचान बताए बिना तुरंत कॉल या संदेश प्राप्त करें।",
    
    // Simulator
    simTitle: "स्कैन सिम्युलेटर",
    simSub: "दोनों तरफ से अनुभव का परीक्षण करें: वाहन QR स्कैन करना और अलर्ट प्राप्त करना।",
    simStickLabel: "वाहन पर रिफ्लेक्टिव QR टैग",
    simPhoneLabel: "नागरिक स्मार्टफोन इंटरफ़ेस",
    simBtnScan: "QR स्टिकर स्कैन करें",
    simScanning: "टैग स्कैन किया जा रहा है...",
    simSuccess: "टैग सत्यापित! पोर्टल खुल रहा है...",
    simReset: "सिम्युलेटर रीसेट करें",
    portalVerified: "राही सुरक्षा सत्यापित",
    portalCall: "मालिक को कॉल करें (सुरक्षित)",
    portalAlert: "अलर्ट नोटिफिकेशन भेजें",
    portalEmergency: "आपातकालीन प्रोफाइल",
    portalBlood: "रक्त समूह",
    portalInsurance: "आपातकालीन संपर्क",
    portalPrivacyText: "आपका फोन नंबर स्कैनर से पूरी तरह छिपा हुआ है। सभी कॉल राउटेड और सुरक्षित हैं।",
    
    // Order / Checkout
    orderTitle: "आज ही अपने वाहन को सुरक्षित करें",
    orderSub: "एक प्रीमियम परावर्तक स्टिकर बंडल चुनें। कोई मासिक सदस्यता की आवश्यकता नहीं है।",
    packSingle: "सिंगल टैग पैक",
    packSingleDesc: "एक कार या मोटरसाइकिल के लिए उपयुक्त।",
    packDouble: "डबल पैक",
    packDoubleDesc: "दो वाहनों वाले परिवार के लिए आदर्श (2 स्टिकर)।",
    packFleet: "फ्लीट पैक",
    packFleetDesc: "5 वाहनों तक। लॉजिस्टिक्स और कार्यालयों के लिए सर्वोत्तम।",
    priceSingle: "₹349",
    priceDouble: "₹599",
    priceFleet: "₹1,299",
    shippingFree: "फ्री एक्सप्रेस शिपिंग शामिल",
    formName: "पूरा नाम",
    formPhone: "मोबाइल नंबर",
    formAddress: "डिलीवरी का पता",
    formPincode: "पिन कोड",
    formVehicle: "वाहन नंबर (वैकल्पिक)",
    btnSubmitOrder: "सुरक्षित भुगतान के लिए आगे बढ़ें",
    orderSuccess: "ऑर्डर सिमुलेशन सफल रहा! राही टैग खरीदने के लिए धन्यवाद।",
    
    // FAQ
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faqSub: "सुरक्षा, सक्रियता और उपयोग के बारे में वह सब कुछ जो आपको जानना आवश्यक है।",
    faqQ1: "क्या मेरा फोन नंबर स्कैन करने वाले को दिखाई देगा?",
    faqA1: "बिल्कुल नहीं। राही टैग एक सुरक्षित गेटवे के रूप में कार्य करता है। जब कोई आपका टैग स्कैन करता है, तो वे हमारे सुरक्षित कॉलिंग सिस्टम का उपयोग करते हैं। वे आपसे संपर्क तो कर सकते हैं, लेकिन आपका सीधा नंबर कभी नहीं देख पाएंगे।",
    faqQ2: "क्या मुझे कोई मासिक शुल्क देना होगा?",
    faqA2: "नहीं। आपका राही टैग एक बार का भुगतान है। इसमें भौतिक रिफ्लेक्टिव टैग, डिजिटल पोर्टल सेटअप और जीवन भर के लिए मुफ्त सुरक्षित राउटिंग सेवाएं शामिल हैं।",
    faqQ3: "आपातकालीन स्वास्थ्य प्रोफाइलिंग कैसे काम करती है?",
    faqA3: "पंजीकरण के समय आप चाहें तो अपना रक्त समूह और आपातकालीन संपर्क नंबर जोड़ सकते हैं। दुर्घटना की स्थिति में, बचाव दल तुरंत जानकारी देखने के लिए QR को स्कैन कर सकते हैं।",
    faqQ4: "अगर मैं अपना वाहन बेच दूं या टैग खो जाए तो?",
    faqA4: "आप अपने सुरक्षित ऑनलाइन डैशबोर्ड से वास्तविक समय में टैग का स्वामित्व स्थानांतरित कर सकते हैं या इसे निष्क्रिय कर सकते हैं।",
  }
};

export const useAppStore = create<AppState>((set, get) => ({
  theme: (localStorage.getItem('theme') as Theme) || 'dark',
  language: (localStorage.getItem('lang') as Language) || 'en',
  toasts: [],
  showCookieConsent: !localStorage.getItem('cookies_accepted'),
  showLoadingScreen: !sessionStorage.getItem('loading_done'),
  
  toggleTheme: () => {
    const nextTheme = get().theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    set({ theme: nextTheme });
  },
  
  setLanguage: (lang: Language) => {
    localStorage.setItem('lang', lang);
    set({ language: lang });
  },
  
  addToast: (text: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { id, text, type }]
    }));
    
    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      get().removeToast(id);
    }, 4000);
  },
  
  removeToast: (id: string) => {
    set((state) => ({
      toasts: state.toasts.filter(toast => toast.id !== id)
    }));
  },
  
  acceptCookies: () => {
    localStorage.setItem('cookies_accepted', 'true');
    set({ showCookieConsent: false });
  },
  
  dismissLoading: () => {
    sessionStorage.setItem('loading_done', 'true');
    set({ showLoadingScreen: false });
  },
  
  t: (key: string) => {
    const lang = get().language;
    const dict = translations[lang] || translations['en'];
    return (dict as any)[key] || key;
  }
}));
