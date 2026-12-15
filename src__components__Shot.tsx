import Image from "next/image";
import { shotSize, type Shot } from "@/data/projects";

/** A screenshot in a light device frame: a browser bar for desktop, a rounded body for tablet and phone. */
export function DeviceShot({ shot, sizes, priority = false, caption = false }: { shot: Shot; sizes: string; priority?: boolean; caption?: boolean }) {
  const { width, height } = shotSize[shot.device];
  const frame = (
    <div className={`device device-${shot.device}`}>
      {shot.device === "desktop" && <div className="device-bar" aria-hidden="true"><i /><i /><i /></div>}
      <Image src={shot.src} alt={shot.alt} width={width} height={height} sizes={sizes} priority={priority} className="device-img" />
    </div>
  );
  if (!caption) return frame;
  return (
    <figure className={`shot shot-${shot.device}`}>
      {frame}
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}
