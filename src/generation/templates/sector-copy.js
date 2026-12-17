'use strict';

// Sector-specific placeholder copy for demo sites, so a generated draft reads like a real business
// of that kind instead of "Our main service / Contact us for details". English and Kinyarwanda (the
// two default languages) are written out; other languages fall back to the generic copy in
// fallback.js but still borrow these service titles. {name} and {where} are filled in per prospect.
// This is a starting draft - the admin edits it in the brief before showing a client.

const S = (title, en, rw) => ({ title, en, rw });

const SECTOR_COPY = {
  hotel: {
    sub: { en: 'Comfortable rooms, warm service and an easy place to stay in {where}.', rw: 'Ibyumba byiza, serivisi nziza n’aho mwakwakira abashyitsi mu {where}.' },
    about: { en: '{name} offers comfortable rooms and friendly service in {where}. Book a room, ask about our rates, or reach us on WhatsApp — we are happy to help you plan your stay.', rw: '{name} itanga ibyumba byiza na serivisi nziza mu {where}. Bika icyumba, ubaze ibiciro, cyangwa utwandikire kuri WhatsApp — turabafasha.' },
    services: [
      S('Rooms & suites', 'Clean, comfortable rooms for short and long stays.', 'Ibyumba bisukuye kandi byoroheye abashyitsi.'),
      S('Restaurant & bar', 'Local and international dishes, breakfast and drinks.', 'Ibiryo byo mu Rwanda n’ibyo hanze, ifunguro n’ibinyobwa.'),
      S('Events & conferences', 'Space for meetings, workshops and celebrations.', 'Umwanya w’inama, amahugurwa n’ibirori.'),
      S('Airport pickup', 'Arrange transport to and from Kigali airport.', 'Kubafasha kugera no kuva ku kibuga cy’indege.')
    ],
    why: { en: ['Warm, attentive service', 'Central and easy to reach in Kigali', 'Clear rates — ask any time'], rw: ['Serivisi nziza kandi yitondewe', 'Turi hafi, mubona byoroshye i Kigali', 'Ibiciro bisobanutse'] }
  },
  restaurant: {
    sub: { en: 'Fresh food, good coffee and a friendly place to eat in {where}.', rw: 'Ibiryo bishya, ikawa nziza n’aho mwarira mu {where}.' },
    about: { en: '{name} serves fresh, tasty food in {where}. Come in to eat, order for takeaway, or message us on WhatsApp to reserve a table.', rw: '{name} itegura ibiryo bishya kandi biryoshye mu {where}. Ngwino urye, utumize ibyo gutwara, cyangwa utwandikire kuri WhatsApp ubike imeza.' },
    services: [
      S('Dine-in', 'A comfortable place for lunch, dinner and coffee.', 'Umwanya wiza wo kurira ku manywa na nijoro.'),
      S('Takeaway & delivery', 'Order your favourite dishes to go.', 'Tumiza ibiryo byawe ukunda ubijyane.'),
      S('Events & catering', 'Food for meetings, parties and celebrations.', 'Ibiryo by’inama, ibirori n’iminsi mikuru.')
    ],
    why: { en: ['Fresh food, made to order', 'Fast, friendly service', 'Easy to find in Kigali'], rw: ['Ibiryo bishya, bitegurwa ako kanya', 'Serivisi yihuta kandi nziza', 'Tworoshye kuboneka i Kigali'] }
  },
  clinic: {
    sub: { en: 'Trusted care and medicines, close to you in {where}.', rw: 'Ubuvuzi bwizewe n’imiti, hafi yanyu mu {where}.' },
    about: { en: '{name} provides trusted health services in {where}. Call or message us on WhatsApp to ask about services or to book a visit.', rw: '{name} itanga serivisi z’ubuzima zizewe mu {where}. Duhamagare cyangwa utwandikire kuri WhatsApp ubaze serivisi cyangwa ubike igihe cyo kuza.' },
    services: [
      S('Consultations', 'See a qualified health worker for check-ups and advice.', 'Kwisuzumisha no kugirwa inama n’umuganga.'),
      S('Pharmacy', 'Prescription and over-the-counter medicines.', 'Imiti yandikiwe n’iyo mugura mutabanje kwandikirwa.'),
      S('Lab tests', 'Common tests with clear, timely results.', 'Ibizamini bisanzwe n’ibisubizo byihuse.')
    ],
    why: { en: ['Qualified, caring staff', 'Clean and well-equipped', 'Easy to reach by phone and WhatsApp'], rw: ['Abakozi babifitiye ubumenyi n’impuhwe', 'Ahasukuye kandi hitwaje ibikenewe', 'Tuboneka byoroshye kuri telefoni na WhatsApp'] }
  },
  law: {
    sub: { en: 'Clear legal advice you can trust, in {where}.', rw: 'Inama z’amategeko zumvikana kandi zizewe, mu {where}.' },
    about: { en: '{name} helps individuals and businesses with practical legal advice in {where}. Contact us to discuss your case in confidence.', rw: '{name} ifasha abantu n’ubucuruzi mu nama z’amategeko zifatika mu {where}. Twandikire tuganire ku kibazo cyawe mu ibanga.' },
    services: [
      S('Legal advice', 'Guidance on contracts, rights and obligations.', 'Ubuyobozi ku masezerano, uburenganzira n’inshingano.'),
      S('Business & contracts', 'Company registration, agreements and compliance.', 'Kwandikisha ibigo, amasezerano no kubahiriza amategeko.'),
      S('Representation', 'Support and representation when you need it.', 'Ubufasha no kubunganira igihe bibaye ngombwa.')
    ],
    why: { en: ['Clear advice, plain language', 'Discreet and professional', 'Responsive to your questions'], rw: ['Inama zumvikana, mu magambo yoroshye', 'Ibanga n’umwuga', 'Dusubiza ibibazo byanyu vuba'] }
  },
  accounting: {
    sub: { en: 'Accounting, tax and advice that keep your business in order, in {where}.', rw: 'Ibaruramari, imisoro n’inama bituma ubucuruzi bwawe bugenda neza, mu {where}.' },
    about: { en: '{name} helps businesses in {where} stay on top of their accounts and taxes. Contact us to see how we can support your business.', rw: '{name} ifasha ubucuruzi mu {where} gukurikirana neza ibaruramari n’imisoro. Twandikire urebe uko twabafasha.' },
    services: [
      S('Bookkeeping', 'Keep your records clear and up to date.', 'Kubika inyandiko zawe mu buryo busobanutse.'),
      S('Tax & RRA filing', 'Prepare and file your taxes on time.', 'Gutegura no gutanga imisoro ku gihe.'),
      S('Business advice', 'Practical advice to help your business grow.', 'Inama zifatika zifasha ubucuruzi gukura.')
    ],
    why: { en: ['Accurate and on time', 'Clear, honest advice', 'We explain the numbers simply'], rw: ['Ukuri kandi ku gihe', 'Inama zisobanutse kandi z’ukuri', 'Dusobanura imibare mu buryo bworoshye'] }
  },
  school: {
    sub: { en: 'Quality learning in a safe, welcoming place in {where}.', rw: 'Uburezi bwiza ahantu hatekanye kandi hakira abana mu {where}.' },
    about: { en: '{name} offers quality education in {where}. Contact us to learn about our programmes and how to enrol.', rw: '{name} itanga uburezi bwiza mu {where}. Twandikire umenye porogaramu zacu n’uko bakwiyandikisha.' },
    services: [
      S('Programmes', 'Our classes, levels and subjects.', 'Amashuri, ingero n’amasomo dutanga.'),
      S('Enrolment', 'How and when to register your child.', 'Uko n’igihe cyo kwandikisha umwana.'),
      S('Facilities', 'A safe place to learn, play and grow.', 'Ahantu hatekanye ho kwiga, gukina no gukura.')
    ],
    why: { en: ['Caring, qualified teachers', 'Safe and well-run', 'Clear communication with parents'], rw: ['Abarimu babifitiye ubumenyi n’impuhwe', 'Hatekanye kandi hayobowe neza', 'Itumanaho risobanutse n’ababyeyi'] }
  },
  tours: {
    sub: { en: 'Unforgettable trips across Rwanda, planned with care from {where}.', rw: 'Ingendo zitazibagirana mu Rwanda, zateguwe neza uhereye mu {where}.' },
    about: { en: '{name} plans tours and travel across Rwanda from {where}. Message us on WhatsApp to plan your trip or ask about packages.', rw: '{name} itegura ingendo n’ubukerarugendo mu Rwanda ihereye mu {where}. Utwandikire kuri WhatsApp dutegure urugendo rwawe.' },
    services: [
      S('Gorilla & wildlife tours', 'Trips to see gorillas and Rwanda’s wildlife.', 'Ingendo zo kureba ingagi n’inyamaswa z’u Rwanda.'),
      S('City & cultural tours', 'Discover Kigali and Rwandan culture.', 'Kumenya Kigali n’umuco nyarwanda.'),
      S('Airport & transport', 'Transfers and reliable transport.', 'Gutwara abagenzi no kubageza ku kibuga.')
    ],
    why: { en: ['Local knowledge you can trust', 'Trips planned around you', 'Clear prices, no surprises'], rw: ['Ubumenyi bw’aho buzewe', 'Ingendo zateguwe zibagenewe', 'Ibiciro bisobanutse, nta gutungurwa'] }
  },
  real_estate: {
    sub: { en: 'Houses, plots and offices across {where}.', rw: 'Amazu, ibibanza n’ibiro mu {where}.' },
    about: { en: '{name} helps you buy, sell or rent property in {where}. Contact us to see what is available or to list your property.', rw: '{name} ibafasha kugura, kugurisha cyangwa gukodesha imitungo mu {where}. Twandikire urebe ibiboneka cyangwa wandikishe imitungo yawe.' },
    services: [
      S('For sale', 'Houses, plots and commercial property.', 'Amazu, ibibanza n’imitungo y’ubucuruzi.'),
      S('For rent', 'Homes and offices to rent.', 'Amazu n’ibiro byo gukodesha.'),
      S('Property management', 'We help you manage and let your property.', 'Tubafasha gucunga no gukodesha imitungo yanyu.')
    ],
    why: { en: ['Verified listings', 'Areas we know well', 'Honest, clear guidance'], rw: ['Imitungo yagenzuwe', 'Uturere tuzi neza', 'Ubuyobozi bwiza kandi busobanutse'] }
  },
  construction: {
    sub: { en: 'Building and renovation done right, in {where}.', rw: 'Kubaka no gusana bikozwe neza, mu {where}.' },
    about: { en: '{name} builds and renovates for clients in {where}. Contact us to discuss your project and request a quote.', rw: '{name} yubaka kandi isana ku bakiriya bo mu {where}. Twandikire tuganire ku mushinga wawe maze tubahe igiciro.' },
    services: [
      S('Construction', 'Homes, shops and commercial buildings.', 'Amazu, amaduka n’inyubako z’ubucuruzi.'),
      S('Renovation', 'Repairs, extensions and finishing.', 'Gusana, kwagura no gusoza inyubako.'),
      S('Quotes & plans', 'Clear quotes and practical plans.', 'Ibiciro bisobanutse n’imigambi ifatika.')
    ],
    why: { en: ['Quality work, done on time', 'Clear quotes up front', 'Experienced, reliable team'], rw: ['Akazi keza, karangira ku gihe', 'Ibiciro bisobanutse mbere', 'Ikipe ifite uburambe kandi yizewe'] }
  },
  garage: {
    sub: { en: 'Honest car repairs and servicing in {where}.', rw: 'Gusana imodoka mu mucyo no kuzifata neza mu {where}.' },
    about: { en: '{name} repairs and services vehicles in {where}. Call or message us on WhatsApp to book your car in.', rw: '{name} isana kandi ifata neza imodoka mu {where}. Duhamagare cyangwa utwandikire kuri WhatsApp ubike imodoka yawe.' },
    services: [
      S('Repairs', 'Engine, brakes, electrics and more.', 'Moteri, feri, amashanyarazi n’ibindi.'),
      S('Servicing', 'Regular maintenance to keep you on the road.', 'Kuzifata neza kugira ngo zigume zikora.'),
      S('Diagnostics', 'We find the problem before we fix it.', 'Dushaka ikibazo mbere yo gusana.')
    ],
    why: { en: ['Honest, clear pricing', 'Skilled mechanics', 'Quick turnaround'], rw: ['Ibiciro bisobanutse kandi by’ukuri', 'Abakanishi b’inzobere', 'Dukora vuba'] }
  },
  retail: {
    sub: { en: 'Quality products at fair prices in {where}.', rw: 'Ibicuruzwa byiza ku biciro bidahenze mu {where}.' },
    about: { en: '{name} sells quality products in {where}. Visit the shop, call, or message us on WhatsApp to check what is in stock.', rw: '{name} igurisha ibicuruzwa byiza mu {where}. Sura iduka, duhamagare cyangwa utwandikire kuri WhatsApp urebe ibiboneka.' },
    services: [
      S('Our products', 'See the range we stock.', 'Reba ibicuruzwa dufite.'),
      S('Orders & delivery', 'Order items and we will help you get them.', 'Tumiza ibintu tukagufasha kubibona.'),
      S('Advice', 'Friendly help choosing the right product.', 'Ubufasha mu guhitamo igicuruzwa gikwiye.')
    ],
    why: { en: ['Quality you can rely on', 'Fair, clear prices', 'Friendly, helpful service'], rw: ['Ubwiza mwiringira', 'Ibiciro bidahenze kandi bisobanutse', 'Serivisi nziza kandi ifasha'] }
  },
  salon: {
    sub: { en: 'Look and feel your best, in {where}.', rw: 'Imere neza kandi wiyumve neza, mu {where}.' },
    about: { en: '{name} helps you look your best in {where}. Message us on WhatsApp to book an appointment or ask about our services.', rw: '{name} igufasha kumera neza mu {where}. Utwandikire kuri WhatsApp ubike igihe cyangwa ubaze serivisi zacu.' },
    services: [
      S('Hair', 'Cuts, styling, braiding and treatments.', 'Guca, gukora, kuboha no kwita ku musatsi.'),
      S('Beauty', 'Nails, make-up and skincare.', 'Inzara, kwisiga no kwita ku ruhu.'),
      S('Bookings', 'Reserve your time by WhatsApp.', 'Bika igihe cyawe ukoresheje WhatsApp.')
    ],
    why: { en: ['Skilled, friendly staff', 'Clean and welcoming', 'Easy WhatsApp booking'], rw: ['Abakozi b’inzobere kandi beza', 'Hasukuye kandi hakira abantu', 'Kubika byoroshye kuri WhatsApp'] }
  }
};

SECTOR_COPY.kiosk = SECTOR_COPY.retail;

module.exports = { SECTOR_COPY };
