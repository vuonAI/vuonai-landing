export interface Company {
  id: string;
  name: string;
  initials: string;
  color: string;
  seats: number;
  contact: string;
  face: string;
}

export const TRAINER_PHOTO = '/home/images/winner-trainer.jpg';

export const companies: Company[] = [
  {
    id: 'brightline',
    name: 'AI kỹ thuật',
    initials: 'HÀ',
    color: '#0b7a75',
    seats: 12,
    contact: 'Hà',
    face: '/home/images/faces/brightline.jpg'
  },
  {
    id: 'kestrel',
    name: 'AI ứng dụng',
    initials: 'AN',
    color: '#c2410c',
    seats: 8,
    contact: 'An',
    face: '/home/images/faces/kestrel.jpg'
  },
  {
    id: 'halden',
    name: 'AI ứng dụng',
    initials: 'BÌ',
    color: '#7c3aed',
    seats: 5,
    contact: 'Bình',
    face: '/home/images/faces/halden.jpg'
  },
  {
    id: 'orbit',
    name: 'AI ứng dụng',
    initials: 'CH',
    color: '#237747',
    seats: 14,
    contact: 'Chi',
    face: '/home/images/faces/orbit.jpg'
  },
  {
    id: 'mavu',
    name: 'AI kỹ thuật',
    initials: 'DŨ',
    color: '#b45309',
    seats: 6,
    contact: 'Dũng',
    face: '/home/images/faces/mavu.jpg'
  },
  {
    id: 'tidewell',
    name: 'AI kỹ thuật',
    initials: 'KH',
    color: '#34b26b',
    seats: 20,
    contact: 'Khoa',
    face: '/home/images/faces/tidewell.jpg'
  },
  {
    id: 'corvane',
    name: 'AI ứng dụng',
    initials: 'LI',
    color: '#15803d',
    seats: 9,
    contact: 'Linh',
    face: '/home/images/faces/corvane.jpg'
  },
  {
    id: 'lumio',
    name: 'AI ứng dụng',
    initials: 'MI',
    color: '#db2777',
    seats: 11,
    contact: 'Minh',
    face: '/home/images/faces/lumio.jpg'
  },
  {
    id: 'fernbrook',
    name: 'AI kỹ thuật',
    initials: 'NG',
    color: '#4d7c0f',
    seats: 7,
    contact: 'Ngọc',
    face: '/home/images/faces/fernbrook.jpg'
  },
  {
    id: 'ashby',
    name: 'AI ứng dụng',
    initials: 'PH',
    color: '#324e3e',
    seats: 4,
    contact: 'Phúc',
    face: '/home/images/faces/ashby.jpg'
  }
];

export function getCompany(companyId: string) {
  return companies.find((company) => company.id === companyId)!;
}
