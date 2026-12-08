import {
  CenterpieceOption,
  ContainerOption,
  ContainerSizeId,
  ContainerTypeId,
  DessertId,
  DessertItem,
  PlatterPreset,
  SizeOption,
  SlotPosition,
} from '../types';

export const KHR_EXCHANGE_RATE = 4100;

export const DESSERT_CATALOG: DessertItem[] = [
  {
    id: 'jelly-rose',
    name: { en: 'Pink Jelly Rose', km: 'ចាហួយផ្កាកុលាប' },
    description: {
      en: 'Sculpted coconut-milk agar rose in blush pink petals',
      km: 'ចាហួយខ្ទិះដូងរូបផ្កាកុលាបពណ៌ផ្កាឈូកដ៏ស្រស់ស្អាត',
    },
    tag: { en: 'Floral', km: 'ផ្កា' },
    priceUsd: 1.5,
    accentColor: '#F39CB2',
    secondaryColor: '#FCE8EE',
  },
  {
    id: 'lotus-jelly',
    name: { en: 'Purple Lotus Jelly', km: 'ចាហួយផ្កាឈូក' },
    description: {
      en: 'Butterfly-pea & coconut milk sculpted lotus blossom',
      km: 'ចាហួយផ្កាអញ្ជ័ន និងខ្ទិះដូងរាងផ្កាឈូកពណ៌ស្វាយ',
    },
    tag: { en: 'Signature', km: 'ពិសេស' },
    priceUsd: 1.75,
    accentColor: '#9888C9',
    secondaryColor: '#F4F1FA',
  },
  {
    id: 'jackfruit-rice',
    name: { en: 'Jackfruit Sticky Rice', km: 'បាយដំណើបខ្នុរ' },
    description: {
      en: 'Sweet golden jackfruit stuffed with pandan sticky rice & gold threads',
      km: 'ផ្លែខ្នុរទុំញាត់បាយដំណើបស្លឹកតើយ និងសរសៃមាស',
    },
    tag: { en: 'Popular', km: 'ពេញនិយម' },
    priceUsd: 2.0,
    accentColor: '#F2C53D',
    secondaryColor: '#48934E',
  },
  {
    id: 'foi-thong',
    name: { en: 'Golden Foi Thong Cup', km: 'នំសរសៃមាស' },
    description: {
      en: 'Delicate golden egg-yolk threads nestled in a banana-leaf cup',
      km: 'នំសរសៃមាសផ្អែមឈ្ងុយដាក់ក្នុងកន្ទោងស្លឹកចេក',
    },
    tag: { en: 'Golden', km: 'មាស' },
    priceUsd: 1.5,
    accentColor: '#F0A518',
    secondaryColor: '#2E6937',
  },
  {
    id: 'thong-yod',
    name: { en: 'Golden Thong Yod Cup', km: 'នំផ្លែមាស' },
    description: {
      en: 'Cluster of glossy golden egg-yolk drops in a fresh leaf cup',
      km: 'នំផ្លែមាសរលោងផ្អែមឆ្ងាញ់ក្នុងកន្ទោងស្លឹកចេក',
    },
    tag: { en: 'Ceremony', km: 'ប្រពៃណី' },
    priceUsd: 1.5,
    accentColor: '#E89B15',
    secondaryColor: '#37733E',
  },
  {
    id: 'tako-cup',
    name: { en: 'Tako Coconut Leaf Cup', km: 'នំតាគោខ្ទិះដូង' },
    description: {
      en: 'Silky white coconut cream pudding in pandan-leaf cup with sweet corn',
      km: 'នំតាគោខ្ទិះដូងសទន់ក្នុងកន្ទោងស្លឹកតើយ រោយពោតលឿង',
    },
    tag: { en: 'Creamy', km: 'ខ្ទិះដូង' },
    priceUsd: 1.25,
    accentColor: '#FAF7F0',
    secondaryColor: '#2B5B32',
  },
  {
    id: 'pandan-flower',
    name: { en: 'Pandan Blossom Squares', km: 'នំស្រទាប់ស្លឹកតើយផ្កា' },
    description: {
      en: 'Emerald pandan layered square topped with a 5-petal pink blossom',
      km: 'នំស្រទាប់ស្លឹកតើយរំលេចផ្កាតូចពណ៌សផ្កាឈូកពីលើ',
    },
    tag: { en: 'Pandan', km: 'ស្លឹកតើយ' },
    priceUsd: 1.25,
    accentColor: '#3E8E49',
    secondaryColor: '#F7B4C4',
  },
  {
    id: 'mango-flower',
    name: { en: 'Golden Mango Blossom', km: 'នំមាសផ្កា' },
    description: {
      en: 'Sweet golden palm-sugar & mango square crowned with a delicate blossom',
      km: 'នំពណ៌លឿងមាសផ្អែមឈ្ងុយ រំលេចផ្កាសផ្កាឈូកពីលើ',
    },
    tag: { en: 'Golden', km: 'មាស' },
    priceUsd: 1.25,
    accentColor: '#E8A825',
    secondaryColor: '#F9C6D2',
  },
  {
    id: 'sesame-flower',
    name: { en: 'Black Sesame Blossom', km: 'នំល្ងខ្មៅផ្កា' },
    description: {
      en: 'Chewy black sticky rice & toasted white sesame square with pink blossom',
      km: 'នំអង្ករដំណើបខ្មៅរោយល្ងសឈ្ងុយ និងផ្កាពណ៌ផ្កាឈូក',
    },
    tag: { en: 'Sesame', km: 'ល្ងខ្មៅ' },
    priceUsd: 1.25,
    accentColor: '#232325',
    secondaryColor: '#F4A9BD',
  },
  {
    id: 'plae-ai-cup',
    name: { en: 'Coconut Rice Ball Cup', km: 'នំផ្លែអាយស្លឹកចេក' },
    description: {
      en: 'Glutinous rice balls with snowy shredded coconut in a leaf boat',
      km: 'នំផ្លែអាយរោយសាច់ដូងកោសស្រស់ក្នុងកន្ទោងស្លឹកចេក',
    },
    tag: { en: 'Classic', km: 'បុរាណ' },
    priceUsd: 1.25,
    accentColor: '#F3EFE6',
    secondaryColor: '#3D7A44',
  },
];

