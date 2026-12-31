export const ALBUMS = [
  {
    slug: "photos",
    title: "Timeline Photos",
    type: "image",
    items: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/gallery/photos/${n}.jpg`),
  },
  {
    slug: "videos",
    title: "Timeline Videos",
    type: "video",
    items: [1, 2, 3, 4].map((n) => `/gallery/videos/${n}.mp4`),
  },
];
