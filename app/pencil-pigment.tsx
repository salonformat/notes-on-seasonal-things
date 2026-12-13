export function PencilPigment({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}-hatch`} width="31" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
        <path d="M1 3l18-.3m-12 3 21 .2M0 10l9-.1m7-.4 14 .4M3 14l22-.3M0 18l16 .3m6-.5 8 .1M9 21l17-.4"
          fill="none" stroke="#48352d" strokeWidth=".66" opacity=".34" strokeLinecap="round" />
        <path d="M3 4l8-.2m9 3 9-.1M5 11h20m-11 5 15-.4M1 20l5-.1"
          fill="none" stroke="#fff4d8" strokeWidth=".86" opacity=".55" strokeLinecap="round" />
      </pattern>
      <pattern id={`${id}-paper`} width="43" height="31" patternUnits="userSpaceOnUse" patternTransform="rotate(13)">
        <path d="M3 3l3-.2m8 2 2-.3m13 1 4-.1M1 13l4-.2m5 7 3-.1m8-7 3 .1m12-2 5-.3M8 27l4-.3m12 .3 2-.2m15-3 2 .3"
          fill="none" stroke="#fef0d3" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />
        <path d="M1 7l5-.1m14 1 2-.3m11 1 2-.1M9 16l2 .1m16 2 5-.1m4 8 3 .1M14 30l4-.2"
          fill="none" stroke="#65483a" strokeWidth=".7" strokeLinecap="round" opacity=".25" />
      </pattern>
    </defs>
  );
}
