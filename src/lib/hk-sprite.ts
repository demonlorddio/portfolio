/**
 * Hollow Knight sprite sheet frame position calculator.
 *
 * Frames are arranged in a row-major grid. Given a frame index,
 * number of columns, and source frame size (in px), returns inline
 * style values for CSS custom properties used by .hk-sprite-clip.
 *
 * Usage:
 *   const style = hkSpriteProps(72, 6, 32, '32px', "url('/path/to/sheet.png')", 14);
 *   <div className="hk-sprite-clip" style={style} />
 */

export type HkSpriteStyle = React.CSSProperties & {
  '--hk-sheet'?: string;
  '--hk-cols'?: number;
  '--hk-rows'?: number;
  '--hk-frame'?: number;
  '--hk-size'?: string;
  '--hk-src-size'?: string;
  '--hk-bgp-x'?: string;
  '--hk-bgp-y'?: string;
};

/**
 * Build inline style for a Hollow Knight sprite sheet frame.
 *
 * @param frame     — row-major frame index (0 = top-left)
 * @param cols      — number of columns in the sprite sheet grid
 * @param srcSize   — actual pixel size of each frame in the source sheet (e.g. 32)
 * @param displaySize — CSS display size of the element (e.g. '20px', '32px')
 * @param sheetUrl  — URL of the sprite sheet image
 * @param rows      — total number of rows in the grid (for background-size calc)
 */
export function hkSpriteStyle(
  frame: number,
  cols: number,
  srcSize: number,
  displaySize: string,
  sheetUrl: string,
  rows: number,
): HkSpriteStyle {
  const col = frame % cols;
  const row = Math.floor(frame / cols);
  return {
    '--hk-sheet': `url('${sheetUrl}')`,
    '--hk-cols': cols,
    '--hk-rows': rows,
    '--hk-frame': frame,
    '--hk-size': displaySize,
    '--hk-src-size': `${srcSize}px`,
    '--hk-bgp-x': `${-col * srcSize}px`,
    '--hk-bgp-y': `${-row * srcSize}px`,
  };
}
