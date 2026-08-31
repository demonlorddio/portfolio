// ═══════════════════════════════════════════════════════════════════
// SPRITE FRAME CONFIGURATION
// Edit these values to adjust how sprites are cropped and displayed
// ═══════════════════════════════════════════════════════════════════

export const ELDERBUG_CONFIG = {
  // The sprite sheet image path
  spriteSheet: '/hollow-knight/spritepack%20-%20Elderbug-clean.png',
  
  // Total sprite sheet dimensions (pixels)
  sheetWidth: 729,
  sheetHeight: 556,
  
  // Each cell is one frame. The sheet is divided into a grid.
  cellWidth: 121,      // Width of each frame cell
  cellHeight: 130,     // Height of each frame cell (row 0)
  
  // Where the actual sprite content starts WITHIN each cell
  // Increase these to crop out borders/empty space from top/left
  contentOffsetX: 4,   // Pixels to skip from left edge of cell
  contentOffsetY: 9,   // Pixels to skip from top edge of cell
  
  // Size of the actual sprite content WITHIN each cell
  // The visible area will be this size, starting from contentOffset
  contentWidth: 90,    // Width of visible sprite content
  contentHeight: 120,  // Height of visible sprite content
  
  // Animation rows (which row index = which state)
  rows: {
    idleRight: { y: 0,   frames: 6 },  // Row 0: idle facing right
    idleLeft:  { y: 152, frames: 6 },  // Row 1: idle facing left
    turn:      { y: 334, frames: 4 },  // Row 2: turning animation
  },
  
  // How fast frames change (milliseconds per frame)
  idleFrameMs: 200,    // Slower = gentler idle
  turnFrameMs: 100,    // Faster = snappier turn
};

export const STAG_CONFIG = {
  spriteSheet: '/hollow-knight/spritepack%20-%20Old%20Stag-clean.png',
  
  sheetWidth: 4359,
  sheetHeight: 1933,
  
  cellWidth: 396,
  cellHeight: 307,
  
  contentOffsetX: 3,
  contentOffsetY: 0,
  contentWidth: 385,
  contentHeight: 245,
  
  rows: {
    idle: { y: 8,    frames: 11 },  // Row 0: idle (far from cursor)
    near: { y: 393,  frames: 11 },  // Row 1: near (cursor close)
    away: { y: 778,  frames: 11 },  // Row 2: away (transition)
  },
  
  idleFrameMs: 180,
  nearFrameMs: 120,
  awayFrameMs: 100,
  
  // Proximity detection (pixels from sprite center)
  nearThreshold: 200,
  awayThreshold: 400,
};
