const fs = require('fs');
const path = require('path');
const cloudinary = require('cloudinary').v2;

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

const videosDir = path.join(__dirname, 'public', 'videos');
const outputFile = path.join(__dirname, 'cloudinary-urls.js');

// Function to upload a single video
async function uploadVideo(filePath, fileName) {
  try {
    console.log(`Uploading ${fileName}...`);
    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: 'video',
      folder: 'templo-dos-milagres',
      public_id: fileName.replace('.mp4', ''),
      overwrite: true,
      transformation: [
        { quality: 'auto' },
        { fetch_format: 'auto' }
      ]
    });
    
    console.log(`✓ ${fileName} uploaded successfully!`);
    return { fileName, url: result.secure_url };
  } catch (error) {
    console.error(`✗ Error uploading ${fileName}:`, error.message);
    return null;
  }
}

// Main upload function
async function uploadAllVideos() {
  console.log('Starting video upload to Cloudinary...\n');
  
  // Check credentials
  if (CLOUDINARY_CLOUD_NAME === 'YOUR_CLOUD_NAME') {
    console.error('ERROR: Please update the Cloudinary credentials in this file first!');
    console.log('\n1. Go to https://cloudinary.com/users/register_free to create a free account');
    console.log('2. Find your credentials in the Dashboard');
    console.log('3. Replace YOUR_CLOUD_NAME, YOUR_API_KEY, and YOUR_API_SECRET in this file');
    console.log('4. Run this script again with: node upload-videos.js\n');
    process.exit(1);
  }
  
  // Get all video files
  const videoFiles = fs.readdirSync(videosDir)
    .filter(file => file.endsWith('.mp4'))
    .sort();
  
  console.log(`Found ${videoFiles.length} videos to upload\n`);
  
  const uploadedUrls = {};
  
  // Upload videos in batches to avoid overwhelming the API
  const batchSize = 3;
  for (let i = 0; i < videoFiles.length; i += batchSize) {
    const batch = videoFiles.slice(i, i + batchSize);
    const uploadPromises = batch.map(fileName => {
      const filePath = path.join(videosDir, fileName);
      return uploadVideo(filePath, fileName);
    });
    
    const results = await Promise.all(uploadPromises);
    
    results.forEach(result => {
      if (result) {
        uploadedUrls[result.fileName] = result.url;
      }
    });
    
    // Small delay between batches
    if (i + batchSize < videoFiles.length) {
      console.log(`\nWaiting before next batch...`);
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  // Generate the configuration file content
  const configContent = `// Auto-generated Cloudinary URLs - ${new Date().toISOString()}
// Copy this object to src/config/videoUrls.ts

export const CLOUDINARY_VIDEO_URLS = {
${Object.entries(uploadedUrls).map(([fileName, url]) => 
  `  '${fileName}': '${url}'`
).join(',\n')}
};
`;
  
  // Save URLs to file
  fs.writeFileSync(outputFile, configContent);
  
  console.log('\n=================================');
  console.log('Upload Complete!');
  console.log('=================================');
  console.log(`✓ ${Object.keys(uploadedUrls).length} videos uploaded successfully`);
  console.log(`✓ URLs saved to: ${outputFile}`);
  console.log('\nNext steps:');
  console.log('1. Copy the URLs from cloudinary-urls.js to src/config/videoUrls.ts');
  console.log('2. Set USE_CDN = true in src/config/videoUrls.ts');
  console.log('3. Deploy with: npx vercel --prod');
}

// Run the upload
uploadAllVideos().catch(console.error);