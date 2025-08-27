import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

// Upstash Redis configuration (we'll use environment variables)
const UPSTASH_REDIS_REST_URL = process.env.UPSTASH_REDIS_REST_URL || '';
const UPSTASH_REDIS_REST_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || '';

// Initialize Redis client only if configured
const redis = UPSTASH_REDIS_REST_URL && UPSTASH_REDIS_REST_TOKEN && 
              UPSTASH_REDIS_REST_URL !== '' && UPSTASH_REDIS_REST_TOKEN !== ''
  ? new Redis({
      url: UPSTASH_REDIS_REST_URL,
      token: UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

// Check if Upstash is configured
const isUpstashConfigured = () => {
  return redis !== null;
};

// Interface for Preset
interface MonadPreset {
  id: string;
  name: string;
  category: string;
  config: any;
  description?: string;
  thumbnail?: string;
  author?: string;
  created_at: string;
}

// GET - Fetch all presets
export async function GET(request: NextRequest) {
  try {
    // Return empty array if Upstash is not configured
    if (!isUpstashConfigured()) {
      console.log('Upstash not configured, returning empty array');
      return NextResponse.json({ presets: [] });
    }

    // Get all preset keys
    const keys = await redis!.keys('preset:*');
    
    if (keys.length === 0) {
      return NextResponse.json({ presets: [] });
    }

    // Fetch all presets
    const presets: MonadPreset[] = [];
    for (const key of keys) {
      const preset = await redis!.get(key);
      if (preset) {
        presets.push(preset as MonadPreset);
      }
    }

    // Sort by created_at descending
    presets.sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return NextResponse.json({ presets });
  } catch (error) {
    console.error('Error fetching presets:', error);
    return NextResponse.json({ presets: [] });
  }
}

// POST - Create a new preset
export async function POST(request: NextRequest) {
  try {
    // Return error if Upstash is not configured
    if (!isUpstashConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { name, category, config, description, thumbnail, author } = body;

    // Generate unique ID
    const id = `preset_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const preset: MonadPreset = {
      id,
      name,
      category,
      config,
      description: description || '',
      thumbnail: thumbnail || null,
      author: author || 'Anonymous',
      created_at: new Date().toISOString(),
    };

    // Store in Redis with key format: preset:{id}
    await redis!.set(`preset:${id}`, preset);

    // Also store in a sorted set for easy retrieval by date
    await redis!.zadd('presets:by_date', {
      score: new Date(preset.created_at).getTime(),
      member: id,
    });

    // Store in category index
    if (category) {
      await redis!.sadd(`presets:category:${category}`, id);
    }

    return NextResponse.json({ success: true, preset });
  } catch (error) {
    console.error('Error creating preset:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create preset' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a preset
export async function DELETE(request: NextRequest) {
  try {
    // Return error if Upstash is not configured
    if (!isUpstashConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Preset ID is required' },
        { status: 400 }
      );
    }

    // Get the preset first to get its category
    const preset = await redis!.get(`preset:${id}`) as MonadPreset | null;
    
    if (!preset) {
      return NextResponse.json(
        { success: false, error: 'Preset not found' },
        { status: 404 }
      );
    }

    // Delete from main storage
    await redis!.del(`preset:${id}`);

    // Remove from sorted set
    await redis!.zrem('presets:by_date', id);

    // Remove from category index if applicable
    if (preset.category) {
      await redis!.srem(`presets:category:${preset.category}`, id);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting preset:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete preset' },
      { status: 500 }
    );
  }
}

// PUT - Update a preset
export async function PUT(request: NextRequest) {
  try {
    // Return error if Upstash is not configured
    if (!isUpstashConfigured()) {
      return NextResponse.json(
        { success: false, error: 'Database not configured' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { id, name, category, config, description, thumbnail, author } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Preset ID is required' },
        { status: 400 }
      );
    }

    // Get existing preset
    const existingPreset = await redis!.get(`preset:${id}`) as MonadPreset | null;
    
    if (!existingPreset) {
      return NextResponse.json(
        { success: false, error: 'Preset not found' },
        { status: 404 }
      );
    }

    // Update preset
    const updatedPreset: MonadPreset = {
      ...existingPreset,
      name: name || existingPreset.name,
      category: category || existingPreset.category,
      config: config || existingPreset.config,
      description: description !== undefined ? description : existingPreset.description,
      thumbnail: thumbnail !== undefined ? thumbnail : existingPreset.thumbnail,
      author: author || existingPreset.author,
    };

    // Update in Redis
    await redis!.set(`preset:${id}`, updatedPreset);

    // Update category index if category changed
    if (existingPreset.category !== updatedPreset.category) {
      // Remove from old category
      if (existingPreset.category) {
        await redis!.srem(`presets:category:${existingPreset.category}`, id);
      }
      // Add to new category
      if (updatedPreset.category) {
        await redis!.sadd(`presets:category:${updatedPreset.category}`, id);
      }
    }

    return NextResponse.json({ success: true, preset: updatedPreset });
  } catch (error) {
    console.error('Error updating preset:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update preset' },
      { status: 500 }
    );
  }
}