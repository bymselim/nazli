import artworksData from "../lib/data/artworks.json";

export type Artwork = {
  id: string;
  title: string;
  category: string;
  description: string;
  dimensions: string;
  price: number;
  image: string;
  tags: string[];
  isFeatured: boolean;
};

const ARTWORKS_BASE = process.env.NEXT_PUBLIC_IMAGES_BASE ?? "/artworks";

export const artworks: Artwork[] = artworksData.map((item: any) => ({
  id: item.id,
  title: item.titleEN,
  category: item.category,
  description: item.descriptionEN,
  dimensions: item.dimensionsCM,
  price: item.priceUSD,
  image: `${ARTWORKS_BASE}/${item.filename}`,
  tags: item.tags,
  isFeatured: item.isFeatured,
}));

