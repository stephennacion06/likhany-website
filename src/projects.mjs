// Every project on the site.
// made: true only when the real item exists and the picture is a photo of it.
// price: a string, or null to leave it out. show: false hides the project everywhere.
// tone: tint | green | pink | plain. wide: true takes two columns.
export const products = [
  { id: 'phone-case', group: 'keepsakes', made: true, img: ['made-phone-case.jpg'], alt: 'A hand holding a phone in a black textured case with a striped copper sun, brown mountains and white stars.',
    name: 'Phone case', text: 'Four colors printed into the back of the case, so the picture isn’t a sticker.', price: null, photo: true },
  { id: 'photo-lamp', group: 'keepsakes', img: ['lamp.webp'], alt: 'A small lit lamp on a wood-colored base. Two birds sit on a branch in front of a glowing sun.', tone: 'green',
    name: 'Small photo lamp', text: 'Your photo becomes a raised panel that shows when the light is on. About 15 cm tall, USB powered.', price: '₱699' },
  { id: 'church-magnet', group: 'keepsakes', made: true, photo: true, img: ['made-church-magnet.jpg'], alt: 'A hand holding a printed magnet of a brown church with a bell tower, with a couple’s names, wedding date and church on a white plate.',
    name: 'Wedding church magnet', text: 'The couple’s own church, names and date, printed in four colors. About the size of a palm.', price: '₱50 to ₱95 each' },
  { id: 'magnet-churches', group: 'keepsakes', img: ['magnet-flat.webp'], alt: 'A flat church magnet of Manila Cathedral with sample names and a date.', tone: 'pink',
    name: 'Twelve churches, ready to personalize', text: 'Manila Cathedral, San Agustin, Caleruega, Santo Niño in Cebu and eight more. We can draw yours too.', price: null },
  { id: 'photo-lantern', group: 'pets', img: ['lantern.webp'], alt: 'A dark brown house-shaped lantern with a dog’s lit portrait, the name Bantay and a small dog on the roof.', tone: 'plain',
    name: 'Pet photo lantern', text: 'A lit portrait in a little house, with their name, dates and a message on the back.', price: '₱1,199' },
  { id: 'photo-urn', group: 'pets', img: ['photo-urn.webp'], alt: 'A white arched urn with a softly lit picture of a brown dog and a name plate.', tone: 'green',
    name: 'Photo urn', text: 'A lit photo in front and a separate closed space behind it for the ashes. Three sizes, up to a 30 kg dog.', price: '₱1,799 for medium' },
  { id: 'pet-urn', group: 'pets', img: ['urn.webp'], alt: 'A cream urn with fluted sides, a name plate and a sleeping dog on top.', tone: 'tint',
    name: 'Sleeping aspin urn', text: 'Sized to your pet’s weight. Choose a sleeping dog, a heart or a cross for the top.', price: null },
  { id: 'plaque', group: 'pets', img: ['plaque.webp'], alt: 'A wooden plaque engraved with a paw print, the name Bantay, dates and a short message.', tone: 'plain',
    name: 'Engraved pet plaque', text: 'Name, dates and a short message, burned into wood by laser.', price: '₱449' },
  { id: 'slow-feeder', group: 'pets', img: ['bowl.webp'], alt: 'A blue bowl with white bone-shaped ridges and the name Lucky in puffy rainbow letters.', tone: 'green',
    name: 'Slow-feeder bowl', text: 'Bone-shaped ridges slow down fast eaters, around their name in puffy letters. 19 cm across.', price: null },
  { id: 'perfume', group: 'home', wide: true, img: ['perfume-crate.webp', 'perfume-basket.webp', 'perfume-cart.webp', 'perfume-trolley.webp'], alt: 'Four small holders filled with perfume bottles: a cream crate, a blue grocery basket, a white cart and a gray push cart.', tone: 'tint',
    name: 'Perfume sample holders', text: 'A Japanese bottle crate and shopping cart, or a Filipino grocery basket and push cart, shrunk to hold your perfume samples.', price: null },
  { id: 'card-holder', group: 'home', img: ['card.webp'], alt: 'Two card holders, a green one with a pink flower and a white one with a yellow moon.', tone: 'pink',
    name: 'Card holder with a spinner', text: 'Holds your cards, with a flower or moon on the front to spin while you think.', price: null },
  { id: 'curtain-rod', group: 'home', img: ['rod.webp'], alt: 'Three tubes in green, pink and white that join curtain rods of different widths.', tone: 'plain',
    name: 'Curtain rod connector', text: 'Joins a 25 mm rod to a 22 mm one. A good example of a small part no store sells.', price: null },
  { id: 'monogram', group: 'keepsakes', img: ['monogram.jpg'], alt: 'A gold S and C, looped through each other on a wine-red background.', photo: true,
    name: 'Couple’s monogram', text: 'Two initials drawn as one shape, ready for a cake topper, a sign or an invitation.', price: null },
];

export const groups = [['all', 'Everything'], ['keepsakes', 'Keepsakes'], ['pets', 'For pets'], ['home', 'Home and parts']];

export const electronics = [
  { img: 'e-battery.webp', name: 'Battery monitor', text: 'Tracks a battery’s charge and health, and shows them on a phone.', alt: 'A green case taken apart to show its display, circuit boards and power sockets.', kind: '3D render' },
  { img: 'e-rehab.webp', name: 'PocketRehab', text: 'A small wearable and an app for rehabilitation exercises.', alt: 'A turquoise case taken apart to show its boards and battery.', kind: '3D render' },
  { img: 'e-coconut.webp', name: 'Coconut classifier', text: 'Tells types of coconut apart by the sound they make.', alt: 'A black handheld device with a red light, resting on a coconut.' },
  { img: 'e-breaker.webp', name: 'WiFi circuit breaker', text: 'A home breaker with a touch screen that shows power use.', alt: 'A dark blue device with a power gauge on its touch screen.' },
  { img: 'e-trash.webp', name: 'Recycling bin controller', text: 'Weighs what goes in and prints a receipt.', alt: 'A black control box with a receipt printer and buttons.' },
  { img: 'e-hog.webp', name: 'Automatic hog feeder', text: 'Feeds pigs on its own and connects to the internet.', alt: 'A metal feed hopper on a black frame beside a yellow barrel.' },
  { img: 'e-weather.webp', name: 'Weather station', text: 'Has its own solar panel and sends readings by radio.', alt: 'A black weather sensor on a stand with a clear dome on top.' },
  { img: 'e-beehive.jpg', name: 'Beehive monitor', text: 'Listens to a hive to check the health of the colony.', alt: 'A yellow 3D printed panel with a small screen and the name BEEMO.', photo: true },
];
export const alsoBuilt = 'a wind turbine controller, a metal-detecting robot, a weather buoy, a smart clothesline, a three-channel multimeter, an EMF tester, a gas sensor, motor controls, a fingerprint logbook and a face-recognition gate';