export const DESSERT_MAP: Record<DessertId, DessertItem> = DESSERT_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<DessertId, DessertItem>
);

export const CONTAINER_OPTIONS: ContainerOption[] = [
  {
    id: 'round-crown',
    name: { en: 'Round Leaf-Crown Platter', km: 'ថាសមូលស្លឹកចេកបាយសី' },
    description: {
      en: 'Traditional round platter with folded banana-leaf crown & blush gold trim',
      km: 'ថាសមូលរំលេចស្លឹកចេកបត់ជុំវិញ គែមពណ៌ផ្កាឈូក និងខ្សែមាស',
    },
    basePriceUsd: 3.5,
    swatchColor: '#275931',
    trimColor: '#E5A9B8',
  },
  {
    id: 'heart-crown',
    name: { en: 'Heart Leaf-Crown Platter', km: 'ថាសរូបបេះដូងស្លឹកចេក' },
    description: {
      en: 'Romantic heart-shaped banana-leaf crown tray with golden satin ribbon',
      km: 'ថាសរូបបេះដូងតុបតែងស្លឹកចេកបត់ជុំវិញ និងបូមាសដ៏ស្រស់ស្អាត',
    },
    basePriceUsd: 4.5,
    swatchColor: '#2B6135',
    trimColor: '#D8B15B',
  },
  {
    id: 'luxury-box',
    name: { en: 'Royal Gold Gift Box', km: 'ប្រអប់កាដូមាសរាជវង្ស' },
    description: {
      en: 'Deep emerald presentation box with brushed gold frame & dividers',
      km: 'ប្រអប់កាដូពណ៌បៃតងមរកតរំលេចខ្សែមាសសម្រាប់ជូនកាដូ',
    },
    basePriceUsd: 4.0,
    swatchColor: '#183C2E',
    trimColor: '#D4AF5A',
  },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: 'small',
    name: { en: 'Small (8 pcs)', km: 'តូច (៨ មុខ)' },
    slots: 8,
    surchargeUsd: 0,
  },
  {
    id: 'medium',
    name: { en: 'Medium (12 pcs)', km: 'កណ្ដាល (១២ មុខ)' },
    slots: 12,
    surchargeUsd: 2.0,
  },
  {
    id: 'large',
    name: { en: 'Large (16 pcs)', km: 'ធំ (១៦ មុខ)' },
    slots: 16,
    surchargeUsd: 4.0,
  },
];

