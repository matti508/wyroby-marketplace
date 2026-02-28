"use client";

import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useWishlistStore, type WishlistItem } from "../../lib/wishlist-store";

interface WishlistButtonProps {
  product: WishlistItem;
  size?: "sm" | "md";
  variant?: "icon" | "outline";
  className?: string;
}

export function WishlistButton({ product, size = "md", variant = "icon", className = "" }: WishlistButtonProps) {
  const toggleItem = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));

  function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    if (isInWishlist) {
      toast("Usunięto z ulubionych", { description: product.name });
    } else {
      toast.success("Dodano do ulubionych", { description: product.name });
    }
  }

  const sizeClasses = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  if (variant === "outline") {
    return (
      <button
        onClick={handleToggle}
        className={`px-4 py-4 border transition-colors cursor-pointer ${
          isInWishlist
            ? "border-[#B8963E] text-[#B8963E]"
            : "border-[#D4C5B0]/20 text-[#D4C5B0]/50 hover:text-[#B8963E] hover:border-[#B8963E]/40"
        } ${className}`}
        aria-label={isInWishlist ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      >
        <Heart
          className={sizeClasses}
          strokeWidth={1.5}
          fill={isInWishlist ? "currentColor" : "none"}
        />
      </button>
    );
  }

  // Icon variant (for cards overlay)
  return (
    <button
      onClick={handleToggle}
      className={`p-2 transition-colors cursor-pointer ${
        isInWishlist
          ? "text-[#B8963E]"
          : "text-[#D4C5B0]/50 hover:text-[#B8963E]"
      } ${className}`}
      aria-label={isInWishlist ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
    >
      <Heart
        className={sizeClasses}
        strokeWidth={1.5}
        fill={isInWishlist ? "currentColor" : "none"}
      />
    </button>
  );
}
