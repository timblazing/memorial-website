import { useState, useEffect } from 'react';
import ReactPlayer from 'react-player';
import PhotoGrid from './components/PhotoGrid';
import { ExternalLink } from 'lucide-react';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoPlay = () => {
    setIsPlaying(true);
  };

  const trackButtonClick = (buttonName: string) => {
    console.log(`${buttonName} clicked`);
  };

  useEffect(() => {
    const video = document.createElement('video');
    video.style.display = 'none';
    video.preload = 'auto';
    video.src = '/video.mp4';
    document.body.appendChild(video);
    
    video.load();
    
    return () => {
      document.body.removeChild(video);
    };
  }, []);

  return (
    <>
    
    <div className="h-screen flex items-center justify-center" style={{ backgroundColor: '#bbd0f7' }}>
      <div className="w-full max-w-4xl p-4 flex flex-col items-center gap-4">
        <div className="relative w-full aspect-video rounded-3xl shadow-xl overflow-hidden [&_.react-player__play-icon]:text-white" style={{ maxHeight: '60vh' }}>
          <ReactPlayer
            url="/video.mp4"
            width="100%"
            height="100%"
            style={{ position: 'absolute', top: 0, left: 0 }}
            controls={true}
            light="/thumbnail.webp"
            playing={isPlaying}
            playsinline={true}
            onPlay={handleVideoPlay}
            onClickPreview={handleVideoPlay}
            config={{
              file: {
                attributes: {
                  disablePictureInPicture: true,
                }
              }
            }}
          />
        </div>
        <div className="flex flex-row items-center gap-4">
          <PhotoGrid />
          <a
            href="https://www.example.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-3 lg:px-6 py-2 lg:py-3 text-white rounded-lg transition-colors hover:opacity-85 min-w-[160px]"
            style={{ backgroundColor: '#13213b' }}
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
