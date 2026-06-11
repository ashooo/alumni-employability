import React from 'react';

interface PixelCharacterProps {
  gender: 'boy' | 'girl';
  state: 'student' | 'graduate' | 'professional';
  isWalking: boolean;
}

// ── PLP site colour palette ──────────────────────────────────────────────────
const SK  = '#f5cfa0'; // skin
const SKS = '#e09060'; // skin shadow
const GD  = '#065f46'; // gown dark  (site --primary light)
const GM  = '#0a7a55'; // gown mid
const GL  = '#0f9668'; // gown light
const GDK = '#043d2a'; // gown darkest
const AU  = '#eab308'; // gold bright
const AUM = '#ca8a04'; // gold mid
const BH  = '#1c1c2e'; // boy hair
const BHD = '#0f0f1e'; // boy hair dark
const GH  = '#3d1a00'; // girl hair
const GHM = '#5c2800'; // girl hair mid
const GHL = '#7a3810'; // girl hair light
const SD  = '#1e293b'; // shirt/pants dark
const SM  = '#334155'; // shirt/pants mid
const SH  = '#0f172a'; // shoe dark

export default function PixelCharacter({ gender, state, isWalking }: PixelCharacterProps) {
  const p = gender === 'boy' ? 'b' : 'g'; // unique prefix per gender

  return (
    <div className="relative select-none pointer-events-none" style={{ width: 148, height: 222 }}>
      {/* Scoped animation styles — keyframe names are shared but harmless duplicates */}
      <style>{`
        @keyframes pc-bob   { 0%,100%{transform:translateY(0)}       50%{transform:translateY(-2px)} }
        @keyframes pc-idle  { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-0.8px) rotate(0.4deg)} }
        @keyframes pc-lf    { 0%,100%{transform:rotate(22deg)}  50%{transform:rotate(-22deg)} }
        @keyframes pc-lb    { 0%,100%{transform:rotate(-18deg)} 50%{transform:rotate(18deg)} }
        @keyframes pc-af    { 0%,100%{transform:rotate(-13deg)} 50%{transform:rotate(13deg)} }
        @keyframes pc-ab    { 0%,100%{transform:rotate(11deg)}  50%{transform:rotate(-11deg)} }
        @keyframes pc-gsway { 0%,100%{transform:skewX(-1.5deg)} 50%{transform:skewX(2deg)} }
        @keyframes pc-hl    { 0%,100%{transform:rotate(-1.5deg)} 50%{transform:rotate(1.5deg)} }
        @keyframes pc-dip   { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-2px) rotate(2deg)} }

        .${p}-body  { transform-origin:14px 34px; animation:${isWalking ? 'pc-bob 0.36s infinite ease-in-out' : 'pc-idle 2.8s infinite ease-in-out'} }
        .${p}-lf    { transform-origin:14px 37px; animation:${isWalking ? 'pc-lf  0.36s infinite linear'     : 'none'} }
        .${p}-lb    { transform-origin:11px 37px; animation:${isWalking ? 'pc-lb  0.36s infinite linear'     : 'none'} }
        .${p}-af    { transform-origin:22px 23px; animation:${isWalking ? 'pc-af  0.36s infinite ease-in-out': 'pc-dip 2.2s infinite ease-in-out'} }
        .${p}-ab    { transform-origin: 6px 23px; animation:${isWalking ? 'pc-ab  0.36s infinite ease-in-out': 'none'} }
        .${p}-gsway { transform-origin:14px 38px; animation:${isWalking ? 'pc-gsway 0.36s infinite ease-in-out': 'none'} }
        .${p}-hl    { transform-origin:10px 12px; animation:${gender === 'girl' && isWalking ? 'pc-hl 0.36s infinite ease-in-out': 'none'} }
      `}</style>

      <svg
        viewBox="0 0 28 43"
        width={148}
        height={222}
        className="image-render-pixel overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Ground shadow */}
        <ellipse cx="14" cy="42" rx="9" ry="1.8" fill="rgba(0,0,0,0.14)" />

        <g className={`${p}-body`}>

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              GRADUATE  (matches reference: green gown, mortarboard, diploma)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {state === 'graduate' && (<>

            {/* ─── Girl flowing back hair (renders behind everything) ─── */}
            {gender === 'girl' && (
              <g className={`${p}-hl`}>
                <rect x="8"  y="9"  width="5" height="28" rx="2"   fill={GHM} />
                <rect x="8"  y="22" width="6" height="16" rx="2"   fill={GHL} />
                <rect x="9"  y="34" width="5" height="8"  rx="2.5" fill={GHL} />
              </g>
            )}

            {/* ─── Back leg ─── */}
            <g className={`${p}-lb`}>
              <rect x="10" y="38" width="4" height="4"   fill={gender === 'boy' ? '#1c2333' : GDK} />
              <rect x="9"  y="41" width="6" height="2.5" rx="0.5" fill={SH} />
            </g>

            {/* ─── Back arm (tucked under gown) ─── */}
            <g className={`${p}-ab`}>
              <rect x="5" y="23" width="4" height="12" rx="1.5" fill={GDK} />
              <rect x="5" y="34" width="3.5" height="3" rx="0.8" fill={SKS} />
            </g>

            {/* ─── Gown — upper body (static) ─── */}
            {/* Back collar panel */}
            <rect x="8"  y="20" width="6"  height="6" rx="0.5" fill={GDK} />
            {/* Front collar panel */}
            <polygon points="14,20 22,20 22,26 19,29 14,25" fill={GD} />
            {/* Gold V-trim on collar */}
            <polygon points="16,21 18,26 20,21" fill={AU} opacity="0.85" />
            <line x1="14" y1="20" x2="14" y2="25" stroke={AU} strokeWidth="0.9" />
            <line x1="22" y1="20" x2="19" y2="29" stroke={AU} strokeWidth="0.9" />
            {/* Gown main body — trapezoid flares wider toward hem */}
            <polygon points="7,26 22,26 26,41 4,41" fill={GD} />
            {/* Left (back) panel – darker for depth */}
            <polygon points="7,26 14,26 11,41 4,41"  fill={GDK} opacity="0.55" />
            {/* Right (front) highlight panel */}
            <polygon points="17,26 22,26 24,41 17,41" fill={GL}  opacity="0.30" />
            {/* Subtle fold lines */}
            <line x1="13" y1="28" x2="10" y2="40" stroke={GDK} strokeWidth="0.6" opacity="0.55" />
            <line x1="18" y1="27" x2="19" y2="40" stroke={GDK} strokeWidth="0.5" opacity="0.35" />
            {/* Gold hem band */}
            <polygon points="4,39.5 26,39.5 26,41 4,41" fill={AU} opacity="0.55" />
            {/* Narrow gold stripe above hem */}
            <polygon points="5,37.8 25,37.8 25,38.5 5,38.5" fill={AU} opacity="0.30" />

            {/* ─── Gown hem sway group ─── */}
            <g className={`${p}-gsway`}>
              <polygon points="4,41 26,41 27,43 3,43" fill={GD} />
              <polygon points="4,41 26,41 26,42 4,42" fill={AU} opacity="0.45" />
            </g>

            {/* ─── Front leg ─── */}
            <g className={`${p}-lf`}>
              <rect x="14" y="38" width="5"   height="4"   fill={gender === 'boy' ? '#2d3748' : GDK} />
              <rect x="13" y="41" width="7.5" height="2.5" rx="0.5" fill={gender === 'boy' ? '#111827' : '#1f1a2e'} />
            </g>

            {/* ─── Front arm + diploma ─── */}
            <g className={`${p}-af`}>
              {/* Sleeve */}
              <rect x="21" y="23" width="4"   height="12" rx="1.5" fill={GM} />
              {/* Gold cuff */}
              <rect x="20" y="33" width="5.5" height="1.5" fill={AU} />
              {/* Hand */}
              <rect x="21" y="34" width="3.5" height="3"   rx="0.7" fill={SK} />
              {/* Diploma — green book */}
              <rect x="24" y="26" width="5.5" height="8.5" rx="0.7" fill="#16a34a" />
              <rect x="24" y="26" width="2"   height="8.5" fill="#14532d" />
              <rect x="26.5" y="28"   width="2.5" height="0.8" fill={AU} opacity="0.9" />
              <rect x="26.5" y="29.8" width="2.5" height="0.8" fill={AU} opacity="0.9" />
              <rect x="26.5" y="31.5" width="1.8" height="0.8" fill={AU} opacity="0.7" />
            </g>

            {/* ─── Neck ─── */}
            <rect x="14" y="18" width="5" height="3" fill={SK} />

            {/* ─── Head (big chibi, side profile facing right) ─── */}
            <rect x="10" y="8"  width="14" height="13" rx="2.5" fill={SK} />
            {/* Ear */}
            <rect x="10" y="13" width="1.5" height="4"  rx="0.7" fill={SKS} />
            {/* Eye (right side, facing right) */}
            <rect x="20" y="12" width="2.5" height="2.5" fill="#1a1008" />
            <rect x="20.5" y="11.5" width="1" height="1" fill="#ffffff" />
            {/* Eyebrow */}
            <rect x="19.5" y="10.5" width="3.5" height="0.9" rx="0.3" fill={BH} />
            {/* Nose (profile) */}
            <rect x="23.5" y="15"   width="0.8" height="1"   fill="#c07040" />
            {/* Mouth (profile curve) */}
            <rect x="22" y="17.5" width="2.5" height="0.9" rx="0.4" fill="#d06050" />
            {/* Cheek blush */}
            <ellipse cx="22" cy="15.5" rx="1.8" ry="1" fill="#ffb3ba" opacity="0.55" />
            {/* Girl: eyelash */}
            {gender === 'girl' && (
              <rect x="19.5" y="11" width="3.5" height="0.7" rx="0.3" fill="#1c1c2e" />
            )}

            {/* ─── Hair ─── */}
            {gender === 'boy' ? (<>
              {/* Short black hair — side profile */}
              <rect x="9"  y="6"  width="15" height="7"  rx="2"   fill={BH} />
              <rect x="9"  y="9"  width="2"  height="5"  rx="0.5" fill={BHD} />
              <rect x="22" y="8"  width="2"  height="5"  rx="0.5" fill={BH} />
              {/* Spiky front locks */}
              <rect x="22" y="6"  width="2"  height="3"  rx="0.5" fill={BHD} />
              <rect x="20" y="5"  width="2"  height="3"  rx="0.5" fill={BH} />
            </>) : (<>
              {/* Front hair band (visible over mortarboard area) */}
              <rect x="9"  y="6"  width="15" height="6"  rx="2"   fill={GH} />
              <rect x="22" y="8"  width="2"  height="4"  rx="0.5" fill={GHM} />
              {/* Side swept fringe */}
              <rect x="21" y="5"  width="3"  height="4"  rx="0.5" fill={GH} />
            </>)}

            {/* ─── Mortarboard hat ─── */}
            {/* Skull cap */}
            <rect x="10" y="3"  width="12" height="5"  rx="1"   fill={GDK} />
            {/* Board — wide flat rectangle (side-profile view) */}
            <polygon points="3,2 25,2 25,4.5 3,4.5" fill={GD} />
            {/* Board top highlight */}
            <polygon points="3,2 25,2 25,2.8 3,2.8" fill={GL} opacity="0.6" />
            {/* Board underside */}
            <polygon points="3,4.5 25,4.5 25,5 3,5" fill={GDK} />
            {/* Gold button (centre of board) */}
            <rect x="13" y="1.5" width="2" height="2" rx="0.4" fill={AU} />
            {/* Tassel string (hangs from back-left of board) */}
            <path d="M 4 3.5 Q 2.5 6 2.5 10 L 2 15" stroke={AU}  strokeWidth="0.8" fill="none" strokeLinecap="round" />
            {/* Tassel knot */}
            <rect x="0.5" y="14" width="3.5" height="4"   rx="0.6" fill={AUM} />
            {/* Tassel fringe threads */}
            <line x1="1"   y1="18" x2="0.5" y2="21" stroke={AUM} strokeWidth="0.5" />
            <line x1="2"   y1="18" x2="2"   y2="21.5" stroke={AU}  strokeWidth="0.5" />
            <line x1="3"   y1="18" x2="3.5" y2="21" stroke={AUM} strokeWidth="0.5" />
          </>)}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              STUDENT  (casual school clothes, side profile)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {state === 'student' && (<>

            {/* Girl back hair */}
            {gender === 'girl' && (
              <g className={`${p}-hl`}>
                <rect x="8"  y="9"  width="4" height="22" rx="2"   fill={GHM} />
                <rect x="8"  y="22" width="5" height="12" rx="2"   fill={GHL} />
                <rect x="9"  y="32" width="4" height="6"  rx="2"   fill={GHL} />
              </g>
            )}

            {/* Backpack (back, left side visible) */}
            <rect x="6"  y="19" width="6"  height="10" rx="1"   fill="#1e293b" />
            <rect x="5"  y="20" width="1.5" height="8"          fill="#0f172a" />
            <rect x="7"  y="21" width="4"  height="6"  rx="0.5" fill="#334155" />
            <rect x="7.5" y="22" width="3" height="2"  rx="0.3" fill="#475569" />

            {/* Back leg */}
            <g className={`${p}-lb`}>
              {gender === 'boy'  ? (<>
                <rect x="10" y="32" width="4" height="8"   fill="#14532d" />
                <rect x="9"  y="39" width="6" height="3"   rx="0.5" fill={SH} />
              </>) : (<>
                <rect x="10" y="32" width="3" height="6"   fill={SK} />
                <rect x="10" y="37" width="3" height="2.5" fill="#ffffff" />
                <rect x="9"  y="39" width="5" height="3"   rx="0.5" fill="#be185d" />
              </>)}
            </g>

            {/* Back arm */}
            <g className={`${p}-ab`}>
              <rect x="6" y="19" width="3" height="8"  rx="1" fill={gender === 'boy' ? SD : '#334155'} />
              <rect x="6" y="26" width="3" height="4"  rx="0.8" fill={SK} />
            </g>

            {/* Torso */}
            {gender === 'boy' ? (<>
              {/* Dark school shirt */}
              <rect x="10" y="19" width="12" height="14" rx="1" fill={SD} />
              {/* Collar */}
              <polygon points="14,19 17,23 20,19" fill="#475569" />
              {/* Small logo patch */}
              <rect x="18" y="21" width="3"  height="2.5" rx="0.3" fill={GD} opacity="0.7" />
            </>) : (<>
              {/* Light top / school blouse */}
              <rect x="10" y="19" width="12" height="9" rx="1" fill="#f1f5f9" />
              <polygon points="14,19 17,23 20,19" fill="#e2e8f0" />
              <rect x="17" y="20" width="2"  height="6" fill="#cbd5e1" opacity="0.6" />
              {/* Green pleated skirt */}
              <polygon points="9,28 22,28 24,38 7,38" fill={GD} />
              <rect x="10" y="28" width="12" height="1.5" fill={GM} />
              {/* Skirt pleats */}
              <line x1="13" y1="29" x2="12" y2="37" stroke={GDK} strokeWidth="0.5" opacity="0.5" />
              <line x1="17" y1="29" x2="18" y2="37" stroke={GDK} strokeWidth="0.5" opacity="0.5" />
            </>)}

            {/* Front leg */}
            <g className={`${p}-lf`}>
              {gender === 'boy' ? (<>
                <rect x="14" y="32" width="5"   height="8" fill="#15803d" />
                <rect x="13" y="39" width="7"   height="3" rx="0.5" fill={SH} />
              </>) : (<>
                <rect x="14" y="32" width="3.5" height="6" fill={SK} />
                <rect x="14" y="37" width="3.5" height="2.5" fill="#ffffff" />
                <rect x="13" y="39" width="5.5" height="3"   rx="0.5" fill="#be185d" />
              </>)}
            </g>

            {/* Front arm + coffee mug */}
            <g className={`${p}-af`}>
              <rect x="21" y="19" width="3"   height="9" rx="1" fill={gender === 'boy' ? SD : '#f1f5f9'} />
              <rect x="21" y="27" width="3"   height="4" rx="0.8" fill={SK} />
              {/* Yellow coffee mug */}
              <rect x="23.5" y="24" width="4" height="5" rx="0.6" fill={AU} />
              <path d="M 27.5 25.5 Q 29 25.5 29 27.5 Q 29 29 27.5 29" stroke={AUM} strokeWidth="0.9" fill="none" />
              <rect x="24" y="23.5" width="4.5" height="0.9" fill={AUM} rx="0.2" />
            </g>

            {/* Neck */}
            <rect x="14" y="17" width="5" height="3" fill={SK} />

            {/* Head */}
            <rect x="10" y="7"  width="14" height="13" rx="2.5" fill={SK} />
            <rect x="10" y="13" width="1.5" height="4"  rx="0.7" fill={SKS} />
            <rect x="20" y="11" width="2.5" height="2.5" fill="#1a1008" />
            <rect x="20.5" y="10.5" width="1" height="1" fill="#ffffff" />
            <rect x="19.5" y="9.5" width="3.5" height="0.9" rx="0.3" fill={BH} />
            <rect x="23.5" y="14"   width="0.8" height="1" fill="#c07040" />
            <rect x="22" y="16.5" width="2.5" height="0.9" rx="0.4" fill="#d06050" />
            <ellipse cx="22" cy="14.5" rx="1.8" ry="1" fill="#ffb3ba" opacity="0.55" />
            {gender === 'girl' && (
              <rect x="19.5" y="10" width="3.5" height="0.7" rx="0.3" fill="#1c1c2e" />
            )}

            {/* Hair */}
            {gender === 'boy' ? (<>
              <rect x="9"  y="5"  width="15" height="7"  rx="2"   fill={BH} />
              <rect x="9"  y="9"  width="2"  height="5"  rx="0.5" fill={BHD} />
              <rect x="22" y="8"  width="2"  height="5"  rx="0.5" fill={BH} />
              <rect x="22" y="5"  width="2"  height="3"  rx="0.5" fill={BHD} />
              <rect x="20" y="4.5" width="2" height="3"  rx="0.5" fill={BH} />
              {/* Glasses (student boy) */}
              <rect x="19" y="10.5" width="5.5" height="0.6" fill="#64748b" />
              <rect x="13.5" y="10.5" width="5" height="0.6" fill="#64748b" />
              <rect x="13" y="9.5"  width="7"  height="2.5" rx="0.8" fill="none" stroke="#64748b" strokeWidth="0.5" />
              <rect x="19" y="9.5"  width="6"  height="2.5" rx="0.8" fill="none" stroke="#64748b" strokeWidth="0.5" />
            </>) : (<>
              <rect x="9"  y="5"  width="15" height="6" rx="2"   fill={GH} />
              <rect x="9"  y="8"  width="2"  height="5" rx="0.5" fill={GHM} />
              <rect x="22" y="7"  width="2"  height="4" rx="0.5" fill={GHM} />
              <rect x="21" y="5"  width="3"  height="4" rx="0.5" fill={GH} />
            </>)}
          </>)}

          {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
              PROFESSIONAL  (blazer + briefcase, side profile)
          ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
          {state === 'professional' && (<>

            {/* Girl back hair */}
            {gender === 'girl' && (
              <g className={`${p}-hl`}>
                <rect x="8"  y="9"  width="4" height="20" rx="2"   fill={GHM} />
                <rect x="8"  y="20" width="5" height="12" rx="2"   fill={GHL} />
              </g>
            )}

            {/* Back leg */}
            <g className={`${p}-lb`}>
              <rect x="10" y="32" width="4" height="9"   fill={SD} />
              <rect x="9"  y="40" width="6" height="3"   rx="0.5" fill={SH} />
            </g>

            {/* Back arm */}
            <g className={`${p}-ab`}>
              <rect x="6" y="19" width="3.5" height="9" rx="1" fill="#1e293b" />
              <rect x="6" y="27" width="3"   height="4" rx="0.8" fill={SK} />
            </g>

            {/* Torso — charcoal blazer */}
            <rect x="10" y="19" width="12" height="14" rx="1"   fill={SD} />
            {/* White shirt / lapels */}
            <polygon points="14,19 17,24 20,19" fill="#f8fafc" />
            {/* Emerald green tie (boy) / scarf (girl) */}
            {gender === 'boy'
              ? <rect x="16" y="20" width="2"   height="11" rx="0.4" fill={GD} />
              : <polygon points="16,20 14.5,26 17.5,26" fill={GD} />
            }
            {/* Pocket square */}
            <rect x="11" y="21" width="2"  height="1.5" rx="0.2" fill="#f8fafc" opacity="0.6" />

            {gender === 'girl' && (
              <polygon points="10,33 21,33 22,40 9,40" fill={SD} />
            )}

            {/* Front leg */}
            <g className={`${p}-lf`}>
              <rect x="14" y="32" width="5"   height="9" fill={SM} />
              <rect x="13" y="40" width="7.5" height="3" rx="0.5" fill={SH} />
            </g>

            {/* Front arm + briefcase */}
            <g className={`${p}-af`}>
              <rect x="21" y="19" width="3.5" height="9"  rx="1" fill="#1e293b" />
              <rect x="21" y="27" width="3"   height="4"  rx="0.8" fill={SK} />
              {/* Leather briefcase */}
              <rect x="23.5" y="22" width="6"   height="8"   rx="0.8" fill="#451a03" />
              <rect x="23.5" y="20" width="6"   height="2.5" rx="0.6" fill="#78350f" />
              <rect x="25"   y="19.5" width="3" height="1.5"          fill="#92400e" />
              <rect x="25.8" y="25"  width="1.4" height="1.4" rx="0.3" fill={AU} />
              <line x1="23.5" y1="26.5" x2="29.5" y2="26.5" stroke="#92400e" strokeWidth="0.5" />
            </g>

            {/* Neck */}
            <rect x="14" y="17" width="5" height="3" fill={SK} />

            {/* Head */}
            <rect x="10" y="7"  width="14" height="13" rx="2.5" fill={SK} />
            <rect x="10" y="13" width="1.5" height="4"  rx="0.7" fill={SKS} />
            <rect x="20" y="11" width="2.5" height="2.5" fill="#1a1008" />
            <rect x="20.5" y="10.5" width="1" height="1" fill="#ffffff" />
            <rect x="19.5" y="9.5" width="3.5" height="0.9" rx="0.3" fill={BH} />
            <rect x="23.5" y="14"   width="0.8" height="1" fill="#c07040" />
            <rect x="22" y="16.5" width="2.5" height="0.9" rx="0.4" fill="#d06050" />
            <ellipse cx="22" cy="14.5" rx="1.8" ry="1" fill="#ffb3ba" opacity="0.55" />
            {gender === 'girl' && (
              <rect x="19.5" y="10" width="3.5" height="0.7" rx="0.3" fill="#1c1c2e" />
            )}

            {/* Hair */}
            {gender === 'boy' ? (<>
              <rect x="9"  y="5"  width="15" height="7"  rx="2"   fill={BH} />
              <rect x="9"  y="9"  width="2"  height="5"  rx="0.5" fill={BHD} />
              <rect x="22" y="8"  width="2"  height="5"  rx="0.5" fill={BH} />
              <rect x="22" y="5"  width="2"  height="3"  rx="0.5" fill={BHD} />
            </>) : (<>
              <rect x="9"  y="5"  width="15" height="6"  rx="2"   fill={GH} />
              <rect x="9"  y="8"  width="2"  height="5"  rx="0.5" fill={GHM} />
              <rect x="22" y="7"  width="2"  height="4"  rx="0.5" fill={GHM} />
              <rect x="21" y="5"  width="3"  height="4"  rx="0.5" fill={GH} />
            </>)}
          </>)}

        </g>
      </svg>
    </div>
  );
}
