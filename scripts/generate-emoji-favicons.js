import sharp from 'sharp';

async function generateEmojiFavicons() {
  try {
    // Create SVG with emoji
    const svgBuffer = Buffer.from(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <text y=".9em" font-size="90" text-anchor="middle" x="50">💐</text>
      </svg>
    `);

    // Generate apple-touch-icon (180x180)
    await sharp(svgBuffer)
      .resize(180, 180)
      .toFormat('png')
      .toFile('public/apple-touch-icon.png');

    // Generate favicon-32x32.png
    await sharp(svgBuffer)
      .resize(32, 32)
      .toFormat('png')
      .toFile('public/favicon-32x32.png');

    // Generate favicon-16x16.png
    await sharp(svgBuffer)
      .resize(16, 16)
      .toFormat('png')
      .toFile('public/favicon-16x16.png');

    console.log('Emoji favicon files generated successfully!');
  } catch (error) {
    console.error('Error generating emoji favicons:', error);
  }
}

generateEmojiFavicons();
