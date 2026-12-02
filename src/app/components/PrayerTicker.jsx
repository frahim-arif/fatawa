
"use client";

import React from "react";

const font = "'Jameel Noori Nastaleeq', serif";

const PRAYERS = [
  { key: "Fajr", name: "فجر" },
  { key: "Dhuhr", name: "ظہر" },
  { key: "Asr", name: "عصر" },
  { key: "Maghrib", name: "مغرب" },
  { key: "Isha", name: "عشاء" },
];

const to12 = (t) => {
  if (!t) return "--:--";

  const [h, m] = String(t).split(" ")[0].split(":");
  const hr = parseInt(h, 10);

  if (Number.isNaN(hr)) return "--:--";

  return `${hr % 12 || 12}:${m} ${hr >= 12 ? "PM" : "AM"}`;
};

function PrayerGroup({ times, nextPrayer, hidden }) {
  return (
    <div
      className="pt-group"
      aria-hidden={hidden ? "true" : undefined}
    >
      {PRAYERS.map((p) => {
        const isNext = nextPrayer === p.name;

        return (
          <React.Fragment key={p.key}>
            <span className={`pt-chip ${isNext ? "pt-next" : ""}`}>
              <span className="pt-name">{p.name}</span>
              <span className="pt-time">{to12(times[p.key])}</span>
            </span>

            <span className="pt-star">✦</span>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function PrayerTicker({ prayerTimes, nextPrayer }) {
  return (
    <div className="pt-root">
      <style>{`
        .pt-root {
          --pt-speed: 18s;
          --pt-h: 32px;
          --pt-name: 15px;
          --pt-name-lh: 23px;
          --pt-time: 11px;
          --pt-pad: 7px;
          --pt-gap: 5px;
          --pt-star-gap: 6px;

          position: relative;
          z-index: 10;
          width: 100%;
        }

        @media (min-width: 640px) {
          .pt-root {
            --pt-speed: 22s;
            --pt-h: 34px;
            --pt-name: 16px;
            --pt-name-lh: 25px;
            --pt-time: 12px;
            --pt-pad: 10px;
            --pt-gap: 6px;
            --pt-star-gap: 9px;
          }
        }

        @media (min-width: 1024px) {
          .pt-root {
            --pt-speed: 26s;
            --pt-h: 36px;
            --pt-name: 17px;
            --pt-name-lh: 26px;
            --pt-time: 12px;
            --pt-pad: 12px;
            --pt-gap: 7px;
            --pt-star-gap: 11px;
          }
        }

        .pt-bar {
          position: relative;
          display: flex;
          direction: ltr;
          align-items: stretch;
          width: 100%;
          height: var(--pt-h);
          overflow: hidden;
          background: #1a3e4b;
          border-top: 1px solid #80603D;
          border-bottom: 1px solid #80603D;
          box-shadow: 0 2px 8px rgba(59, 41, 32, 0.18);
        }

        .pt-gold-top {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          z-index: 3;
          background: linear-gradient(
            90deg,
            transparent,
            #E4C47A,
            transparent
          );
        }

        .pt-gold-bottom {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 55px;
          height: 1px;
          z-index: 3;
          background: #D4AF37;
        }

        .pt-viewport {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          display: flex;
          align-items: center;

          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 20px,
            #000 calc(100% - 12px),
            transparent
          );

          mask-image: linear-gradient(
            to right,
            transparent,
            #000 20px,
            #000 calc(100% - 12px),
            transparent
          );
        }

        .pt-track {
          display: flex;
          align-items: center;
          width: max-content;
          flex-shrink: 0;
          will-change: transform;
          animation: ptScroll var(--pt-speed) linear infinite;
        }

        .pt-bar:hover .pt-track,
        .pt-bar:active .pt-track {
          animation-play-state: paused;
        }

        @keyframes ptScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .pt-group {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          flex-shrink: 0;
          width: max-content;
          min-width: max-content;
        }

        .pt-chip {
          display: inline-flex;
          align-items: center;
          gap: var(--pt-gap);
          direction: rtl;
          white-space: nowrap;
          flex-shrink: 0;
          margin: 2px 0;
          padding: 0 var(--pt-pad);
          background: #513A2B;
          border: 1px solid #80603D;
          border-radius: 6px;
          transition: background .25s ease, border-color .25s ease;
        }

        .pt-name {
          font-family: ${font};
          color: #E8D4A5;
          font-size: var(--pt-name);
          line-height: var(--pt-name-lh);
        }

        .pt-time {
          direction: ltr;
          font-family: Arial, Helvetica, sans-serif;
          color: #FFF8E9;
          font-size: var(--pt-time);
          font-weight: 700;
          letter-spacing: 0.2px;
        }

        .pt-next {
          background: #D4AF37;
          border-color: #F5DE9B;
          box-shadow: 0 2px 8px rgba(212, 175, 55, 0.25);
        }

        .pt-next .pt-name,
        .pt-next .pt-time {
          color: #332218;
        }

        .pt-star {
          flex-shrink: 0;
          margin: 0 var(--pt-star-gap);
          color: #D4AF37;
          font-size: 9px;
        }

        .pt-label {
          position: relative;
          z-index: 2;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 5px;
          direction: rtl;
          padding: 0 7px;
          background: #302119;
          border-left: 1px solid #80603D;
        }

        .pt-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 23px;
          height: 23px;
          flex-shrink: 0;
          border-radius: 50%;
          font-size: 12px;
          background: #513A2B;
          border: 1px solid #B18B49;
        }

        .pt-label-text {
          display: none;
          font-family: ${font};
          color: #E4C47A;
          font-size: 15px;
          line-height: 24px;
          white-space: nowrap;
        }

        @media (min-width: 640px) {
          .pt-label {
            padding: 0 11px;
            gap: 7px;
          }

          .pt-icon {
            width: 25px;
            height: 25px;
          }

          .pt-label-text {
            display: block;
          }
        }

        .pt-loading {
          width: 100%;
          margin: 0;
          padding: 0 12px;
          text-align: center;
          direction: rtl;
          font-family: ${font};
          color: #E4C47A;
          font-size: 14px;
          line-height: var(--pt-h);
        }

        @media (prefers-reduced-motion: reduce) {
          .pt-track {
            animation: none;
          }

          .pt-viewport {
            overflow-x: auto;
            -webkit-mask-image: none;
            mask-image: none;
          }
        }
      `}</style>

      <div className="pt-bar">
        <span className="pt-gold-top" />

        <div className="pt-viewport">
          {prayerTimes ? (
            <div className="pt-track">
              <PrayerGroup
                times={prayerTimes}
                nextPrayer={nextPrayer}
              />

              <PrayerGroup
                times={prayerTimes}
                nextPrayer={nextPrayer}
                hidden
              />
            </div>
          ) : (
            <p className="pt-loading">
              نماز کے اوقات لوڈ ہو رہے ہیں...
            </p>
          )}
        </div>

        <div className="pt-label">
          <span className="pt-icon">🕌</span>
          <span className="pt-label-text">اوقاتِ نماز</span>
        </div>

        <span className="pt-gold-bottom" />
      </div>
    </div>
  );
}
