import type { CSSProperties } from 'react';

type Kind =
  | 'pot'
  | 'beef'
  | 'carrot'
  | 'onion'
  | 'wine'
  | 'thyme'
  | 'mushroom'
  | 'bacon'
  | 'flour'
  | 'stock'
  | 'garlic'
  | 'bay'
  | 'tomato'
  | 'flame';

export function Drawing({
  kind,
  className = '',
  style,
}: {
  kind: Kind;
  className?: string;
  style?: CSSProperties;
}) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg
      aria-hidden="true"
      className={`drawing drawing-${kind} ${className}`}
      style={style}
      viewBox="0 0 120 120"
    >
      <defs>
        <filter
          id={`rough-${kind}`}
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.028"
            numOctaves="2"
            seed={kind.length * 7}
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.35" />
        </filter>
      </defs>
      <g {...common} filter={`url(#rough-${kind})`}>
        {kind === 'pot' && (
          <>
            <path
              className="chalk-fill"
              d="M20 43 Q59 55 101 42 C101 67 97 84 89 94 Q60 107 30 94 C23 79 20 61 20 43Z"
            />
            <path
              className="pot-rim"
              d="M18 42 C34 29 84 28 103 42 C84 55 38 57 18 42Z"
            />
            <path d="M23 48 Q59 62 98 47" />
            <path
              className="pot-handle"
              d="M21 56 C8 49 3 54 6 64 C9 75 18 75 25 69Z"
            />
            <path
              className="pot-handle"
              d="M99 55 C112 48 118 53 115 64 C111 74 103 75 96 68Z"
            />
            <g className="pot-hatching">
              <path d="M28 58q7-3 13-8M33 62q10-5 17-11M27 72q9-3 18-11M35 76q12-7 21-13M30 84q7-2 14-9M40 90q9-6 16-11" />
              <path d="M65 55q8-4 16-8M72 60q10-6 17-9M63 70q13-7 25-13M70 77q12-8 23-12M62 84q8-4 17-10M72 91q8-5 15-10" />
              <path
                className="cross-hatch"
                d="M39 52q5 8 9 13M50 58q4 7 8 12M73 51q4 7 7 13M84 59q4 6 6 11M46 78q4 7 8 11M74 76q4 8 7 13"
              />
            </g>
            <path className="rough-line" d="M29 87 Q58 99 90 86" />
          </>
        )}
        {kind === 'beef' && (
          <>
            <path
              className="chalk-fill red"
              d="M15 25 Q27 16 42 18 Q51 27 50 41 Q40 51 29 50 Q16 48 12 38 Q12 30 15 25Z"
            />
            <path
              className="chalk-fill red"
              d="M64 18 Q81 17 96 25 Q99 38 90 50 Q76 52 62 44 Q58 29 64 18Z"
            />
            <path
              className="chalk-fill red"
              d="M26 67 Q39 59 53 59 Q62 73 60 90 Q48 100 32 100 Q20 96 17 84 Q18 73 26 67Z"
            />
            <path
              className="chalk-fill red"
              d="M73 65 Q90 58 103 59 Q109 72 106 87 Q97 99 84 101 Q70 97 66 86 Q66 73 73 65Z"
            />
            <path d="M20 29 40 42M69 23 88 43M28 75 50 91M76 72 96 91" />
          </>
        )}
        {kind === 'carrot' && (
          <>
            <path
              className="chalk-fill orange"
              d="M27 31 Q53 38 83 29 C75 57 64 83 50 104 C39 85 31 59 27 31Z"
            />
            <path d="M37 47 65 41M42 61 63 57M47 75 59 72" />
            <path
              className="green"
              d="M50 30 Q36 12 29 7M52 29 Q57 10 69 5M56 31 Q78 17 91 18"
            />
          </>
        )}
        {kind === 'onion' && (
          <>
            <path
              className="chalk-fill cream"
              d="M60 17 Q91 35 91 69 Q86 102 59 106 Q29 102 27 70 Q27 41 55 19Z"
            />
            <path d="M59 20 Q43 49 46 88M61 21 Q76 54 72 91M42 33 Q58 41 79 32" />
            <path d="M55 19 Q53 10 61 5 Q62 14 68 18M43 105 34 114M58 106 57 116M74 104 83 113" />
          </>
        )}
        {kind === 'wine' && (
          <>
            <path
              className="chalk-fill wine"
              d="M53 5 Q60 3 67 5 L67 34 C67 40 70 44 77 49 C84 55 86 63 85 74 L83 109 Q60 116 34 109 L33 74 C32 63 36 55 43 49 C50 44 53 40 53 34Z"
            />
            <path
              className="bottle-foil"
              d="M53 8 Q60 6 67 8 L67 25 Q60 28 53 25Z"
            />
            <path
              className="bottle-lip"
              d="M51 5 Q60 2 69 5 L69 10 Q60 13 51 10Z"
            />
            <path
              className="bottle-foil-line"
              d="M53 14 Q60 16 67 14M53 22 Q60 24 67 22"
            />
            <path d="M51 33 Q60 36 69 33M39 55 Q60 63 80 55" />
            <path className="bottle-shine" d="M43 57 Q39 72 41 96" />
            <path
              className="bottle-label"
              d="M40 68 Q60 63 79 69 L77 99 Q60 105 41 99Z"
            />
            <path
              className="bottle-seal"
              d="M55 73 Q60 68 65 73 Q67 79 60 82 Q53 79 55 73Z"
            />
            <text className="bottle-name" x="60" y="89" textAnchor="middle">
              BORDEAUX
            </text>
            <text className="bottle-year" x="60" y="96" textAnchor="middle">
              2019
            </text>
            <path
              className="rough-line"
              d="M52 4 Q60 1 68 4M39 107 Q60 114 79 107"
            />
          </>
        )}
        {kind === 'thyme' && (
          <>
            <path className="green" d="M24 106 Q48 75 62 42 Q72 19 94 8" />
            <path
              className="green chalk-fill"
              d="M38 84Q22 72 26 64Q42 67 44 76M49 65Q35 50 42 43Q55 51 56 58M61 44Q53 27 62 22Q72 32 69 40M72 29Q74 12 84 12Q86 23 79 30M47 72Q64 67 68 75Q57 85 46 80M60 51Q77 47 80 55Q69 65 58 59"
            />
          </>
        )}
        {kind === 'mushroom' && (
          <>
            <path
              className="chalk-fill cream"
              d="M15 57 Q20 22 59 20 Q99 21 106 58 Q62 68 15 57Z"
            />
            <path
              className="chalk-fill"
              d="M50 60 Q53 78 42 101 Q61 110 80 101 Q68 79 70 61Z"
            />
            <path d="M24 55Q58 45 97 57M33 49Q39 34 53 30M75 31Q91 38 94 51" />
          </>
        )}
        {kind === 'bacon' && (
          <>
            <path
              className="chalk-fill bacon"
              d="M17 37 Q30 27 45 34 L104 65 Q108 77 98 88 Q89 96 78 89 L19 57 Q10 49 17 37Z"
            />
            <path d="M23 39 Q36 35 48 41 L98 68 Q101 73 97 78 Q93 84 87 80 L35 52 Q24 50 18 45" />
            <path d="M34 34 Q39 42 32 50M52 40 Q56 50 48 59M70 51 Q74 61 66 69M88 60 Q92 71 84 79" />
            <path className="rough-line" d="M20 55 Q48 66 80 88" />
          </>
        )}
        {kind === 'flour' && (
          <>
            <path
              className="chalk-fill cream"
              d="M31 25 Q59 18 89 26 L84 105 Q60 112 35 104Z"
            />
            <path d="M31 25 Q58 34 89 26M38 50 Q60 43 83 50 L80 83 Q59 89 40 83Z" />
            <path
              className="rough-line"
              d="M45 62 Q60 56 76 62M48 70 Q60 66 73 70"
            />
          </>
        )}
        {kind === 'stock' && (
          <>
            <path
              className="chalk-fill cream"
              d="M30 32 Q59 24 87 33 L82 105 Q60 112 37 105Z"
            />
            <path d="M30 32 Q58 42 87 33M42 25 Q59 20 76 26 L76 34 Q59 39 42 33ZM40 58 Q60 51 80 58" />
            <path
              className="rough-line"
              d="M47 70 Q60 64 74 70M48 78 Q61 73 73 78"
            />
          </>
        )}
        {kind === 'garlic' && (
          <>
            <path
              className="chalk-fill cream"
              d="M59 22 Q71 34 78 45 Q98 54 94 78 Q89 102 61 105 Q31 103 25 80 Q20 57 42 45 Q48 31 59 22Z"
            />
            <path d="M59 25 Q52 55 53 96M58 25 Q70 56 68 97M42 46 Q60 55 78 45M45 103 39 112M61 105 61 115M76 102 83 111" />
          </>
        )}
        {kind === 'bay' && (
          <>
            <path
              className="green chalk-fill"
              d="M19 85 Q45 26 99 16 Q86 73 28 99Z"
            />
            <path
              className="green"
              d="M25 95 Q55 64 92 24M43 77 37 55M56 64 53 42M69 50 69 32M46 74 67 76M59 60 79 62"
            />
          </>
        )}
        {kind === 'tomato' && (
          <>
            <path
              className="chalk-fill tomato"
              d="M31 34 Q59 27 89 34 L85 99 Q60 107 35 99Z"
            />
            <path
              className="tomato-rim"
              d="M30 34 Q59 43 90 34 Q61 24 30 34ZM35 99 Q60 107 85 99"
            />
            <path
              className="tomato-label"
              d="M37 50 Q60 45 84 50 L82 85 Q60 91 38 85Z"
            />
            <path
              className="tomato-mark"
              d="M49 67 Q60 55 72 67 Q68 80 60 82 Q52 79 49 67Z"
            />
            <path
              className="green"
              d="M60 58 56 52M60 58 65 52M60 58 69 58M60 58 52 58"
            />
            <text className="tomato-name" x="60" y="94" textAnchor="middle">
              TOMATE
            </text>
          </>
        )}
        {kind === 'flame' && (
          <>
            <path
              className="chalk-fill orange"
              d="M59 108 Q20 92 30 60 Q35 44 51 28 Q50 49 61 55 Q72 39 77 13 Q100 46 94 72 Q91 102 59 108Z"
            />
            <path
              className="yellow"
              d="M58 96 Q43 83 52 67 Q57 59 62 49 Q64 68 73 72 Q76 88 58 96Z"
            />
          </>
        )}
      </g>
    </svg>
  );
}
