/**
 * Andrea Salerno's handwritten signature SVG overlaid in a light brown tone
 * at the bottom-left corner of artwork images across the site.
 */
export default function SignatureWatermark({
  size = "md",
  className = "",
}: {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const sizing = {
    xs: "bottom-1 left-1 w-[46%] max-w-[54px] min-w-[28px]",
    sm: "bottom-1.5 left-2 w-[34%] max-w-[82px] min-w-[38px]",
    md: "bottom-2.5 left-3 w-[30%] max-w-[112px] min-w-[56px]",
    lg: "bottom-6 left-8 w-[24%] max-w-[170px] min-w-[96px]",
  }[size];

  return (
    <svg
      viewBox="0 0 350 100"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 select-none opacity-85 [filter:drop-shadow(0_1px_2px_rgba(0,0,0,0.35))] ${sizing} ${className}`}
    >
      <g stroke="#C2A07E" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 67 C22 65 28 57 35 45 C44 30 57 17 69 17 C76 17 76 26 70 37 C64 49 58 60 56 69 C58 63 66 59 73 56" />
        <path d="M32 54 C35 64 42 68 51 62 C55 59 59 55 62 52" strokeWidth="2.3" />
        <path d="M73 56 C78 49 84 44 88 45 C90 46 86 58 84 67 C88 57 95 45 100 46 C103 47 99 60 101 66 C103 68 108 65 112 60" />
        <path d="M126 51 C122 46 114 48 111 56 C109 63 113 68 119 66 C125 63 130 52 134 38 L140 16 C136 33 130 52 128 64 C128 68 133 67 138 61" />
        <path d="M138 61 C142 54 146 47 149 46 C152 45 154 47 156 46 C153 52 150 61 151 66 C152 68 157 65 161 60" />
        <path d="M161 60 C167 57 173 51 172 46 C171 43 165 45 162 52 C159 59 161 67 168 66 C173 65 177 61 180 57" />
        <path d="M194 49 C190 45 182 48 179 56 C177 63 181 67 186 65 C191 63 194 55 196 49 C194 56 193 64 196 66 C198 67 201 65 204 62" />
        <path d="M237 16 C225 15 212 20 210 31 C208 41 215 49 213 61 C211 75 199 86 186 85 C177 84 175 76 181 71 C185 68 190 69 193 72" />
        <path d="M233 49 C229 45 221 48 218 56 C216 63 220 67 226 65 C231 62 234 55 235 49 C233 56 232 64 236 66 C240 67 245 61 249 54" />
        <path d="M249 54 C258 41 268 23 268 16 C268 12 262 13 257 20 C249 30 243 49 243 61 C243 67 248 68 255 64 C258 62 261 59 264 56" />
        <path d="M264 56 C270 53 275 48 274 45 C272 42 267 45 264 52 C262 59 264 66 271 66 C275 66 279 62 282 58" />
        <path d="M282 58 C285 52 288 46 291 45 C293 45 295 47 297 46 C294 52 291 60 292 65 C293 67 297 65 301 60" />
        <path d="M301 60 C305 53 309 46 313 46 C315 47 312 57 310 65 C314 56 320 46 324 47 C326 48 323 58 324 64 C325 66 327 65 329 62" />
        <path d="M342 50 C338 46 330 48 328 56 C326 63 331 67 337 65 C343 63 346 55 342 50 C344 52 346 53 348 52" />
      </g>
    </svg>
  );
}
