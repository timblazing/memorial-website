import { useState, useEffect } from 'react';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Download from "yet-another-react-lightbox/plugins/download";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { Images } from 'lucide-react';

const photoCache = new Map<string, boolean>();

let cachedPhotos: Array<{ src: string }> | null = null;

const loadImageAsync = (src: string): Promise<boolean> => {
  if (photoCache.has(src)) {
    return Promise.resolve(photoCache.get(src)!);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      photoCache.set(src, true);
      resolve(true);
    };
    img.onerror = () => {
      photoCache.set(src, false);
      resolve(false);
    };
    img.src = src;
  });
};

export default function PhotoGrid() {
  const [isOpen, setIsOpen] = useState(false);
  const [photos, setPhotos] = useState<Array<{ src: string }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const findPhotos = async () => {
      if (cachedPhotos) {
        setPhotos(cachedPhotos);
        setLoading(false);
        return;
      }

      const photoExtensions = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'tiff'];
      const foundPhotos: Array<{ src: string }> = [];
      
      const possiblePaths: string[] = [];
      
      for (let i = 0; i <= 100; i++) {
        for (const ext of photoExtensions) {
          possiblePaths.push(`/photos/${i}.${ext}`);
        }
      }
      
      const commonNames = ['photo', 'image', 'pic', 'picture', 'img', 'thumbnail'];
      for (const name of commonNames) {
        for (const ext of photoExtensions) {
          possiblePaths.push(`/photos/${name}.${ext}`);
        }
      }
      
      const batchSize = 20;
      for (let i = 0; i < possiblePaths.length; i += batchSize) {
        const batch = possiblePaths.slice(i, i + batchSize);
        const batchPromises = batch.map(async (path) => {
          const exists = await loadImageAsync(path);
          return exists ? path : null;
        });
        
        const batchResults = await Promise.all(batchPromises);
        batchResults.forEach(path => {
          if (path) foundPhotos.push({ src: path });
        });
      }
      
      foundPhotos.sort((a, b) => {
        const getNumber = (path: string) => {
          const match = path.match(/\/(\d+)\./);
          return match ? parseInt(match[1], 10) : 999999;
        };
        return getNumber(a.src) - getNumber(b.src);
      });
      
      cachedPhotos = foundPhotos;
      
      setPhotos(foundPhotos);
      setLoading(false);
    };

    findPhotos();
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        disabled={loading || photos.length === 0}
        className="flex items-center justify-center gap-2 px-3 lg:px-6 py-2 lg:py-3 text-white rounded-lg transition-colors hover:opacity-85 min-w-[160px] disabled:opacity-50"
        style={{ backgroundColor: '#13213b' }}
      >
        <Images className="w-5 h-5" />
        {loading ? 'Loading Photos...' : `Photo Gallery (${photos.length})`}
      </button>

      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        slides={photos}
        plugins={[Fullscreen, Slideshow, Thumbnails, Zoom, Download]}
        animation={{ fade: 300 }}
        carousel={{ finite: true }}
        thumbnails={{ position: "bottom" }}
        zoom={{ maxZoomPixelRatio: 5 }}
        slideshow={{ delay: 5000 }}
      />
    </>
  );
}
