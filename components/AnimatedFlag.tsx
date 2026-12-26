
"use client";

import styles from "./WelcomeHero.module.css";

export default function AnimatedFlag() {
  return (
    <svg
      className={styles.animatedFlag}
      viewBox="0 0 1648 928"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter
          id="apxFlagWave"
          x="-5%"
          y="-5%"
          width="110%"
          height="110%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.008 0.018"
            numOctaves="2"
            seed="8"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              values="
                0.008 0.018;
                0.012 0.014;
                0.009 0.021;
                0.008 0.018
              "
              dur="8s"
              repeatCount="indefinite"
            />
          </feTurbulence>

          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="12"
            xChannelSelector="R"
            yChannelSelector="G"
          >
            <animate
              attributeName="scale"
              values="8;18;10;16;8"
              dur="8s"
              repeatCount="indefinite"
            />
          </feDisplacementMap>
        </filter>

        <filter id="apxFlagSoftEdge">
          <feGaussianBlur stdDeviation="9" />
        </filter>

        <mask
          id="apxFlagMask"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1648"
          height="928"
        >
          <rect
            width="1648"
            height="928"
            fill="black"
          />

          <path
            d="
              M 1210 312
              C 1280 260 1340 260 1390 195
              C 1450 125 1560 110 1648 30
              L 1680 20
              L 1680 350
              C 1570 335 1530 360 1480 400
              C 1400 445 1320 420 1250 455
              L 1185 450
              L 1220 390
              Z
            "
            fill="white"
            filter="url(#apxFlagSoftEdge)"
          />
        </mask>
      </defs>

      <g mask="url(#apxFlagMask)">
        <image
          href="/redesign/hero-background.png"
          width="1648"
          height="928"
          filter="url(#apxFlagWave)"
        />
      </g>
    </svg>
  );
}
