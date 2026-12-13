import { useId } from 'react';

export function BriocheSketch({ label }: { label: string }) {
  const id = useId();
  return (
    <svg className="brioche-sketch" viewBox="0 0 540 410" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={!label}>
      <defs>
        <mask id={`${id}-pigment`} maskUnits="userSpaceOnUse" x="0" y="0" width="540" height="410">
          <path d="M0 0h540v410H0z" fill="#fff" />
          <path d="M89 242q11-4 18 2l12 6-4 2-10-2 7 6-8 1-13-7Zm38 37 15 1 11 8 19 5-12 1-8-3 3 6-7-1-12-9Zm17 33q14 1 25 6l12 6-14-2-9-5 5 5-10-2Zm59 12 13 1 16-2 12 1-7 3-16 2-12-2Zm89-16q9-4 19-6l13-6-4 4-11 5 7-1-10 5-17 4Zm77-60 13-6 7 1-7 4-6 1-10 6Z" fill="#151515" />
          <path d="M104 216q14-5 27-6l9-4-7 6-13 3-6 5-12 1Zm26 19 16 2 7 6-6 1-8-3-7 2-5-3Zm47 23 10-1 14 5 10 1-7 3-11-3-11-1Zm142-18 17-11 12-3-5 5-11 6-4 5-12 3Zm61-33 10 1 9 6-5 1-8-4Z" fill="#4a4a4a" />
        </mask>
        <mask id={`${id}-lemon`} maskUnits="userSpaceOnUse" x="0" y="0" width="540" height="410">
          <path d="M0 0h540v410H0z" fill="#fff" />
          <path d="m197 150 7-10 10-6-5 6-7 4-2 7Zm28-25 9-6 15-3-5 3-12 4-5 5Zm34-12 12-3 10 2-12 1-8 3Zm46 6 11 4 14 11-2 2-6-5-3 1-7-6-7-3Zm30 35 6 9v9l-3 2-1-7-3-4Zm-9 36-8 10-14 7 4-5 9-5 5-6Zm-105 9 10 5 7 2 10 6-9-1-11-5-6 1-7-5Z" fill="#2b2b2b" />
          <path d="m235 151 7 5 8 5-2 3-11-5-7-6Zm72 21 9-2 7 1-8 4-10 1Zm-43 15 7-4-1 5-5 8-2-1Z" fill="#777" />
        </mask>
      </defs>
      {/* The pencil colour misses parts of the drawing, especially along the crust. */}
      <g mask={`url(#${id}-pigment)`}>
      <path d="M92 235q9-22 44-47l39-26 49-6q56 2 95 19l46 14 47 28-13 22-18 17-11 38-27 21-69 24-92 10-66-25-38-33-2-29Z" fill="#edc58e" />
      <path d="M91 240q19 4 43 23l32 24 48 10 69-2 48-22 49-22-12 30-10 14-50 26-44 12-84 5-65-26-26-26Z" fill="#bc7954" />
      <path d="M94 248q18 5 35 21l43 28 40 7 28-1-11 13-38 7-35-9-38-16-16-18Zm228 33 46-19-9 24-27 15-26 3Z" fill="#a66445" opacity=".7" />
      <path d="M123 221q9-23 32-35 22-9 37-6 15-20 37-18 26-10 43 1 11-2 22 3l38 20 24 6 18 17q2 12-17 20l-32 10-18 14-26-4-25 16q-24 10-41-3-18 7-33-4l-33-4-12-15q-16-2-14-18Z" fill="#f5ebd2" />
      <path d="M149 222q16-10 25-8 9-10 19-9 19-10 23-5l-20 17-29 5-11 8Zm107 35 28-13 30-3 31-19 18-3-13 10-30 11-13 12-25-1-16 7Z" fill="#ded4bb" />
      <path d="M150 232q19-7 38-5 15 1 26-7l29-21 25-7 37 10 22-4q12-9 24-8l-10 10-13 8-20 1-27-5-26 11-24 20-16 4-24-6-20 2-17 9Z" fill="#cb8a47" opacity=".81" />
      <path d="m190 254 26-9 27-1-8 5-23 3-10 7Zm125-32 26-8 5 3-16 8-20 1Z" fill="#b97136" />

      </g>

      <g mask={`url(#${id}-lemon)`}>
      {/* Lemon: an imperfect circle with paper left between the segments. */}
      <path d="M198 156q11-28 43-42 28-11 54-3 35 8 47 38l4 15q1 23-25 40-30 20-67 16-35-2-54-29-12-16-2-35Z" fill="#e1ae39" />
      <path d="M200 156q14-25 41-35 29-11 53-4 36 11 43 36 9 23-16 41-23 18-60 17-34 2-57-25-11-12-4-30Z" fill="#f9edb7" />
      <g fill="#e4ba51">
        <path d="m260 162-24-29q15-9 31-9l2 31Z" />
        <path d="m274 155 2-30q19 0 36 12l-27 21Z" />
        <path d="m288 163 29-22q10 8 13 17l-2 9-38 4Z" />
        <path d="m288 175 39-2q-6 15-27 24l-18-17Z" />
        <path d="m276 183 15 17q-20 7-39 3l11-19Z" />
        <path d="m258 178-12 22q-24-8-34-17l36-12Z" />
        <path d="m248 167-39 11q-5-12 2-22l8-10 13-8Z" />
      </g>
      <g fill="none" stroke="#fff4d2" strokeWidth="1.6" strokeLinecap="round">
        <path d="M252 138l6 12m28-14-3 10m31 8-12 5m8 24-11-4m-30 11 2 8m-39-7 13-7m-28-21 17 2" />
      </g>

      </g>

      {/* Fragments of the first contour and later pencil corrections. */}
      <g fill="none" stroke="#544437" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M85 238q2-9 12-17l5-8m3-4q7-7 17-11m7-8 11-7m8-5 12-7 8-2m14-5 17-3m127 19 12 3m9 2 10 3 8 5m8 2 13 8m15 8 8 4 5 6m-4 6-7 6m-8 4-13 10-4 8m-4 9-4 14m-6 10-8 9-8 4m-13 8-15 5m-8 5-15 4m-11 4-19 4m-12 3-9 2m-13 3-27 3-8-1m-15 2-17-2m-10-5-13-3m-7-4-17-5m-9-4-9-7m-13-6-6-7m-7-6-7-9-1-11m2-10-1-8" />
        <path d="M90 243q15 4 36 24m7 4 34 22 25 4m15 4q26 3 49-5m18-3 26-11m16-5 29-16m-184-7q13 2 17 6m35 4q17 8 31 2m25-8 9-6m39-14 11-5" />
        <path d="M200 148q5-10 12-14m5-4 11-6m12-6q11-5 20-5m9 0 11 1m10 1 7 1 8 4m6 1 10 8m10 9q6 5 8 13m1 6 2 8m-1 8-4 8m-3 5-8 9m-8 5-11 7m-10 3q-11 5-23 5m-12 1-8-1m-8-1-13-4-6-4m-8-2-8-7m-5-3q-8-6-11-17m-3-9 1-9" />
        <path d="m260 159-17-24m33 18v-24m16 33 24-15m-22 29 24 6m-35 2 12 12m-28-10-3 13m-11-20-19 13m10-21-26 7m31-14-21-13" opacity=".7" />
      </g>
      <g fill="none" stroke="#645244" strokeWidth=".8" opacity=".77" strokeLinecap="round">
        <path d="m81 244 6-11m-1 30-4 16 6 16m13 5 15 9m22 13 24 13m-17-11 32 12m85-3 15-1m63-26 21-13m17-28 8-12m4-52 15 8m-73-41 19 6M208 141l13-10m23-12 13-2m83 34 3 9m-38 45-18 6m-46 1-12-4" />
        <path d="m143 206 4-5m14-5 7-2m-42 21 5-3m33 38 6 4m-43-1 5 5m31 24 8 3m34 5 7 1m47-13 5-3m79-38 7-5m-114-97 4 3m59-4-3 5m14 43-3-2m-67 13 4-3m-23-14 3-2" />
      </g>
      {/* Scattered coloured-pencil strokes placed by hand along the crumb and crust. */}
      <g fill="none" stroke="#9e613c" strokeWidth="1.65" opacity=".85" strokeLinecap="round">
        <path d="M106 262l5 15m10-4 6 17m19-7 6 19m19-7 8 18m45-7 3 12m77-25-4 12m31-23-4 14m22-27-3 11" />
        <path d="M109 226l16 5m-8-14 12 3m9-17 7 1m164 54 15-4m28-19 16-6" />
      </g>
      <path d="M80 276q2 13 9 22l7 6m7 4 13 12m13 2 9 7m11 1 16 8m23 4 18 1m47-7 19-3m44-20 12-4m44-39q3-13 13-20m-43-103 2 13m-10 29-8 8m-126-48q-7 8-7 17m3 13 4 7m-3 3 8 8" fill="none" stroke="#7d6654" strokeWidth=".92" opacity=".53" strokeLinecap="round" />
      <g fill="none" stroke="#ad7828" strokeWidth="1.35" opacity=".76" strokeLinecap="round">
        <path d="M205 181l6 8m14 7 7 6m17 5 10 3m27-2 7-2m24-12 7-6m8-15 2-8" />
      </g>
    </svg>
  );
}
