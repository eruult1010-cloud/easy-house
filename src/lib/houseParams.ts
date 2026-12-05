import type { HouseParams } from "@/components/three/HouseModel";
import { nf, product } from "@/data/product";

export function buildParams(opts: { interiorFinish?: boolean; ghost?: boolean; showDims?: boolean } = {}): HouseParams {
  const d = product.dims;
  return {
    L: d.length, W: d.width, H: d.height,
    exterior: "#f4f5f7", interior: opts.interiorFinish ? "#ece9e2" : "#c8ccd1", floor: "#8f99a6",
    ghost: !!opts.ghost, showDims: !!opts.showDims,
    dimLabels: { L: `Урт ${nf(d.length)} м`, W: `Өргөн ${nf(d.width)} м`, H: `Өндөр ${nf(d.height)} м` },
  };
}