export const CENTERPIECE_OPTIONS: CenterpieceOption[] = [
  {
    id: 'greeting-plaque',
    name: { en: 'Greeting Jelly Plaque', km: 'ចាហួយសរសេរអក្សរជូនពរ' },
    description: {
      en: 'Coconut jelly centerpiece with your custom Khmer or English message',
      km: 'ចាហួយខ្ទិះដូងកណ្ដាល អាចសរសេរពាក្យជូនពរតាមចិត្ត',
    },
    priceUsd: 3.5,
  },
  {
    id: 'flower-bouquet',
    name: { en: 'Rose & Lotus Bouquet', km: 'បាច់ផ្កាកុលាប និងផ្កាឈូក' },
    description: {
      en: 'Sculpted pink jelly roses & lavender lotus blossoms in the center',
      km: 'ចាហួយផ្កាកុលាបផ្កាឈូក និងផ្កាឈូកពណ៌ស្វាយនៅកណ្ដាល',
    },
    priceUsd: 4.0,
  },
  {
    id: 'none',
    name: { en: 'No Centerpiece', km: 'គ្មានគ្រឿងកណ្ដាល' },
    description: {
      en: 'Open center without a plaque or bouquet',
      km: 'ទុកកណ្ដាលទំនេរ មិនដាក់ផ្កា ឬចាហួយអក្សរ',
    },
    priceUsd: 0,
  },
];

