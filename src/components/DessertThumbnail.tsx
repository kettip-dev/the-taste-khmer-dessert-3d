import React from 'react';
import { ContainerTypeId, DessertId } from '../types';

interface DessertThumbnailProps {
  id: DessertId;
  className?: string;
}

/**
 * Custom top-down boutique illustrations for every Khmer dessert in the catalog,
 * matching the 3D models and traditional sample platters.
 */
export const DessertThumbnail: React.FC<DessertThumbnailProps> = ({
  id,
  className = 'h-12 w-12',
}) => {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E8DCE4] bg-gradient-to-br from-[#FCF9FB] to-[#F2E9F0] shadow-inner ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
        <defs>
          <filter id="softShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" floodColor="#2B1B26" floodOpacity="0.18" />
          </filter>
        </defs>

        {id === 'jelly-rose' && (
          <g filter="url(#softShadow)">
            {/* Outer rose petals */}
            {[0, 51, 102, 154, 205, 257, 308].map((deg, i) => (
              <ellipse
                key={i}
                cx="32"
                cy="18"
                rx="9.5"
                ry="11"
                fill={i % 2 === 0 ? '#F497B3' : '#F8B2C7'}
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
            {/* Middle spiral petals */}
            {[25, 97, 169, 241, 313].map((deg, i) => (
              <ellipse
                key={i}
                cx="32"
                cy="24"
                rx="7"
                ry="8"
                fill={i % 2 === 0 ? '#FCD4E0' : '#F6A5BE'}
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
            {/* Rosebud center */}
            <circle cx="32" cy="32" r="6.5" fill="#EE769B" />
            <path
              d="M29 31 C30 28, 35 28, 35 32 C35 35, 30 35, 31 32"
              fill="none"
              stroke="#FFE6EE"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        )}

        {id === 'lotus-jelly' && (
          <g filter="url(#softShadow)">
            {/* 8 outer pointed lotus petals */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <path
                key={i}
                d="M32 9 C37 16, 38 24, 32 32 C26 24, 27 16, 32 9 Z"
                fill={i % 2 === 0 ? '#9784CA' : '#EDE8F8'}
                stroke="#7E6BB4"
                strokeWidth="0.6"
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
            {/* Inner petals */}
            {[22, 67, 112, 157, 202, 247, 292, 337].map((deg, i) => (
              <path
                key={i}
                d="M32 16 C35 21, 36 26, 32 32 C28 26, 29 21, 32 16 Z"
                fill={i % 2 === 0 ? '#F6F3FC' : '#B7A7E0'}
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
            {/* Golden lotus pod center */}
            <circle cx="32" cy="32" r="7.5" fill="#E8E1F7" stroke="#A695D4" strokeWidth="1" />
            <circle cx="32" cy="32" r="4.8" fill="#E5CE59" />
            <circle cx="30.5" cy="30.5" r="0.9" fill="#B59B2C" />
            <circle cx="33.8" cy="31" r="0.9" fill="#B59B2C" />
            <circle cx="32" cy="34" r="0.9" fill="#B59B2C" />
          </g>
        )}

        {id === 'jackfruit-rice' && (
          <g filter="url(#softShadow)">
            {/* Bright golden jackfruit pocket */}
            <rect
              x="10"
              y="18"
              width="44"
              height="28"
              rx="13"
              fill="#F4C737"
              stroke="#D8A319"
              strokeWidth="1.2"
            />
            {/* Emerald pandan sticky rice filling */}
            <rect x="16" y="24" width="32" height="16" rx="8" fill="#439649" />
            {/* Sticky rice grain highlights */}
            <circle cx="22" cy="30" r="1.4" fill="#82CC86" />
            <circle cx="27" cy="34" r="1.4" fill="#82CC86" />
            <circle cx="37" cy="30" r="1.4" fill="#82CC86" />
            <circle cx="42" cy="34" r="1.4" fill="#82CC86" />
            {/* Golden Foi Thong strands on top */}
            <path
              d="M21 31 C25 26, 31 36, 35 29 C38 25, 42 35, 44 31"
              fill="none"
              stroke="#F7A818"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M23 34 C28 30, 33 37, 39 32"
              fill="none"
              stroke="#FFD059"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {id === 'foi-thong' && (
          <g filter="url(#softShadow)">
            {/* Banana leaf cup */}
            <circle cx="32" cy="32" r="21" fill="#2A6333" stroke="#1E4B25" strokeWidth="1.4" />
            <circle cx="32" cy="32" r="17.5" fill="#377A41" />
            {/* Golden spun egg-yolk nest */}
            <circle cx="32" cy="32" r="13.5" fill="#F09E12" />
            <path
              d="M22 30 C25 22, 39 22, 42 30 C44 37, 36 44, 28 42 C21 40, 21 32, 27 28 C33 25, 39 30, 37 36 C35 40, 28 39, 28 34"
              fill="none"
              stroke="#FFD466"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M25 35 C28 27, 37 26, 39 34"
              fill="none"
              stroke="#E28408"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        )}

        {id === 'thong-yod' && (
          <g filter="url(#softShadow)">
            {/* Banana leaf cup */}
            <circle cx="32" cy="32" r="21" fill="#2A6333" stroke="#1E4B25" strokeWidth="1.4" />
            <circle cx="32" cy="32" r="17.5" fill="#377A41" />
            {/* Cluster of glossy golden teardrops */}
            {[
              [24, 27],
              [40, 27],
              [26, 39],
              [38, 39],
              [32, 32],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="6.8" fill="#F0A014" stroke="#D17E08" strokeWidth="0.9" />
                <circle cx={cx - 2} cy={cy - 2} r="2" fill="#FFE08A" opacity="0.85" />
              </g>
            ))}
          </g>
        )}

        {id === 'tako-cup' && (
          <g filter="url(#softShadow)">
            {/* Square folded pandan-leaf boat */}
            <rect
              x="12"
              y="12"
              width="40"
              height="40"
              rx="8"
              fill="#24572C"
              stroke="#193F1F"
              strokeWidth="1.4"
            />
            {/* Snowy coconut cream top */}
            <rect x="17" y="17" width="30" height="30" rx="5.5" fill="#FCF9F2" />
            {/* Glossy highlight */}
            <path
              d="M21 22 H34"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.9"
            />
            {/* Golden sweet-corn dot */}
            <circle cx="32" cy="32" r="4.6" fill="#F1BD2B" stroke="#D99B16" strokeWidth="0.8" />
            <circle cx="30.6" cy="30.6" r="1.3" fill="#FFF0A8" />
          </g>
        )}

        {(id === 'pandan-flower' || id === 'mango-flower' || id === 'sesame-flower') && (
          <g filter="url(#softShadow)">
            {/* Pastry square base */}
            <rect
              x="12"
              y="12"
              width="40"
              height="40"
              rx="7"
              fill={
                id === 'pandan-flower'
                  ? '#3D9249'
                  : id === 'mango-flower'
                    ? '#E8A524'
                    : '#242427'
              }
              stroke={
                id === 'pandan-flower'
                  ? '#2B6E34'
                  : id === 'mango-flower'
                    ? '#C78512'
                    : '#121214'
              }
              strokeWidth="1.2"
            />
            {/* Toasted white sesame seeds for black sesame square */}
            {id === 'sesame-flower' &&
              [
                [18, 18],
                [46, 18],
                [18, 46],
                [46, 46],
                [32, 16],
                [16, 32],
                [48, 32],
                [32, 48],
              ].map(([x, y], i) => (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx="2.1"
                  ry="1.1"
                  fill="#F7F0E0"
                  transform={`rotate(${i * 38} ${x} ${y})`}
                />
              ))}

            {/* 5-petal white & pink Khmer blossom on top */}
            {[0, 72, 144, 216, 288].map((deg, i) => (
              <ellipse
                key={i}
                cx="32"
                cy="23"
                rx="4.6"
                ry="6.2"
                fill="#FFFDF9"
                stroke="#ECDCE4"
                strokeWidth="0.6"
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
            <circle cx="32" cy="32" r="4.8" fill="#F27BA0" />
            <circle cx="30.8" cy="30.8" r="1.4" fill="#FFD6E3" />
          </g>
        )}

        {id === 'plae-ai-cup' && (
          <g filter="url(#softShadow)">
            {/* Banana leaf cup */}
            <circle cx="32" cy="32" r="21" fill="#2A6333" stroke="#1E4B25" strokeWidth="1.4" />
            <circle cx="32" cy="32" r="17.5" fill="#377A41" />
            {/* Pandan rice ball */}
            <circle cx="32" cy="32" r="12.5" fill="#78BA71" />
            {/* Snowy shredded coconut threads */}
            {[
              'M22 28 Q28 23 36 26',
              'M21 33 Q31 28 42 32',
              'M24 38 Q33 34 41 37',
              'M27 23 Q34 31 29 41',
              'M35 23 Q31 32 38 40',
            ].map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke="#FFFDF9"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};

interface ContainerThumbnailProps {
  id: ContainerTypeId;
  className?: string;
}

/**
 * Custom top-down boutique illustrations for the 3 platter shapes
 * (Round Leaf-Crown, Heart Leaf-Crown, and Royal Gold Gift Box).
 */
export const ContainerThumbnail: React.FC<ContainerThumbnailProps> = ({
  id,
  className = 'h-11 w-11',
}) => {
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E8DCE4] bg-gradient-to-br from-[#FCF9FB] to-[#F2E9F0] shadow-inner ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-10 w-10" aria-hidden="true">
        {id === 'round-crown' && (
          <g>
            {/* Outer blush-pink ceremonial rim with gold border */}
            <circle cx="32" cy="32" r="24" fill="#E6B4C0" stroke="#D4AF5A" strokeWidth="1.6" />
            {/* Folded banana-leaf crown points around circle */}
            {Array.from({ length: 16 }).map((_, i) => (
              <polygon
                key={i}
                points="32,7 35.8,14 28.2,14"
                fill="#1D4B26"
                transform={`rotate(${i * 22.5} 32 32)`}
              />
            ))}
            {/* Fresh emerald banana-leaf center */}
            <circle cx="32" cy="32" r="18" fill="#2D6A37" stroke="#22522A" strokeWidth="1" />
            {/* Subtle leaf midrib */}
            <line x1="17" y1="32" x2="47" y2="32" stroke="#42874C" strokeWidth="1.2" opacity="0.65" />
          </g>
        )}

        {id === 'heart-crown' && (
          <g>
            {/* Outer cream-gold heart silhouette */}
            <path
              d="M32 54 C14 42, 8 30, 10 21 C12 13, 22 10, 29 17 L32 20 L35 17 C42 10, 52 13, 54 21 C56 30, 50 42, 32 54 Z"
              fill="#1E4D27"
              stroke="#D8B15B"
              strokeWidth="2"
            />
            {/* Inner emerald banana-leaf heart */}
            <path
              d="M32 49 C18 39, 13 29, 15 22 C16.5 16.5, 23 14.5, 29 20 L32 23 L35 20 C41 14.5, 47.5 16.5, 49 22 C51 29, 46 39, 32 49 Z"
              fill="#2E6B38"
            />
            {/* Tiny golden bow at bottom tip */}
            <circle cx="32" cy="54" r="2.6" fill="#D8B15B" />
            <ellipse cx="27.5" cy="54.5" rx="3.4" ry="1.8" fill="#E7C675" transform="rotate(-15 27.5 54.5)" />
            <ellipse cx="36.5" cy="54.5" rx="3.4" ry="1.8" fill="#E7C675" transform="rotate(15 36.5 54.5)" />
          </g>
        )}

        {id === 'luxury-box' && (
          <g>
            {/* Deep royal-emerald gift box with brushed gold frame */}
            <rect
              x="11"
              y="11"
              width="42"
              height="42"
              rx="6"
              fill="#16392B"
              stroke="#D4AF5A"
              strokeWidth="2.6"
            />
            <rect x="16" y="16" width="32" height="32" rx="3" fill="#1F4D3B" />
            {/* Gold interior grid dividers */}
            <line x1="32" y1="16" x2="32" y2="48" stroke="#D4AF5A" strokeWidth="1.5" />
            <line x1="16" y1="32" x2="48" y2="32" stroke="#D4AF5A" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
};
