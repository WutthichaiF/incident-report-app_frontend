"use client";

import React from "react";

export function ConfirmButton({
  children,
  confirmText = "Are you sure?",
  onConfirm,
  disabled,
  className,
}: {
  children: React.ReactNode;
  confirmText?: string;
  onConfirm: () => Promise<void> | void;
  disabled?: boolean;
  className?: string;
}) {
  const [loading, setLoading] = React.useState(false);

  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={className}
      onClick={async () => {
        if (disabled || loading) return;
        const ok = window.confirm(confirmText);
        if (!ok) return;
        try {
          setLoading(true);
          await onConfirm();
        } finally {
          setLoading(false);
        }
      }}
    >
      {loading ? "Deleting..." : children}
    </button>
  );
}
