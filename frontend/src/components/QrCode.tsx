import { trackStoreClick } from '../lib/api';

// Crisp deterministic SVG QR-style code for app download callouts
export function QrCode({ size = 112, placement = 'bottom_cta' }: { size?: number; placement?: string }) {
  const pattern = [
    '1111111010101111111',
    '1000001001001000001',
    '1011101010101011101',
    '1011101001101011101',
    '1011101011001011101',
    '1000001000101000001',
    '1111111010101111111',
    '0000000011000000000',
    '1011011101101101011',
    '0100100010010010100',
    '1101111011011101101',
    '0000000010100110010',
    '1111111011011010111',
    '1000001001100101001',
    '1011101010011101101',
    '1011101001110010110',
    '1011101011001101001',
    '1000001000101010110',
    '1111111010110110101',
  ];

  return (
    <button
      type="button"
      onClick={() => trackStoreClick('qr', placement)}
      className="bg-white p-2.5 rounded-2xl shadow-lg border border-white/20 hover:scale-105 transition-transform focus:outline-none"
      title="Scan to download MonkeySpend"
      aria-label="QR code to download MonkeySpend"
    >
      <svg width={size} height={size} viewBox="0 0 19 19" shapeRendering="crispEdges">
        <rect width="19" height="19" fill="#FFFFFF" />
        {pattern.map((row, y) =>
          row.split('').map((cell, x) =>
            cell === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#072217" /> : null
          )
        )}
      </svg>
    </button>
  );
}
