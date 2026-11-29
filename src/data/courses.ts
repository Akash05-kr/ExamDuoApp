import type { ImageSourcePropType } from 'react-native';

export interface CourseItem {
  id: string;
  title: string;
  dateRange: string;
  price: string;
  originalPrice: string;
  discountLabel: string;
  category: 'JEE Main' | 'JEE Advanced' | 'NEET';
  thumbnail: ImageSourcePropType;
}

export interface RankerItem {
  id: string;
  name: string;
  exam: string;
  rank: string;
  photo: ImageSourcePropType;
}

const champBadge = require('../../assets/images/champ-badge.png');
const udyanPhoto = require('../../assets/images/ranker-udyan.png');
const dhruviPhoto = require('../../assets/images/ranker-dhruvi.png');

export const COURSE_CATEGORIES = ['All', 'JEE Main', 'JEE Advanced', 'NEET', 'Foundation'] as const;

export const RECOMMENDED_COURSES: CourseItem[] = [
  {
    id: 'champ-iii-1',
    title: 'CHAMP-III 2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    originalPrice: '₹4,284',
    discountLabel: '30% OFF',
    category: 'JEE Main',
    thumbnail: champBadge,
  },
  {
    id: 'prakhar-integrated-1',
    title: 'Prakhar Integrated-1 2027-28',
    dateRange: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    originalPrice: '₹4,284',
    discountLabel: '30% OFF',
    category: 'JEE Advanced',
    thumbnail: champBadge,
  },
  {
    id: 'champ-iii-2',
    title: 'CHAMP-III 2026-27',
    dateRange: '28 Oct – 31 Dec 26',
    price: '₹2,999',
    originalPrice: '₹4,284',
    discountLabel: '30% OFF',
    category: 'JEE Main',
    thumbnail: champBadge,
  },
];

export const SELECTION_YEARS = ['2026', '2025', '2024', '2023', '2022', '2021'] as const;

export const RANKERS: RankerItem[] = [
  {
    id: 'udyan-goyal',
    name: 'Udyan Goyal',
    exam: 'JEE Advanced 2026',
    rank: 'AIR 66',
    photo: udyanPhoto,
  },
  {
    id: 'dhruvi-chhabra',
    name: 'Dhruvi Chhabra',
    exam: 'JEE Advanced 2026',
    rank: 'AIR 89',
    photo: dhruviPhoto,
  },
];
