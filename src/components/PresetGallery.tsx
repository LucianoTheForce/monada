'use client';

import React, { useState, useEffect, useRef } from 'react';
import { defaultPresets, type MonadPreset } from '@/data/monadPresets';
import { Trash2, Save, Upload, Download, Check, X, Loader2 } from 'lucide-react';

// Thumbnail component
function PresetThumbnail({ preset, onClick, isSelected }: { 
  preset: MonadPreset; 
  onClick: () => void;
  isSelected: boolean;
}) {
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Generate thumbnail on mount or use cached one
    if (preset.thumbnail) {
      setThumbnail(preset.thumbnail);
    } else {
      // Generate thumbnail dynamically
      generateThumbnail();
    }
  }, [preset]);

  const generateThumbnail = async () => {
    // For now, use a placeholder gradient based on the preset colors
    const color = preset?.config?.material?.color || '#888888';
    const emissive = preset?.config?.material?.emissive || '#000000';
    const gradient = `linear-gradient(135deg, ${color}, ${emissive})`;
    setThumbnail(gradient);
  };

  return (
    <div
      onClick={onClick}
      className={`
        relative cursor-pointer rounded-lg overflow-hidden transition-all duration-300
        ${isSelected
          ? 'ring-2 ring-white scale-105 shadow-xl'
          : 'hover:scale-102 hover:shadow-lg border border-gray-800'
        }
      `}
    >
      {/* 2D Gradient Thumbnail (temporarily replacing 3D to avoid shader issues) */}
      <div
        className="w-full h-32 relative bg-black"
        style={{
          background: thumbnail || `linear-gradient(135deg, ${preset?.config?.material?.color || '#666666'}, ${preset?.config?.material?.emissive || '#000000'})`,
        }}
      >
        {/* Visual indicator for preset type */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/30 text-4xl font-bold">
            {preset.category.charAt(0)}
          </div>
        </div>
        {isSelected && (
          <div className="absolute top-2 right-2 bg-white text-black rounded-full p-1">
            <Check size={16} />
          </div>
        )}
      </div>
      
      {/* Preset Info */}
      <div className="p-3 bg-black border-t border-gray-800">
        <h3 className="text-sm font-semibold text-white truncate">{preset.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{preset.category}</p>
      </div>
    </div>
  );
}

// FPS Counter Component
function FPSCounter() {
  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    let animationId: number;

    const updateFPS = () => {
      frameCount.current++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime.current + 1000) {
        setFps(Math.round((frameCount.current * 1000) / (currentTime - lastTime.current)));
        frameCount.current = 0;
        lastTime.current = currentTime;
      }
      
      animationId = requestAnimationFrame(updateFPS);
    };

    animationId = requestAnimationFrame(updateFPS);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-2 rounded-lg font-mono text-sm z-50">
      <span className={`${fps < 30 ? 'text-red-400' : fps < 50 ? 'text-yellow-400' : 'text-green-400'}`}>
        {fps} FPS
      </span>
    </div>
  );
}

// Main Preset Gallery Component
export default function PresetGallery({
  onSelectPreset,
  currentConfig,
  onSavePreset,
  isEmbedded = false
}: {
  onSelectPreset: (preset: MonadPreset) => void;
  currentConfig?: any;
  onSavePreset?: (name: string, category: string) => void;
  isEmbedded?: boolean; // When true, uses absolute positioning instead of fixed
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [cloudPresets, setCloudPresets] = useState<MonadPreset[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [newPresetName, setNewPresetName] = useState('');
  const [newPresetCategory, setNewPresetCategory] = useState('Custom');

  // Categories from default presets
  const categories = ['All', ...Array.from(new Set(defaultPresets.map(p => p.category)))];

  // Filtered presets
  const filteredPresets = [...defaultPresets, ...cloudPresets].filter(
    preset => selectedCategory === 'All' || preset.category === selectedCategory
  );

  // Load cloud presets on mount
  useEffect(() => {
    loadCloudPresets();
  }, []);

  const loadCloudPresets = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/presets');
      const data = await response.json();
      if (data.presets) {
        setCloudPresets(data.presets);
      }
    } catch (error) {
      console.error('Failed to load cloud presets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPreset = (preset: MonadPreset) => {
    setSelectedPreset(preset.id);
    onSelectPreset(preset);
  };

  const handleSavePreset = async () => {
    if (!newPresetName || !currentConfig) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/presets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newPresetName,
          category: newPresetCategory,
          config: currentConfig,
          description: `Custom preset created on ${new Date().toLocaleDateString()}`,
        }),
      });

      if (response.ok) {
        await loadCloudPresets();
        setShowSaveDialog(false);
        setNewPresetName('');
      }
    } catch (error) {
      console.error('Failed to save preset:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePreset = async (presetId: string) => {
    if (!confirm('Are you sure you want to delete this preset?')) return;

    setIsLoading(true);
    try {
      const response = await fetch(`/api/presets?id=${presetId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await loadCloudPresets();
      }
    } catch (error) {
      console.error('Failed to delete preset:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* FPS Counter - only show when not embedded */}
      {!isEmbedded && <FPSCounter />}

      {/* Preset Gallery Panel */}
      <div className={`${isEmbedded ? 'absolute inset-0' : 'fixed left-4 top-20 bottom-4'} w-80 bg-black/95 backdrop-blur-lg rounded-xl border border-gray-800 shadow-2xl overflow-hidden z-40`}>
        {/* Header */}
        <div className="bg-black p-4 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white mb-2">Preset Gallery</h2>
          
          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowSaveDialog(true)}
              className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded-lg text-sm transition-colors border border-gray-600"
            >
              <Save size={14} />
              Save Current
            </button>
            <button
              onClick={loadCloudPresets}
              className="flex items-center gap-1 bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded-lg text-sm transition-colors border border-gray-600"
            >
              <Download size={14} />
              Refresh
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-2 bg-black border-b border-gray-800">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap
                  ${selectedCategory === category
                    ? 'bg-white text-black'
                    : 'bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-700'
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Preset Grid */}
        <div className="p-4 overflow-y-auto" style={{ maxHeight: 'calc(100% - 180px)' }}>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="animate-spin text-gray-400" size={32} />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filteredPresets.map(preset => (
                <PresetThumbnail
                  key={preset.id}
                  preset={preset}
                  onClick={() => handleSelectPreset(preset)}
                  isSelected={selectedPreset === preset.id}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-black rounded-xl p-6 w-96 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Save Current Configuration</h3>
            
            <input
              type="text"
              placeholder="Preset Name"
              value={newPresetName}
              onChange={(e) => setNewPresetName(e.target.value)}
              className="w-full bg-gray-900 text-white px-3 py-2 rounded-lg mb-3 border border-gray-700 focus:border-gray-500 focus:outline-none"
            />
            
            <select
              value={newPresetCategory}
              onChange={(e) => setNewPresetCategory(e.target.value)}
              className="w-full bg-gray-900 text-white px-3 py-2 rounded-lg mb-4 border border-gray-700 focus:border-gray-500 focus:outline-none"
            >
              <option value="Custom">Custom</option>
              <option value="Chrome">Chrome</option>
              <option value="Glass">Glass</option>
              <option value="Metallic">Metallic</option>
              <option value="Holographic">Holographic</option>
              <option value="Artistic">Artistic</option>
              <option value="Neon">Neon</option>
            </select>
            
            <div className="flex gap-3">
              <button
                onClick={handleSavePreset}
                disabled={!newPresetName || isLoading}
                className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 border border-gray-600"
              >
                {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />}
                Save
              </button>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 border border-gray-600"
              >
                <X size={16} />
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}