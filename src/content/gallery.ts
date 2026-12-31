export const galleryImages = [
  {
    src: "/images/gallery/studio-overview.jpg",
    alt: "Personal training studio in Silverdale with power rack, cable machine, and treadmill",
  },
  {
    src: "/images/gallery/studio-equipment.jpg",
    alt: "Strength training equipment including dumbbells, kettlebells, and resistance bands",
  },
  {
    src: "/images/gallery/studio-wide.jpg",
    alt: "Wide view of the Silverdale training studio with bench, rack, and cardio equipment",
  },
  {
    src: "/images/gallery/studio-rack.jpg",
    alt: "Power rack with TRX straps, dumbbells, and cable machines in the training studio",
  },
  {
    src: "/images/gallery/studio-cardio.jpg",
    alt: "Cardio and strength equipment including air bike and leg press in the studio",
  },
  {
    src: "/images/gallery/studio-leg-extension.jpg",
    alt: "Leg extension machine with a padded bench and weight plates in the Silverdale training studio",
  },
] as const;

export const clientSessionImages = [
  {
    src: "/images/gallery/session-floor-press.png",
    alt: "Deb coaching a client through a floor press on a mat in the Silverdale studio",
  },
  {
    src: "/images/gallery/session-squat.png",
    alt: "Deb spotting a client during a barbell squat in the power rack",
  },
  {
    src: "/images/gallery/session-bench.png",
    alt: "Deb spotting a client during a bench press",
  },
  {
    src: "/images/gallery/session-hinge.png",
    alt: "Deb coaching a client's hip hinge form beside the cable machine",
  },
  {
    src: "/images/gallery/session-together.png",
    alt: "Deb and a client training together at the cable machine",
  },
  {
    src: "/images/gallery/session-dumbbell-press.png",
    alt: "Deb spotting a client during a dumbbell bench press in the Silverdale studio",
  },
] as const;

export type GalleryImage = (typeof galleryImages)[number];
