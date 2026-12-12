/**
 * Pearl Garden — Valima Digital Invitation Configuration
 * Edit any value below to personalize names, dates, venue, colours, and copy.
 */
window.INVITATION_CONFIG = {
  couple: {
    hosts: "Shaista & Riyaz",
    inviteLine1: "Request your gracious presence",
    inviteLine2: "for the Valima of their son",
    partnerOne: "Owaiz",
    partnerTwo: "Saleha",
    brideLineage: "D/O of Tahera and Late Mohammed Obaid Patel",
    monogram: "O ♥ S"
  },

  date: {
    // 26th Jan 2027, 8:00 PM IST
    iso: "2027-01-26T20:00:00+05:30",
    endIso: "2027-01-26T23:30:00+05:30",
    blessing: "In Sha Allah",
    onLabel: "On",
    displayDay: "Tuesday",
    displayDate: "26th Jan 2027",
    displayTime: "Dinner - 8 pm onwards",
    displayLocation: "Location - Cutchi Memon Jamath khana",
    city: "Bengaluru"
  },

  welcome: {
    eyebrow: "Bismillahir Rahmanir Rahim",
    heading: "A Joyous Beginning",
    paragraphs: [
      "With gratitude to the Almighty, we joyfully invite our cherished family and friends to grace the Valima celebration of Owaiz and Saleha.",
      "In Sha Allah, we look forward to welcoming you for an evening of warmth, prayers, and festive dinner in Bengaluru."
    ],
    signature: "With warm regards, Shaista & Riyaz"
  },

  moment: {
    eyebrow: "Valima Celebration",
    heading: "An Evening of Blessings",
    hint: "Rub the pearlescent veil with your finger to reveal",
    caption: "26th Jan 2027 · Bengaluru",
    image: "assets/valima-keepsake.png"
  },

  venues: [
    {
      label: "Valima & Dinner",
      title: "Cutchi Memon Jamath Khana",
      time: "Tuesday, 26th Jan 2027 · Dinner — 8:00 PM onwards",
      address: "Cutchi Memon Jamath Khana, Bengaluru, Karnataka",
      note: "In Sha Allah · Your gracious presence and duas will be our greatest honour.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Cutchi+Memon+Jamath+Khana+Bengaluru"
    }
  ],

  dressCode: {
    eyebrow: "Attire",
    heading: "Traditional & Festive",
    description: "Traditional festive attire or formal evening wear in soft garden tones of ivory, sage, olive, champagne, and antique gold.",
    swatches: [
      { name: "Olive Leaf", hex: "#556b3a", note: "Deep olive silk, sherwani & brocade accents" },
      { name: "Sage Mist", hex: "#8e9b7c", note: "Soft botanical sage organza & chiffon" },
      { name: "Pearl Ivory", hex: "#ece5d5", note: "Warm pearl ivory & delicate threadwork" },
      { name: "Champagne", hex: "#d6c29b", note: "Luminous champagne tissue & crepe" },
      { name: "Antique Gold", hex: "#b39a62", note: "Heirloom zardozi & antique gold embroidery" }
    ]
  },

  programme: [
    { time: "19:45", title: "Guest Arrival", detail: "Warm welcome & greetings at the hall", icon: "lantern" },
    { time: "20:00", title: "Dinner Commences", detail: "Valima dinner — 8 pm onwards", icon: "dinner" },
    { time: "20:30", title: "Blessings for the Couple", detail: "Greetings, prayers & well-wishes for Owaiz & Saleha", icon: "rings" },
    { time: "22:00", title: "Desserts & Gratitude", detail: "Sweet delicacies & heartfelt farewells", icon: "sparkles" }
  ],

  gifts: {
    eyebrow: "Duas & Blessings",
    heading: "Your presence is our gift",
    message: "Your gracious presence and heartfelt prayers for Owaiz and Saleha are the greatest blessing we could ask for.",
    envelopePrompt: "Tap the wax seal to open keepsake note",
    cardEyebrow: "With Gratitude",
    cardTitle: "Owaiz & Saleha",
    cardDua: "“Barakallahu lakuma wa baraka alaikuma wa jama'a bainakuma fi khair”",
    cardSubtext: "No gifts please — your duas & presence mean the world to our families."
  },

  stay: {
    eyebrow: "Venue & Travel",
    heading: "Getting there",
    travelNote: "Cutchi Memon Jamath Khana is centrally located in Bengaluru and easily reachable via cab, metro, and major city arteries. On-site assistance will be available upon arrival.",
    hotels: [
      {
        name: "Cutchi Memon Jamath Khana",
        distance: "Venue Map",
        note: "Tap to view or open live directions in Google Maps for Bengaluru.",
        url: "https://www.google.com/maps/search/?api=1&query=Cutchi+Memon+Jamath+Khana+Bengaluru",
        embedUrl: "https://maps.google.com/maps?q=Cutchi+Memon+Jamath+Khana+Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
      },
      {
        name: "Central Bengaluru Hotels",
        distance: "10–15 min away",
        note: "Convenient stays around MG Road, Richmond Road, and Commercial Street.",
        url: "https://www.google.com/maps/search/?api=1&query=Hotels+near+Cutchi+Memon+Jamath+Khana+Bengaluru",
        embedUrl: "https://maps.google.com/maps?q=Hotels+near+Cutchi+Memon+Jamath+Khana+Bengaluru&t=&z=14&ie=UTF8&iwloc=&output=embed"
      }
    ]
  },

  faq: [
    {
      q: "What time does dinner begin?",
      a: "In Sha Allah, Valima dinner will be served from 8:00 PM onwards on Tuesday, 26th Jan 2027."
    },
    {
      q: "Where is the venue located?",
      a: "The Valima will be held at Cutchi Memon Jamath Khana, Bengaluru. You can tap 'Open in Maps' above for turn-by-turn directions."
    },
    {
      q: "Is parking available at the venue?",
      a: "Yes, parking space and drop-off assistance are available at the venue entrance."
    },
    {
      q: "How can we share our RSVP?",
      a: "Kindly submit the RSVP card below so our family can look forward to welcoming you."
    }
  ],

  rsvp: {
    eyebrow: "Kindly Reply",
    heading: "RSVP",
    deadline: "We look forward to welcoming you, In Sha Allah",
    // Paste your Google Apps Script web app URL here (see RSVP-SETUP.md)
    endpoint: ""
  }
};
