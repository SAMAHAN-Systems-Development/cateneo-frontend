"use client";

import { useEffect, type ReactNode } from "react";

import { RoundedButton } from "@/components/ui/rounded-button";
import { COLOR_MAP } from "@/lib/kittenean-card-config";
import { formatEnumLabel } from "@/lib/format-label";
import { getVitaminInfo, toVitaminList } from "@/lib/vitamin-info";

type CardColor = keyof typeof COLOR_MAP;

export type CatDetails = {
  name: string;
  imageUrl: string;
  sex: "male" | "female";
  location: string;
  colors: CardColor[];
  healthStatus: string;
  vitamins: string[] | string | null;
  personality: string;
  /** Kittenean / cherished-feline extras, shown only when present. */
  parents?: string;
  dateOfBirth?: string;
  status?: string;
};

type CatDetailsModalProps = {
  cat: CatDetails;
  onClose: () => void;
};

const labelClass =
  "text-sm uppercase tracking-[0.2em] text-cateneo-darkbrown/70";
const detailItemClass =
  "rounded-2xl border border-cateneo-darkbrown/15 bg-cateneo-white px-4 py-3 text-left shadow-sm";

function DetailItem({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={detailItemClass}>
      <p className={labelClass}>{label}</p>
      <div className="mt-1 break-words text-xl text-cateneo-darkbrown">
        {children}
      </div>
    </div>
  );
}

export function CatDetailsModal({ cat, onClose }: CatDetailsModalProps) {
  const vitamins = toVitaminList(cat.vitamins);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${cat.name}`}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2.5rem] border-2 border-cateneo-darkbrown bg-cateneo-white px-6 py-8 font-gaegu text-cateneo-black shadow-2xl sm:px-10 sm:py-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cat.imageUrl}
            alt={`Photo of ${cat.name}`}
            className="h-32 w-32 shrink-0 rounded-full border-4 object-cover"
            style={{ borderColor: COLOR_MAP[cat.colors[0] ?? "orange"] }}
          />
          <div className="text-center sm:text-left">
            <p className="font-playpen text-4xl font-bold leading-tight text-cateneo-darkbrown">
              {cat.name}
            </p>
            <p className="mt-1 text-xl text-cateneo-lightbrown">
              {cat.sex === "female" ? "Female" : "Male"}
              {cat.status ? ` · ${formatEnumLabel(cat.status)}` : ""}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <DetailItem label="Location">{formatEnumLabel(cat.location)}</DetailItem>
          <DetailItem label="Health Status">
            {formatEnumLabel(cat.healthStatus)}
          </DetailItem>
          {cat.dateOfBirth ? (
            <DetailItem label="Date of Birth">{cat.dateOfBirth}</DetailItem>
          ) : null}
          {cat.parents ? (
            <DetailItem label="Parents">{cat.parents}</DetailItem>
          ) : null}
          <DetailItem label="Color">
            <div className="flex flex-wrap items-center gap-2">
              {cat.colors.map((color) => (
                <span
                  key={color}
                  className="inline-flex items-center gap-1.5 text-lg"
                >
                  <span
                    className="h-4 w-4 rounded-full border border-cateneo-darkbrown"
                    style={{ backgroundColor: COLOR_MAP[color] }}
                  />
                  {formatEnumLabel(color.replace("brown", "_brown"))}
                </span>
              ))}
            </div>
          </DetailItem>
        </div>

        <div className={`${detailItemClass} mt-3`}>
          <p className={labelClass}>Vitamins &amp; Medicines</p>
          {vitamins.length === 0 ? (
            <p className="mt-1 text-xl text-cateneo-darkbrown">None</p>
          ) : (
            <ul className="mt-2 space-y-2">
              {vitamins.map((vitamin) => {
                const info = getVitaminInfo(vitamin);
                return (
                  <li
                    key={vitamin}
                    className="rounded-xl bg-cateneo-lightbrown/15 px-3 py-2"
                  >
                    <p className="text-xl font-bold text-cateneo-darkbrown">
                      {info.label}
                    </p>
                    <p className="text-lg leading-snug text-cateneo-darkbrown/90">
                      {info.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={`${detailItemClass} mt-3`}>
          <p className={labelClass}>Personality</p>
          <p className="mt-1 text-xl leading-snug text-cateneo-darkbrown">
            {cat.personality}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center">
          <RoundedButton
            type="button"
            onClick={onClose}
            variant="default"
            className="bg-cateneo-darkbrown text-cateneo-white hover:bg-cateneo-darkbrown/90 focus-visible:ring-cateneo-darkbrown"
          >
            Close
          </RoundedButton>
        </div>
      </div>
    </div>
  );
}
