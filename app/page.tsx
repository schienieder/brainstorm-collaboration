export default function Home() {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-zinc-50 px-6 dark:bg-zinc-950">
      {/* Dot grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating doodle elements */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Squiggle top-left */}
        <path
          d="M80 120 Q110 80 140 120 Q170 160 200 120"
          fill="none"
          stroke="#14b8a6"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="animate-draw opacity-40"
        />
        {/* Circle top-right */}
        <circle
          cx="85%"
          cy="18%"
          r="40"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeDasharray="4 6"
          className="animate-spin-slow opacity-30"
        />
        {/* Triangle bottom-left */}
        <polygon
          points="120,700 170,620 220,700"
          fill="none"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="animate-float opacity-30"
        />
        {/* Arrow bottom-right */}
        <g className="animate-float-delayed opacity-30">
          <line
            x1="78%"
            y1="75%"
            x2="88%"
            y2="65%"
            stroke="#f43f5e"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polyline
            points="84%,65% 88%,65% 88%,69%"
            fill="none"
            stroke="#f43f5e"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* Small star middle-right */}
        <g className="animate-pulse-slow opacity-25" transform="translate(920, 380)">
          <path
            d="M0,-12 L3,-4 L12,-4 L5,2 L7,12 L0,6 L-7,12 L-5,2 L-12,-4 L-3,-4 Z"
            fill="#14b8a6"
          />
        </g>
        {/* Dotted line left */}
        <line
          x1="8%"
          y1="55%"
          x2="18%"
          y2="45%"
          stroke="#6366f1"
          strokeWidth="2"
          strokeDasharray="4 8"
          strokeLinecap="round"
          className="animate-draw-delayed opacity-25"
        />
      </svg>

      {/* Content */}
      <main className="relative z-10 flex max-w-2xl flex-col items-center gap-6 text-center">
        {/* Logo mark */}
        <div className="relative">
          <div className="absolute -inset-3 animate-pulse-slow rounded-2xl bg-teal-500/20 blur-xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-icon.svg"
            alt="BrainStorm logo"
            width={56}
            height={56}
            className="relative rounded-xl shadow-lg shadow-teal-500/25"
          />
        </div>

        {/* Heading */}
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
            Brain
            <span className="bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Storm
            </span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            A whiteboard for your wildest ideas. Open a room, share the link,
            and sketch together in real time &mdash;{" "}
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              no sign-up needed.
            </span>
          </p>
        </div>

        {/* Canvas preview mockup */}
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/20">
          <div className="flex items-center gap-2 border-b border-zinc-100 pb-2 dark:border-zinc-800">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            </div>
            <span className="ml-2 text-xs text-zinc-400 dark:text-zinc-600">
              brainstorm / team-standup
            </span>
            <div className="ml-auto flex items-center gap-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <span className="text-xs text-zinc-400 dark:text-zinc-600">
                3 online
              </span>
            </div>
          </div>
          <div className="relative h-36 overflow-hidden rounded-lg bg-zinc-50 dark:bg-zinc-950 sm:h-40">
            <svg className="h-full w-full" aria-hidden="true">
              {/* Freehand squiggle */}
              <path
                d="M40 100 C60 60, 100 60, 120 90 C140 120, 170 80, 200 95 C230 110, 250 70, 280 85"
                fill="none"
                stroke="#14b8a6"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-draw"
              />
              {/* Sticky note 1 */}
              <rect
                x="300"
                y="30"
                width="100"
                height="70"
                rx="4"
                fill="#fef08a"
                className="animate-fade-in opacity-0"
                style={{ animationDelay: "0.8s" }}
              />
              <text
                x="318"
                y="62"
                className="animate-fade-in fill-zinc-700 text-[11px] font-medium opacity-0"
                style={{ animationDelay: "1s" }}
              >
                Ship MVP
              </text>
              <text
                x="318"
                y="78"
                className="animate-fade-in fill-zinc-500 text-[10px] opacity-0"
                style={{ animationDelay: "1s" }}
              >
                by Friday!
              </text>
              {/* Sticky note 2 */}
              <rect
                x="60"
                y="20"
                width="90"
                height="60"
                rx="4"
                fill="#bfdbfe"
                className="animate-fade-in opacity-0"
                style={{ animationDelay: "1.2s" }}
              />
              <text
                x="74"
                y="48"
                className="animate-fade-in fill-zinc-700 text-[11px] font-medium opacity-0"
                style={{ animationDelay: "1.4s" }}
              >
                User flow
              </text>
              <text
                x="74"
                y="63"
                className="animate-fade-in fill-zinc-500 text-[10px] opacity-0"
                style={{ animationDelay: "1.4s" }}
              >
                diagram
              </text>
              {/* Arrow connecting notes */}
              <line
                x1="150"
                y1="50"
                x2="295"
                y2="55"
                stroke="#6366f1"
                strokeWidth="2"
                strokeDasharray="6 4"
                strokeLinecap="round"
                className="animate-draw-delayed opacity-60"
              />
              {/* Circle */}
              <circle
                cx="240"
                cy="150"
                r="28"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2"
                className="animate-draw-delayed"
              />
              <text
                x="223"
                y="154"
                className="animate-fade-in fill-zinc-500 text-[10px] opacity-0"
                style={{ animationDelay: "1.6s" }}
              >
                ideas?
              </text>
              {/* Cursor indicators */}
              <g
                className="animate-cursor-1"
                style={{ animationDelay: "0.5s" }}
              >
                <polygon
                  points="350,130 350,148 358,142"
                  fill="#8b5cf6"
                />
                <rect
                  x="356"
                  y="140"
                  width="30"
                  height="14"
                  rx="3"
                  fill="#8b5cf6"
                />
                <text x="360" y="150" className="fill-white text-[8px]">
                  Alex
                </text>
              </g>
              <g
                className="animate-cursor-2"
                style={{ animationDelay: "1s" }}
              >
                <polygon
                  points="180,160 180,178 188,172"
                  fill="#f59e0b"
                />
                <rect
                  x="186"
                  y="170"
                  width="28"
                  height="14"
                  rx="3"
                  fill="#f59e0b"
                />
                <text x="190" y="180" className="fill-white text-[8px]">
                  Sam
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
          <button className="group relative inline-flex h-13 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-8 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition-all hover:shadow-xl hover:shadow-teal-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600">
            <span className="relative z-10">Create a Room</span>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-600 to-teal-700 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
          <button className="inline-flex h-13 cursor-pointer items-center justify-center rounded-xl border border-zinc-300 bg-white px-8 text-base font-semibold text-zinc-900 transition-all hover:border-teal-300 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-teal-700 dark:hover:bg-teal-950">
            Join a Room
          </button>
        </div>

        {/* Social proof hint */}
        <p className="text-sm text-zinc-400 dark:text-zinc-600">
          Free &middot; No account required &middot; Works in any browser
        </p>
      </main>
    </div>
  );
}
