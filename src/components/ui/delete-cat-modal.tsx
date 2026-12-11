"use client";

import React from "react";
import { ErrorMessage } from "@/components/ui/error-message";
import { RoundedButton } from "@/components/ui/rounded-button";
import { cn } from "@/lib/utils";

export type DeleteCatModalProps = {
  catName?: string;
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  className?: string;
};

export function DeleteCatModal({
  catName = "Miming",
  onConfirm = () => {},
  onCancel = () => {},
  className,
}: DeleteCatModalProps) {
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);

  const handleConfirm = async () => {
    if (isPending) return;

    setErrorMessage(null);
    setIsPending(true);

    try {
      await onConfirm();
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message.trim()
          ? error.message
          : "Failed to delete cat. Please try again.",
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4",
        className,
      )}
      role="dialog"
      aria-modal="true"
      aria-label={`Delete ${catName}`}
      aria-busy={isPending}
      onClick={() => {
        if (!isPending) onCancel();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !isPending) onCancel();
      }}
      tabIndex={-1}
    >
      <div
        className="w-full max-w-2xl rounded-[2.5rem] bg-cateneo-white px-8 py-10 shadow-2xl sm:px-12 sm:py-12 font-gaegu text-center text-cateneo-black"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-2xl sm:text-3xl md:text-4xl leading-tight">
          Are you sure you want to delete
        </p>

        <p className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          {catName}?
        </p>

        <ErrorMessage message={errorMessage} className="mt-4" />

        <div className="mt-5 flex items-center justify-center gap-6 sm:gap-10">
          <RoundedButton
            type="button"
            onClick={handleConfirm}
            disabled={isPending}
            variant="default"
            className="bg-success-five text-cateneo-white hover:bg-success-four focus-visible:ring-success-three"
          >
            {isPending ? "Deleting..." : "Confirm"}
          </RoundedButton>

          <RoundedButton
            type="button"
            onClick={onCancel}
            disabled={isPending}
            variant="default"
            className="bg-[#83271B] text-cateneo-white hover:bg-[#A33A2B] focus-visible:ring-cateneo-darkbrown"
          >
            Cancel
          </RoundedButton>
        </div>
      </div>
    </div>
  );
}

