import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function processVideoThumbnail() {
    const thumbnailPath = path.join(process.cwd(), 'public/Thumbnail.jpg');
    if (fs.existsSync(thumbnailPath)) {
        const output = thumbnailPath.replace('.jpg', '');
        await sharp(thumbnailPath)
            .webp({ quality: 85 })
            .toFile(output + '.webp');
        console.log('Processed video thumbnail');
    }
}

async function processImages() {
    try {
        console.log('Starting image processing...');
        console.log('Output directory:', path.join(process.cwd(), 'public/photos'));
        const outputDir = path.join(process.cwd(), 'public/photos');
        const files = fs.readdirSync(outputDir).filter(f => 
            f.endsWith('.png') || 
            f.endsWith('.jpeg') || 
            (f.includes('.heic') && f.endsWith('.png'))
        );
        console.log(`Processing ${files.length} images...`);
        
        for (const file of files) {
            const input = path.join(outputDir, file);
            const output = path.join(outputDir, file
                .replace('.heic.png', '')  // Handle .heic.png case first
                .replace('.png', '')
                .replace('.jpeg', '')
            );
            
            // Convert to JPG first
            await sharp(input)
                .jpeg({ quality: 90 })
                .toFile(output + '.jpg');
            
            // Create WebP version
            await sharp(input)
                .webp({ quality: 80 })
                .toFile(output + '.webp');
            
            // Create thumbnail
            await sharp(input)
                .resize(400, null, { withoutEnlargement: true })
                .webp({ quality: 75 })
                .toFile(output + '-thumb.webp');
            
            console.log(`Processed ${file} to:`, {
                jpg: output + '.jpg',
                webp: output + '.webp',
                thumb: output + '-thumb.webp'
            });
        }
        console.log('Image processing complete!');
    } catch (err) {
        console.error('Error processing images:', err.message);
        console.error('Stack trace:', err.stack);
        process.exit(1);
    }
}

// Run the async functions
Promise.all([
    processImages(),
    processVideoThumbnail()
]).catch(err => {
    console.error('Failed to process images:', err);
    process.exit(1);
});
