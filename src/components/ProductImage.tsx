"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  label?: string;
}

export function ProductImage({ src, alt, className = "", label }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-fixed/40 via-surface-container-low to-secondary-container/40 text-primary p-4 text-center ${className}`}
      >
        <ShoppingBag className="w-10 h-10 mb-2 opacity-75" />
        <span className="text-xs font-bold text-on-surface line-clamp-2">{label || alt}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      sizes="(max-width: 768px) 100vw, 33vw"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
