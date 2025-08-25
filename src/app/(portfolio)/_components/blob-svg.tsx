
'use client'

export function BlobSVG() {
  return (
    <svg className="absolute w-0 h-0">
      <defs>
        <clipPath id="blob-clip-path" clipPathUnits="objectBoundingBox">
          <path id="blob-path" d="M0.749,0.513 C0.69,0.697,0.551,0.745,0.459,0.809 C0.368,0.873,0.222,0.92,0.147,0.835 C0.071,0.75,0.066,0.613,0.08,0.498 C0.094,0.384,0.127,0.292,0.21,0.206 C0.292,0.12,0.423,0.04,0.536,0.065 C0.649,0.09,0.701,0.211,0.732,0.316 C0.762,0.421,0.808,0.329,0.749,0.513 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
