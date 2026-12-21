import React from 'react';

/* Inline marketing video: plays only when the visitor presses play, loads nothing heavy until then. */
const VideoFeature = ({ video }) => (
  <figure className="my-10">
    <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-border bg-[#0C0E11] shadow-2xl">
      <video controls playsInline preload="none" poster={video.poster} className="aspect-square w-full" aria-label={video.title}>
        <source src={video.src} type="video/mp4" />
        Your browser can't play this video. <a href={video.src}>Download it</a>.
      </video>
    </div>
    {video.caption && <figcaption className="mt-3 text-center text-sm text-muted-foreground">{video.caption}</figcaption>}
  </figure>
);

export const GODADDY_VIDEO = {
  src: '/videos/godaddy-migration.mp4',
  poster: '/videos/godaddy-migration.jpg',
  title: 'Still running Microsoft 365 through GoDaddy? Unified Hive moves you to your own tenant',
  caption: 'Leaving GoDaddy in 24 seconds: we move you to a Microsoft 365 tenant you own, then keep you running.',
  duration: 'PT24S',
};

export default VideoFeature;