export const PLATTER_PRESETS: PlatterPreset[] = [
  {
    id: 'birthday-round',
    name: { en: 'Birthday Celebration Platter', km: 'ឈុតខួបកំណើតប្រពៃណី' },
    containerId: 'round-crown',
    sizeId: 'medium',
    centerpieceId: 'greeting-plaque',
    greetingText: 'រីករាយថ្ងៃខួបកំណើត',
    items: [
      'jackfruit-rice',
      'jackfruit-rice',
      'pandan-flower',
      'pandan-flower',
      'jelly-rose',
      'tako-cup',
      'thong-yod',
      'foi-thong',
      'foi-thong',
      'plae-ai-cup',
      'jelly-rose',
      'pandan-flower',
    ],
  },
  {
    id: 'split-rose-heart',
    name: { en: 'Split Rose & Pastry Heart', km: 'ឈុតបេះដូងកុលាបចម្រុះ' },
    containerId: 'heart-crown',
    sizeId: 'medium',
    centerpieceId: 'none',
    greetingText: 'Happy Birthday',
    items: [],
    customLayout: [
      // Right lobe: lush cluster of blush pink jelly roses
      { dessertId: 'jelly-rose', x: 0.92, z: -0.92 },
      { dessertId: 'jelly-rose', x: 1.44, z: -0.78 },
      { dessertId: 'jelly-rose', x: 0.55, z: -0.58 },
      { dessertId: 'jelly-rose', x: 1.12, z: -0.45 },
      { dessertId: 'jelly-rose', x: 1.65, z: -0.25 },
      { dessertId: 'jelly-rose', x: 1.38, z: 0.25 },
      { dessertId: 'jelly-rose', x: 1.02, z: 0.72 },
      { dessertId: 'jelly-rose', x: 0.58, z: 1.15 },
      { dessertId: 'jelly-rose', x: 0.14, z: 1.54 },

      // Diagonal wave of Pandan & White Coconut Rice Ball Cups
      { dessertId: 'plae-ai-cup', x: 0.18, z: -0.35 },
      { dessertId: 'plae-ai-cup', x: 0.62, z: -0.05 },
      { dessertId: 'plae-ai-cup', x: 1.0, z: 0.18 },
      { dessertId: 'plae-ai-cup', x: 0.35, z: 0.35 },
      { dessertId: 'plae-ai-cup', x: 0.72, z: 0.65 },
      { dessertId: 'plae-ai-cup', x: 0.22, z: 0.96 },

      // Center diagonal ribbon of Tako Coconut Leaf Cups
      { dessertId: 'tako-cup', x: -0.68, z: -0.62, rotY: 0.5 },
      { dessertId: 'tako-cup', x: -0.45, z: -0.22, rotY: 0.5 },
      { dessertId: 'tako-cup', x: -0.18, z: 0.18, rotY: 0.5 },
      { dessertId: 'tako-cup', x: 0.08, z: 0.56, rotY: 0.5 },

      // Left lobe inner row: Black Sesame Blossom Squares
      { dessertId: 'sesame-flower', x: -0.95, z: -0.22, rotY: 0.35 },
      { dessertId: 'sesame-flower', x: -0.74, z: 0.18, rotY: 0.45 },
      { dessertId: 'sesame-flower', x: -0.5, z: 0.58, rotY: 0.55 },
      { dessertId: 'sesame-flower', x: -0.24, z: 0.96, rotY: 0.6 },

      // Left lobe middle row: Pandan & Mango Blossom Squares
      { dessertId: 'mango-flower', x: -0.55, z: -1.06, rotY: 0.1 },
      { dessertId: 'mango-flower', x: -0.96, z: -0.98, rotY: -0.15 },
      { dessertId: 'pandan-flower', x: -1.35, z: -0.68, rotY: -0.4 },
      { dessertId: 'pandan-flower', x: -1.48, z: -0.24, rotY: -0.2 },
      { dessertId: 'mango-flower', x: -1.36, z: 0.2, rotY: 0.35 },
      { dessertId: 'mango-flower', x: -1.12, z: 0.62, rotY: 0.48 },
      { dessertId: 'pandan-flower', x: -0.82, z: 1.02, rotY: 0.55 },
      { dessertId: 'mango-flower', x: -0.46, z: 1.38, rotY: 0.6 },
    ],
  },
  {
    id: 'romantic-heart',
    name: { en: 'Heart Floral Gift Platter', km: 'ឈុតបេះដូងផ្កាឈូក' },
    containerId: 'heart-crown',
    sizeId: 'medium',
    centerpieceId: 'flower-bouquet',
    greetingText: 'Happy Birthday',
    items: [
      'tako-cup',
      'thong-yod',
      'pandan-flower',
      'pandan-flower',
      'pandan-flower',
      'lotus-jelly',
      'pandan-flower',
      'pandan-flower',
      'pandan-flower',
      'plae-ai-cup',
      'plae-ai-cup',
      'tako-cup',
    ],
  },
  {
    id: 'royal-box',
    name: { en: 'Royal Emerald Gift Box', km: 'ប្រអប់កាដូមរកត' },
    containerId: 'luxury-box',
    sizeId: 'small',
    centerpieceId: 'none',
    greetingText: 'សួស្ដីឆ្នាំថ្មី',
    items: [
      'jelly-rose',
      'lotus-jelly',
      'jackfruit-rice',
      'foi-thong',
      'thong-yod',
      'tako-cup',
      'pandan-flower',
      'plae-ai-cup',
    ],
  },
];

/**
 * Evaluates a point along a classic parametric heart curve normalized to radius ~1.
 */
export function sampleHeartPoint(t: number, scaleX: number, scaleZ: number): [number, number] {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  // Flip Y so the heart dip is at -Z (back/top) and tip points toward +Z (front/viewer)
  return [(x / 16) * scaleX, (-y / 16) * scaleZ + 0.14 * scaleZ];
}

export type ArrangeMode = 'ring' | 'double-ring' | 'spiral' | 'grid' | 'split';

export function getSurfaceY(containerId: ContainerTypeId): number {
  if (containerId === 'heart-crown') return 0.245;
  if (containerId === 'round-crown') return 0.23;
  return 0.2;
}

/**
 * Computes smart, non-overlapping 3D coordinates for ANY number of items
 * across 5 arrangement patterns with adjustable spacing spread.
 */
