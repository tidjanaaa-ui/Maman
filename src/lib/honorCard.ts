import { MOTHER_ROYAL_TITLE, MOTHER_TITLE } from '../data/content';

export function downloadHonorCardPng(): void {
  const width = 1200;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep velvety emerald background
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#071511');
  bg.addColorStop(0.5, '#0F261F');
  bg.addColorStop(1, '#06110E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft solar gold halo at top center
  const halo = ctx.createRadialGradient(width / 2, 260, 20, width / 2, 260, 420);
  halo.addColorStop(0, 'rgba(242, 216, 155, 0.24)');
  halo.addColorStop(0.55, 'rgba(212, 175, 99, 0.08)');
  halo.addColorStop(1, 'rgba(6, 17, 14, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // Delicate double gold frame
  ctx.strokeStyle = 'rgba(212, 175, 99, 0.8)';
  ctx.lineWidth = 3;
  ctx.strokeRect(64, 64, width - 128, height - 128);

  ctx.strokeStyle = 'rgba(242, 216, 155, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(86, 86, width - 172, height - 172);

  // Corner botanical dots
  const corners = [
    [118, 118],
    [width - 118, 118],
    [118, height - 118],
    [width - 118, height - 118],
  ];
  ctx.fillStyle = '#D4AF63';
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Painted crescent moon emblem
  ctx.save();
  ctx.translate(width / 2, 250);
  ctx.fillStyle = '#F2D89B';
  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0B1E18';
  ctx.beginPath();
  ctx.arc(20, -14, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Header caption
  ctx.textAlign = 'center';
  ctx.fillStyle = '#D4AF63';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('CARTE D’HONNEUR  ·  2027', width / 2, 390);

  // Mother title
  ctx.fillStyle = '#FBF7EF';
  ctx.font = '500 92px "Playfair Display", Georgia, serif';
  ctx.fillText(MOTHER_TITLE, width / 2, 525);

  ctx.fillStyle = '#F2D89B';
  ctx.font = 'italic 34px "EB Garamond", Georgia, serif';
  ctx.fillText(MOTHER_ROYAL_TITLE, width / 2, 588);

  // Fine horizontal divider
  const rule = ctx.createLinearGradient(320, 648, 880, 648);
  rule.addColorStop(0, 'rgba(212,175,99,0)');
  rule.addColorStop(0.5, 'rgba(212,175,99,0.85)');
  rule.addColorStop(1, 'rgba(212,175,99,0)');
  ctx.strokeStyle = rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(320, 648);
  ctx.lineTo(880, 648);
  ctx.stroke();

  // Poetic dedication lines (collective nous voice + Muslim prayers)
  const lines = [
    'Pour tout ce que tu as bâti en silence,',
    'pour tes douas discrets, ta force digne',
    'et chaque sacrifice que nous voyons tous.',
    '',
    'En cette année 2027, notre parole est gravée :',
    'un jour viendra, inchaAllah, où nous t’élèverons',
    'et ferons de toi la plus belle, la plus fière',
    'et la plus heureuse des mères. Amine.',
  ];

  ctx.fillStyle = '#F3ECDD';
  ctx.font = '36px "EB Garamond", Georgia, serif';
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 756 + idx * 58);
  });

  // Closing blessing
  ctx.fillStyle = '#D4AF63';
  ctx.font = 'italic 32px "EB Garamond", Georgia, serif';
  ctx.fillText('Qu’Allah te préserve, maman.', width / 2, 1280);

  // Handwritten signature
  ctx.fillStyle = '#F2D89B';
  ctx.font = '76px "Alex Brush", cursive';
  ctx.fillText('Avec tout notre amour', width / 2, 1390);

  ctx.fillStyle = 'rgba(243, 236, 221, 0.65)';
  ctx.font = '500 18px "DM Sans", sans-serif';
  ctx.fillText('DE LA PART DE TES FILS  ·  2027', width / 2, 1468);

  const link = document.createElement('a');
  link.download = 'carte-honneur-maman-2027.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
