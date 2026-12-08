import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  Camera,
  CopyPlus,
  Eye,
  Languages,
  LayoutGrid,
  Maximize2,
  Move,
  PanelLeft,
  PanelRight,
  RotateCcw,
  RotateCw,
  Shuffle,
  SlidersHorizontal,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import {
  ArrangeMode,
  DESSERT_CATALOG,
  DESSERT_MAP,
  PLATTER_PRESETS,
  SIZE_OPTIONS,
  clampToPlatter,
  computeArrangedPositions,
  getSlotPositions,
  getSurfaceY,
} from './data/catalog';
import { UI_TEXT } from './data/i18n';
import {
  CameraPreset,
  CenterpieceId,
  ContainerSizeId,
  ContainerTypeId,
  DessertId,
  Language,
  PlacedItem,
  PlatterPreset,
} from './types';
import { PlatterCanvas } from './components/three/PlatterCanvas';
import { BuilderSidebar } from './components/BuilderSidebar';
import { OrderSummaryPanel } from './components/OrderSummaryPanel';

let uidCounter = 1;
function nextUid() {
  return `item-${uidCounter++}-${Date.now().toString(36)}`;
}

function layoutDessertList(
  dessertIds: DessertId[],
  containerId: ContainerTypeId,
  sizeId: ContainerSizeId
): PlacedItem[] {
  const slots = getSlotPositions(containerId, sizeId);
  const surfaceY = getSurfaceY(containerId);
  return dessertIds.map((dessertId, idx) => {
    const slot = slots[idx % slots.length];
    const jitter = idx >= slots.length ? 0.14 : 0;
    const [cx, cz] = clampToPlatter(
      slot.position[0] + jitter,
      slot.position[2] + jitter,
      containerId,
      sizeId
    );
    return {
      uid: nextUid(),
      dessertId,
      position: [cx, surfaceY, cz],
      rotationY: slot.rotationY,
    };
  });
}

