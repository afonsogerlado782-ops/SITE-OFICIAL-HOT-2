export const previewImages = [
  "https://i.postimg.cc/7G5MbG4W/Captura-de-tela-2025-01-05-234247.png",
  "https://i.postimg.cc/5YXqjY1c/Captura-de-tela-2025-01-05-235304.png",
  "https://i.postimg.cc/ZBWF0BZt/Captura-de-tela-2025-03-26-182704.png",
];

export interface MediaItem {
  type: 'image' | 'video';
  url: string;
  poster?: string;
}

export interface ModelData {
  name: string;
  followers: string;
  media: MediaItem[];
}

export const models: ModelData[] = [
  {
    name: "Ester Muniz",
    followers: "1.1M",
    media: [
      { type: "image", url: "https://i.postimg.cc/hvTMnQDn/photo-4933860556666506114-y.jpg" },
      { type: "image", url: "https://i.postimg.cc/D0WdJzdS/thumbnail-1.webp" },
    ],
  },
  {
    name: "Brida Nunes",
    followers: "1.2M",
    media: [
      { type: "image", url: "https://i.postimg.cc/VkDgz88n/photo-4981239732474326961-y.jpg" },
      { type: "image", url: "https://i.postimg.cc/zDWkryBP/Brida-nunes-pelada-brincando-com-o-cuzinho.webp" },
    ],
  },
  {
    name: "Aline Novak",
    followers: "1.5M",
    media: [
      { type: "image", url: "https://i.postimg.cc/ZKLFLS06/photo_5022066897021153416_w.jpg" },
      { type: "image", url: "https://i.postimg.cc/TYcqc6hg/photo_5010483172659104631_w.jpg" },
      { type: "image", url: "https://i.postimg.cc/gkpHRJcv/photo_4990070082159446869_w.jpg" },
    ],
  },
  {
    name: "Fernanda Campos",
    followers: "1M",
    media: [
      { type: "image", url: "https://i.postimg.cc/R0tWX7Xz/quem-2024-06-24t135913-082.webp" },
      {
        type: "video",
        url: "/FernandaCampos/4A5BFB70-7669-4E29-9357-2AE076B0C56B.MOV",
        poster: "https://i.postimg.cc/R0tWX7Xz/quem-2024-06-24t135913-082.webp",
      },
      {
        type: "video",
        url: "/FernandaCampos/IMG_3400.MOV",
      },
      {
        type: "video",
        url: "/FernandaCampos/IMG_5561.MP4",
      },
    ],
  },
  {
    name: "Keroly Chaves",
    followers: "1.3M",
    media: [
      { type: "image", url: "https://i.postimg.cc/L56G6Vbw/photo_5305588863735036788_y.jpg" },
      { type: "image", url: "https://i.postimg.cc/hvPNP05C/Gz7_gxq_W4AALSFw.jpg" },
    ],
  },
  {
    name: "Ketlin Groisman",
    followers: "980K",
    media: [
      { type: "image", url: "https://i.postimg.cc/FRgQKzsR/GWBDPZx_WUAANFz_O.jpg" },
      { type: "image", url: "https://i.postimg.cc/d1mK03tD/Gam7RKf_Xk_AA9Z22.jpg" },
      { type: "image", url: "https://i.postimg.cc/TwqXP1Y2/4wacqxep0d3l2u6eq7pxjyspo.webp" },
    ],
  },
  {
    name: "Mari Avila",
    followers: "2.1M",
    media: [
      { type: "image", url: "https://i.postimg.cc/MKZzv7Qg/photo_5089461277562089048_y.jpg" },
      { type: "image", url: "https://i.postimg.cc/bY9zyCZP/photo_5040005699811258140_y.jpg" },
    ],
  },
  {
    name: "Martina Oliveira",
    followers: "1.8M",
    media: [
      { type: "image", url: "https://i.postimg.cc/brpp0bF2/photo-5105114496329517894-w.jpg" },
      { type: "image", url: "https://i.postimg.cc/GpWs7jkF/martina-oliveira-acordando-e-transando-cavalgando.webp" },
    ],
  },
  {
    name: "MC Mirella",
    followers: "21.5M",
    media: [
      { type: "image", url: "https://i.postimg.cc/ncnhq8yL/photo-5165773307293404044-y.jpg" },
      { type: "image", url: "https://i.postimg.cc/qvghpFwG/mirella4.webp" },
    ],
  },
  {
    name: "MC Pipokinha",
    followers: "4.5M",
    media: [
      { type: "image", url: "https://i.postimg.cc/FRgQKzsR/GWBDPZx_WUAANFz_O.jpg" },
      { type: "image", url: "https://i.postimg.cc/LXBK3qSK/4deb19c8_b827_4e29_96ff_b8c9a78b1f4b.jpg" },
    ],
  },
  {
    name: "Thaissa Fit",
    followers: "3.2M",
    media: [
      {
        type: "video",
        url: "/ThaissaFit/document_5053219179126064489.mp4",
        poster: "https://i.postimg.cc/Bb6s2rXw/Captura-de-tela-2026-02-18-141328.png",
      },
      {
        type: "video",
        url: "/ThaissaFit/document_5053219179126064491.mp4",
      },
      {
        type: "video",
        url: "/ThaissaFit/document_5053219179126064492.mp4",
      },
    ],
  },
  {
    name: "Aline Farias",
    followers: "1.2M",
    media: [
      { type: "image", url: "https://i.postimg.cc/hvFS1YhD/aline.webp" },
      { type: "image", url: "https://i.postimg.cc/nrg8BC8X/aline-faria-gozando-com-vibrador-no-cuzinho-314x201-jpg.webp" },
    ],
  },
  {
    name: "Mel Maia",
    followers: "958K",
    media: [
      { type: "image", url: "https://i.postimg.cc/15K4dRG1/Captura_de_tela_2025_01_06_001726.png" },
      { type: "image", url: "https://i.postimg.cc/vHycXxVB/Captura_de_tela_2025_01_06_001159.png" },
      { type: "image", url: "https://i.postimg.cc/HsmV38yk/Captura_de_tela_2025_01_06_001038.png" },
    ],
  },
  {
    name: "Virgínia Fonseca",
    followers: "1.5M",
    media: [
      { type: "image", url: "https://i.postimg.cc/TPhCqnDx/Vih.jpg" },
      { type: "image", url: "https://i.postimg.cc/JnqT6Z2n/Captura_de_tela_2025_03_26_182704.png" },
      { type: "image", url: "https://i.postimg.cc/V6R7GnVN/Captura_de_tela_2025_01_05_235304.png" },
      { type: "image", url: "https://i.postimg.cc/W3n9WgHT/Captura_de_tela_2025_01_05_234247.png" },
    ],
  },
  {
    name: "Duda Araujo",
    followers: "2.1M",
    media: [
      { type: "image", url: "https://i.postimg.cc/q7vXjGQD/download-4.jpg" },
      { type: "image", url: "https://i.postimg.cc/0QLRJzRB/duda-araujo-0012.webp" },
    ],
  },
  {
    name: "Nathalia Valente",
    followers: "1.8M",
    media: [
      { type: "image", url: "https://i.postimg.cc/0Nw3ccbd/download.jpg" },
      { type: "image", url: "https://i.postimg.cc/vBxCMGgq/Natalia-Valente-bunduda-e-gata-em-poses-perfeitas-ao-ar-livre.webp" },
    ],
  },
  {
    name: "Taina Costa",
    followers: "890K",
    media: [
      { type: "image", url: "https://i.postimg.cc/SKxysfbC/65.jpg" },
      { type: "image", url: "https://i.postimg.cc/wBj6vQY0/Captura_de_tela_2025_01_08_110324.png" },
      { type: "image", url: "https://i.postimg.cc/s2gVX4CK/Captura_de_tela_2025_03_13_173220.png" },
    ],
  },
  {
    name: "Lara Silva",
    followers: "1.7M",
    media: [
      { type: "image", url: "https://i.postimg.cc/q703X3ZR/lara-silva-10.jpg" },
      { type: "image", url: previewImages[0] },
    ],
  },
  {
    name: "Luiza Sonza",
    followers: "2.3M",
    media: [
      { type: "image", url: "https://i.postimg.cc/j2Ly4kjR/download-3.jpg" },
      { type: "image", url: "https://i.postimg.cc/QNpnq4pb/luisa-sonza-1.webp" },
    ],
  },
  {
    name: "Professora Cibelly",
    followers: "1.1M",
    media: [
      { type: "image", url: "https://i.postimg.cc/3JfjjmbB/image-(1).webp" },
      { type: "image", url: "https://i.postimg.cc/MZmqyLZj/Captura-de-tela-2026-02-14-160320.png" },
    ],
  },
];
