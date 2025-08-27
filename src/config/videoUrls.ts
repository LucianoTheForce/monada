// Video URL configuration for CDN/local switching
// Set USE_CDN to true to use Cloudinary CDN URLs
// Set USE_CDN to false to use local videos from public folder

export const USE_CDN = false; // Set to false for local development, true for production

// Cloudinary CDN URLs for all videos
export const VIDEO_URLS: Record<string, string> = {
  'video1.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942139/templo-dos-milagres/video1.mp4',
  'video2.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942170/templo-dos-milagres/video2.mp4',
  'video3.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942186/templo-dos-milagres/video3.mp4',
  'video4.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942207/templo-dos-milagres/video4.mp4',
  'video5.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942227/templo-dos-milagres/video5.mp4',
  'video6.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942238/templo-dos-milagres/video6.mp4',
  'video7.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942244/templo-dos-milagres/video7.mp4',
  'video8.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942244/templo-dos-milagres/video8.mp4',
  'video9.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942244/templo-dos-milagres/video9.mp4',
  'video10.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942139/templo-dos-milagres/video10.mp4',
  'video11.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942151/templo-dos-milagres/video11.mp4',
  'video12.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942152/templo-dos-milagres/video12.mp4',
  'video13.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942152/templo-dos-milagres/video13.mp4',
  'video14.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942158/templo-dos-milagres/video14.mp4',
  'video15.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942159/templo-dos-milagres/video15.mp4',
  'video16.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942159/templo-dos-milagres/video16.mp4',
  'video17.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942164/templo-dos-milagres/video17.mp4',
  'video18.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942163/templo-dos-milagres/video18.mp4',
  'video19.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942163/templo-dos-milagres/video19.mp4',
  'video20.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942170/templo-dos-milagres/video20.mp4',
  'video21.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942170/templo-dos-milagres/video21.mp4',
  'video22.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942175/templo-dos-milagres/video22.mp4',
  'video23.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942175/templo-dos-milagres/video23.mp4',
  'video24.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942175/templo-dos-milagres/video24.mp4',
  'video25.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942180/templo-dos-milagres/video25.mp4',
  'video26.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942180/templo-dos-milagres/video26.mp4',
  'video27.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942180/templo-dos-milagres/video27.mp4',
  'video28.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942185/templo-dos-milagres/video28.mp4',
  'video29.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942185/templo-dos-milagres/video29.mp4',
  'video30.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942191/templo-dos-milagres/video30.mp4',
  'video31.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942191/templo-dos-milagres/video31.mp4',
  'video32.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942191/templo-dos-milagres/video32.mp4',
  'video33.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942195/templo-dos-milagres/video33.mp4',
  'video34.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942195/templo-dos-milagres/video34.mp4',
  'video35.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942195/templo-dos-milagres/video35.mp4',
  'video36.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942201/templo-dos-milagres/video36.mp4',
  'video37.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942201/templo-dos-milagres/video37.mp4',
  'video38.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942201/templo-dos-milagres/video38.mp4',
  'video39.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942207/templo-dos-milagres/video39.mp4',
  'video40.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942206/templo-dos-milagres/video40.mp4',
  'video41.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942212/templo-dos-milagres/video41.mp4',
  'video42.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942212/templo-dos-milagres/video42.mp4',
  'video43.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942212/templo-dos-milagres/video43.mp4',
  'video44.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942217/templo-dos-milagres/video44.mp4',
  'video45.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942217/templo-dos-milagres/video45.mp4',
  'video46.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942217/templo-dos-milagres/video46.mp4',
  'video47.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942222/templo-dos-milagres/video47.mp4',
  'video48.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942223/templo-dos-milagres/video48.mp4',
  'video49.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942222/templo-dos-milagres/video49.mp4',
  'video50.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942227/templo-dos-milagres/video50.mp4',
  'video51.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942227/templo-dos-milagres/video51.mp4',
  'video52.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942233/templo-dos-milagres/video52.mp4',
  'video53.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942232/templo-dos-milagres/video53.mp4',
  'video54.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942232/templo-dos-milagres/video54.mp4',
  'video55.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942238/templo-dos-milagres/video55.mp4',
  'video56.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942238/templo-dos-milagres/video56.mp4',
  'videofinal.mp4': 'https://res.cloudinary.com/dfl9pgjd1/video/upload/v1754942592/templo-dos-milagres/videofinal.mp4'
};

// Helper function to get video URL based on USE_CDN flag
export function getVideoUrl(filename: string): string {
  if (USE_CDN) {
    return VIDEO_URLS[filename] || `/videos/${filename}`;
  }
  return `/videos/${filename}`;
}