import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

export const ElectricityScene01: React.FC = () => {
  const f = useCurrentFrame();
  const switchOn = interpolate(f, [18, 25], [0, 1], clamp);
  const lampOn = interpolate(f, [25, 38], [0, 1], clamp);
  const devicesOn = interpolate(f, [43, 58], [0, 1], clamp);
  const pulse = (f * 9) % 100;
  const handIn = interpolate(f, [5, 18, 29, 38], [0, 1, 1, 0], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: '#07162b'}}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:'absolute', inset:0}}>
        <defs>
          <radialGradient id="roomGlow">
            <stop offset="0%" stopColor="#ffd86a" stopOpacity="0.46"/>
            <stop offset="100%" stopColor="#ffd86a" stopOpacity="0"/>
          </radialGradient>
          <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="24"/>
          </filter>
          <filter id="smallGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="9"/>
          </filter>
        </defs>

        {/* Quiet room environment: all objects are clean 2D line art */}
        <rect x="24" y="35" width="1032" height="1845" rx="8" fill="none" stroke="#dceaf4" strokeWidth="3" opacity=".62"/>
        <path d="M24 900 H1056 M24 35 L170 0 H910 L1056 35" fill="none" stroke="#dceaf4" strokeWidth="3" opacity=".22"/>
        <path d="M24 35 V1880 M1056 35 V1880" stroke="#dceaf4" strokeWidth="3" opacity=".35"/>

        {/* Shelf, books, plant and framed wall art */}
        <path d="M70 555 H360 V580 H70 Z" fill="none" stroke="#e7f1f8" strokeWidth="4"/>
        <path d="M104 552 V500 M104 500 Q70 470 82 435 Q118 454 104 500 M104 490 Q135 446 165 452 Q157 487 104 490 M104 470 Q104 425 132 402 Q151 440 104 470" fill="none" stroke="#e7f1f8" strokeWidth="4" strokeLinecap="round"/>
        <path d="M225 550 V405 H254 V550 M263 550 V430 H290 V550 M299 550 V455 H323 V550" fill="none" stroke="#e7f1f8" strokeWidth="4"/>
        <rect x="80" y="680" width="245" height="210" fill="none" stroke="#e7f1f8" strokeWidth="4"/>
        <rect x="100" y="700" width="205" height="170" fill="none" stroke="#e7f1f8" strokeWidth="2" opacity=".7"/>
        <path d="M110 850 L170 790 L205 825 L242 785 L295 850" fill="none" stroke="#e7f1f8" strokeWidth="3" opacity=".7"/>

        {/* Door on the right wall */}
        <path d="M900 180 V1020 H1040 V180 Z" fill="none" stroke="#e7f1f8" strokeWidth="4"/>
        <path d="M930 210 V990 H1015 V210 Z" fill="none" stroke="#e7f1f8" strokeWidth="2" opacity=".5"/>
        <circle cx="985" cy="620" r="7" fill="#e7f1f8"/>

        {/* Ceiling pendant lamp */}
        <path d="M540 0 V230" stroke="#f1f6fa" strokeWidth="4"/>
        <path d="M510 230 Q540 195 570 230" fill="none" stroke="#f1f6fa" strokeWidth="4"/>
        <path d="M420 330 Q435 230 540 230 Q645 230 660 330 Q630 365 540 365 Q450 365 420 330 Z" fill="#0a1d33" stroke="#f1f6fa" strokeWidth="5"/>
        <path d="M430 330 Q540 360 650 330" fill="none" stroke="#f1f6fa" strokeWidth="3"/>
        <ellipse cx="540" cy="360" rx="115" ry="45" fill="url(#roomGlow)" opacity={lampOn}/>
        <circle cx="540" cy="350" r="34" fill="#ffe69a" opacity={lampOn} filter="url(#smallGlow)"/>
        <circle cx="540" cy="350" r="26" fill="#fff3c4" opacity={lampOn}/>
        <path d="M440 400 L365 580 M640 400 L715 580 M540 410 V620 M475 410 L430 535 M605 410 L650 535"
          stroke="#ffdf78" strokeWidth="5" strokeLinecap="round" opacity={lampOn * .8}/>

        {/* Soft illumination over the room turns on after the wall switch */}
        <ellipse cx="540" cy="890" rx="470" ry="520" fill="url(#roomGlow)" opacity={lampOn * .55}/>

        {/* Wall switch and reaching hand */}
        <rect x="815" y="760" width="105" height="160" rx="7" fill="#07162b" stroke="#f1f6fa" strokeWidth="5"/>
        <rect x="842" y="790" width="52" height="100" rx="5" fill="#0d2944" stroke="#f1f6fa" strokeWidth="3"/>
        <g transform={`translate(0 ${switchOn * 9})`}>
          <rect x="850" y={806 + switchOn * 30} width="36" height="45" rx="5" fill={switchOn ? '#ffe28a' : '#233b52'} stroke="#f1f6fa" strokeWidth="2"/>
        </g>
        <g opacity={handIn} stroke="#f1f6fa" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M1080 890 L1000 850 Q970 830 948 824 L900 820 Q888 820 890 834 Q892 846 908 849 L944 860 Q918 860 906 868 Q900 879 916 887 L952 900 Q932 902 930 915 Q934 930 958 932 L1005 950 L1080 985`}/>
          <path d="M945 824 Q934 800 947 792 Q960 787 968 804 L980 827"/>
        </g>

        {/* Desk and chair */}
        <path d="M65 1430 H900 V1490 H65 Z" fill="none" stroke="#f1f6fa" strokeWidth="5"/>
        <path d="M105 1490 V1875 M860 1490 V1875" stroke="#f1f6fa" strokeWidth="5"/>
        <path d="M90 1565 Q95 1500 165 1500 H330 Q400 1500 405 1565 V1875 H90 Z" fill="none" stroke="#dceaf4" strokeWidth="5" opacity=".75"/>

        {/* Laptop */}
        <path d="M340 1125 Q340 1095 370 1095 H625 Q655 1095 655 1125 V1400 H340 Z" fill="#091b30" stroke="#f1f6fa" strokeWidth="5"/>
        <rect x="360" y="1120" width="275" height="245" rx="5" fill="#0b2138" stroke="#dceaf4" strokeWidth="3"/>
        <rect x="370" y="1130" width="255" height="225" rx="3" fill="#ffe69a" opacity={devicesOn * .88}/>
        <path d="M310 1400 H685 L720 1430 H280 Z" fill="#091b30" stroke="#f1f6fa" strokeWidth="5"/>
        <path d="M450 1410 H550" stroke="#dceaf4" strokeWidth="3" opacity=".7"/>

        {/* Smartphone and charging cable */}
        <rect x="115" y="1200" width="145" height="235" rx="20" fill="#091b30" stroke="#f1f6fa" strokeWidth="5"/>
        <rect x="128" y="1220" width="119" height="190" rx="10" fill="#ffe69a" opacity={devicesOn * .88}/>
        <circle cx="188" cy="1420" r="5" fill="#f1f6fa"/>
        <path d="M188 1435 V1465 Q188 1510 250 1510 H285" fill="none" stroke="#f1f6fa" strokeWidth="5" strokeLinecap="round"/>
        <path d="M285 1510 Q315 1510 315 1485 V1460" fill="none" stroke="#f1f6fa" strokeWidth="5" strokeLinecap="round"/>

        {/* Wall outlet and plugged-in charger */}
        <rect x="760" y="1190" width="115" height="135" rx="7" fill="#07162b" stroke="#f1f6fa" strokeWidth="5"/>
        <rect x="785" y="1220" width="65" height="78" rx="5" fill="none" stroke="#dceaf4" strokeWidth="3"/>
        <path d="M805 1240 V1265 M830 1240 V1265" stroke="#f1f6fa" strokeWidth="5" strokeLinecap="round"/>
        <path d="M820 1298 V1350 Q820 1390 770 1390 H720" fill="none" stroke="#f1f6fa" strokeWidth="5" strokeLinecap="round"/>
        <rect x="795" y="1300" width="50" height="55" rx="8" fill="#f1f6fa" opacity=".95"/>
        <path d="M810 1355 V1370 M830 1355 V1370" stroke="#f1f6fa" strokeWidth="5" strokeLinecap="round"/>

        {/* Current pulses move along the visible charging lead once power is on */}
        <circle cx={315 + pulse * 3.6} cy="1485" r="7" fill="#79e9ff" opacity={devicesOn}/>
        <circle cx={820} cy={1350 - pulse * 1.2} r="6" fill="#79e9ff" opacity={devicesOn}/>

        {/* Small desk objects */}
        <path d="M710 1370 V1305 Q710 1285 735 1285 H770 Q795 1285 795 1305 V1370 Z" fill="none" stroke="#f1f6fa" strokeWidth="4"/>
        <path d="M795 1310 Q830 1305 830 1340 Q830 1370 795 1360" fill="none" stroke="#f1f6fa" strokeWidth="4"/>

        {/* Light state indicator: subtle yellow edge reflections */}
        <path d="M25 35 H1055" stroke="#ffe69a" strokeWidth="3" opacity={lampOn * .22}/>
      </svg>
    </AbsoluteFill>
  );
};
