import { Language } from '../types';

export const UI_TEXT: Record<
  Language,
  {
    brandTitle: string;
    brandSubtitle: string;
    stepContainer: string;
    stepSize: string;
    stepCenterpiece: string;
    greetingPlaceholder: string;
    greetingLabel: string;
    stepDesserts: string;
    presetsLabel: string;
    slotsFilled: string;
    platterFull: string;
    clickToAddHint: string;
    slotHint: string;
    selectedSlotLabel: string;
    autoNextSlot: string;
    removeSlot: string;
    clearAll: string;
    fillRandom: string;
    viewIso: string;
    viewTop: string;
    viewFront: string;
    autoRotate: string;
    snapshotBtn: string;
    snapshotSaved: string;
    receiptTitle: string;
    containerLine: string;
    sizeSurchargeLine: string;
    centerpieceLine: string;
    emptyPlatterNote: string;
    totalLabel: string;
    exchangeRateNote: string;
    copyOrderBtn: string;
    copiedOrderBtn: string;
    shareTelegramBtn: string;
    orderHeader: string;
    orderContainer: string;
    orderCenterpiece: string;
    orderItems: string;
    orderTotal: string;
    glbReadyNote: string;
  }
> = {
  en: {
    brandTitle: 'The Taste Khmer Dessert',
    brandSubtitle: 'ដឹថេស្ដ ខេឌី • 3D Platter Studio',
    stepContainer: '1. Platter Shape',
    stepSize: '2. Platter Size',
    stepCenterpiece: '3. Centerpiece & Greeting',
    greetingLabel: 'Plaque Message (Khmer or English)',
    greetingPlaceholder: 'e.g. រីករាយថ្ងៃខួបកំណើត or Happy Birthday',
    stepDesserts: '4. Add Khmer Desserts',
    presetsLabel: 'Sample Platter Styles',
    slotsFilled: 'slots filled',
    platterFull: 'Platter is full — click any dessert in 3D to replace or remove',
    clickToAddHint: 'Click or drag any dessert onto the 3D platter',
    slotHint: 'Drag desserts on platter to move • Click item + click tray to place • Drag empty space to orbit',
    selectedSlotLabel: 'Selected',
    autoNextSlot: 'Click or drag any item',
    removeSlot: 'Remove',
    clearAll: 'Clear',
    fillRandom: 'Chef Mix',
    viewIso: '3D View',
    viewTop: 'Top View',
    viewFront: 'Side View',
    autoRotate: 'Spin',
    snapshotBtn: 'Save 3D Photo',
    snapshotSaved: 'Photo Saved!',
    receiptTitle: 'Order & Price Summary',
    containerLine: 'Platter',
    sizeSurchargeLine: 'Size upgrade',
    centerpieceLine: 'Centerpiece',
    emptyPlatterNote: 'Select Khmer desserts on the left to assemble your 3D platter.',
    totalLabel: 'Estimated Total',
    exchangeRateNote: '1 USD ≈ 4,100 KHR',
    copyOrderBtn: 'Copy Order Summary',
    copiedOrderBtn: 'Copied for Chat!',
    shareTelegramBtn: 'Send via Telegram',
    orderHeader: 'The Taste Khmer Dessert (the taste kd) — Custom 3D Platter',
    orderContainer: 'Platter',
    orderCenterpiece: 'Centerpiece',
    orderItems: 'Selected Desserts',
    orderTotal: 'Total Price',
    glbReadyNote: 'Procedural 3D + .glb model ready',
  },
  km: {
    brandTitle: 'ដឹថេស្ដ ខេឌី — The Taste KD',
    brandSubtitle: 'ស្ទូឌីយោរៀបចំឈុតនំខ្មែរ 3D',
    stepContainer: '១. រាងថាសនំ',
    stepSize: '២. ទំហំឈុត',
    stepCenterpiece: '៣. គ្រឿងកណ្ដាល និងពាក្យជូនពរ',
    greetingLabel: 'អក្សរជូនពរលើចាហួយ',
    greetingPlaceholder: 'ឧ. រីករាយថ្ងៃខួបកំណើត',
    stepDesserts: '៤. បន្ថែមនំខ្មែរ',
    presetsLabel: 'គំរូឈុតពេញនិយម',
    slotsFilled: 'កន្លែងបានដាក់',
    platterFull: 'ឈុតពេញហើយ — ចុចលើនំក្នុង 3D ដើម្បីប្ដូរ ឬដកចេញ',
    clickToAddHint: 'ចុច ឬអូសនំណាមួយដាក់លើថាស 3D ផ្ទាល់',
    slotHint: 'អូសនំលើថាសដើម្បីផ្លាស់ទី • ចុចលើនំ រួចចុចកន្លែងថ្មីដើម្បីរំកិល • អូសផ្ទៃទំនេរដើម្បីបង្វិល',
    selectedSlotLabel: 'កំពុងជ្រើស',
    autoNextSlot: 'ចុច ឬអូសនំ',
    removeSlot: 'ដកចេញ',
    clearAll: 'សម្អាត',
    fillRandom: 'ចម្រុះពិសេស',
    viewIso: 'មុំ 3D',
    viewTop: 'មើលពីលើ',
    viewFront: 'មើលចំហៀង',
    autoRotate: 'បង្វិល',
    snapshotBtn: 'ទាញយករូប 3D',
    snapshotSaved: 'បានរក្សាទុករូប!',
    receiptTitle: 'បញ្ជីតម្លៃសរុប',
    containerLine: 'ថាស / ប្រអប់',
    sizeSurchargeLine: 'បន្ថែមទំហំ',
    centerpieceLine: 'គ្រឿងកណ្ដាល',
    emptyPlatterNote: 'សូមជ្រើសរើសនំខ្មែរខាងឆ្វេង ដើម្បីចាប់ផ្ដើមរៀបចំឈុត 3D របស់អ្នក។',
    totalLabel: 'តម្លៃសរុបប៉ាន់ស្មាន',
    exchangeRateNote: '១ ដុល្លារ ≈ ៤,១០០ រៀល',
    copyOrderBtn: 'ចម្លងការកុម្ម៉ង់',
    copiedOrderBtn: 'បានចម្លងរួច!',
    shareTelegramBtn: 'ផ្ញើតាម Telegram',
    orderHeader: 'ដឹថេស្ដ ខេឌី (The Taste Khmer Dessert) — ឈុតនំខ្មែរ 3D',
    orderContainer: 'ថាស/ប្រអប់',
    orderCenterpiece: 'គ្រឿងកណ្ដាល',
    orderItems: 'នំដែលបានជ្រើស',
    orderTotal: 'តម្លៃសរុប',
    glbReadyNote: 'គាំទ្រម៉ូដែល 3D & .glb',
  },
};
