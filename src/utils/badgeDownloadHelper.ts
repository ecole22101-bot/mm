import QRCode from 'qrcode';
import { ParticipantRecord } from '../offline/database';

/**
 * Safely load an image with fallback if CORS fails
 */
function loadImageSafely(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => {
      // In case cross-origin fails, resolve gracefully with null
      resolve(null);
    };
    img.src = src;
  });
}

/**
 * Helper to draw rounded rectangle safely on any canvas context
 */
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
  fillColor?: string | CanvasGradient,
  strokeColor?: string | CanvasGradient,
  lineWidth?: number
) {
  ctx.save();
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(x, y, width, height, radius);
  } else {
    // Fallback if roundRect is not supported
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
  }
  ctx.closePath();

  if (fillColor) {
    ctx.fillStyle = fillColor;
    ctx.fill();
  }
  if (strokeColor && lineWidth) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Generate a complete, luxury VIP Pass Badge as a high-res PNG (900 x 1320 px)
 */
export async function generateFullVIPBadgeDataUrl(participant: ParticipantRecord): Promise<string> {
  const width = 900;
  const height = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context not supported');

  // 1. Deep Royal Navy + Emerald Gradient Outer Card
  const outerGrad = ctx.createLinearGradient(0, 0, width, height);
  outerGrad.addColorStop(0, '#002f4d');
  outerGrad.addColorStop(0.35, '#004e7c');
  outerGrad.addColorStop(0.7, '#006097');
  outerGrad.addColorStop(1, '#007a52');
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Senegal Flag Ribbon Bar at top edge
  const stripeH = 10;
  ctx.fillStyle = '#00875a'; // Green
  ctx.fillRect(0, 0, width / 3, stripeH);
  ctx.fillStyle = '#ffcc00'; // Yellow
  ctx.fillRect(width / 3, 0, width / 3, stripeH);
  ctx.fillStyle = '#ba0030'; // Red
  ctx.fillRect((width / 3) * 2, 0, width / 3, stripeH);

  // 3. Top Banner Header (UNFPA Title)
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('NATIONS UNIES • UNFPA SÉNÉGAL', width / 2, 58);

  ctx.fillStyle = '#e2f1f8';
  ctx.font = 'bold 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('MARCHE CONNECTÉE POUR LES ODD 2026', width / 2, 86);

  // Top VIP Pass Gold Ribbon
  drawRoundedRect(ctx, width / 2 - 140, 102, 280, 28, 14, '#ffba4b', '#ffffff', 1.5);
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 13px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('★ PASS NUMÉRIQUE CITOYEN OFFICIEL ★', width / 2, 121);

  // 4. Main White Card Panel (Inner Floating Card)
  const cardX = 45;
  const cardY = 145;
  const cardW = width - 90;
  const cardH = height - 195;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28, '#ffffff');

  // Subtle Header Accent Bar inside the White Card
  const innerCardHeaderGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  innerCardHeaderGrad.addColorStop(0, '#f0f9ff');
  innerCardHeaderGrad.addColorStop(0.5, '#e0f2fe');
  innerCardHeaderGrad.addColorStop(1, '#f0fdf4');
  drawRoundedRect(ctx, cardX + 1, cardY + 1, cardW - 2, 240, 26, innerCardHeaderGrad);

  // 5. Participant Photo / Avatar
  const avatarCenterX = width / 2;
  const avatarCenterY = cardY + 72;
  const avatarRadius = 48;

  // Draw Avatar Outer Shadow / Glow
  ctx.save();
  ctx.beginPath();
  ctx.arc(avatarCenterX, avatarCenterY, avatarRadius + 4, 0, Math.PI * 2);
  ctx.fillStyle = '#006097';
  ctx.fill();
  ctx.restore();

  // Try loading avatar image
  const avatarImg = await loadImageSafely(
    participant.avatarUrl ||
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'
  );

  ctx.save();
  ctx.beginPath();
  ctx.arc(avatarCenterX, avatarCenterY, avatarRadius, 0, Math.PI * 2);
  ctx.clip();

  if (avatarImg) {
    ctx.drawImage(
      avatarImg,
      avatarCenterX - avatarRadius,
      avatarCenterY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2
    );
  } else {
    // Vector fallback initial
    ctx.fillStyle = '#004e7c';
    ctx.fillRect(
      avatarCenterX - avatarRadius,
      avatarCenterY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2
    );
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 44px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(participant.fullName?.charAt(0) || 'U', avatarCenterX, avatarCenterY);
  }
  ctx.restore();

  // Avatar Border Ring
  ctx.save();
  ctx.beginPath();
  ctx.arc(avatarCenterX, avatarCenterY, avatarRadius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Small Verified Badge icon on avatar
  const checkX = avatarCenterX + 34;
  const checkY = avatarCenterY + 34;
  ctx.save();
  ctx.beginPath();
  ctx.arc(checkX, checkY, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#00875a';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✓', checkX, checkY);
  ctx.restore();

  // 6. Participant Identity Text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 30px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText(participant.fullName, width / 2, cardY + 152);

  // ID Code Pill
  drawRoundedRect(ctx, width / 2 - 130, cardY + 168, 260, 32, 16, '#e0f2fe', '#bae6fd', 1.5);
  ctx.fillStyle = '#006097';
  ctx.font = 'bold 16px monospace, "Courier New", sans-serif';
  ctx.fillText(`ID CODE: ${participant.idCode}`, width / 2, cardY + 190);

  // Team & Region line
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  const teamDesc = `${participant.teamName || 'Équipe Dakar Jeunes'} • Région ${participant.region || 'Dakar'}`;
  ctx.fillText(teamDesc, width / 2, cardY + 224);

  // XP & Role Badge Pill
  drawRoundedRect(ctx, width / 2 - 160, cardY + 242, 320, 34, 17, '#fef3c7', '#fde68a', 1.5);
  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 14px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText(`⭐ ${participant.xp || 120} XP • AMBASSADEUR ODD`, width / 2, cardY + 264);

  // 7. Divider Line with decorative diamond
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 40, cardY + 295);
  ctx.lineTo(cardX + cardW - 40, cardY + 295);
  ctx.stroke();

  // 8. Generate High-Res QR Code
  const qrPayload = JSON.stringify({
    id: participant.id,
    code: participant.idCode,
    name: participant.fullName,
    region: participant.region,
    type: 'UNFPA_PASSPORT_TOKEN',
    xp: participant.xp,
  });

  const qrSize = 420;
  const qrDataUrl = await QRCode.toDataURL(qrPayload, {
    errorCorrectionLevel: 'H',
    width: qrSize,
    margin: 1.5,
    color: {
      dark: '#004e7c',
      light: '#ffffff',
    },
  });

  const qrImg = await loadImageSafely(qrDataUrl);

  // QR Code Frame Box
  const qrBoxX = width / 2 - 240;
  const qrBoxY = cardY + 315;
  const qrBoxW = 480;
  const qrBoxH = 480;

  // Subtle background & shadow for QR box
  drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxW, qrBoxH, 24, '#f8fafc', '#cbd5e1', 2);

  // 4 Stylized High-Tech Corner Brackets
  const bracketSize = 22;
  const bracketOffset = 12;
  const bColor = '#006097';
  ctx.strokeStyle = bColor;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';

  // Top-Left
  ctx.beginPath();
  ctx.moveTo(qrBoxX + bracketOffset, qrBoxY + bracketOffset + bracketSize);
  ctx.lineTo(qrBoxX + bracketOffset, qrBoxY + bracketOffset);
  ctx.lineTo(qrBoxX + bracketOffset + bracketSize, qrBoxY + bracketOffset);
  ctx.stroke();

  // Top-Right
  ctx.beginPath();
  ctx.moveTo(qrBoxX + qrBoxW - bracketOffset - bracketSize, qrBoxY + bracketOffset);
  ctx.lineTo(qrBoxX + qrBoxW - bracketOffset, qrBoxY + bracketOffset);
  ctx.lineTo(qrBoxX + qrBoxW - bracketOffset, qrBoxY + bracketOffset + bracketSize);
  ctx.stroke();

  // Bottom-Left
  ctx.beginPath();
  ctx.moveTo(qrBoxX + bracketOffset, qrBoxY + qrBoxH - bracketOffset - bracketSize);
  ctx.lineTo(qrBoxX + bracketOffset, qrBoxY + qrBoxH - bracketOffset);
  ctx.lineTo(qrBoxX + bracketOffset + bracketSize, qrBoxY + qrBoxH - bracketOffset);
  ctx.stroke();

  // Bottom-Right
  ctx.beginPath();
  ctx.moveTo(qrBoxX + qrBoxW - bracketOffset - bracketSize, qrBoxY + qrBoxH - bracketOffset);
  ctx.lineTo(qrBoxX + qrBoxW - bracketOffset, qrBoxY + qrBoxH - bracketOffset);
  ctx.lineTo(qrBoxX + qrBoxW - bracketOffset, qrBoxY + qrBoxH - bracketOffset - bracketSize);
  ctx.stroke();

  // Draw the QR Code image in the center
  if (qrImg) {
    ctx.drawImage(qrImg, width / 2 - qrSize / 2, qrBoxY + (qrBoxH - qrSize) / 2, qrSize, qrSize);
  }

  // Draw Center Logo / Avatar Badge inside the QR code
  const centerLogoSize = 88;
  const centerLogoX = width / 2 - centerLogoSize / 2;
  const centerLogoY = qrBoxY + qrBoxH / 2 - centerLogoSize / 2;

  // Center white cutout
  drawRoundedRect(
    ctx,
    centerLogoX - 4,
    centerLogoY - 4,
    centerLogoSize + 8,
    centerLogoSize + 8,
    centerLogoSize / 2 + 4,
    '#ffffff',
    '#006097',
    2.5
  );

  // Center avatar or UNFPA insignia
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, qrBoxY + qrBoxH / 2, centerLogoSize / 2, 0, Math.PI * 2);
  ctx.clip();
  if (avatarImg) {
    ctx.drawImage(avatarImg, centerLogoX, centerLogoY, centerLogoSize, centerLogoSize);
  } else {
    ctx.fillStyle = '#006097';
    ctx.fillRect(centerLogoX, centerLogoY, centerLogoSize, centerLogoSize);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🇺🇳', width / 2, qrBoxY + qrBoxH / 2);
  }
  ctx.restore();

  // 9. Scan Instructions below QR Code
  ctx.textAlign = 'center';
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 16px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('Présentez ce QR Code aux 17 checkpoints pour enregistrer vos points.', width / 2, cardY + 830);

  ctx.fillStyle = '#00875a';
  ctx.font = 'bold 15px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('✓ Badge Conforme & Validé Hors-Ligne (SDG Trek 2026)', width / 2, cardY + 858);

  // 10. Security Holographic Strip & Barcode Footer
  const secBoxY = cardY + 885;
  drawRoundedRect(ctx, cardX + 30, secBoxY, cardW - 60, 80, 16, '#f1f5f9', '#e2e8f0', 1);

  // Security Hash Code
  ctx.textAlign = 'left';
  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 11px monospace';
  ctx.fillText(`AUTH HASH: SHA256-${participant.id.slice(0, 12).toUpperCase()}•OFFLINE-TOKEN`, cardX + 50, secBoxY + 28);
  ctx.fillText(`ÉMIS LE: 05/08/2026 • DAKAR, SÉNÉGAL • VALIDITÉ: 48H`, cardX + 50, secBoxY + 48);
  ctx.fillText(`UNFPA-SN-SDG-2026-REG#${participant.idCode}`, cardX + 50, secBoxY + 68);

  // Mini decorative barcode lines on the right side of security box
  const bcX = cardX + cardW - 190;
  const bcY = secBoxY + 16;
  ctx.fillStyle = '#1e293b';
  const barPattern = [3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2, 4, 2, 1, 3];
  let curX = bcX;
  for (let i = 0; i < barPattern.length; i++) {
    const barW = barPattern[i];
    if (i % 2 === 0) {
      ctx.fillRect(curX, bcY, barW, 48);
    }
    curX += barW + 2;
  }

  // Card Outer Bottom Credit
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 13px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillText('Fonds des Nations Unies pour la Population • Bureau Sénégal', width / 2, height - 20);

  return canvas.toDataURL('image/png');
}

