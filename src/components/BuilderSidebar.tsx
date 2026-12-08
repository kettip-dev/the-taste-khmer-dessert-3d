import React from 'react';
import { GripVertical, Plus, Sparkles } from 'lucide-react';
import {
  CENTERPIECE_OPTIONS,
  CONTAINER_OPTIONS,
  DESSERT_CATALOG,
  PLATTER_PRESETS,
  SIZE_OPTIONS,
  formatKhr,
  formatUsd,
} from '../data/catalog';
import { UI_TEXT } from '../data/i18n';
import {
  CenterpieceId,
  ContainerSizeId,
  ContainerTypeId,
  DessertId,
  Language,
  PlatterPreset,
} from '../types';
import { DessertThumbnail } from './DessertThumbnail';

interface BuilderSidebarProps {
  lang: Language;
  containerId: ContainerTypeId;
  sizeId: ContainerSizeId;
  centerpieceId: CenterpieceId;
  greetingText: string;
  onSelectContainer: (id: ContainerTypeId) => void;
  onSelectSize: (id: ContainerSizeId) => void;
  onSelectCenterpiece: (id: CenterpieceId) => void;
  onChangeGreeting: (text: string) => void;
  onAddDessert: (id: DessertId) => void;
  onApplyPreset: (preset: PlatterPreset) => void;
  itemCounts: Partial<Record<DessertId, number>>;
}

