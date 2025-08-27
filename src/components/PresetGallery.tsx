'use client';

import React, { useState, useEffect, useRef } from 'react';
import { defaultPresets, type MonadPreset } from '@/data/monadPresets';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Trash2, Save, Upload, Download, Check, X, Loader2 } from 'lucide-react';

// Simplified Monad for thumbnails
function ThumbnailMonad({ preset }: { preset: MonadPreset }) {
  // Defensive checks for preset config
  const material = preset?.config?.material || {};
  
  return (
    <mesh>
      <torusKnotGeometry args={[1, 0.3, 128, 16]} />
      <meshPhysicalMaterial
        color={material.color ?? '#8b5cf6'}
        metalness={material.metalness ?? 0.9}
        roughness={material.roughness ?? 0.1}
        reflectivity={material.reflectivity ?? 1}
        clearcoat={material.clearcoat ?? 1}
        clearcoatRoughness={material.clearcoatRoughness ?? 0.1}
        transmission={material.transmission ?? 0}
        ior={material.ior ?? 1.5}
        thickness={material.thickness ?? 1}
        specularIntensity={material.specularIntensity ?? 1}
        specularColor={material.specularColor ?? '#ffffff'}
        iridescence={material.iridescence ?? 0.8}
        iridescenceIOR={material.iridescenceIOR ?? 1.3}
        iridescenceThicknessRange={material.iridescenceThicknessRange ?? [100, 400]}
        sheen={material.sheen ?? 0}
        sheenRoughness={material.sheenRoughness ?? 0.5}
        sheenColor={material.sheenColor ?? '#ffffff'}
        emissive={material.emissive ?? '#000000'}
        emissiveIntensity={material.emissiveIntensity ?? 0}
      />
    </mesh>
  );
}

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
    const color = preset?.config?.material?.color || '#8b5cf6';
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
          ? 'ring-2 ring-purple-500 scale-105 shadow-xl' 
          : 'hover:scale-102 hover:shadow-lg'
        }
      `}
    >
      {/* 3D Thumbnail */}
      <div className="w-full h-32 relative bg-gray-900">
        <Canvas
          camera={{ position: [0, 0, 3], fov: 50 }}
          gl={{ preserveDrawingBuffer: true, antialias: true }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <spotLight position={[5, 5, 5]} intensity={0.5} />
          <ThumbnailMonad preset={preset} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
        </Canvas>
        {isSelected && (
          <div className="absolute top-2 right-2 bg-purple-500 text-white rounded-full p-1">
            <Check size={16} />
          </div>
        )}
      </div>
      
      {/* Preset Info */}
      <div className="p-3 bg-gray-800 border-t border-gray-700">
        <h3 className="text-sm font-semibold text-white truncate">{preset.name}</h3>
        <p className="text-xs text-gray-400 mt-1">{preset.category}</p>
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
  onSavePreset 
}: {
  onSelectPreset: (preset: MonadPreset) => void;
  currentConfig?: any;
  onSavePreset?: (name: string, category: string) => void;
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
      {/* FPS Counter */}
      <FPSCounter />

      {/* Preset Gallery Panel */}
      <div className="fixed left-4 top-20 bottom-4 w-80 bg-gray-900/95 backdrop-blur-lg rounded-xl border border-gray-700 shadow-2xl overflow-hidden z-40">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4">
          <h2 className="text-xl font-bold text-white mb-2">Preset Gallery</h2>
          
          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowSaveDialog(true)}
              className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              <Save size={14} />
              Save Current
            </button>
            <button
              onClick={loadCloudPresets}
              className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
              <Download size={14} />
              Refresh
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-2 bg-gray-800 border-b border-gray-700">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`
                  px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap
                  ${selectedCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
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
              <Loader2 className="animate-spin text-purple-500" size={32} />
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
          <div className="bg-gray-900 rounded-xl p-6 w-96 border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Save Current Configuration</h3>
            
            <input
              type="text"
              placeholder="Preset Name"
              value={newPresetName}
              onChange={(e) => setNewPresetName(e.target.value)}
              className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg mb-3 border border-gray-600 focus:border-purple-500 focus:outline-none"
            />
            
            <select
              value={newPresetCategory}
              onChange={(e) => setNewPresetCategory(e.target.value)}
              className="w-full bg-gray-800 text-white px-3 py-2 rounded-lg mb-4 border border-gray-600 focus:border-purple-500 focus:outline-none"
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
                className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />}
                Save
              </button>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2"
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