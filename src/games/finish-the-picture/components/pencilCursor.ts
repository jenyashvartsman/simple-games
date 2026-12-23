import { colors } from '@/shared/theme/theme';

/** Where the tip of the pencil is in its image, in px. This is where a Line is drawn. */
const tip = { x: 5, y: 67 };

/** The pencil of the game picture, with an outline so it stands out on the white Sheet. */
const pencil = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72">
<g transform="translate(${tip.x} ${tip.y}) rotate(38) scale(0.42)">
<path d="M0 0L-15 -34V-163Q-15 -172 -6 -172H6Q15 -172 15 -163V-34Z" fill="#FFD23F" stroke="${colors.ink}" stroke-width="14" stroke-linejoin="round"/>
<path d="M0 0L-15 -34H15Z" fill="#FFE3B0"/>
<path d="M0 0L-7 -16H7Z" fill="${colors.ink}"/>
<path d="M-15 -132V-150H15V-132Z" fill="#D5CEDC"/>
<path d="M-15 -150V-163Q-15 -172 -6 -172H6Q15 -172 15 -163V-150Z" fill="#FF9CC6"/>
</g></svg>`;

/** Mouse cursor for drawing, web only. Browsers that cannot show it use a crosshair. */
export const pencilCursor = `url("data:image/svg+xml,${encodeURIComponent(pencil)}") ${tip.x} ${tip.y}, crosshair`;
