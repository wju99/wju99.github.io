export function TourAgentDiagram() {
  return (
    <figure className="my-10">
      <div className="overflow-x-auto border border-hairline bg-white/75 p-4 sm:p-6">
        <svg
          viewBox="0 0 760 540"
          role="img"
          aria-label="End-to-end architecture diagram of a tour scheduling AI agent showing inbound request, hybrid structured and vector retrieval, three memory layers, guarded tool execution, and async production trace logging feeding back into improvement"
          className="h-auto w-full min-w-[520px] sm:min-w-0"
        >
          <defs>
            <marker
              id="arrow-navy"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#586a87" />
            </marker>
            <marker
              id="arrow-mercor"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#4f46e5" />
            </marker>
          </defs>

          {/* STAGE 1: INBOUND REQUEST */}
          <rect
            x="110"
            y="14"
            width="540"
            height="64"
            rx="4"
            fill="#f7f9fc"
            stroke="#dce4f4"
            strokeWidth="1.25"
          />
          <text
            x="128"
            y="34"
            fill="#4f46e5"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="0.06em"
          >
            01 · INBOUND REQUEST (SMS / EMAIL / CHAT / VOICE)
          </text>
          <text
            x="128"
            y="58"
            fill="#0b1d3a"
            fontSize="12.5"
            fontFamily="var(--font-sans)"
            fontWeight="500"
          >
            &quot;Does Unit 4B allow dogs? Also can we move tomorrow&apos;s tour to Thu at 2:30?&quot;
          </text>

          {/* Arrow 1 -> 2 */}
          <line
            x1="380"
            y1="78"
            x2="380"
            y2="108"
            stroke="#586a87"
            strokeWidth="1.25"
            markerEnd="url(#arrow-navy)"
          />

          {/* STAGE 2: ORCHESTRATOR & MEMORY / HYBRID RETRIEVAL */}
          <rect
            x="32"
            y="112"
            width="696"
            height="164"
            rx="4"
            fill="#ebefff"
            fillOpacity="0.42"
            stroke="#a1b6ff"
            strokeWidth="1.25"
          />
          <text
            x="50"
            y="133"
            fill="#4f46e5"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="0.06em"
          >
            02 · CONTEXT ASSEMBLY &amp; HYBRID RETRIEVAL (LEAD #1042 · UNIT 4B · PROPERTY P-12)
          </text>

          {/* Card A: Procedural Memory */}
          <rect
            x="50"
            y="148"
            width="206"
            height="110"
            rx="3"
            fill="#ffffff"
            stroke="#dce4f4"
            strokeWidth="1.2"
          />
          <text
            x="64"
            y="169"
            fill="#0b1d3a"
            fontSize="11.5"
            fontFamily="var(--font-sans)"
            fontWeight="600"
          >
            Procedural Memory
          </text>
          <text
            x="64"
            y="186"
            fill="#4f46e5"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            ALWAYS-ON RULES
          </text>
          <text x="64" y="207" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - System prompt &amp; brand tone
          </text>
          <text x="64" y="225" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - 24-hr reschedule policy
          </text>
          <text x="64" y="243" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - Scoped tool schemas
          </text>

          {/* Card B: Structured Live Reads */}
          <rect
            x="277"
            y="148"
            width="206"
            height="110"
            rx="3"
            fill="#ffffff"
            stroke="#dce4f4"
            strokeWidth="1.2"
          />
          <text
            x="291"
            y="169"
            fill="#0b1d3a"
            fontSize="11.5"
            fontFamily="var(--font-sans)"
            fontWeight="600"
          >
            Structured State Reads
          </text>
          <text
            x="291"
            y="186"
            fill="#4f46e5"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            READ-ONLY DB / API
          </text>
          <text x="291" y="207" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - Live Unit 4B availability
          </text>
          <text x="291" y="225" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - Open Thu 2:30 PM slot
          </text>
          <text x="291" y="243" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - Lead #1042 CRM stage
          </text>

          {/* Card C: Unstructured Vector RAG */}
          <rect
            x="504"
            y="148"
            width="206"
            height="110"
            rx="3"
            fill="#ffffff"
            stroke="#dce4f4"
            strokeWidth="1.2"
          />
          <text
            x="518"
            y="169"
            fill="#0b1d3a"
            fontSize="11.5"
            fontFamily="var(--font-sans)"
            fontWeight="600"
          >
            Semantic &amp; Episodic RAG
          </text>
          <text
            x="518"
            y="186"
            fill="#4f46e5"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            FILTERED VECTORS
          </text>
          <text x="518" y="207" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - pet_policy_v2 (prop P-12)
          </text>
          <text x="518" y="225" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - Past call note (#1042)
          </text>
          <text x="518" y="243" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            - Top-k ranked chunks
          </text>

          {/* Arrow 2 -> 3 */}
          <line
            x1="380"
            y1="276"
            x2="380"
            y2="306"
            stroke="#586a87"
            strokeWidth="1.25"
            markerEnd="url(#arrow-navy)"
          />

          {/* STAGE 3: LLM REASONING + GUARDED EXECUTION */}
          <rect
            x="110"
            y="310"
            width="245"
            height="92"
            rx="4"
            fill="#0b1d3a"
          />
          <text
            x="128"
            y="332"
            fill="#a1b6ff"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="0.06em"
          >
            03 · LLM REASONING
          </text>
          <text
            x="128"
            y="355"
            fill="#f7f9fc"
            fontSize="12"
            fontFamily="var(--font-sans)"
            fontWeight="500"
          >
            Grounded Prompt + Tools
          </text>
          <text x="128" y="376" fill="#c7d4f2" fontSize="10.8" fontFamily="var(--font-sans)">
            Drafts cited pet-policy answer &amp;
          </text>
          <text x="128" y="391" fill="#c7d4f2" fontSize="10.8" fontFamily="var(--font-sans)">
            emits structured tool call
          </text>

          {/* Arrow 3a -> 3b */}
          <line
            x1="355"
            y1="356"
            x2="399"
            y2="356"
            stroke="#4f46e5"
            strokeWidth="1.4"
            markerEnd="url(#arrow-mercor)"
          />

          {/* Guarded Action Layer */}
          <rect
            x="405"
            y="310"
            width="245"
            height="92"
            rx="4"
            fill="#f7f9fc"
            stroke="#7c86ff"
            strokeWidth="1.4"
          />
          <text
            x="423"
            y="332"
            fill="#4f46e5"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="0.06em"
          >
            04 · GUARDED EXECUTION
          </text>
          <text
            x="423"
            y="354"
            fill="#0b1d3a"
            fontSize="11.5"
            fontFamily="var(--font-mono)"
          >
            reschedule_tour(#1042, thu_1430)
          </text>
          <text x="423" y="374" fill="#586a87" fontSize="10.8" fontFamily="var(--font-sans)">
            - Server-side slot &amp; policy validation
          </text>
          <text x="423" y="390" fill="#586a87" fontSize="10.8" fontFamily="var(--font-sans)">
            - Updates calendar/CRM or escalates
          </text>

          {/* Arrow 4 -> 5 */}
          <line
            x1="527"
            y1="402"
            x2="527"
            y2="438"
            stroke="#586a87"
            strokeWidth="1.25"
            markerEnd="url(#arrow-navy)"
          />

          {/* STAGE 5: PRODUCTION TRACES & FEEDBACK LOOP */}
          <rect
            x="110"
            y="442"
            width="540"
            height="78"
            rx="4"
            fill="#f7f9fc"
            stroke="#dce4f4"
            strokeWidth="1.25"
          />
          <text
            x="128"
            y="464"
            fill="#4f46e5"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="0.06em"
          >
            05 · ASYNC PRODUCTION TRACES &amp; SELF-IMPROVEMENT LOOP
          </text>
          <text x="128" y="486" fill="#0b1d3a" fontSize="11.5" fontFamily="var(--font-sans)">
            Logs input, retrieved doc IDs, SQL state, tool calls, reply, latency, and outcome to trace store.
          </text>
          <text x="128" y="505" fill="#586a87" fontSize="11" fontFamily="var(--font-sans)">
            Failure signals feed offline evals -&gt; tune prompts, metadata filters, embeddings, or source docs.
          </text>

          {/* Feedback loop return arrow on left */}
          <path
            d="M 110 481 L 16 481 L 16 196 L 28 196"
            fill="none"
            stroke="#7c86ff"
            strokeWidth="1.35"
            strokeDasharray="4 4"
            markerEnd="url(#arrow-mercor)"
          />
          <rect x="8" y="274" width="16" height="148" fill="#ffffff" fillOpacity="0.92" />
          <text
            x="19"
            y="348"
            fill="#4f46e5"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="0.08em"
            transform="rotate(-90 19 348)"
            textAnchor="middle"
          >
            EVALS &amp; MEMORY UPDATES
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 font-mono text-micro text-muted">
        Figure 1 - End-to-end runtime architecture for a property management tour scheduling agent.
      </figcaption>
    </figure>
  );
}
