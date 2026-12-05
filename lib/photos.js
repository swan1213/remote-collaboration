// Free photos from Unsplash (Unsplash License), served from Unsplash's CDN.
// Every id below was checked visually before use.
const IDS = {
  // struggle
  hoodieStress: '1541199249251-f713e6145474', // man in hoodie, hands over face, boxes
  pencilStress: '1516534775068-ba3e7458af70', // stressed woman biting pencil at laptop
  worriedLaptop: '1513258496099-48168024aec0', // worried man with headphones at laptop
  application: '1586282391129-76a6df230234', // blank application on clipboard
  // learning / building
  learningGroup: '1522202176988-66273c2fd55f', // friends learning on laptops, smiling
  friendsLaptops: '1543269865-cbf427effbad', // group working on laptops, laughing
  teamCoding: '1531482615713-2afd69097998', // diverse team coding together
  pairCoding: '1551434678-e076c223a692', // two people coding at desk
  laptopsTable: '1522071820081-009f0129c71c', // people with laptops at a table
  happyLaptop: '1611095973763-414019e72400', // smiling man working on laptop
  brainstorm: '1552664730-d307ca884978', // team brainstorm, sticky notes
  // success
  highFive: '1600880292203-757bb62b4baf', // office high-five
  handshake: '1521791136064-7986c2920216', // handshake
  sunsetArms: '1499209974431-9dddcece7f88', // arms open at sunset
  friends: '1529156069898-49953e39b3ac', // friends, arms around each other
  // people
  cashier: '1556742049-0cfed4f6a45d', // worker at a shop counter
  joyWoman: '1548142813-c348350df52b', // laughing woman, palm trees
  smileRed: '1494790108377-be9c29b29330',
  smileMan: '1507003211169-0a1dd7228f2d',
  womanBlack: '1531123897727-8f129e1688ce',
  scarfMan: '1527980965255-d3b416303d12',
  hoodieGirl: '1517841905240-472988babdf9',
  colorfulMan: '1463453091185-61582044d556',
  olderMan: '1472099645785-5658abf4ff4e',
  midWoman: '1573497019940-1c28c88b4f3e',
  capMan: '1544723795-3fb6469f5b39',
  blondeWoman: '1508214751196-bcfd4ca60f91',
  blueShirtMan: '1531427186611-ecfd6d936c79',
  // place
  teamOffice: '1556761175-5973dc0f32e7', // US startup office, team around a speaker
  goldenGate: '1501594907352-04cda38ebc29',
  goldenGateSunset: '1521747116042-5a810fda9664',
};

/** Unsplash CDN URL with crop + size. */
export const photo = (key, w = 800, h) => {
  if (!IDS[key]) throw new Error(`Unknown photo: ${key}`);
  return `https://images.unsplash.com/photo-${IDS[key]}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`;
};