export const BuilderSidebar: React.FC<BuilderSidebarProps> = ({
  lang,
  containerId,
  sizeId,
  centerpieceId,
  greetingText,
  onSelectContainer,
  onSelectSize,
  onSelectCenterpiece,
  onChangeGreeting,
  onAddDessert,
  onApplyPreset,
  itemCounts,
}) => {
  const t = UI_TEXT[lang];

  return (
    <aside className="flex h-full flex-col overflow-hidden border-r border-[#E5D8E1] bg-[#FDFBFC]">
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
        {/* Sample Platter Presets */}
        <section>
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#662E57]">
            <Sparkles className="h-3.5 w-3.5 text-[#3FA334]" />
            <span>{t.presetsLabel}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PLATTER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className="rounded-full border border-[#DECBD8] bg-white px-3 py-1.5 text-xs font-medium text-[#662E57] shadow-xs transition hover:border-[#662E57] hover:bg-[#F5ECF2]"
              >
                {preset.name[lang]}
              </button>
            ))}
          </div>
        </section>

        {/* Step 1: Platter Shape */}
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6D5566]">
            {t.stepContainer}
          </h2>
          <div className="space-y-1.5">
            {CONTAINER_OPTIONS.map((opt) => {
              const active = opt.id === containerId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectContainer(opt.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                    active
                      ? 'border-[#662E57] bg-[#F5ECF2] shadow-xs'
                      : 'border-[#E8DCE4] bg-white hover:border-[#3FA334]'
                  }`}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 shadow-inner"
                    style={{
                      backgroundColor: opt.swatchColor,
                      borderColor: opt.trimColor,
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-[#2B1B26]">
                        {opt.name[lang]}
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-[#3FA334]">
                        {formatUsd(opt.basePriceUsd)}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[#756170]">
                      {opt.description[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Size */}
        <section>
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6D5566]">
            {t.stepSize}
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {SIZE_OPTIONS.map((sz) => {
              const active = sz.id === sizeId;
              return (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => onSelectSize(sz.id)}
                  className={`rounded-xl border px-2 py-2 text-center transition ${
                    active
                      ? 'border-[#662E57] bg-[#662E57] text-white shadow-xs'
                      : 'border-[#E8DCE4] bg-white text-[#2B1B26] hover:border-[#662E57]'
                  }`}
                >
                  <div className="text-xs font-semibold leading-tight">
                    {sz.name[lang]}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] ${
                      active ? 'text-[#A6E89E]' : 'text-[#3FA334]'
                    }`}
                  >
                    {sz.surchargeUsd > 0 ? `+${formatUsd(sz.surchargeUsd)}` : 'Base'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Centerpiece & Custom Greeting */}
        {containerId !== 'luxury-box' && (
          <section>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6D5566]">
              {t.stepCenterpiece}
            </h2>
            <div className="grid grid-cols-3 gap-1.5">
              {CENTERPIECE_OPTIONS.map((cp) => {
                const active = cp.id === centerpieceId;
                return (
                  <button
                    key={cp.id}
                    type="button"
                    onClick={() => onSelectCenterpiece(cp.id)}
                    className={`rounded-xl border px-2 py-2 text-center transition ${
                      active
                        ? 'border-[#662E57] bg-[#F5ECF2] text-[#662E57]'
                        : 'border-[#E8DCE4] bg-white text-[#4A3343] hover:border-[#662E57]'
                    }`}
                  >
                    <div className="line-clamp-2 text-[11px] font-semibold leading-tight">
                      {cp.name[lang]}
                    </div>
                    <div className="mt-0.5 text-[10px] font-medium text-[#3FA334]">
                      {cp.priceUsd > 0 ? `+${formatUsd(cp.priceUsd)}` : 'Free'}
                    </div>
                  </button>
                );
              })}
            </div>

            {centerpieceId === 'greeting-plaque' && (
              <div className="mt-2.5">
                <label className="mb-1 block text-[11px] font-medium text-[#6D5566]">
                  {t.greetingLabel}
                </label>
                <input
                  type="text"
                  maxLength={48}
                  value={greetingText}
                  onChange={(e) => onChangeGreeting(e.target.value)}
                  placeholder={t.greetingPlaceholder}
                  className="w-full rounded-xl border border-[#DECBD8] bg-white px-3 py-2 text-xs text-[#2B1B26] placeholder:text-[#A894A2] focus:border-[#662E57] focus:outline-none"
                />
              </div>
            )}
          </section>
        )}

        {/* Step 4: Draggable Khmer Desserts */}
        <section>
          <h2 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-[#6D5566]">
            {t.stepDesserts}
          </h2>
          <p className="mb-2.5 text-[11px] text-[#756170]">{t.clickToAddHint}</p>
          <div className="space-y-2">
            {DESSERT_CATALOG.map((item) => {
              const count = itemCounts[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/dessert-id', item.id);
                    e.dataTransfer.effectAllowed = 'copy';
                  }}
                  onClick={() => onAddDessert(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onAddDessert(item.id);
                    }
                  }}
                  className={`group flex w-full cursor-grab items-center gap-2.5 rounded-2xl border p-2 text-left transition active:scale-[0.99] active:cursor-grabbing ${
                    count > 0
                      ? 'border-[#662E57]/35 bg-[#FDF9FC] shadow-xs hover:border-[#662E57]'
                      : 'border-[#E8DCE4] bg-white hover:border-[#662E57] hover:bg-[#FDF8FB] hover:shadow-xs'
                  }`}
                >
                  <GripVertical className="h-4 w-4 shrink-0 text-[#C9B6C3] group-hover:text-[#662E57]" />

                  <div className="relative">
                    <DessertThumbnail id={item.id} className="h-12 w-12" />
                    {count > 0 && (
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#3FA334] px-1 text-[10px] font-bold text-white shadow-xs ring-2 ring-white">
                        {count}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-semibold text-[#2B1B26]">
                        {item.name[lang]}
                      </span>
                      <span className="shrink-0 rounded-full bg-[#F5ECF2] px-1.5 py-0.5 text-[10px] font-medium text-[#662E57]">
                        {item.tag[lang]}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[#756170]">
                      {item.description[lang]}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2 text-xs">
                      <span className="font-semibold text-[#2F8226]">
                        {formatUsd(item.priceUsd)}
                      </span>
                      <span className="text-[11px] text-[#8A7483]">
                        {formatKhr(item.priceUsd)}
                      </span>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8C5D2] bg-[#FAF4F8] text-[#662E57] transition group-hover:border-[#3FA334] group-hover:bg-[#3FA334] group-hover:text-white">
                    <Plus className="h-4 w-4" />
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </aside>
  );
};
