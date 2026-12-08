import React, { useMemo, useState } from 'react';
import { Check, Copy, Minus, Plus, Send, ShoppingBag } from 'lucide-react';
import {
  CENTERPIECE_OPTIONS,
  CONTAINER_OPTIONS,
  DESSERT_MAP,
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
  PlacedItem,
} from '../types';

interface OrderSummaryPanelProps {
  lang: Language;
  containerId: ContainerTypeId;
  sizeId: ContainerSizeId;
  centerpieceId: CenterpieceId;
  greetingText: string;
  items: PlacedItem[];
  onAddDessert: (id: DessertId) => void;
  onRemoveOneDessert: (id: DessertId) => void;
}

export const OrderSummaryPanel: React.FC<OrderSummaryPanelProps> = ({
  lang,
  containerId,
  sizeId,
  centerpieceId,
  greetingText,
  items,
  onAddDessert,
  onRemoveOneDessert,
}) => {
  const [copied, setCopied] = useState(false);
  const t = UI_TEXT[lang];

  const container = CONTAINER_OPTIONS.find((c) => c.id === containerId)!;
  const size = SIZE_OPTIONS.find((s) => s.id === sizeId)!;
  const activeCenterpiece =
    containerId === 'luxury-box'
      ? CENTERPIECE_OPTIONS.find((c) => c.id === 'none')!
      : CENTERPIECE_OPTIONS.find((c) => c.id === centerpieceId)!;

  const groupedItems = useMemo(() => {
    const counts = new Map<DessertId, number>();
    for (const placed of items) {
      counts.set(placed.dessertId, (counts.get(placed.dessertId) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, qty]) => {
      const item = DESSERT_MAP[id];
      return {
        item,
        qty,
        lineTotal: item.priceUsd * qty,
      };
    });
  }, [items]);

  const itemsSubtotal = useMemo(
    () => groupedItems.reduce((sum, g) => sum + g.lineTotal, 0),
    [groupedItems]
  );

  const totalUsd =
    container.basePriceUsd +
    size.surchargeUsd +
    activeCenterpiece.priceUsd +
    itemsSubtotal;

  const filledCount = items.length;

  const buildOrderMessage = () => {
    const lines = [
      t.orderHeader,
      '--------------------------------',
      `${t.orderContainer}: ${container.name[lang]} — ${size.name[lang]} (${formatUsd(container.basePriceUsd + size.surchargeUsd)})`,
    ];

    if (activeCenterpiece.id !== 'none') {
      const msgPart =
        activeCenterpiece.id === 'greeting-plaque' && greetingText.trim()
          ? ` ["${greetingText.trim()}"]`
          : '';
      lines.push(
        `${t.orderCenterpiece}: ${activeCenterpiece.name[lang]}${msgPart} (${formatUsd(activeCenterpiece.priceUsd)})`
      );
    }

    lines.push('', `${t.orderItems} (${filledCount}):`);

    if (groupedItems.length === 0) {
      lines.push('- (None selected yet)');
    } else {
      groupedItems.forEach(({ item, qty, lineTotal }) => {
        lines.push(
          `• ${qty}× ${item.name[lang]} — ${formatUsd(lineTotal)} (${formatKhr(lineTotal)})`
        );
      });
    }

    lines.push('--------------------------------');
    lines.push(
      `${t.orderTotal}: ${formatUsd(totalUsd)} / ${formatKhr(totalUsd)}`
    );
    return lines.join('\n');
  };

  const handleCopyOrder = async () => {
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Copy your order summary:', msg);
    }
  };

  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    window.location.href
  )}&text=${encodeURIComponent(buildOrderMessage())}`;

  return (
    <aside className="flex h-full flex-col overflow-hidden border-l border-[#E5D8E1] bg-[#FDFBFC]">
      <div className="flex items-center justify-between border-b border-[#EADEE6] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-[#662E57]" />
          <h2 className="text-sm font-semibold text-[#2B1B26]">
            {t.receiptTitle}
          </h2>
        </div>
        <span className="rounded-full bg-[#EDF7EC] px-2.5 py-0.5 text-xs font-semibold text-[#2F8226]">
          {filledCount} pcs
        </span>
      </div>

      {/* Itemized breakdown */}
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        <div className="space-y-1.5 rounded-xl border border-[#EADEE6] bg-white p-3 text-xs">
          <div className="flex items-center justify-between text-[#3E2A38]">
            <span>
              {t.containerLine}:{' '}
              <strong className="font-semibold">{container.name[lang]}</strong>
            </span>
            <span className="font-semibold text-[#2B1B26]">
              {formatUsd(container.basePriceUsd)}
            </span>
          </div>

          {size.surchargeUsd > 0 && (
            <div className="flex items-center justify-between text-[#6E5667]">
              <span>
                {t.sizeSurchargeLine} ({size.name[lang]})
              </span>
              <span className="font-medium text-[#2B1B26]">
                +{formatUsd(size.surchargeUsd)}
              </span>
            </div>
          )}

          {activeCenterpiece.id !== 'none' && (
            <div className="flex items-center justify-between text-[#6E5667]">
              <span className="truncate pr-2">
                {t.centerpieceLine}: {activeCenterpiece.name[lang]}
              </span>
              <span className="shrink-0 font-medium text-[#2B1B26]">
                +{formatUsd(activeCenterpiece.priceUsd)}
              </span>
            </div>
          )}
        </div>

        {groupedItems.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#DECBD8] bg-[#FAF4F8] px-4 py-8 text-center text-xs leading-relaxed text-[#7A6473]">
            {t.emptyPlatterNote}
          </div>
        ) : (
          <div className="space-y-2">
            {groupedItems.map(({ item, qty, lineTotal }) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#EADEE6] bg-white p-2.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[#2B1B26]">
                    {item.name[lang]}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#7A6473]">
                    {formatUsd(item.priceUsd)} × {qty} ={' '}
                    <span className="font-semibold text-[#2F8226]">
                      {formatUsd(lineTotal)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onRemoveOneDessert(item.id)}
                    aria-label="Decrease quantity"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-[#E2D3DE] bg-[#FAF5F8] text-[#662E57] transition hover:border-[#662E57]"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-xs font-semibold text-[#2B1B26]">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddDessert(item.id)}
                    aria-label="Increase quantity"
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-[#E2D3DE] bg-[#FAF5F8] text-[#2F8226] transition hover:border-[#3FA334] hover:bg-[#3FA334] hover:text-white"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Total Price & Chat Share Actions */}
      <div className="border-t border-[#E5D8E1] bg-white px-4 py-4">
        <div className="mb-1 flex items-center justify-between text-xs text-[#756170]">
          <span>{t.totalLabel}</span>
          <span>{t.exchangeRateNote}</span>
        </div>

        <div className="mb-4 flex items-baseline justify-between">
          <span className="font-display text-3xl font-bold tracking-tight text-[#662E57]">
            {formatUsd(totalUsd)}
          </span>
          <span className="text-base font-semibold text-[#2F8226]">
            {formatKhr(totalUsd)}
          </span>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={handleCopyOrder}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#662E57] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4E2142]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#A6E89E]" />
                <span>{t.copiedOrderBtn}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>{t.copyOrderBtn}</span>
              </>
            )}
          </button>

          <a
            href={telegramShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#3FA334]/40 bg-[#EDF7EC] px-4 py-2 text-xs font-semibold text-[#2F8226] transition hover:border-[#3FA334] hover:bg-[#DFF1DD]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{t.shareTelegramBtn}</span>
          </a>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-[#8E7A88]">
          <img
            src="/logo.jpg"
            alt="the taste kd"
            className="h-4 w-4 rounded-full object-cover"
          />
          <span>the taste kd • {t.glbReadyNote}</span>
        </div>
      </div>
    </aside>
  );
};
