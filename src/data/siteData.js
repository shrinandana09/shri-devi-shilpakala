import linga2 from '../assets/linga2.jpg';
import deviFace from '../assets/deviFace.jpg';
import lotusPed from '../assets/lotusPed.jpg';
import nandiFront from '../assets/nandiFront.jpg';
import pedBlack from '../assets/pedBlack.jpg';
import linga1 from '../assets/linga1.jpg';
import owner from '../assets/owner.jpg';
import devi from '../assets/devi.jpg';
import pedStone from '../assets/pedStone.jpg';
import vishnu from '../assets/vishnu.jpg';
import nandiSide from '../assets/nandiSide.jpg';
import nandiRough from '../assets/nandiRough.jpg';

export const IMAGES = {
  linga2,
  deviFace,
  lotusPed,
  nandiFront,
  pedBlack,
  linga1,
  owner,
  devi,
  pedStone,
  vishnu,
  nandiSide,
  nandiRough,
};

export const BUSINESS = {
  name: 'Shri Devi Shilpakala',
  subtitle: 'TRADITIONAL STONE SCULPTORS · KARKALA',
  owner: 'P Ganesh',
  phone: '9980898260',
  whatsapp: '919980898260',
  address: 'Sri Devi Kripa, Surekha Nagara, Jodukatte, Karkala – 574107',
  locationShort: 'Jodukatte, Karkala · Karnataka',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Jodukatte, Karkala 574107'),
};

export const NAV_ITEMS = [
  { key: 'home', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'contact', label: 'Contact' },
];

export const VALID_ROUTES = ['home', 'about', 'gallery', 'contact'];

// Core gallery route filter categories
export const CATEGORIES = ['All', 'Deities', 'Shivalinga', 'Nandi', 'Peethas'];

// Editorial Featured Collection categories requested for the portfolio
export const COLLECTION_CATEGORIES = [
  'All',
  'Hindu Deities',
  'Lord Vishnu',
  'Goddess Sculptures',
  'Shivlingas',
  'Nandi Sculptures',
  'Temple Architecture',
  'Stone Pedestals',
];

export const GALLERY_ITEMS = [
  {
    k: 'vishnu',
    t: 'Sri Vishnu with prabhavali',
    c: 'Deities',
    collections: ['Hindu Deities', 'Lord Vishnu'],
    pos: '50% 18%',
  },
  {
    k: 'devi',
    t: 'Goddess on lotus peetha',
    c: 'Deities',
    collections: ['Hindu Deities', 'Goddess Sculptures'],
    pos: '50% 20%',
  },
  {
    k: 'deviFace',
    t: 'Devi – face and crown detail',
    c: 'Deities',
    collections: ['Hindu Deities', 'Goddess Sculptures'],
    pos: '50% 25%',
  },
  {
    k: 'linga1',
    t: 'Shivalinga with pani peetha',
    c: 'Shivalinga',
    collections: ['Shivlingas'],
    pos: '50% 45%',
  },
  {
    k: 'linga2',
    t: 'Shivalinga on stone base',
    c: 'Shivalinga',
    collections: ['Shivlingas'],
    pos: '50% 45%',
  },
  {
    k: 'nandiFront',
    t: 'Nandi – front view',
    c: 'Nandi',
    collections: ['Nandi Sculptures'],
    pos: '50% 35%',
  },
  {
    k: 'nandiSide',
    t: 'Nandi – finished side view',
    c: 'Nandi',
    collections: ['Nandi Sculptures'],
    pos: '50% 42%',
  },
  {
    k: 'nandiRough',
    t: 'Nandi – carving in progress',
    c: 'Nandi',
    collections: ['Nandi Sculptures'],
    pos: '50% 45%',
  },
  {
    k: 'lotusPed',
    t: 'Lotus-topped tulsi peetha',
    c: 'Peethas',
    collections: ['Stone Pedestals'],
    pos: '50% 45%',
  },
  {
    k: 'pedStone',
    t: 'Carved peetha with granite base',
    c: 'Peethas',
    collections: ['Temple Architecture', 'Stone Pedestals'],
    pos: '50% 45%',
  },
  {
    k: 'pedBlack',
    t: 'Black stone temple peetha',
    c: 'Peethas',
    collections: ['Temple Architecture', 'Stone Pedestals'],
    pos: '50% 45%',
  },
];

export const CRAFTSMANSHIP_STAGES = [
  {
    step: '01',
    title: 'Material selection',
    desc: 'Selecting black Krishna shila and granite blocks suited to the deity, dimensions and shrine setting.',
    imageKey: 'pedStone',
    alt: 'Carved peetha with granite base',
    pos: '50% 45%',
  },
  {
    step: '02',
    title: 'Traditional carving',
    desc: 'Shaping the rough stone block by hand using chisel and mallet to establish posture and proportions.',
    imageKey: 'nandiRough',
    alt: 'Nandi – carving in progress',
    pos: '50% 45%',
  },
  {
    step: '03',
    title: 'Detailed finishing',
    desc: 'Fine carving of crowns, jewellery, facial expressions, bells and lotus petals with traditional detailing.',
    imageKey: 'deviFace',
    alt: 'Devi – face and crown detail',
    pos: '50% 25%',
  },
  {
    step: '04',
    title: 'Final sculpture',
    desc: 'Surface polishing, final inspection and careful packing for safe arrival at your temple or home.',
    imageKey: 'nandiSide',
    alt: 'Nandi – finished side view',
    pos: '50% 42%',
  },
];

export const ABOUT_VALUES = [
  {
    icon: 'hand',
    title: 'Hand-carved',
    desc: 'Chisel and mallet, not machines, shape the final detail.',
  },
  {
    icon: 'star',
    title: 'Tradition',
    desc: 'Iconography follows classical shilpa shastra proportions.',
  },
  {
    icon: 'chk',
    title: 'Honest work',
    desc: 'Clear quotes and no shortcuts on stone quality.',
  },
  {
    icon: 'truck',
    title: 'Delivered right',
    desc: 'Packed and moved with the care a sacred piece deserves.',
  },
];
