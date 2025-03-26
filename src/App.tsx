import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import ReactPlayer from 'react-player';
import PhotoGrid from './components/PhotoGrid';
import { ExternalLink } from 'lucide-react';

// Add TypeScript declaration for Umami
declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, unknown>) => void;
    };
  }
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Track video play event
  const handleVideoPlay = () => {
    setIsPlaying(true);
    // Track video play event with Umami
    if (window.umami) {
      window.umami.track('Video Play');
    }
  };

  // Track button clicks
  const trackButtonClick = (buttonName: string) => {
    if (window.umami) {
      window.umami.track(`${buttonName} Click`);
    }
  };

  // Preload video in background
  useEffect(() => {
    const video = document.createElement('video');
    video.style.display = 'none';
    video.preload = 'auto';
    video.src = '/Video.mp4';
    document.body.appendChild(video);
    
    // Start loading but don't play
    video.load();
    
    return () => {
      document.body.removeChild(video);
    };
  }, []);

  return (
    <>
    {/* Inject Umami Tracking Script */}
    <Helmet>
      <script
        async
        src="https://umami.blasinga.me/script.js"
        data-website-id="17590675-aed5-442c-8cc0-78c6afd55282"
      ></script>
    </Helmet>
    
    <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#963F14' }}>
      <div className="w-full max-w-4xl p-4 flex flex-col items-center gap-4">
        <div className="relative w-full aspect-video rounded-3xl shadow-xl overflow-hidden [&_.react-player__play-icon]:text-white" style={{ maxHeight: '60vh' }}>
          <ReactPlayer
            url="/Video.mp4"
            width="100%"
            height="100%"
            style={{ position: 'absolute', top: 0, left: 0 }}
            controls={true}
            light="/Thumbnail.webp"
            playing={isPlaying}
            playsinline={true}
            onPlay={handleVideoPlay}
            config={{
              file: {
                attributes: {
                  disablePictureInPicture: true,
                  // Removed nodownload to enable download option in the native three dots menu
                }
              }
            }}
          />
        </div>
        <div className="flex flex-row items-center gap-4">
          <PhotoGrid />
          <a
            href="https://www.dignitymemorial.com/obituaries/del-city-ok/nina-blassingame-12217240"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-3 lg:px-6 py-2 lg:py-3 text-white rounded-lg transition-colors hover:opacity-85 min-w-[160px]"
            style={{ backgroundColor: '#A9593CFF' }}
            onClick={() => trackButtonClick('Obituary')}
          >
            <ExternalLink className="w-5 h-5" />
            Obituary
          </a>
        </div>
      </div>
    </div>
    </>
  );
}
