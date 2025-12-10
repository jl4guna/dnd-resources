export interface Book {
  title: string;
  href: string;
  coverUrl?: string;
}

export const books: Book[] = [
  {
    title: 'Caldero de Tasha para Todo',
    href: 'https://drive.google.com/file/d/18du40K35hd3pNyWddCn_T0v_vIqLIN4R/view?usp=drive_link',
    coverUrl:
      'https://external-preview.redd.it/xW4P31LPMv1MwtcgO3yCnzs0VaI7ECywla02ceILyi8.jpg?width=640&crop=smart&auto=webp&s=530e5cdb3586b5f820407b4f23c535df5e7613c6', // Placeholder or real URL if known
  },
  {
    title: 'Manual del Dungeon Master 2014',
    href: 'https://drive.google.com/file/d/17eW8I8s5oHi8QH7Yb6y11B_pTL1kUErl/view?usp=drive_link',
    coverUrl:
      'https://imgv2-2-f.scribdassets.com/img/document/441107811/original/846a57fc00/1?v=1',
  },
  {
    title: 'Manual de Jugador 2014',
    href: 'https://drive.google.com/file/d/10gqO_T066ddL0yIx1IPOf4Mt9OYieNVf/view?usp=drive_link',
    coverUrl: 'https://online.anyflip.com/cplab/aqus/files/mobile/2.jpg',
  },
  {
    title: 'Manual del jugador Inglés 5.5e',
    href: 'https://drive.google.com/file/d/1R77_BeEDkZmIflNpmfJvFAXhNAc5LwTR/view?usp=drive_link',
    coverUrl:
      'https://dadomanija.com/wp-content/uploads/2024/08/Portada-101.jpg',
  },
  {
    title: 'Monstruos del multiverso',
    href: 'https://drive.google.com/file/d/1B42PKbg6vI-KiYW3ROP_8UkGSSP5weWV/view?usp=drive_link',
    coverUrl:
      'https://m.media-amazon.com/images/I/91YzH+f9QcL._AC_UF1000,1000_QL80_.jpg',
  },
];
