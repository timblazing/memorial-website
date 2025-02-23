import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function cleanupImages() {
    try {
        console.log('Starting image cleanup...');
        const photosDir = path.join(process.cwd(), 'public/photos');
        const files = fs.readdirSync(photosDir);
        
        // Keep track of deleted files
        let deletedCount = 0;
        
        for (const file of files) {
            // Skip .DS_Store
            if (file === '.DS_Store') continue;
            
            // Keep only .jpg, .webp, -thumb.webp, and 50.mov files
            const isNeeded = 
                file.endsWith('.jpg') || 
                file.endsWith('-thumb.webp') ||
                (file.endsWith('.webp') && !file.includes('-thumb')) ||
                file === '50.mov';
            
            if (!isNeeded) {
                fs.unlinkSync(path.join(photosDir, file));
                console.log(`Deleted: ${file}`);
                deletedCount++;
            }
        }
        
        console.log(`Cleanup complete! Deleted ${deletedCount} files`);
    } catch (err) {
        console.error('Error during cleanup:', err.message);
        process.exit(1);
    }
}

// Run the cleanup
cleanupImages().catch(console.error);