export function computeArrangedPositions(
  count: number,
  containerId: ContainerTypeId,
  sizeId: ContainerSizeId,
  mode: ArrangeMode,
  spread: number, // 0.65 .. 1.05
  hasCenterpiece: boolean
): { position: [number, number, number]; rotationY: number }[] {
  if (count === 0) return [];
  const surfaceY = getSurfaceY(containerId);
  const maxR =
    containerId === 'round-crown'
      ? sizeId === 'small'
        ? 1.48
        : sizeId === 'medium'
          ? 1.76
          : 2.06
      : containerId === 'heart-crown'
        ? sizeId === 'small'
          ? 1.52
          : sizeId === 'medium'
            ? 1.78
            : 2.04
        : sizeId === 'small'
          ? 1.38
          : sizeId === 'medium'
            ? 1.48
            : 1.56;

  const innerMinR = hasCenterpiece && containerId !== 'luxury-box' ? 0.96 : 0.34;
  const results: { position: [number, number, number]; rotationY: number }[] = [];

  if (mode === 'ring') {
    const r = Math.max(innerMinR, maxR * 0.88 * spread);
    for (let i = 0; i < count; i++) {
      if (containerId === 'heart-crown') {
        const t = 0.26 + (i / Math.max(1, count - 1)) * (Math.PI * 2 - 0.52);
        const [hx, hz] = sampleHeartPoint(t, r * 1.04, r);
        const [cx, cz] = clampToPlatter(hx, hz, containerId, sizeId);
        results.push({ position: [cx, surfaceY, cz], rotationY: Math.atan2(cx, cz) });
      } else {
        const angle = Math.PI / 2 + (i * Math.PI * 2) / count;
        const [cx, cz] = clampToPlatter(
          Math.cos(angle) * r,
          Math.sin(angle) * r,
          containerId,
          sizeId
        );
        results.push({ position: [cx, surfaceY, cz], rotationY: -angle + Math.PI / 2 });
      }
    }
    return results;
  }

  if (mode === 'double-ring') {
    const outerCount = Math.ceil(count * 0.62);
    const innerCount = count - outerCount;
    const outerR = Math.max(innerMinR + 0.38, maxR * 0.92 * spread);
    const innerR = Math.max(innerMinR, outerR * 0.63);

    for (let i = 0; i < outerCount; i++) {
      const angle = Math.PI / 2 + (i * Math.PI * 2) / Math.max(1, outerCount);
      const [cx, cz] = clampToPlatter(
        Math.cos(angle) * outerR,
        Math.sin(angle) * outerR,
        containerId,
        sizeId
      );
      results.push({ position: [cx, surfaceY, cz], rotationY: -angle + Math.PI / 2 });
    }
    for (let i = 0; i < innerCount; i++) {
      const angle =
        Math.PI / 2 +
        Math.PI / Math.max(1, innerCount) +
        (i * Math.PI * 2) / Math.max(1, innerCount);
      const [cx, cz] = clampToPlatter(
        Math.cos(angle) * innerR,
        Math.sin(angle) * innerR,
        containerId,
        sizeId
      );
      results.push({ position: [cx, surfaceY, cz], rotationY: -angle + Math.PI / 2 });
    }
    return results;
  }

  if (mode === 'spiral') {
    const goldenAngle = 2.399963229728653;
    const outerR = maxR * 0.93 * spread;
    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 0.5 : i / (count - 1);
      const r = innerMinR + (outerR - innerMinR) * Math.sqrt(frac);
      const angle = i * goldenAngle;
      const [cx, cz] = clampToPlatter(
        Math.cos(angle) * r,
        Math.sin(angle) * r,
        containerId,
        sizeId
      );
      results.push({ position: [cx, surfaceY, cz], rotationY: -angle + Math.PI / 2 });
    }
    return results;
  }

  if (mode === 'split') {
    const leftCount = Math.ceil(count / 2);
    const rightCount = count - leftCount;
    const cols = Math.max(2, Math.ceil(Math.sqrt(leftCount)));
    const rowsL = Math.ceil(leftCount / cols);
    const rowsR = Math.max(1, Math.ceil(rightCount / cols));
    const step = 0.46 * spread;

    for (let i = 0; i < leftCount; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = -0.35 - c * step;
      const z = (r - (rowsL - 1) / 2) * step;
      const [cx, cz] = clampToPlatter(x, z, containerId, sizeId);
      results.push({ position: [cx, surfaceY, cz], rotationY: 0.25 });
    }
    for (let i = 0; i < rightCount; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const x = 0.35 + c * step;
      const z = (r - (rowsR - 1) / 2) * step;
      const [cx, cz] = clampToPlatter(x, z, containerId, sizeId);
      results.push({ position: [cx, surfaceY, cz], rotationY: -0.25 });
    }
    return results;
  }

  // 'grid' mode
  const cols = Math.max(2, Math.ceil(Math.sqrt(count * 1.15)));
  const rows = Math.ceil(count / cols);
  const step = Math.min(0.76, (maxR * 1.65) / Math.max(cols, rows)) * spread;
  for (let i = 0; i < count; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const x = (c - (cols - 1) / 2) * step;
    const z = (r - (rows - 1) / 2) * step;
    const [cx, cz] = clampToPlatter(x, z, containerId, sizeId);
    results.push({ position: [cx, surfaceY, cz], rotationY: 0 });
  }
  return results;
}

