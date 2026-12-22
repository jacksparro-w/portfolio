import React from "react";
import { generateMosaicAlphas } from "@/data/portfolio";

interface MosaicEdgeProps {
  id?: string;
  invert?: boolean;
  className?: string;
}

export function MosaicEdge({ id, invert = false, className = "" }: MosaicEdgeProps) {
  const alphas = generateMosaicAlphas(invert);

  return (
    <div id={id} className={`mosaic-edge ${className}`.trim()} aria-hidden="true">
      {alphas.map((alpha, idx) => (
        <div
          key={idx}
          className="mosaic-cell"
          style={{ background: `rgba(245,245,242,${alpha})` }}
        />
      ))}
    </div>
  );
}
