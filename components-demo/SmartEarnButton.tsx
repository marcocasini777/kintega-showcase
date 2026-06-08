"use client";

import { useState } from "react";

type SmartEarnButtonProps = {
  className?: string;
  children?: React.ReactNode;
};

export function SmartEarnButton({
  className,
  children = "Earn credits",
}: SmartEarnButtonProps) {
  const [loading, setLoading] = useState(false);

  function handleClick() {
    if (loading) return;

    setLoading(true);
    window.location.href = "/earn/cpalead";
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      aria-busy={loading}
      className={className}
    >
      {loading ? "Opening offers..." : children}
    </button>
  );
}
