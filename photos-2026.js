const christmas2026Photos = [
  "image - Carl Jones (4).jpg",
  "image - Carl Jones (5).jpg",
  "image - Carl Jones (6).jpg",
  "image - Carl Jones (7).jpg",
  "image - Carl Jones.jpeg",
  "image - Debbie Mann (1).jpg",
  "image - Debbie Mann (10).jpg",
  "image - Debbie Mann (11).jpg",
  "image - Debbie Mann (12).jpg",
  "image - Debbie Mann (13).jpg",
  "image - Debbie Mann (14).jpg",
  "image - Debbie Mann (15).jpg",
  "image - Debbie Mann (2).jpg",
  "image - Debbie Mann (3).jpg",
  "image - Debbie Mann (4).jpg",
  "image - Debbie Mann (5).jpg",
  "image - Debbie Mann (6).jpg",
  "image - Debbie Mann (7).jpg",
  "image - Debbie Mann (8).jpg",
  "image - Debbie Mann (9).jpg",
  "image - Debbie Mann.jpg",
  "IMG_0985 - Carl Jones.jpeg",
  "IMG_0988 - Carl Jones.jpeg",
  "IMG_0989 - Carl Jones.jpeg",
  "IMG_0992 - Carl Jones.jpeg",
  "IMG_0995 - Carl Jones.jpeg",
  "IMG_1009 - Carl Jones.jpeg",
  "IMG_1010 - Carl Jones.jpeg",
  "IMG_8563 - Debbie Mann.jpeg",
  "IMG_9701 - Stacy Jones.jpeg",
  "IMG_9711 - Stacy Jones.jpeg",
  "IMG_9715 - Stacy Jones.jpeg",
  "IMG_9719 - Stacy Jones.jpeg",
];

const christmas2026Gallery = document.querySelector("#photos-2026");
christmas2026Photos.forEach((filename, index) => {
  const url = `photos_26/${encodeURIComponent(filename)}`;
  const link = document.createElement("a");
  link.className = "photo-card";
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const image = document.createElement("img");
  image.src = url;
  image.alt = `Christmas 2026 photo ${index + 1}`;
  image.loading = "lazy";
  image.decoding = "async";
  link.append(image);
  christmas2026Gallery.append(link);
});
