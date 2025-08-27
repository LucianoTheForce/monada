# Upstash Redis Setup for Monad Configurator

This guide explains how to set up Upstash Redis for storing presets in the Templo dos Milagres monad configurator.

## Why Upstash Redis?

- **Serverless Redis**: Perfect for Vercel deployments
- **REST API**: Works seamlessly with serverless functions
- **Global Edge Caching**: Low latency worldwide
- **Pay-per-request**: Cost-effective for low to medium traffic
- **No connection pooling issues**: Unlike traditional Redis

## Setup Steps

### 1. Create Upstash Account

1. Go to [Upstash Console](https://console.upstash.com/)
2. Sign up for a free account
3. Verify your email

### 2. Create Redis Database

1. Click "Create Database" in the Upstash Console
2. Configure your database:
   - **Name**: `templo-monad-presets` (or your preferred name)
   - **Type**: Regional (for better performance)
   - **Region**: Choose closest to your users (e.g., `us-east-1` for US East)
   - **Enable TLS**: Yes (recommended)
   - **Eviction**: No eviction (to keep all presets)

3. Click "Create"

### 3. Get Connection Credentials

After creating the database, you'll see the connection details:

1. Go to your database dashboard
2. Find the "REST API" section
3. Copy these values:
   - **UPSTASH_REDIS_REST_URL**: Your database REST endpoint
   - **UPSTASH_REDIS_REST_TOKEN**: Your authentication token

### 4. Configure Environment Variables

#### Local Development (.env.local)

Create or update `.env.local` in your project root:

```bash
# Upstash Redis Configuration
UPSTASH_REDIS_REST_URL=https://your-database-url.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-redis-token-here
```

#### Vercel Production

1. Go to your [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project (`templo2` or similar)
3. Go to Settings → Environment Variables
4. Add these variables:

```
UPSTASH_REDIS_REST_URL = [Your REST URL from Upstash]
UPSTASH_REDIS_REST_TOKEN = [Your REST Token from Upstash]
```

5. Make sure to select all environments (Production, Preview, Development)
6. Click "Save"

### 5. Redis Data Structure

The application uses the following Redis key patterns:

#### Individual Presets
- **Key**: `preset:{id}`
- **Type**: String (JSON serialized)
- **Example**: `preset:preset_1735797666078_abc123def`

#### Sorted Set for Date Ordering
- **Key**: `presets:by_date`
- **Type**: Sorted Set
- **Score**: Unix timestamp
- **Member**: Preset ID

#### Category Indexes
- **Key**: `presets:category:{category}`
- **Type**: Set
- **Members**: Preset IDs in that category
- **Example**: `presets:category:Chrome`

### 6. Testing the Connection

After configuration, test your setup:

1. Start the development server:
```bash
npm run dev
```

2. Navigate to http://localhost:3000/monada2

3. Try saving a preset:
   - Adjust some parameters
   - Click "Save Preset"
   - Enter a name and select a category
   - The preset should save successfully

4. Check Upstash Console:
   - Go to your database in Upstash Console
   - Click on "Data Browser"
   - You should see your preset keys

### 7. Monitoring and Limits

#### Free Tier Limits
- **Daily Request Limit**: 10,000 requests
- **Daily Bandwidth**: 100 MB
- **Max Database Size**: 256 MB
- **Max Request Size**: 1 MB

#### Monitoring Usage
1. Go to Upstash Console
2. Select your database
3. View the "Usage" tab for:
   - Request count
   - Bandwidth usage
   - Storage usage

### 8. Troubleshooting

#### Common Issues and Solutions

**Issue**: Presets not saving
- **Solution**: Check environment variables are correctly set
- Verify in browser console for any API errors

**Issue**: "Database not configured" error
- **Solution**: Ensure both `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set
- Restart the development server after adding env variables

**Issue**: Rate limiting
- **Solution**: Consider upgrading to a paid plan if exceeding free tier limits
- Implement caching on the frontend to reduce requests

**Issue**: Connection timeouts
- **Solution**: Check if your region selection is optimal
- Verify TLS settings match your configuration

### 9. API Endpoints

The application provides these API endpoints for preset management:

#### GET /api/presets
Fetches all saved presets from Redis

#### POST /api/presets
Creates a new preset
```json
{
  "name": "Chrome Classic",
  "category": "Chrome",
  "config": { /* configuration object */ },
  "description": "Classic chrome look",
  "thumbnail": "base64_image_data",
  "author": "User Name"
}
```

#### DELETE /api/presets?id={preset_id}
Deletes a specific preset

#### PUT /api/presets
Updates an existing preset
```json
{
  "id": "preset_1735797666078_abc123def",
  "name": "Updated Name",
  "config": { /* updated configuration */ }
}
```

### 10. Migration from Supabase

If you have existing presets in Supabase that you want to migrate:

1. Export presets from Supabase:
```sql
SELECT * FROM monad_presets;
```

2. Transform and import to Upstash using a migration script
3. Verify all presets are correctly migrated

### 11. Backup Strategy

Consider implementing regular backups:

1. Use Upstash's backup feature (paid plans)
2. Implement export functionality in the app
3. Store periodic snapshots in a separate service

### 12. Security Best Practices

- **Never commit** `.env.local` to version control
- **Rotate tokens** periodically
- **Use environment-specific** tokens (dev/staging/prod)
- **Monitor usage** for unusual patterns
- **Implement rate limiting** in your API routes if needed

## Support

- [Upstash Documentation](https://docs.upstash.com/)
- [Upstash Discord](https://discord.gg/upstash)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)
- [Vercel Environment Variables](https://vercel.com/docs/environment-variables)