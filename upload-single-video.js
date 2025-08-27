const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');

// Cloudinary credentials
const CLOUDINARY_CLOUD_NAME = 'dfl9pgjd1';
const CLOUDINARY_API_KEY = '179936211396749';
const CLOUDINARY_API_SECRET = 'lR8zZYYoPVPh1h5Xbr7io8B2RcU';

// Configure Cloudinary
cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET
});

async function uploadVideo() {
  const videoPath = path.join(__dirname, 'public', 'videos', 'videofinal.mp4');
  
  console.log('Uploading videofinal.mp4 to Cloudinary...');
  
  try {
    const result = await cloudinary.uploader.upload(videoPath, {
      resource_type: 'video',
      folder: 'templo-dos-milagres',
      public_id: 'videofinal',
      overwrite: true,
      timeout: 60000 // 60 second timeout
    });
    
    console.log('✓ Video uploaded successfully!');
    console.log('URL:', result.secure_url);
    console.log('\nAdd this to your videoUrls.ts:');
    console.log(`'videofinal.mp4': '${result.secure_url}'`);
    
    return result.secure_url;
  } catch (error) {
    console.error('✗ Error uploading video:', error.message);
    process.exit(1);
  }
}

uploadVideo();