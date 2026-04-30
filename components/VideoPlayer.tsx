
import React from 'react';

interface VideoPlayerProps {
  videoUrl: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl }) => {
  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border-2 border-slate-700 bg-slate-950 my-6 group">
      <video
        key={videoUrl}
        className="absolute top-0 left-0 w-full h-full object-cover"
        controls
        loop
        muted
        playsInline
        autoPlay
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/50 text-[9px] font-black text-theme-primary opacity-0 group-hover:opacity-100 transition-all uppercase tracking-[0.2em] shadow-xl">
        <i className="fa-solid fa-microchip mr-2"></i> Phase Data Stream
      </div>
    </div>
  );
};

export default VideoPlayer;
