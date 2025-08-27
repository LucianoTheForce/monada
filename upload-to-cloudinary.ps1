# Cloudinary Bulk Upload Script for PowerShell
# Replace these with your actual Cloudinary credentials

$CLOUDINARY_CLOUD_NAME = "YOUR_CLOUD_NAME"
$CLOUDINARY_API_KEY = "YOUR_API_KEY"
$CLOUDINARY_API_SECRET = "YOUR_API_SECRET"

# Cloudinary upload endpoint
$uploadUrl = "https://api.cloudinary.com/v1_1/$CLOUDINARY_CLOUD_NAME/video/upload"

# Create auth string
$timestamp = [int][double]::Parse((Get-Date -UFormat %s))
$auth = "${CLOUDINARY_API_KEY}:${CLOUDINARY_API_SECRET}"
$encodedAuth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($auth))

# Get all video files
$videoFiles = Get-ChildItem -Path "public/videos" -Filter "*.mp4"

Write-Host "Found $($videoFiles.Count) video files to upload" -ForegroundColor Green
Write-Host ""

# Create output file for URLs
$outputFile = "cloudinary-urls.txt"
"# Cloudinary Video URLs - Generated $(Get-Date)" | Out-File $outputFile
"" | Out-File $outputFile -Append

foreach ($video in $videoFiles) {
    Write-Host "Uploading: $($video.Name)..." -ForegroundColor Yellow
    
    try {
        # Create form data
        $boundary = [System.Guid]::NewGuid().ToString()
        $filePath = $video.FullName
        $fileName = $video.Name
        
        # Build multipart form data
        $bodyLines = @(
            "--$boundary",
            "Content-Disposition: form-data; name=`"file`"; filename=`"$fileName`"",
            "Content-Type: video/mp4",
            "",
            [System.IO.File]::ReadAllBytes($filePath),
            "--$boundary",
            "Content-Disposition: form-data; name=`"upload_preset`"",
            "",
            "unsigned_preset",  # You may need to create an unsigned preset in Cloudinary dashboard
            "--$boundary",
            "Content-Disposition: form-data; name=`"folder`"",
            "",
            "templo-dos-milagres",
            "--$boundary--"
        )
        
        # Upload using curl (more reliable for large files)
        $curlCommand = @"
curl -X POST `
  $uploadUrl `
  -F "file=@$filePath" `
  -F "upload_preset=ml_default" `
  -F "folder=templo-dos-milagres" `
  -F "resource_type=video" `
  -u "${CLOUDINARY_API_KEY}:${CLOUDINARY_API_SECRET}"
"@
        
        $response = Invoke-Expression $curlCommand | ConvertFrom-Json
        
        if ($response.secure_url) {
            $url = $response.secure_url
            Write-Host "✓ Uploaded successfully!" -ForegroundColor Green
            Write-Host "  URL: $url" -ForegroundColor Cyan
            
            # Save to output file
            "'$fileName': '$url'," | Out-File $outputFile -Append
        } else {
            Write-Host "✗ Upload failed for $fileName" -ForegroundColor Red
        }
        
    } catch {
        Write-Host "✗ Error uploading $($video.Name): $_" -ForegroundColor Red
    }
    
    Write-Host ""
}

Write-Host "Upload complete! URLs saved to $outputFile" -ForegroundColor Green
Write-Host "Copy the URLs from $outputFile to src/config/videoUrls.ts" -ForegroundColor Yellow