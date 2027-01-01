interface OverlapImageItem {
  src: string;
  alt: string;
  label: string;
}

interface OverlapImagesProps {
  front: OverlapImageItem;
  back: OverlapImageItem;
  frontPosition?: string;
}

export default function OverlapImages({
  front,
  back,
  frontPosition = "object-center",
}: OverlapImagesProps) {
  return (
    <div className="relative w-full aspect-[6/5] min-h-[380px]">
      {/* Oak frame behind */}
      <div
        className="absolute top-[10%] left-[20%] w-[60%] h-[80%] rounded-xl border-[5px] border-oak/80"
        aria-hidden="true"
      />

      {/* Front top-left image */}
      <figure className="absolute top-0 left-0 w-[60%] h-[80%] rounded-xl overflow-hidden shadow-lg bg-stone-100">
        <img
          src={front.src}
          alt={front.alt}
          className={`w-full h-full object-cover ${frontPosition}`}
        />
        <figcaption className="bg-white/90 text-walnut text-xs font-medium rounded-md px-2.5 py-1 absolute left-3 bottom-3 shadow-xs">
          {front.label}
        </figcaption>
      </figure>

      {/* Back bottom-right overlapping image */}
      <figure className="absolute bottom-0 right-0 w-[60%] h-[80%] rounded-xl overflow-hidden shadow-xl ring-8 ring-white bg-stone-100">
        <img
          src={back.src}
          alt={back.alt}
          className="w-full h-full object-cover object-center"
        />
        <figcaption className="bg-white/90 text-walnut text-xs font-medium rounded-md px-2.5 py-1 absolute left-3 bottom-3 shadow-xs">
          {back.label}
        </figcaption>
      </figure>
    </div>
  );
}
