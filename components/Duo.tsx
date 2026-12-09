/* eslint-disable @next/next/no-img-element */

export function DuotoneFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <filter id="duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.04 0.17 0.88 1" />
          <feFuncG type="table" tableValues="0.06 0.23 0.11 0.38" />
          <feFuncB type="table" tableValues="0.42 1 0.28 0.46" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

export function Duo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="duo">
      <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} />
      <img className="duo-tone" src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false} />
    </div>
  );
}
