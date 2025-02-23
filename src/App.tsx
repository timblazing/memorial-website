import React, { useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import PhotoGrid from './components/PhotoGrid';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);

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
            preload="auto"
            onClickPreview={() => setIsPlaying(true)}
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
        <div className="text-center text-white text-lg">
          Obituary can be found <a href="https://www.dignitymemorial.com/obituaries/del-city-ok/nina-blassingame-12217240" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-slate-100 transition-colors">here</a>.
        </div>
        <PhotoGrid />
      </div>
    </div>
  );
}
