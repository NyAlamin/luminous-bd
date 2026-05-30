"use client";

import { useState } from "react";
import { ShoppingCart, Heart, Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function VehicleActions() {
  const [inCart, setInCart] = useState(false);
  const [wished, setWished] = useState(false);

  return (
    <div className="mt-6 space-y-3">
      <div className="flex flex-wrap gap-3">
        <Button size="lg">
          Buy Now
          <Zap className="h-5 w-5" />
        </Button>

        <Button variant="secondary" size="lg" onClick={() => setInCart((v) => !v)}>
          {inCart ? <Check className="h-5 w-5" /> : <ShoppingCart className="h-5 w-5" />}
          {inCart ? "Added to Cart" : "Add to Cart"}
        </Button>
      </div>

      <button
        onClick={() => setWished((v) => !v)}
        aria-label="Add to wishlist"
        className={cn(
          "inline-flex items-center gap-2 rounded-lg border px-5 py-3 text-sm font-medium transition-colors",
          wished
            ? "border-status-danger/50 bg-status-danger/10 text-status-danger"
            : "border-line bg-surface-2 text-text-secondary hover:border-brand hover:text-text-primary",
        )}
      >
        <Heart className={cn("h-5 w-5", wished && "fill-current")} />
        {wished ? "Wishlisted" : "Add to Wishlist"}
      </button>
    </div>
  );
}