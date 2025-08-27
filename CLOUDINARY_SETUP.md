# Video Hosting Setup with Cloudinary

## Step 1: Create Cloudinary Account
1. Go to https://cloudinary.com/users/register_free
2. Sign up for a free account (10GB storage, 25GB bandwidth/month)
3. After signup, you'll get your Cloud Name from the dashboard

## Step 2: Upload Videos
There are several ways to upload your videos:

### Option A: Web Interface (Easiest)
1. Log into Cloudinary Dashboard
2. Go to Media Library
3. Click "Upload" button
4. Select all video files from `public/videos/`
5. Wait for uploads to complete

### Option B: Cloudinary CLI
```bash
# Install Cloudinary CLI
npm install -g cloudinary-cli

# Configure with your credentials
cld config:setup

# Upload all videos
cld upload public/videos/*.mp4 folder=templo-dos-milagres
```

### Option C: Bulk Upload Script (Windows PowerShell)
Save your Cloudinary credentials and run the PowerShell script below.

## Step 3: Get Video URLs
After uploading, each video will have a URL like:
```
https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/v1234567890/templo-dos-milagres/video1.mp4
```

## Step 4: Update Configuration
1. Copy the URLs for each video
2. Update the `src/config/videoUrls.ts` file with your Cloudinary URLs
3. The project will automatically use these external URLs

## Important Notes:
- Free tier includes 10GB storage and 25GB bandwidth/month
- Videos are automatically optimized for web delivery
- You can add transformations to URLs for quality/size control
- Example with quality auto: 
  ```
  https://res.cloudinary.com/YOUR_CLOUD_NAME/video/upload/q_auto/templo-dos-milagres/video1.mp4
  ```

## Alternative: Uploadcare
If you prefer Uploadcare (also free):
1. Sign up at https://uploadcare.com/accounts/signup/
2. Upload videos through their dashboard
3. Get CDN URLs in format: https://ucarecdn.com/FILE_ID/
4. Update `src/config/videoUrls.ts` with Uploadcare URLs