/**
 * Clamps a dragged [x, z] coordinate safely inside the active platter surface.
 */
export function clampToPlatter(
  x: number,
  z: number,
  containerId: ContainerTypeId,
  sizeId: ContainerSizeId
): [number, number] {
  if (containerId === 'luxury-box') {
    const halfW = 1.48;
    const halfD = sizeId === 'small' ? 0.78 : sizeId === 'medium' ? 1.12 : 1.48;
    return [
      Math.max(-halfW, Math.min(halfW, x)),
      Math.max(-halfD, Math.min(halfD, z)),
    ];
  }

  const maxR =
    containerId === 'round-crown'
      ? sizeId === 'small'
        ? 1.52
        : sizeId === 'medium'
          ? 1.78
          : 2.08
      : sizeId === 'small'
        ? 1.62
        : sizeId === 'medium'
          ? 1.88
          : 2.15;

  const dist = Math.hypot(x, z);
  if (dist > maxR && dist > 0.0001) {
    const scale = maxR / dist;
    return [x * scale, z * scale];
  }
  return [x, z];
}

/**
 * Computes neat 3D slot coordinates matching each platter silhouette & size.
 */
export function getSlotPositions(
  containerId: ContainerTypeId,
  sizeId: ContainerSizeId
): SlotPosition[] {
  const count = SIZE_OPTIONS.find((s) => s.id === sizeId)!.slots;
  const baseY = getSurfaceY(containerId);

  if (containerId === 'round-crown') {
    const outerRadius = sizeId === 'small' ? 1.32 : sizeId === 'medium' ? 1.56 : 1.84;
    return Array.from({ length: count }, (_, i) => {
      const angle = Math.PI / 2 + (i * Math.PI * 2) / count;
      return {
        index: i,
        position: [Math.cos(angle) * outerRadius, baseY, Math.sin(angle) * outerRadius],
        rotationY: -angle + Math.PI / 2,
      };
    });
  }

  if (containerId === 'heart-crown') {
    const scaleX = sizeId === 'small' ? 1.54 : sizeId === 'medium' ? 1.8 : 2.08;
    const scaleZ = sizeId === 'small' ? 1.48 : sizeId === 'medium' ? 1.74 : 2.0;
    // Skip the very sharp top-center cusp (t ≈ 0) so desserts never overlap the plaque
    return Array.from({ length: count }, (_, i) => {
      const t = 0.28 + (i / (count - 1)) * (Math.PI * 2 - 0.56);
      const [x, z] = sampleHeartPoint(t, scaleX, scaleZ);
      const rotY = Math.atan2(x, z);
      return {
        index: i,
        position: [x, baseY, z],
        rotationY: rotY,
      };
    });
  }

  const cols = 4;
  const rows = count / cols;
  const spacingX = 0.78;
  const spacingZ = 0.78;
  const slots: SlotPosition[] = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * spacingX;
      const z = (r - (rows - 1) / 2) * spacingZ;
      slots.push({
        index: idx++,
        position: [x, baseY, z],
        rotationY: 0,
      });
    }
  }
  return slots;
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function formatKhr(usdAmount: number): string {
  const khr = Math.round((usdAmount * KHR_EXCHANGE_RATE) / 100) * 100;
  return `${khr.toLocaleString('en-US')} ៛`;
}
