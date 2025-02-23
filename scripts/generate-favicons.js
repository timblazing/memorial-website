import sharp from 'sharp';

async function generateFavicons() {
  try {
    const source = 'public/Thumbnail.webp';
    
    // Generate apple-touch-icon (180x180)
    await sharp(source)
      .resize(180, 180, { fit: 'cover' })
      .toFormat('png')
      .toFile('public/apple-touch-icon.png');

    // Generate favicon-32x32.png
    await sharp(source)
      .resize(32, 32, { fit: 'cover' })
      .toFormat('png')
      .toFile('public/favicon-32x32.png');

    // Generate favicon-16x16.png
    await sharp(source)
      .resize(16, 16, { fit: 'cover' })
      .toFormat('png')
      .toFile('public/favicon-16x16.png');


    console.log('Favicon files generated successfully!');
  } catch (error) {
    console.error('Error generating favicons:', error);
  }
}

generateFavicons();
