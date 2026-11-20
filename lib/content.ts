export const artist = {
  name: "Theophilus Agwunwa",
  short: "Theophilus",
  handle: "theophilus_agwu",
  role: "Fabric collage artist",
  base: "Abuja, Nigeria",
  instagram: "https://www.instagram.com/theophilus_agwu/",
  threads: "https://www.threads.net/@theophilus_agwu",
};

export type Img = { src: string; alt: string; w: number; h: number };

const img = (src: string, alt: string, w: number, h: number): Img => ({
  src: `/images/${src}.jpg`,
  alt,
  w,
  h,
});

export const images = {
  embrace: img("embrace", "Fabric collage of a mother in a green headwrap holding a sleeping child", 1080, 1080),
  embraceFace: img("embrace-detail-face", "Detail: the mother's face, built from orange, pink and violet prints", 1080, 1080),
  embraceArm: img("embrace-detail-arm", "Detail: the child's arm in hot orange prints against blue fabric", 1080, 1080),
  embraceSleeve: img("embrace-detail-sleeve", "Detail: blue wax-print sleeve and patchwork background", 460, 520),
  embraceGround: img("embrace-detail-ground", "Detail: patchwork ground of blue medallion and pink floral prints", 440, 360),
  embraceWrapper: img("embrace-detail-wrapper", "Detail: green wrapper with white flowers", 460, 620),
  blue: img("blue-headwrap", "Fabric collage portrait of a woman in a blue leaf-print headwrap, against pink and green florals", 1150, 1591),
  blueFace: img("blue-headwrap-face", "Detail: face and gold earring, cut from patterned fabric", 632, 715),
  blueLeaves: img("blue-headwrap-leaves", "Detail: layered blue leaf prints at the shoulder", 575, 605),
  studio: img("studio-trash-to-treasure", "Studio corner: a finished portrait of two smiling children above a mound of fabric offcuts", 650, 828),
  studioWall: img("studio-wall-portrait", "Fabric collage of two smiling children hanging in the studio", 480, 273),
  fabricPile: img("studio-fabric-pile", "A mound of discarded Ankara and wax-print offcuts", 590, 340),
  process1: img("process-1", "Cutting fabric over a portrait in progress", 188, 264),
  process2: img("process-2", "Scissors trimming fabric on the mother and child piece", 187, 264),
  process3: img("process-3", "Cutting fabric for a portrait in a green headwrap", 187, 264),
  process4: img("process-4", "A portrait half-built: collage over a pencil drawing", 187, 263),
};

export type Work = {
  slug: string;
  title: string;
  subtitle?: string;
  year?: string;
  medium: string;
  dimensions: string;
  edition: string;
  lede: string[];
  cover: Img;
  details: Img[];
};

export const works: Work[] = [
  {
    slug: "blue-headwrap",
    title: "Blue",
    subtitle: "Headwrap",
    year: "2025",
    medium: "Fabric collage — wax print and Ankara offcuts",
    dimensions: "On request",
    edition: "Original",
    lede: [
      "Layered leaf prints in blue, framed by a field of pink and green florals.",
      "Every shade of her face is a different cloth — some bought, most rescued from the tailor's floor.",
      "Signed 2025.",
    ],
    cover: images.blue,
    details: [images.blueFace, images.blueLeaves],
  },
  {
    slug: "embrace",
    title: "Embrace",
    subtitle: "Mother & Child",
    medium: "Fabric collage — wax print and Ankara offcuts",
    dimensions: "On request",
    edition: "Original",
    lede: [
      "A mother in a green headwrap gathers a sleeping child against her.",
      "The background is pieced like a family quilt — medallions, daisies, sunflowers — so that rest itself feels stitched together from many hands.",
    ],
    cover: images.embrace,
    details: [images.embraceFace, images.embraceArm, images.embraceWrapper],
  },
];

export type Post = {
  slug: string;
  kind: string;
  title: string;
  date: string;
  cover: Img;
  body: string[];
  gallery?: Img[];
};

export const posts: Post[] = [
  {
    slug: "from-trash-to-treasure",
    kind: "Reflection",
    title: "From trash to treasure",
    date: "2026",
    cover: images.studio,
    body: [
      "Most of what we call trash still has value.",
      "These fabric pieces were once thrown away, but here they're given a second life — glued into something meaningful.",
      "Trash to Treasure is about transforming what's been discarded into something beautiful… just like we sometimes have to do with ourselves.",
      "Nothing is truly wasted.",
    ],
    gallery: [images.fabricPile, images.studioWall],
  },
  {
    slug: "cultured-culture",
    kind: "Exhibition",
    title: "Cultured Culture — Transcorp Hilton, Abuja",
    date: "19–20 November 2026",
    cover: images.embraceFace,
    body: [
      "Theophilus is an exhibiting artist at Cultured Culture, an art exhibition presented by NOW! Nigeria.",
      "Venue: Transcorp Hilton, Abuja. Dates: 19–20 November 2026, 6:30pm – 8:30pm.",
      "Come see the fabric up close — the prints, the seams, the edges the camera never quite catches.",
    ],
  },
  {
    slug: "cut-by-cut",
    kind: "Process",
    title: "Cut by cut",
    date: "Studio",
    cover: images.embraceArm,
    body: [
      "Each portrait starts as a drawing. Then the cloth takes over.",
      "Pieces are cut by hand — some no bigger than a fingernail — chosen for colour, pattern and the way a print can suggest a cheekbone or a shadow.",
      "Layer by layer they are glued down until the drawing disappears and a face made of hundreds of fabrics looks back.",
    ],
    gallery: [images.process4, images.process1, images.process2, images.process3],
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
