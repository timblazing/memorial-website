import React, { useState } from 'react';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Download from "yet-another-react-lightbox/plugins/download";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { Images } from 'lucide-react';

// Get valid photo numbers (0-63, excluding 50 which is a .mov file)
const VALID_PHOTO_NUMBERS = [
  0, 1, 2, 3, 4,
  10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
  20, 21, 22, 23, 24, 25, 26, 27, 28, 29,
  30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
  40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
  51, 52, 53, 54, 55, 56, 57, 58, 59,
  60, 61, 62, 63
];

// Create photos array with the required format for lightbox
const photos = VALID_PHOTO_NUMBERS.map((num) => {
  // Special case for photo 63 which includes .heic in filename
  const filename = num === 63 ? '63.heic' : num;
  return {
    src: `/photos/${filename}.webp`,
    thumbnail: `/photos/${filename}-thumb.webp`,
    download: `/photos/${filename}.jpg`, // High quality JPG for downloads
  };
});

export default function PhotoGrid() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-center gap-2 px-3 lg:px-6 py-2 lg:py-3 text-white rounded-lg transition-colors hover:opacity-85 min-w-[160px]"
        style={{ backgroundColor: '#A9593CFF' }}
      >
        <Images className="w-5 h-5" />
        Photo Gallery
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
