/* Deck Calculator — USA, Australia, Canada */
import { buildCalc } from '../calc-factory';

export const DECK_CALC = buildCalc({
  slug: 'deck-area-calculator', cat: 'structural', name: 'Deck Area & Materials Calculator', emoji: '🏡',
  desc: 'Calculate decking boards, joists, posts, and concrete footings for outdoor decks. Supports standard joist and post spacings.',
  formula: 'Deck Area = L×W. Joists = L/spacing + 1. Posts = (L/post_spacing +1) × (W/post_spacing +1).',
  fn: (i) => {
    const L = i.deck_length || 0;
    const W = i.deck_width || 0;
    const boardWidthM = ((i.board_width_in || 5.5) * 25.4) / 1000; // in → m
    const gapM = ((i.board_gap_in || 0.25) * 25.4) / 1000;
    const joistSpacingM = ((i.joist_spacing_in || 16) * 25.4) / 1000;
    const postSpacingM = ((i.post_spacing_ft || 6) * 0.3048);
    const stdBoardLenM = 2.44; // ~8ft standard

    const deckArea = L * W;

    // Decking boards
    const boardsAcross = Math.ceil(W / (boardWidthM + gapM));
    const boardsPerRow = Math.ceil(L / stdBoardLenM);
    const totalDeckingBoards = boardsAcross * boardsPerRow;
    const deckingLinearM = totalDeckingBoards * stdBoardLenM;

    // Joists
    const joistsCount = Math.ceil(L / joistSpacingM) + 1;

    // Posts
    const postRows = Math.ceil(L / postSpacingM) + 1;
    const postCols = Math.ceil(W / postSpacingM) + 1;
    const postsCount = postRows * postCols;

    // Concrete footings (300mm diameter, 600mm deep tube)
    const footingVolEach = Math.PI * Math.pow(0.15, 2) * 0.6; // m³
    const totalFootingVol = footingVolEach * postsCount;

    // Railing LF (perimeter minus one side for access)
    const railingM = L + 2 * W; // three sides

    return {
      deck_area: Math.round(deckArea * 100) / 100,
      decking_boards: totalDeckingBoards,
      decking_linear: Math.round(deckingLinearM * 100) / 100,
      joists_count: joistsCount,
      posts_count: postsCount,
      concrete_footings: Math.round(totalFootingVol * 1000) / 1000,
      railing_length: Math.round(railingM * 100) / 100,
    };
  },
  std: { US: { code: 'IRC R507', version: '2021' }, AU: { code: 'AS 1684', version: '2021' } },
  ins: [
    { id: 'deck_length', label: 'Deck Length', um: 'm', ui: 'ft' },
    { id: 'deck_width', label: 'Deck Width', um: 'm', ui: 'ft' },
    { id: 'board_width_in', label: 'Board Width (actual, inches)', um: 'in', ui: 'in', req: false },
    { id: 'board_gap_in', label: 'Board Gap (inches)', um: 'in', ui: 'in', req: false },
    { id: 'joist_spacing_in', label: 'Joist Spacing (in OC)', um: 'in', ui: 'in', req: false },
    { id: 'post_spacing_ft', label: 'Post Spacing (ft OC)', um: 'ft', ui: 'ft', req: false },
  ],
  outs: [
    { id: 'deck_area', label: 'Deck Area', um: 'm²', ui: 'sqft', pri: true },
    { id: 'decking_boards', label: 'Decking Boards', um: 'pcs', ui: 'pcs' },
    { id: 'decking_linear', label: 'Decking (linear)', um: 'm', ui: 'ft' },
    { id: 'joists_count', label: 'Joists Needed', um: 'pcs', ui: 'pcs' },
    { id: 'posts_count', label: 'Support Posts', um: 'pcs', ui: 'pcs' },
    { id: 'concrete_footings', label: 'Footing Concrete', um: 'm³', ui: 'yd³' },
    { id: 'railing_length', label: 'Railing Length', um: 'm', ui: 'ft' },
  ],
  conf: 85, tol: 15, stdRef: 'IRC R507 / AS 1684',
  related: ['lumber-board-feet-calculator', 'footing-concrete-calculator'], next: ['lumber-board-feet-calculator'],
  faq: [
    { q: 'What is the standard joist spacing for a deck?', a: '16 inches on center is standard. 12″ OC for composite decking or heavy loads, 24″ OC only for very stiff materials.' },
    { q: 'How deep should deck post footings be?', a: 'Below the frost line in your area. Typically 36-48 inches in northern climates (US), 600mm minimum in Australia.' },
    { q: 'How many boards do I need for a 12×16 deck?', a: 'Approximately 50-55 standard 5.5″ × 8ft composite or treated lumber boards, depending on gap spacing.' },
  ],
  tests: [{ inputs: { deck_length: 4.88, deck_width: 3.66, joist_spacing_in: 16, post_spacing_ft: 6 }, expected: {} }],
});