/**
 * Generate a standalone Ultra-HD QR Code with customized branding (1024 x 1024 px)
 */
export async function generateStandaloneHDQRCode(participant: ParticipantRecord): Promise<string> {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context not supported');

  // Clean White Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  // Outer Decorative Border Frame
  drawRoundedRect(ctx, 24, 24, size - 48, size - 48, 36, undefined, '#006097', 6);
  drawRoundedRect(ctx, 40, 40, size - 80, size - 80, 28, '#f8fafc', '#e2e8f0', 2);

  // Top Label
  ctx.textAlign = 'center';
  ctx.fillStyle = '#006097';
  ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('UNFPA SÉNÉGAL • PASS CITOYEN', size / 2, 85);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${participant.fullName} (${participant.idCode})`, size / 2, 118);

  // Generate QR
  const qrPayload = JSON.stringify({
    id: participant.id,
    code: participant.idCode,
    name: participant.fullName,
    region: participant.region,
    type: 'UNFPA_PASSPORT_TOKEN',
    xp: participant.xp,
  });

  const qrPixelSize = 720;
  const qrDataUrl = await QRCode.toDataURL(qrPayload, {
    errorCorrectionLevel: 'H',
    width: qrPixelSize,
    margin: 1,
    color: {
      dark: '#004e7c',
      light: '#ffffff',
    },
  });

  const qrImg = await loadImageSafely(qrDataUrl);
  if (qrImg) {
    ctx.drawImage(qrImg, size / 2 - qrPixelSize / 2, 150, qrPixelSize, qrPixelSize);
  }

  // Center Avatar in QR
  const avatarImg = await loadImageSafely(
    participant.avatarUrl ||
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop'
  );
  const centerSize = 140;
  const cx = size / 2;
  const cy = 150 + qrPixelSize / 2;

  drawRoundedRect(ctx, cx - centerSize / 2 - 8, cy - centerSize / 2 - 8, centerSize + 16, centerSize + 16, centerSize / 2 + 8, '#ffffff', '#006097', 4);

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, centerSize / 2, 0, Math.PI * 2);
  ctx.clip();
  if (avatarImg) {
    ctx.drawImage(avatarImg, cx - centerSize / 2, cy - centerSize / 2, centerSize, centerSize);
  } else {
    ctx.fillStyle = '#006097';
    ctx.fillRect(cx - centerSize / 2, cy - centerSize / 2, centerSize, centerSize);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText('🇺🇳', cx, cy + 18);
  }
  ctx.restore();

  // Bottom text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#00875a';
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('✓ SCANNEZ POUR VALIDER LE CHECKPOINT', size / 2, 930);

  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Événement National Marche Connectée ODD 2026', size / 2, 965);

  return canvas.toDataURL('image/png');
}
