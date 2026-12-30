export const invitationData = {
  brand: {
    name: 'K&D Moments',
    tagline: 'Literary Events & Bespoke Digital Invitations',
    organizer: 'K&D Moments Literary Events',
  },

  cover: {
    promptText: 'නව සාහිත්‍යමය අත්දැකීමකට ඔබ සූදානම්ද?',
    openButtonText: 'ආරාධනය විවෘත කරන්න',
    hintText: 'පොත මත හෝ බොත්තම මත ක්ලික් කරන්න',
  },

  book: {
    title: 'සඳ එළියෙන් ලියූ කතාවක්',
    author: 'කවීෂ් දිල්හාර බණ්ඩාර',
    authorLabel: 'කර්තෘ',
    subtitle: 'හදවතට සමීප වූ අකුරු අතරින්...',
    editionLabel: 'ප්‍රථම මුද්‍රණය · 2027',
    description:
      'ජීවිතය, ආදරය, මතකයන් සහ මිනිස් හැඟීම් අකුරු අතරින් විවරණය කරන හෘදයාංගම සාහිත්‍යමය නිර්මාණයකි.',
    spineText: 'සඳ එළියෙන් ලියූ කතාවක්',
    excerptLines: [
      'සඳ එළිය වැටුණු රැයක',
      'අකුරු අතරින් ඇසුණු නිහඬ කතාව...',
      'හදවතක සැඟවුණු සියුම් හැඟීම්',
      'පිටුවෙන් පිටුව දිග හැරෙන',
      'සාහිත්‍යමය ආමන්ත්‍රණයකි.',
    ],
  },

  invitation: {
    greeting: 'සාදරයෙන් ආරාධනා කරමු!',
    eventTitle: 'නව ග්‍රන්ථය එළිදැක්වීමේ මහෝත්සවය',
    bookTitleQuote: '“සඳ එළියෙන් ලියූ කතාවක්”',
    messageParagraphs: [
      'අකුරු අතරින් ජීවිතයේ සුන්දරත්වය සොයා යන සාහිත්‍යමය ගමනක නව පියවරක් සනිටුහන් කරමින්, මා විසින් රචිත නවතම ග්‍රන්ථය එළිදැක්වීමේ විශේෂ අවස්ථාවට ඔබතුමන්ට/ඔබතුමියට ගෞරවයෙන් හා සෙනෙහසින් ආරාධනා කර සිටිමි.',
      'ඔබගේ පැමිණීම මෙම සුවිශේෂී අවස්ථාව තවත් අර්ථවත් කරනු ඇත.',
    ],
    signatureLine: 'මෙයට ගෞරවයෙන්,',
  },

  eventDetails: [
    {
      id: 'date',
      label: 'දිනය',
      value: '2027 ජනවාරි 25',
      subValue: 'සඳුදා දින',
      icon: 'calendar',
    },
    {
      id: 'time',
      label: 'වේලාව',
      value: 'පෙ.ව. 10.00',
      subValue: 'පිළිගැනීම පෙ.ව. 9.30 සිට',
      icon: 'clock',
    },
    {
      id: 'venue',
      label: 'ස්ථානය',
      value: 'මහජන පුස්තකාල ශ්‍රවණාගාරය, කොළඹ',
      subValue: 'ශ්‍රීමත් මාකස් ප්‍රනාන්දු මාවත, කොළඹ 07',
      icon: 'mapPin',
    },
    {
      id: 'guest',
      label: 'විශේෂ ආරාධිත අමුත්තා',
      value: 'මහාචාර්ය සුනිල් ආරියරත්න',
      subValue: 'ප්‍රධාන දේශනය',
      icon: 'award',
    },
    {
      id: 'organizer',
      label: 'සංවිධානය',
      value: 'K&D Moments Literary Events',
      subValue: 'විමසීම් සහ සහයෝගීතාවය',
      icon: 'sparkles',
    },
  ],

  location: {
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Colombo+Public+Library+Auditorium+Sri+Lanka',
    mapButtonLabel: 'Google Maps හි ස්ථානය බලන්න',
  },

  actions: {
    replayLabel: 'නැවත විවෘත කරන්න',
    shareLabel: 'ආරාධනය බෙදාගන්න',
    sharedSuccessLabel: 'සබැඳිය පිටපත් විය!',
    printLabel: 'බාගන්න / මුද්‍රණය කරන්න',
  },

  closing: {
    honorText: 'ඔබගේ පැමිණීම අපට මහත් ගෞරවයකි.',
    thankYouText: 'ස්තුතියි!',
    brandCredit: 'Crafted with elegance by K&D Moments',
  },

  assets: {
    libraryHero: '/images/library-hero.jpg',
    libraryHeroFallback: '/images/library-fallback.jpg',
    invitationLinen: '/images/invitation-linen.jpg',
  },

  navigation: [
    { id: 'invitation-card', label: 'ආරාධනය' },
    { id: 'event-details', label: 'විස්තර' },
    { id: 'book-showcase', label: 'ග්‍රන්ථය' },
    { id: 'closing-section', label: 'ස්තුතිය' },
  ],
};
