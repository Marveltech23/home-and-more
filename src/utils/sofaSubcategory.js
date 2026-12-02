/**
 * Sub-category classification for Sofa Sets:
 * - "l-shape": L-Shape & Corner sectionals
 * - "8-seater-3311": Standard 8-Seater (3-3-1-1) full sofa sets
 */

export const SOFA_SUBCATEGORIES = [
  {
    id: 'l-shape',
    label: 'L-Shape Sofas',
    shortLabel: 'L-Shape',
    subtitle: 'Modular L-shape and corner sectionals tailored for spacious modern living rooms.',
  },
  {
    id: '8-seater-3311',
    label: '8-Seater Sofa Sets (3-3-1-1)',
    shortLabel: '8-Seater (3-3-1-1)',
    subtitle: 'Complete 3-3-1-1 living room sofa suites crafted for formal and family entertaining.',
  },
];

const L_SHAPE_PATTERN = /\b(l[\s-]?shape|l[\s-]?shaped|corner|sectional)\b/i;
const EIGHT_SEATER_PATTERN = /\b(8[\s-]?seater|3[\s-]?3[\s-]?1[\s-]?1)\b/i;

export function getSofaSubcategory(product) {
  if (!product) return '8-seater-3311';
  if (product.subcategory === 'l-shape' || product.subcategory === '8-seater-3311') {
    return product.subcategory;
  }

  const tagline = String(product.tagline || '');
  // Explicit admin-selected tag in tagline takes highest priority
  if (EIGHT_SEATER_PATTERN.test(tagline)) return '8-seater-3311';
  if (L_SHAPE_PATTERN.test(tagline)) return 'l-shape';

  const haystack = `${product.name || ''} ${product.slug || ''}`;
  if (L_SHAPE_PATTERN.test(haystack)) return 'l-shape';

  return '8-seater-3311';
}

export function applySofaSubcategoryTagline(existingTagline = '', sofaType = '8-seater-3311') {
  const cleaned = String(existingTagline || '')
    .replace(/\s*[•|]\s*(L-Shape|8-Seater \(3-3-1-1\))\s*$/i, '')
    .trim();
  const suffix = sofaType === 'l-shape' ? 'L-Shape' : '8-Seater (3-3-1-1)';
  if (!cleaned) return suffix;
  return `${cleaned} • ${suffix}`;
}
