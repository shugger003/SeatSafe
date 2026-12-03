"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { ProductMedia } from "@/components/product-media";
import { QuantityStepper } from "@/components/quantity-stepper";
import { StockBadge, stockLabel } from "@/components/stock-badge";
import { Price } from "@/components/ui";
import { track } from "@/components/analytics";
import { cn } from "@/lib/cn";
import { BULK_MIN_BOTTLES, BULK_UNIT_MINOR, MAX_LINE_QUANTITY, PACK_BOTTLES } from "@/lib/commerce";
type Option = {
  id: string;
  name: string;
  priceMinor: number | null;
  compareAtPriceMinor: number | null;
  stockQuantity: number;
  available: boolean;
};

export function ProductPurchase({
  productId,
  name,
  currency,
  options,
  basePrice,
  baseCompare,
  baseStock,
  blocked,
  stickyBar = true,
  links = [],
  singleHero,
  packHero,
  festive = false,
}: {
  productId: string;
  name: string;
  currency: string;
  options: Option[];
  basePrice: number | null;
  baseCompare: number | null;
  baseStock: number;
  blocked: string | null;
  stickyBar?: boolean;
  links?: Array<{ href: string; label: string }>;
  singleHero?: string;
  packHero?: string;
  festive?: boolean;
}) {
  const { add } = useCart();
  useEffect(() => {
    track("view_item", { item_id: productId, currency });
  }, [currency, productId]);
  const [variantId, setVariantId] = useState(options[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const [packs, setPacks] = useState(1);
  const selected = options.find((option) => option.id === variantId) ?? null;
  const shelf = selected ? selected.priceMinor : basePrice;
  const price = shelf != null && quantity >= BULK_MIN_BOTTLES && shelf > BULK_UNIT_MINOR ? BULK_UNIT_MINOR : shelf;
  const compare = selected ? selected.compareAtPriceMinor : baseCompare;
  const stock = selected ? (selected.available ? selected.stockQuantity : 0) : baseStock;
  const reason = useMemo(() => {
    if (blocked && blocked !== "Payment setup is still pending.") return blocked;
    if (options.length > 0 && !selected) return "Choose an option.";
    if (price == null || price <= 0) return "Price coming soon.";
    if (stock <= 0) return "Out of stock.";
    return null;
  }, [blocked, options.length, selected, price, stock]);
  const quantityCap = stock > 0 ? Math.min(stock, MAX_LINE_QUANTITY) : 1;

  const packCap = stock >= PACK_BOTTLES ? Math.min(Math.floor(stock / PACK_BOTTLES), Math.floor(MAX_LINE_QUANTITY / PACK_BOTTLES)) : 1;
  const packCount = Math.min(packCap, Math.max(1, packs));
  const packBottles = packCount * PACK_BOTTLES;
  const packUnit = shelf != null && packBottles >= BULK_MIN_BOTTLES && shelf > BULK_UNIT_MINOR ? BULK_UNIT_MINOR : shelf;
  const packTotal = packUnit != null ? packUnit * packBottles : null;
  const packReason = reason ? reason : stock < PACK_BOTTLES ? `A pack needs ${PACK_BOTTLES} bottles.` : null;
  const packLabel = "Add a pack";

  function addToCart(nextQuantity = quantity) {
    if (reason) return;
    if (nextQuantity > quantityCap) return;
    add({ productId, variantId: selected?.id ?? null, quantity: nextQuantity }, selected ? `${name}, ${selected.name}` : name);
    track("add_to_cart", { item_id: productId, quantity: nextQuantity, currency });
  }

  const heroes = singleHero && packHero ? (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid content-start gap-4">
        <ProductMedia src={singleHero} alt={`${name}, one bottle`} priority tone="square" fit="contain" />
        <div className={cn("grid gap-4 rounded-2xl border border-line bg-surface p-5 text-left", festive && "festive-card border-gold/50 shadow-soft transition duration-200 ease-out hover:-translate-y-1 hover:border-gold")}>
          <p className="font-medium">One bottle</p>
          <div className="flex items-center justify-between gap-3">
            <Price minor={price} currency={currency} compare={compare} className="font-display text-3xl tracking-[-0.03em]" />
            <StockBadge inStock={stock > 0} label={stockLabel(stock)} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium">Quantity</span>
            <QuantityStepper value={quantity} max={quantityCap} disabled={Boolean(reason)} onChange={setQuantity} />
          </div>
          <button type="button" onClick={() => addToCart()} disabled={Boolean(reason)} className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-pine px-5 font-medium text-paper transition-colors duration-200 hover:bg-pine-dark disabled:opacity-50">
            {reason ? "Unavailable" : "Add to cart"}
          </button>
        </div>
      </div>
      <div className="grid content-start gap-4">
        <ProductMedia src={packHero} alt={`${name}, pack of ${PACK_BOTTLES} bottles`} priority tone="square" fit="contain" />
        <div className={cn("grid gap-4 rounded-2xl border border-line bg-surface p-5 text-left", festive && "festive-card border-gold/50 shadow-soft transition duration-200 ease-out hover:-translate-y-1 hover:border-gold")}>
          <p className="font-medium">Pack of {PACK_BOTTLES}</p>
          <Price minor={packTotal} currency={currency} className="font-display text-3xl tracking-[-0.03em]" />
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium">Quantity</span>
            <QuantityStepper value={packCount} max={packCap} disabled={Boolean(packReason)} onChange={setPacks} />
          </div>
          <button type="button" onClick={() => addToCart(packBottles)} disabled={Boolean(packReason)} className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-pine px-5 font-medium text-paper transition-colors duration-200 hover:bg-pine-dark disabled:opacity-50">
            {packReason && !reason ? packReason : packLabel}
          </button>
        </div>
      </div>
      {links.length > 0 ? (
        <div className="flex items-center justify-between gap-4 lg:col-span-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-ink underline-offset-4 hover:text-pine hover:underline">
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  ) : null;

  const control = (
    <div className="grid gap-5 rounded-2xl border border-line bg-surface p-5 text-left">
      {options.length > 0 ? (
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">Option</span>
          <select
            value={variantId}
            onChange={(event) => {
              setVariantId(event.target.value);
              setQuantity(1);
            }}
            className="field"
          >
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
                {option.available && option.stockQuantity > 0 ? "" : " (unavailable)"}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <div className="flex items-center justify-between gap-3">
        <Price minor={price} currency={currency} compare={compare} className="font-display text-3xl tracking-[-0.03em]" />
        <StockBadge inStock={stock > 0} label={stockLabel(stock)} />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium">Quantity</span>
        <QuantityStepper value={quantity} max={quantityCap} disabled={Boolean(reason)} onChange={setQuantity} />
      </div>
      <button
        type="button"
        onClick={() => addToCart()}
        disabled={Boolean(reason)}
        className={cn(
          "min-h-12 w-full items-center justify-center rounded-md bg-pine px-5 font-medium text-paper transition-colors hover:bg-pine-dark active:translate-y-px disabled:opacity-50",
          stickyBar ? "hidden lg:inline-flex" : "inline-flex",
        )}
      >
        {reason ? "Unavailable" : "Add to cart"}
      </button>
      <button
        type="button"
        onClick={() => addToCart(PACK_BOTTLES)}
        disabled={Boolean(packReason)}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-md border border-pine bg-paper px-5 font-medium text-pine transition-colors hover:bg-pine hover:text-paper active:translate-y-px disabled:opacity-50"
      >
        {packReason && !reason ? packReason : packLabel}
      </button>
      {reason ? <p className="text-sm text-muted">{reason}</p> : null}
      <p className="text-sm leading-6 text-muted">Pay with MTN, Telecel, or AirtelTigo mobile money.</p>
      {links.length > 0 ? (
        <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-ink underline-offset-4 hover:text-pine hover:underline">
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );

  const purchase = heroes ?? control;
  if (!stickyBar) return purchase;

  return (
    <>
      {purchase}
      <div className="buy-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <QuantityStepper value={quantity} max={quantityCap} onChange={setQuantity} />
          <Price minor={price} currency={currency} />
          <button type="button" onClick={() => addToCart()} disabled={Boolean(reason)} className="ml-auto inline-flex min-h-11 items-center justify-center rounded-md bg-pine px-4 text-sm font-medium text-paper disabled:opacity-50">
            {reason ? "Unavailable" : "Add to cart"}
          </button>
        </div>
        <button
          type="button"
          onClick={() => addToCart(packBottles)}
          disabled={Boolean(packReason)}
          className="mx-auto mt-2 flex min-h-11 w-full max-w-6xl items-center justify-center rounded-md border border-pine px-4 text-sm font-medium text-pine disabled:opacity-50"
        >
          {packReason && !reason ? packReason : packLabel}
        </button>
      </div>
    </>
  );
}