export function App() {
  const initialPreset = PLATTER_PRESETS[0];

  const [lang, setLang] = useState<Language>('en');
  const [containerId, setContainerId] = useState<ContainerTypeId>(
    initialPreset.containerId
  );
  const [sizeId, setSizeId] = useState<ContainerSizeId>(initialPreset.sizeId);
  const [centerpieceId, setCenterpieceId] = useState<CenterpieceId>(
    initialPreset.centerpieceId
  );
  const [greetingText, setGreetingText] = useState<string>(
    initialPreset.greetingText
  );
  const [items, setItems] = useState<PlacedItem[]>(() =>
    layoutDessertList(
      initialPreset.items,
      initialPreset.containerId,
      initialPreset.sizeId
    )
  );
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('isometric');
  const [cameraTrigger, setCameraTrigger] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [snapshotToast, setSnapshotToast] = useState(false);
  const [showLeftPanel, setShowLeftPanel] = useState(true);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [mobileDrawer, setMobileDrawer] = useState<'none' | 'left' | 'right'>(
    'none'
  );
  const [showArrangePanel, setShowArrangePanel] = useState(false);
  const [arrangeMode, setArrangeMode] = useState<ArrangeMode>('double-ring');
  const [spacingSpread, setSpacingSpread] = useState(0.92);
  const [itemScale, setItemScale] = useState(1.0);
  const [history, setHistory] = useState<PlacedItem[][]>([]);

  const pushHistory = useCallback((snapshot: PlacedItem[]) => {
    setHistory((prev) => [...prev.slice(-14), snapshot]);
  }, []);

  const handleUndo = () => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setItems(last);
      setSelectedUid(null);
      return prev.slice(0, -1);
    });
  };

  const snapshotFnRef = useRef<(() => string | null) | null>(null);
  const t = UI_TEXT[lang];

  const recommendedSlots = SIZE_OPTIONS.find((s) => s.id === sizeId)!.slots;

  const handleSelectContainer = (nextContainer: ContainerTypeId) => {
    setContainerId(nextContainer);
    setItems((prev) =>
      layoutDessertList(
        prev.map((p) => p.dessertId),
        nextContainer,
        sizeId
      )
    );
    setSelectedUid(null);
  };

  const handleSelectSize = (nextSize: ContainerSizeId) => {
    setSizeId(nextSize);
    setItems((prev) =>
      layoutDessertList(
        prev.map((p) => p.dessertId),
        containerId,
        nextSize
      )
    );
    setSelectedUid(null);
  };

  const handleAddDessert = (dessertId: DessertId) => {
    const slots = getSlotPositions(containerId, sizeId);
    const surfaceY = getSurfaceY(containerId);

    // Find first guide slot that doesn't already have an item near it
    let targetPos: [number, number, number] = [0, surfaceY, 1.1];
    let targetRot = 0;

    const freeSlot = slots.find((s) =>
      items.every(
        (it) =>
          Math.hypot(
            it.position[0] - s.position[0],
            it.position[2] - s.position[2]
          ) > 0.34
      )
    );

    if (freeSlot) {
      targetPos = freeSlot.position;
      targetRot = freeSlot.rotationY;
    } else {
      // Otherwise place neatly near the front rim with slight offset
      const angle = (items.length * 0.65) % (Math.PI * 2);
      const r = 1.25;
      const [cx, cz] = clampToPlatter(
        Math.cos(angle) * r,
        Math.sin(angle) * r,
        containerId,
        sizeId
      );
      targetPos = [cx, surfaceY, cz];
    }

    const newItem: PlacedItem = {
      uid: nextUid(),
      dessertId,
      position: targetPos,
      rotationY: targetRot,
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedUid(newItem.uid);
  };

  const handleDropNewDessert = (
    dessertId: DessertId,
    position: [number, number, number]
  ) => {
    const newItem: PlacedItem = {
      uid: nextUid(),
      dessertId,
      position,
      rotationY: 0,
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedUid(newItem.uid);
  };

  const handleMoveItem = (uid: string, position: [number, number, number]) => {
    setItems((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, position } : item))
    );
  };

  const handleRotateItem = (uid: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.uid === uid
          ? { ...item, rotationY: item.rotationY + Math.PI / 4 }
          : item
      )
    );
  };

  const handleSwapItem = (uid: string, nextDessertId: DessertId) => {
    pushHistory(items);
    setItems((prev) =>
      prev.map((item) =>
        item.uid === uid ? { ...item, dessertId: nextDessertId } : item
      )
    );
  };

  const handleDuplicateItem = (uid: string) => {
    const src = items.find((i) => i.uid === uid);
    if (!src) return;
    pushHistory(items);
    const [cx, cz] = clampToPlatter(
      src.position[0] + 0.34,
      src.position[2] + 0.22,
      containerId,
      sizeId
    );
    const copy: PlacedItem = {
      uid: nextUid(),
      dessertId: src.dessertId,
      position: [cx, src.position[1], cz],
      rotationY: src.rotationY,
    };
    setItems((prev) => [...prev, copy]);
    setSelectedUid(copy.uid);
  };

  const handleRemoveItem = (uid: string) => {
    pushHistory(items);
    setItems((prev) => prev.filter((item) => item.uid !== uid));
    if (selectedUid === uid) setSelectedUid(null);
  };

  const handleRotateSelected = () => {
    if (selectedUid) handleRotateItem(selectedUid);
  };

  const handleDuplicateSelected = () => {
    if (selectedUid) handleDuplicateItem(selectedUid);
  };

  const handleRemoveSelected = () => {
    if (selectedUid) handleRemoveItem(selectedUid);
  };

  const handleRemoveOneDessert = (dessertId: DessertId) => {
    setItems((prev) => {
      const idx = [...prev].reverse().findIndex((p) => p.dessertId === dessertId);
      if (idx === -1) return prev;
      const realIdx = prev.length - 1 - idx;
      const removed = prev[realIdx];
      if (removed.uid === selectedUid) setSelectedUid(null);
      return prev.filter((_, i) => i !== realIdx);
    });
  };

  const applyArrangement = (
    nextMode: ArrangeMode,
    nextSpread: number,
    recordHistory = true
  ) => {
    setArrangeMode(nextMode);
    setSpacingSpread(nextSpread);
    setItems((prev) => {
      if (prev.length === 0) return prev;
      if (recordHistory) pushHistory(prev);
      const arranged = computeArrangedPositions(
        prev.length,
        containerId,
        sizeId,
        nextMode,
        nextSpread,
        centerpieceId !== 'none'
      );
      return prev.map((it, idx) => ({
        ...it,
        position: arranged[idx].position,
        rotationY: arranged[idx].rotationY,
      }));
    });
    setSelectedUid(null);
  };

  const handleNeatArrange = () => {
    setShowArrangePanel((v) => !v);
  };

  const handleClearAll = () => {
    if (items.length > 0) pushHistory(items);
    setItems([]);
    setSelectedUid(null);
  };

  const handleChefMix = () => {
    const randomList = Array.from({ length: recommendedSlots }, (_, i) => {
      const random =
        DESSERT_CATALOG[
          Math.floor((Math.random() * 100 + i * 3) % DESSERT_CATALOG.length)
        ];
      return random.id;
    });
    setItems(layoutDessertList(randomList, containerId, sizeId));
    setSelectedUid(null);
  };

  const handleApplyPreset = (preset: PlatterPreset) => {
    setContainerId(preset.containerId);
    setSizeId(preset.sizeId);
    setCenterpieceId(preset.centerpieceId);
    setGreetingText(preset.greetingText);
    if (preset.customLayout && preset.customLayout.length > 0) {
      const surfaceY = getSurfaceY(preset.containerId);
      setItems(
        preset.customLayout.map((entry) => ({
          uid: nextUid(),
          dessertId: entry.dessertId,
          position: [entry.x, surfaceY, entry.z],
          rotationY: entry.rotY ?? 0,
        }))
      );
    } else {
      setItems(
        layoutDessertList(preset.items, preset.containerId, preset.sizeId)
      );
    }
    setSelectedUid(null);
  };

  const handleCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraTrigger((n) => n + 1);
  };

  const handleCanvasReady = useCallback((fn: () => string | null) => {
    snapshotFnRef.current = fn;
  }, []);

  const handleSaveSnapshot = async () => {
    const dataUrl = snapshotFnRef.current?.();
    if (!dataUrl) return;
    const filename = `the-taste-kd-platter-${containerId}-${sizeId}.png`;

    // Use native iPadOS Share Sheet when available (AirDrop, Save to Photos, Telegram)
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: t.brandTitle,
        });
        setSnapshotToast(true);
        setTimeout(() => setSnapshotToast(false), 2200);
        return;
      }
    } catch {
      // User cancelled share sheet or unsupported — fallback to direct download
    }

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
    setSnapshotToast(true);
    setTimeout(() => setSnapshotToast(false), 2200);
  };

  const toggleClientShowcase = () => {
    if (showLeftPanel || showRightPanel) {
      setShowLeftPanel(false);
      setShowRightPanel(false);
      setMobileDrawer('none');
    } else {
      setShowLeftPanel(true);
      setShowRightPanel(true);
    }
  };

  const selectedItem = useMemo(
    () => items.find((i) => i.uid === selectedUid) ?? null,
    [items, selectedUid]
  );

  const itemCounts = useMemo(() => {
    const counts: Partial<Record<DessertId, number>> = {};
    for (const it of items) {
      counts[it.dessertId] = (counts[it.dessertId] ?? 0) + 1;
    }
    return counts;
  }, [items]);

  const gridColsClass =
    showLeftPanel && showRightPanel
      ? 'lg:grid-cols-[340px_1fr_300px]'
      : showLeftPanel
        ? 'lg:grid-cols-[340px_1fr]'
        : showRightPanel
          ? 'lg:grid-cols-[1fr_300px]'
          : 'lg:grid-cols-1';

  return (
    <div className="safe-top safe-bottom flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#FAF6F9] text-[#2B1B26]">
      {/* Main Studio Workspace — Full-Bleed iPad Native Layout (No Top Bar) */}
      <div className={`relative grid min-h-0 flex-1 grid-cols-1 ${gridColsClass}`}>
        {/* Left: Platter, Centerpiece & Draggable Dessert Catalog */}
        {showLeftPanel && (
          <div className="hidden min-h-0 lg:block">
            <BuilderSidebar
              lang={lang}
              containerId={containerId}
              sizeId={sizeId}
              centerpieceId={centerpieceId}
              greetingText={greetingText}
              onSelectContainer={handleSelectContainer}
              onSelectSize={handleSelectSize}
              onSelectCenterpiece={setCenterpieceId}
              onChangeGreeting={setGreetingText}
              onAddDessert={handleAddDessert}
              onApplyPreset={handleApplyPreset}
              itemCounts={itemCounts}
            />
          </div>
        )}

        {/* Center: Full-Height Interactive 3D Platter Stage */}
        <main className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#F5EFF4]">
          <PlatterCanvas
            lang={lang}
            containerId={containerId}
            sizeId={sizeId}
            centerpieceId={centerpieceId}
            greetingText={greetingText}
            items={items}
            itemScale={itemScale}
            selectedUid={selectedUid}
            cameraPreset={cameraPreset}
            cameraTrigger={cameraTrigger}
            autoRotate={autoRotate}
            onSelectItem={setSelectedUid}
            onMoveItem={handleMoveItem}
            onSwapItem={handleSwapItem}
            onDuplicateItem={handleDuplicateItem}
            onRotateItem={handleRotateItem}
            onRemoveItem={handleRemoveItem}
            onDropNewDessert={handleDropNewDessert}
            onCanvasReady={handleCanvasReady}
          />

          {/* Floating Top-Left: Brand Logo + Left Panel Toggle + Active Item Controls */}
          <div className="pointer-events-none absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#662E57]/20 bg-[#662E57]/95 p-1 pr-2.5 text-white shadow-md backdrop-blur-md">
              <button
                type="button"
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    setMobileDrawer((d) => (d === 'left' ? 'none' : 'left'));
                  } else {
                    setShowLeftPanel((v) => !v);
                  }
                }}
                aria-label="Toggle dessert menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white transition active:scale-95 hover:bg-white/22"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
              <img
                src="/logo.jpg"
                alt="The Taste Khmer Dessert"
                className="h-9 w-9 rounded-full border border-white/80 bg-[#662E57] object-cover shadow-xs"
              />
              <span className="ml-0.5 flex items-center gap-1 text-xs font-medium text-white/95">
                <span className="h-2 w-2 rounded-full bg-[#3FA334]" />
                {items.length}
              </span>
            </div>

            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-full border border-[#E2D3DE] bg-white/92 px-3 py-1.5 text-xs shadow-sm backdrop-blur-md">
              <Move className="h-3.5 w-3.5 text-[#662E57]" />
              <span className="font-semibold text-[#2B1B26]">
                {selectedItem
                  ? DESSERT_MAP[selectedItem.dessertId].name[lang]
                  : t.autoNextSlot}
              </span>

              {selectedItem && (
                <>
                  <div className="mx-0.5 h-3.5 w-px bg-[#E2D3DE]" />
                  <button
                    type="button"
                    onClick={handleRotateSelected}
                    title="Rotate 45°"
                    className="flex items-center gap-1 rounded-full bg-[#F5ECF2] px-2 py-0.5 text-[11px] font-medium text-[#662E57] transition hover:bg-[#E9D7E4]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>{lang === 'en' ? 'Rotate' : 'បង្វិល'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDuplicateSelected}
                    title="Duplicate"
                    className="flex items-center gap-1 rounded-full bg-[#EDF7EC] px-2 py-0.5 text-[11px] font-medium text-[#2F8226] transition hover:bg-[#DCF0DA]"
                  >
                    <CopyPlus className="h-3 w-3" />
                    <span>{lang === 'en' ? 'Copy' : 'ថតចម្លង'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveSelected}
                    className="flex items-center gap-1 rounded-full bg-[#FCECE9] px-2 py-0.5 text-[11px] font-semibold text-[#A4382A] transition hover:bg-[#F7D7D2]"
                  >
                    <X className="h-3 w-3" />
                    <span>{t.removeSlot}</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Floating Top-Right: Snapshot, Full-Screen, Language & Right Panel Toggle */}
          <div className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5">
            <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#DECBD8] bg-white/92 p-1 shadow-md backdrop-blur-md">
              <button
                type="button"
                onClick={handleSaveSnapshot}
                className="flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[#662E57] transition active:scale-95 hover:bg-[#F5ECF2]"
              >
                <Camera className="h-3.5 w-3.5 text-[#3FA334]" />
                <span className="hidden sm:inline">
                  {snapshotToast ? t.snapshotSaved : t.snapshotBtn}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleClientShowcase}
                title={lang === 'en' ? 'Full-Screen Client View' : 'មើលពេញអេក្រង់'}
                className="hidden h-9 w-9 items-center justify-center rounded-full text-[#662E57] transition active:scale-95 hover:bg-[#F5ECF2] lg:flex"
              >
                <Maximize2 className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setLang((l) => (l === 'en' ? 'km' : 'en'))}
                className="flex h-9 items-center gap-1 rounded-full bg-[#F5ECF2] px-3 text-xs font-semibold text-[#662E57] transition active:scale-95 hover:bg-[#EAD8E4]"
              >
                <Languages className="h-3.5 w-3.5 text-[#3FA334]" />
                <span>{lang === 'en' ? 'ខ្មែរ' : 'EN'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    setMobileDrawer((d) => (d === 'right' ? 'none' : 'right'));
                  } else {
                    setShowRightPanel((v) => !v);
                  }
                }}
                aria-label="Toggle order summary"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#662E57] text-white transition active:scale-95 hover:bg-[#4E2142]"
              >
                <PanelRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Bottom floating Arrange & Space Popover + 3D controls bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center gap-2 px-4">
            {showArrangePanel && (
              <div className="pointer-events-auto w-full max-w-[440px] rounded-2xl border border-[#DECBD8] bg-white/95 p-3.5 shadow-xl backdrop-blur-md">
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#662E57]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#3FA334]" />
                    <span>
                      {lang === 'en'
                        ? 'Arrange & Space Controls'
                        : 'ការតម្រៀប និងកែគម្លាតនំ'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowArrangePanel(false)}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5ECF2] text-[#662E57] hover:bg-[#EAD8E4]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* 5 Layout Pattern Buttons */}
                <div className="mb-3 grid grid-cols-5 gap-1.5">
                  {(
                    [
                      ['ring', lang === 'en' ? '1 Ring' : '១ វង់'],
                      ['double-ring', lang === 'en' ? '2 Rings' : '២ វង់'],
                      ['spiral', lang === 'en' ? 'Spiral' : 'រង្វង់គួច'],
                      ['grid', lang === 'en' ? 'Grid' : 'តារាង'],
                      ['split', lang === 'en' ? 'Split' : 'បែងចែក'],
                    ] as [ArrangeMode, string][]
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => applyArrangement(mode, spacingSpread, true)}
                      className={`rounded-xl border px-2 py-1.5 text-[11px] font-semibold transition active:scale-95 ${
                        arrangeMode === mode
                          ? 'border-[#662E57] bg-[#662E57] text-white'
                          : 'border-[#E6DAE2] bg-[#FAF6F9] text-[#4A3343] hover:border-[#662E57]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {/* Live Spacing & Dessert Size Sliders */}
                <div className="space-y-2.5">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#5A4253]">
                        {lang === 'en' ? 'Spacing / Spread' : 'គម្លាតនំ'}
                      </span>
                      <span className="font-semibold text-[#662E57]">
                        {Math.round(spacingSpread * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.65}
                      max={1.06}
                      step={0.02}
                      value={spacingSpread}
                      onChange={(e) =>
                        applyArrangement(
                          arrangeMode,
                          parseFloat(e.target.value),
                          false
                        )
                      }
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E8DCE4] accent-[#662E57]"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="font-medium text-[#5A4253]">
                        {lang === 'en' ? 'Dessert Size' : 'ទំហំនំ'}
                      </span>
                      <span className="font-semibold text-[#2F8226]">
                        {Math.round(itemScale * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.72}
                      max={1.22}
                      step={0.02}
                      value={itemScale}
                      onChange={(e) => setItemScale(parseFloat(e.target.value))}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#E8DCE4] accent-[#3FA334]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#E2D3DE] bg-white/92 p-1.5 shadow-md backdrop-blur-md">
              {(
                [
                  ['isometric', t.viewIso],
                  ['top', t.viewTop],
                  ['front', t.viewFront],
                ] as [CameraPreset, string][]
              ).map(([preset, label]) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleCameraPreset(preset)}
                  className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
                    cameraPreset === preset
                      ? 'bg-[#662E57] text-white'
                      : 'text-[#4A3343] hover:bg-[#F5ECF2]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              ))}

              <div className="mx-0.5 h-5 w-px bg-[#E5D8E1]" />

              <button
                type="button"
                onClick={handleNeatArrange}
                className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                  showArrangePanel
                    ? 'bg-[#662E57] text-white'
                    : 'bg-[#F5ECF2] text-[#662E57] hover:bg-[#EAD8E4]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Arrange & Space' : 'តម្រៀប & គម្លាត'}</span>
              </button>

              <button
                type="button"
                disabled={history.length === 0}
                onClick={handleUndo}
                title={lang === 'en' ? 'Undo' : 'ត្រឡប់ក្រោយ'}
                className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-xs font-medium transition ${
                  history.length === 0
                    ? 'cursor-not-allowed text-[#C4B4BF]'
                    : 'text-[#4A3343] hover:bg-[#F5ECF2]'
                }`}
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
                  autoRotate
                    ? 'bg-[#EDF7EC] text-[#2F8226]'
                    : 'text-[#4A3343] hover:bg-[#F5ECF2]'
                }`}
              >
                <RotateCw className="h-3.5 w-3.5" />
                <span>{t.autoRotate}</span>
              </button>

              <button
                type="button"
                onClick={handleChefMix}
                className="flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#2F8226] transition hover:bg-[#EDF7EC]"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>{t.fillRandom}</span>
              </button>

              <button
                type="button"
                onClick={handleClearAll}
                className="flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-[#9B3B2E] transition hover:bg-[#FCECE9]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.clearAll}</span>
              </button>
            </div>

            <p className="rounded-full bg-[#FAF6F9]/88 px-3 py-0.5 text-[11px] text-[#6E5667] backdrop-blur-xs">
              {t.slotHint}
            </p>
          </div>
        </main>

        {/* Right: Live Price & Order Summary */}
        {showRightPanel && (
          <div className="hidden min-h-0 lg:block">
            <OrderSummaryPanel
              lang={lang}
              containerId={containerId}
              sizeId={sizeId}
              centerpieceId={centerpieceId}
              greetingText={greetingText}
              items={items}
              onAddDessert={handleAddDessert}
              onRemoveOneDessert={handleRemoveOneDessert}
            />
          </div>
        )}

        {/* iPad Portrait / Tablet Slide-Over Glass Drawers */}
        {mobileDrawer !== 'none' && (
          <div
            className="absolute inset-0 z-30 bg-[#2B1B26]/30 backdrop-blur-[2px] lg:hidden"
            onClick={() => setMobileDrawer('none')}
          >
            <div
              className={`absolute inset-y-0 flex w-[86vw] max-w-[360px] flex-col bg-[#FDFBFC] shadow-2xl ${
                mobileDrawer === 'left' ? 'left-0' : 'right-0'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E5D8E1] px-4 py-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#662E57]">
                  {mobileDrawer === 'left' ? t.stepDesserts : t.receiptTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileDrawer('none')}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5ECF2] text-[#662E57]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                {mobileDrawer === 'left' ? (
                  <BuilderSidebar
                    lang={lang}
                    containerId={containerId}
                    sizeId={sizeId}
                    centerpieceId={centerpieceId}
                    greetingText={greetingText}
                    onSelectContainer={handleSelectContainer}
                    onSelectSize={handleSelectSize}
                    onSelectCenterpiece={setCenterpieceId}
                    onChangeGreeting={setGreetingText}
                    onAddDessert={handleAddDessert}
                    onApplyPreset={handleApplyPreset}
                    itemCounts={itemCounts}
                  />
                ) : (
                  <OrderSummaryPanel
                    lang={lang}
                    containerId={containerId}
                    sizeId={sizeId}
                    centerpieceId={centerpieceId}
                    greetingText={greetingText}
                    items={items}
                    onAddDessert={handleAddDessert}
                    onRemoveOneDessert={handleRemoveOneDessert}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
