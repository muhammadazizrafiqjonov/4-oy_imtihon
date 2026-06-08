export type NewsItem = {
  id: number
  image: string
  date: string
  title: string
  description: string
}

const DESC =
  "O'zbekistonlik yosh grossmeyster Turkiyada o'tkazilgan shaxmat olimpiadasida ikkita g'…"

const TITLES = [
  "Nodirbek Abdusattorov FIDE jonli reytingida 2700 balldan o'tdi",
  "O'zbekiston shaxmatchilari olimpiadada Armanistonlik raqiblarini mag'lub etishdi",
  "Xalqaro shaxmat musobaqalari g'oliblariga nima berildi?",
  "Qirishlarning buyuk jasorati! Rossiyalik grossmeyster o'zbek shaxmatining g'alab…",
]

// 6 chess photos extracted from the design (image0..image5)
const PHOTOS = [
  '/images/image0.png',
  '/images/image1.png',
  '/images/image2.png',
  '/images/image3.png',
  '/images/image4.png',
  '/images/image5.png',
]

export const NEWS: NewsItem[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  image: PHOTOS[i % PHOTOS.length],
  date: 'Sentabr 7, 2022',
  title: TITLES[i % TITLES.length],
  description: DESC,
}))

export type Book = {
  id: number
  cover: string
  title: string
  author: string
}

export const BOOKS: Book[] = [
  {
    id: 1,
    cover: '/images/image6.png',
    title: 'Shaxmatdagi qobiliyatliringizga qayta baxo bering',
    author: 'J.Silman',
  },
  {
    id: 2,
    cover: '/images/image7.png',
    title: 'Mening tizimim',
    author: 'A.Nimzowitsch',
  },
  {
    id: 3,
    cover: '/images/image8.png',
    title: 'Zurixdagi shaxmat musobaqasi',
    author: 'D.Bronstein',
  },
  {
    id: 4,
    cover: '/images/image9.png',
    title: "Mening esdaqolarlik o'yinlarim",
    author: 'B.Fischer',
  },
]

export const NAV_LINKS = ['Asosiy', 'Yangiliklar', 'Kurslar', 'Kutubxona', "Bog'lanish"]

export const LANGUAGES = ["O'zbekcha", 'Ўзбекча', 'Русский']
