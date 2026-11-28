import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { WEDDING_DATA } from "@/data/wedding";

/**
 * 3-Layer 3D Fly-Through ("Meet the Bride"):
 *  - Back Layer: Royal maroon & gold wedding stage (slow parallax zoom)
 *  - Mid Layer: Saniya's untouched real cutout portrait rising forward
 *  - Front Layer: Carved Mughal archway flying open past the screen edges
 */
export const MeetTheBride3D: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Back stage moves slowly (deep distance)
  const stageScale = useTransform(scrollYProgress, [0.1, 0.85], [1.0, 1.14]);
  const stageOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.85, 0.98],
    [0.2, 1, 1, 0.35]
  );

  // Bride portrait moves forward at medium speed (hero focal point)
  const brideScale = useTransform(
    scrollYProgress,
    [0.12, 0.55, 0.82],
    [0.68, 1.0, 1.08]
  );
  const brideY = useTransform(scrollYProgress, [0.12, 0.55], [50, 0]);
  const brideOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.26, 0.82, 0.96],
    [0, 1, 1, 0.2]
  );

  // Foreground Mughal archway flies rapidly past the camera edges
  const archScale = useTransform(scrollYProgress, [0.14, 0.62], [1.0, 3.1]);
  const archOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.22, 0.48, 0.65],
    [0, 1, 0.85, 0]
  );

  // Title reveal once inside the archway
  const titleOpacity = useTransform(
    scrollYProgress,
    [0.25, 0.42, 0.78, 0.92],
    [0, 1, 1, 0]
  );
  const titleY = useTransform(scrollYProgress, [0.25, 0.45], [20, 0]);

  return (
    <section ref={sectionRef} className="relative h-[260dvh] bg-[#140D0E]">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        <div className="relative mx-auto h-full w-full max-w-[480px] overflow-hidden md:border-x md:border-[#B68D40]/20">
          {/* LAYER 1 (BACK): Royal Wedding Stage */}
          <motion.div
            style={{ scale: stageScale, opacity: stageOpacity }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src="images/bride-stage.webp"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#140D0E]/75 via-transparent to-[#140D0E]/90" />
          </motion.div>

          {/* LAYER 2 (MIDDLE): Untouched Real Bride Portrait Cutout */}
          <motion.div
            style={{
              scale: brideScale,
              y: brideY,
              opacity: brideOpacity,
            }}
            className="absolute inset-x-0 bottom-0 top-16 flex items-end justify-center px-4 will-change-transform"
          >
            {/* Subtle warm candlelight rim halo behind her */}
            <div
              className="pointer-events-none absolute bottom-12 h-80 w-72 rounded-full bg-[#F59E0B]/20 blur-3xl"
              aria-hidden="true"
            />
            <img
              src="images/bride-cutout.png"
              alt="Saniya — The Bride"
              className="relative max-h-[78dvh] w-auto object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
            />
          </motion.div>

          {/* Editorial Title */}
          <motion.div
            style={{ opacity: titleOpacity, y: titleY }}
            className="pointer-events-none absolute inset-x-0 top-0 z-10 pt-10 px-6 text-center"
          >
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#D4B475]">
              Meet The Bride
            </p>
            <h2 className="mt-1 font-script text-5xl sm:text-6xl text-[#FAF7F2] drop-shadow-md">
              {WEDDING_DATA.couple.bride}
            </h2>
            <p className="mt-1 text-xs tracking-wide text-[#FAF7F2]/80">
              {WEDDING_DATA.couple.brideParents}
            </p>
          </motion.div>

          {/* LAYER 3 (FOREGROUND): Carved Gold Mughal Archway flying past camera */}
          <motion.div
            style={{ scale: archScale, opacity: archOpacity }}
            className="pointer-events-none absolute inset-0 z-20 origin-center will-change-transform"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 400 720"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              {/* Outer dark arch mask with scalloped inner doorway cutout */}
              <path
                d="M0,0 H400 V720 H0 Z M52,720 V260 C52,195 85,165 112,155 C124,118 160,92 200,72 C240,92 276,118 288,155 C315,165 348,195 348,260 V720 Z"
                fill="#141210"
                fillRule="evenodd"
              />
              {/* Burnished gold scalloped arch border */}
              <path
                d="M52,720 V260 C52,195 85,165 112,155 C124,118 160,92 200,72 C240,92 276,118 288,155 C315,165 348,195 348,260 V720"
                fill="none"
                stroke="#B68D40"
                strokeWidth="3.5"
              />
              <path
                d="M62,720 V264 C62,205 92,176 118,167 C129,132 163,108 200,88 C237,108 271,132 282,167 C308,176 338,205 338,264 V720"
                fill="none"
                stroke="#D4B475"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
            </svg>
          </motion.div>

          {/* Subtle bottom fade into next chapter */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#140D0E] to-transparent" />
        </div>
      </div>
    </section>
  );
};
