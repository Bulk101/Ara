import { Product } from '../types/product';
import { FilterState } from '../components/product/FilterBar';
import { SupportedLang } from './formatters';

function matchesColor(product: Product, colorFilter: string): boolean {
  if (colorFilter === 'all') return true;
  const hay = product.variants
    .map((v) => `${v.colorName.en} ${v.colorName.fr} ${v.hex}`.toLowerCase())
    .join(' ');

  switch (colorFilter) {
    case 'silver':
      return /stainless|silver|inox|steel|titanium|argent|acier/.test(hay);
    case 'black':
      return /black|obsidian|graphite|charcoal|carbon|noir|anthracite/.test(hay);
    case 'white':
      return /white|pearl|arctic|glacier|blanc|perle/.test(hay);
    case 'blue':
      return /blue|azure|ocean|bleu/.test(hay);
    case 'gold':
      return /gold|champagne|or/.test(hay);
    default:
      return true;
  }
}

export function filterAndSortProducts(
  products: Product[],
  filters: FilterState,
  lang: SupportedLang,
  searchQuery = ''
): Product[] {
  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (q) {
      const hay = `${p.name[lang]} ${p.shortDescription[lang]} ${p.description[lang]} ${p.tags.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (filters.category !== 'all' && p.category !== filters.category) return false;
    if (filters.type !== 'all' && p.applianceType !== filters.type) return false;

    if (filters.price === 'under50' && p.price >= 100) return false;
    if (filters.price === '50to150' && (p.price < 100 || p.price > 350)) return false;
    if (filters.price === '150to350' && (p.price <= 350 || p.price > 700)) return false;
    if (filters.price === 'over350' && p.price <= 700) return false;

    if (filters.review === '4plus' && p.rating < 4) return false;
    if (filters.review === '45plus' && p.rating < 4.5) return false;
    if (filters.review === '48plus' && p.rating < 4.8) return false;

    if (!matchesColor(p, filters.color)) return false;
    if (filters.material !== 'all' && p.material !== filters.material) return false;
    if (filters.offer !== 'all' && !p.badges.includes(filters.offer)) return false;

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'priceAsc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'priceDesc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
      break;
  }

  return sorted;
}
