export type Language = 'en' | 'km';

export type LocalizedText = {
  en: string;
  km: string;
};

export type ContainerTypeId = 'round-crown' | 'heart-crown' | 'luxury-box';

export type ContainerSizeId = 'small' | 'medium' | 'large';

export type CenterpieceId = 'greeting-plaque' | 'flower-bouquet' | 'none';

export type DessertId =
  | 'jelly-rose'
  | 'lotus-jelly'
  | 'jackfruit-rice'
  | 'foi-thong'
  | 'thong-yod'
  | 'tako-cup'
  | 'pandan-flower'
  | 'mango-flower'
  | 'sesame-flower'
  | 'plae-ai-cup';

export type CameraPreset = 'isometric' | 'top' | 'front';

export interface PlacedItem {
  uid: string;
  dessertId: DessertId;
  position: [number, number, number];
  rotationY: number;
}

export interface DessertItem {
  id: DessertId;
  name: LocalizedText;
  description: LocalizedText;
  tag: LocalizedText;
  priceUsd: number;
  accentColor: string;
  secondaryColor: string;
  modelUrl?: string;
}

export interface ContainerOption {
  id: ContainerTypeId;
  name: LocalizedText;
  description: LocalizedText;
  basePriceUsd: number;
  swatchColor: string;
  trimColor: string;
}

export interface SizeOption {
  id: ContainerSizeId;
  name: LocalizedText;
  slots: number;
  surchargeUsd: number;
}

export interface CenterpieceOption {
  id: CenterpieceId;
  name: LocalizedText;
  description: LocalizedText;
  priceUsd: number;
}

export interface PlatterPreset {
  id: string;
  name: LocalizedText;
  containerId: ContainerTypeId;
  sizeId: ContainerSizeId;
  centerpieceId: CenterpieceId;
  greetingText: string;
  items: DessertId[];
  /** Optional explicit [x, z, rotY] layout for custom artistic arrangements */
  customLayout?: { dessertId: DessertId; x: number; z: number; rotY?: number }[];
}

export interface SlotPosition {
  index: number;
  position: [number, number, number];
  rotationY: number;
}
