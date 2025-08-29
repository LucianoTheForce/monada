"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  Stage,
  ContactShadows,
  Effects,
  PerspectiveCamera,
  Float,
  useTexture,
  Lightformer,
} from "@react-three/drei";
import { useRef, useState, useEffect, Suspense, useMemo } from "react";
import * as THREE from "three";
import { useControls, folder, button, Leva } from "leva";
import { EffectComposer, Bloom, Vignette, SSAO } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import "../styles/leva-custom.css";
import PresetGallery from "./PresetGallery";
import { MonadPreset } from "@/data/monadPresets";

// HDR Environment presets
const HDR_PRESETS = {
  studio: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr",
  sunset: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/sunset_fairway_1k.hdr",
  forest: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/forest_slope_1k.hdr",
  night: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/moonlit_golf_1k.hdr",
  apartment: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/modern_buildings_2_1k.hdr",
  warehouse: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/empty_warehouse_01_1k.hdr",
  beach: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/kloppenheim_06_1k.hdr",
  city: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/potsdamer_platz_1k.hdr",
};

// Advanced Monad Component with physical materials
function Monad({ config }: { config: any }) {
  const meshRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  
  // Safely access config properties with defaults
  const animation = config?.animation || {};
  const geometry = config?.geometry || {};
  const transform = config?.transform || {};
  const material = config?.material || {};
  
  // Auto-rotation and animation
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    if (animation.autoRotate) {
      const rotSpeed = animation.rotationSpeed ?? 0.5;
      meshRef.current.rotation.x += rotSpeed * delta;
      meshRef.current.rotation.y += rotSpeed * delta * 1.5;
      meshRef.current.rotation.z += rotSpeed * delta * 0.5;
    }
    
    // Breathing animation - apply to both torus and sphere individually
    const scale = geometry.scale ?? 1.4;
    if (animation.breathing) {
      const breathSpeed = animation.breathingSpeed ?? 1;
      const breathIntensity = animation.breathingIntensity ?? 0.1;
      const breathScale = 1 + Math.sin(state.clock.elapsedTime * breathSpeed) * breathIntensity;
      
      // Apply breathing to the entire group (affects both torus and sphere)
      meshRef.current.scale.setScalar(scale * breathScale);
      
      // Also apply individual breathing to ensure both elements animate
      if (torusRef.current) {
        torusRef.current.scale.setScalar(breathScale);
      }
      if (sphereRef.current) {
        sphereRef.current.scale.setScalar(breathScale);
      }
    } else {
      meshRef.current.scale.setScalar(scale);
      // Reset individual scales when breathing is off
      if (torusRef.current) {
        torusRef.current.scale.setScalar(1);
      }
      if (sphereRef.current) {
        sphereRef.current.scale.setScalar(1);
      }
    }
  });

  // Use advanced physical material with safe defaults
  const materialNode = (
    <meshPhysicalMaterial
      color={material.color || "#ffffff"}
      metalness={material.metalness ?? 1.0}
      roughness={material.roughness ?? 0.0}
      reflectivity={material.reflectivity ?? 0.5}
      clearcoat={material.clearcoat ?? 0}
      clearcoatRoughness={material.clearcoatRoughness ?? 0}
      transmission={material.transmission ?? 0}
      ior={material.ior ?? 1.5}
      thickness={material.thickness ?? 0}
      specularIntensity={material.specularIntensity ?? 1}
      specularColor={material.specularColor || "#ffffff"}
      iridescence={material.iridescence ?? 0}
      iridescenceIOR={material.iridescenceIOR ?? 1.3}
      iridescenceThicknessRange={material.iridescenceThicknessRange || [100, 400]}
      sheen={material.sheen ?? 0}
      sheenRoughness={material.sheenRoughness ?? 1}
      sheenColor={material.sheenColor || "#ffffff"}
      emissive={material.emissive || "#000000"}
      emissiveIntensity={material.emissiveIntensity ?? 0}
      envMapIntensity={material.envMapIntensity ?? 1}
    />
  );

  return (
    <group ref={meshRef} position={[
      transform.positionX ?? 0,
      transform.positionY ?? 0,
      transform.positionZ ?? 0
    ]}>
      {/* Main Torus (Outer Ring) */}
      <mesh ref={torusRef} castShadow receiveShadow>
        <torusGeometry args={[
          geometry.radius ?? 1,
          geometry.tube ?? 0.3,
          128,  // Maximum radial segments for smooth inner circle
          200   // Maximum tubular segments for smooth outer circle
        ]} />
        {materialNode}
      </mesh>
      
      {/* Central Sphere (Always present - the dot in the center) */}
      <mesh ref={sphereRef} castShadow receiveShadow>
        <sphereGeometry args={[
          (geometry.tube ?? 0.3) * (geometry.sphereScale ?? 0.8),  // Sphere radius with independent scale
          64,  // Width segments
          64   // Height segments
        ]} />
        {materialNode}
      </mesh>
    </group>
  );
}

// Custom Lights Component
function CustomLights({ config }: { config: any }) {
  const lighting = config?.lighting || {};
  
  return (
    <>
      {/* Ambient Light */}
      <ambientLight
        intensity={lighting.ambientIntensity ?? 0.3}
        color={lighting.ambientColor || "#ffffff"}
      />
      
      {/* Key Light */}
      {(lighting.keyLightEnabled ?? true) && (
        <directionalLight
          position={[
            lighting.keyLightX ?? 5,
            lighting.keyLightY ?? 5,
            lighting.keyLightZ ?? 5
          ]}
          intensity={lighting.keyLightIntensity ?? 1}
          color={lighting.keyLightColor || "#ffffff"}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
      )}
      
      {/* Fill Light */}
      {(lighting.fillLightEnabled ?? true) && (
        <pointLight
          position={[
            lighting.fillLightX ?? -5,
            lighting.fillLightY ?? 0,
            lighting.fillLightZ ?? 5
          ]}
          intensity={lighting.fillLightIntensity ?? 0.5}
          color={lighting.fillLightColor || "#4169e1"}
        />
      )}
      
      {/* Rim Light */}
      {(lighting.rimLightEnabled ?? false) && (
        <pointLight
          position={[
            lighting.rimLightX ?? 0,
            lighting.rimLightY ?? 0,
            lighting.rimLightZ ?? -5
          ]}
          intensity={lighting.rimLightIntensity ?? 0.5}
          color={lighting.rimLightColor || "#ffd700"}
        />
      )}
    </>
  );
}

// Ground/Floor Component
function Ground({ config }: { config: any }) {
  const stage = config?.stage || {};
  
  if (!(stage.showGround ?? false)) return null;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
      <planeGeometry args={[50, 50]} />
      {/* Simplified ground material to avoid shader compilation issues */}
      <meshStandardMaterial
        color={stage.groundColor || "#191919"}
        roughness={stage.groundRoughness ?? 0.8}
        metalness={stage.groundMetalness ?? 0}
      />
    </mesh>
  );
}

export function ConfigurableMonad() {
  const [isLoaded, setIsLoaded] = useState(false);
  // Gallery is always visible, no toggle
  const [presetConfig, setPresetConfig] = useState<any>(null);
  const [showMenus, setShowMenus] = useState(true); // Controls both PresetGallery and Leva panels

  // Use preset values if available, otherwise use defaults
  const getPresetValue = (category: string, key: string, defaultValue: any) => {
    if (presetConfig && presetConfig[category] && presetConfig[category][key] !== undefined) {
      const value = presetConfig[category][key];
      // Handle Leva value objects that might have been saved
      if (value && typeof value === 'object' && 'value' in value) {
        return value.value;
      }
      // Debug logging
      console.log(`Getting preset value for ${category}.${key}:`, value);
      return value;
    }
    return defaultValue;
  };

  // All controls organized to match preset structure
  // Use presetConfig values as initial values when available
  // When passing a function to useControls, it returns [values, set, get]
  const [config, set] = useControls(() => ({
    "🎨 Material": folder({
      color: getPresetValue('material', 'color', "#ffffff"),
      metalness: { value: getPresetValue('material', 'metalness', 1.0), min: 0, max: 1, step: 0.01 },
      roughness: { value: getPresetValue('material', 'roughness', 0.0), min: 0, max: 1, step: 0.01 },
      reflectivity: { value: getPresetValue('material', 'reflectivity', 0.5), min: 0, max: 1, step: 0.01 },
      clearcoat: { value: getPresetValue('material', 'clearcoat', 0), min: 0, max: 1, step: 0.01 },
      clearcoatRoughness: { value: getPresetValue('material', 'clearcoatRoughness', 0), min: 0, max: 1, step: 0.01 },
      transmission: { value: getPresetValue('material', 'transmission', 0), min: 0, max: 1, step: 0.01 },
      ior: { value: getPresetValue('material', 'ior', 1.5), min: 1, max: 2.333, step: 0.001 },
      thickness: { value: getPresetValue('material', 'thickness', 0), min: 0, max: 5, step: 0.01 },
      specularIntensity: { value: getPresetValue('material', 'specularIntensity', 1), min: 0, max: 1, step: 0.01 },
      specularColor: getPresetValue('material', 'specularColor', "#ffffff"),
      iridescence: { value: getPresetValue('material', 'iridescence', 0), min: 0, max: 1, step: 0.01 },
      iridescenceIOR: { value: getPresetValue('material', 'iridescenceIOR', 1.3), min: 1, max: 2.333, step: 0.001 },
      iridescenceThicknessRange: { value: getPresetValue('material', 'iridescenceThicknessRange', [100, 400]), min: 0, max: 1000, step: 1 },
      sheen: { value: getPresetValue('material', 'sheen', 0), min: 0, max: 1, step: 0.01 },
      sheenRoughness: { value: getPresetValue('material', 'sheenRoughness', 1), min: 0, max: 1, step: 0.01 },
      sheenColor: getPresetValue('material', 'sheenColor', "#ffffff"),
      emissive: getPresetValue('material', 'emissive', "#000000"),
      emissiveIntensity: { value: getPresetValue('material', 'emissiveIntensity', 0), min: 0, max: 1, step: 0.01 },
      envMapIntensity: { value: getPresetValue('material', 'envMapIntensity', 1), min: 0, max: 5, step: 0.01 },
    }),

    "📐 Geometry": folder({
      scale: { value: getPresetValue('geometry', 'scale', 1.4), min: 0.1, max: 5, step: 0.1 },
      radius: { value: getPresetValue('geometry', 'radius', 1.79), min: 0.1, max: 3, step: 0.01 },
      tube: { value: getPresetValue('geometry', 'tube', 0.30), min: 0.01, max: 1, step: 0.01 },
      sphereScale: { value: getPresetValue('geometry', 'sphereScale', 1.38), min: 0.1, max: 2, step: 0.01 },
    }),

    "📍 Transform": folder({
      positionX: { value: getPresetValue('transform', 'positionX', 0), min: -5, max: 5, step: 0.1 },
      positionY: { value: getPresetValue('transform', 'positionY', 0), min: -5, max: 5, step: 0.1 },
      positionZ: { value: getPresetValue('transform', 'positionZ', 0), min: -5, max: 5, step: 0.1 },
    }),

    "🎭 Animation": folder({
      autoRotate: getPresetValue('animation', 'autoRotate', true),
      rotationSpeed: { value: getPresetValue('animation', 'rotationSpeed', 0.5), min: 0, max: 2, step: 0.01 },
      breathing: getPresetValue('animation', 'breathing', false),
      breathingSpeed: { value: getPresetValue('animation', 'breathingSpeed', 1), min: 0.1, max: 5, step: 0.1 },
      breathingIntensity: { value: getPresetValue('animation', 'breathingIntensity', 0.1), min: 0, max: 0.5, step: 0.01 },
    }),

    "🌍 Environment": folder({
      preset: {
        value: getPresetValue('environment', 'preset', "studio"),
        options: Object.keys(HDR_PRESETS),
      },
      background: getPresetValue('environment', 'background', false),
      backgroundBlur: { value: getPresetValue('environment', 'backgroundBlur', 0.5), min: 0, max: 1, step: 0.01 },
    }),

    "💡 Lighting": folder({
      // Ambient
      ambientIntensity: { value: getPresetValue('lighting', 'ambientIntensity', 0.3), min: 0, max: 2, step: 0.01 },
      ambientColor: getPresetValue('lighting', 'ambientColor', "#ffffff"),
      
      // Key Light
      keyLightEnabled: getPresetValue('lighting', 'keyLightEnabled', true),
      keyLightIntensity: { value: getPresetValue('lighting', 'keyLightIntensity', 1), min: 0, max: 5, step: 0.01 },
      keyLightColor: getPresetValue('lighting', 'keyLightColor', "#ffffff"),
      keyLightX: { value: getPresetValue('lighting', 'keyLightX', 5), min: -10, max: 10, step: 0.1 },
      keyLightY: { value: getPresetValue('lighting', 'keyLightY', 5), min: -10, max: 10, step: 0.1 },
      keyLightZ: { value: getPresetValue('lighting', 'keyLightZ', 5), min: -10, max: 10, step: 0.1 },
      
      // Fill Light
      fillLightEnabled: getPresetValue('lighting', 'fillLightEnabled', true),
      fillLightIntensity: { value: getPresetValue('lighting', 'fillLightIntensity', 0.5), min: 0, max: 5, step: 0.01 },
      fillLightColor: getPresetValue('lighting', 'fillLightColor', "#4169e1"),
      fillLightX: { value: getPresetValue('lighting', 'fillLightX', -5), min: -10, max: 10, step: 0.1 },
      fillLightY: { value: getPresetValue('lighting', 'fillLightY', 0), min: -10, max: 10, step: 0.1 },
      fillLightZ: { value: getPresetValue('lighting', 'fillLightZ', 5), min: -10, max: 10, step: 0.1 },
      
      // Rim Light
      rimLightEnabled: getPresetValue('lighting', 'rimLightEnabled', false),
      rimLightIntensity: { value: getPresetValue('lighting', 'rimLightIntensity', 0.5), min: 0, max: 5, step: 0.01 },
      rimLightColor: getPresetValue('lighting', 'rimLightColor', "#ffd700"),
      rimLightX: { value: getPresetValue('lighting', 'rimLightX', 0), min: -10, max: 10, step: 0.1 },
      rimLightY: { value: getPresetValue('lighting', 'rimLightY', 0), min: -10, max: 10, step: 0.1 },
      rimLightZ: { value: getPresetValue('lighting', 'rimLightZ', -5), min: -10, max: 10, step: 0.1 },
    }),

    "🌊 Stage": folder({
      showGround: getPresetValue('stage', 'showGround', false),
      groundColor: getPresetValue('stage', 'groundColor', "#191919"),
      groundRoughness: { value: getPresetValue('stage', 'groundRoughness', 0.8), min: 0, max: 1, step: 0.01 },
      groundMetalness: { value: getPresetValue('stage', 'groundMetalness', 0), min: 0, max: 1, step: 0.01 },
      groundBlur: { value: getPresetValue('stage', 'groundBlur', 300), min: 0, max: 1000, step: 10 },
      groundMixBlur: { value: getPresetValue('stage', 'groundMixBlur', 1), min: 0, max: 1, step: 0.01 },
      groundMixStrength: { value: getPresetValue('stage', 'groundMixStrength', 80), min: 0, max: 100, step: 1 },
      groundDepthScale: { value: getPresetValue('stage', 'groundDepthScale', 1.2), min: 0, max: 5, step: 0.1 },
      showShadows: getPresetValue('stage', 'showShadows', true),
    }),

    "📸 Camera": folder({
      fov: { value: getPresetValue('camera', 'fov', 50), min: 20, max: 80, step: 1 },
      cameraX: { value: getPresetValue('camera', 'cameraX', 3), min: -10, max: 10, step: 0.1 },
      cameraY: { value: getPresetValue('camera', 'cameraY', 2), min: -10, max: 10, step: 0.1 },
      cameraZ: { value: getPresetValue('camera', 'cameraZ', 5), min: 2, max: 15, step: 0.1 },
      autoRotateCamera: getPresetValue('camera', 'autoRotateCamera', false),
      autoRotateCameraSpeed: { value: getPresetValue('camera', 'autoRotateCameraSpeed', 1), min: 0.1, max: 5, step: 0.1 },
    }),

    "🎯 Actions": folder({
      resetView: button(() => {
        window.location.reload();
      }),
      exportConfig: button(() => {
        // Only export if config exists
        if (!config) {
          console.warn("Config not ready yet");
          return;
        }
         // Create structured config for export - Leva returns flat object
        const exportData = {
          material: {
            color: (config as any).color,
            metalness: (config as any).metalness,
            roughness: (config as any).roughness,
            reflectivity: (config as any).reflectivity,
            clearcoat: (config as any).clearcoat,
            clearcoatRoughness: (config as any).clearcoatRoughness,
            transmission: (config as any).transmission,
            ior: (config as any).ior,
            thickness: (config as any).thickness,
            specularIntensity: (config as any).specularIntensity,
            specularColor: (config as any).specularColor,
            iridescence: (config as any).iridescence,
            iridescenceIOR: (config as any).iridescenceIOR,
            iridescenceThicknessRange: (config as any).iridescenceThicknessRange,
            sheen: (config as any).sheen,
            sheenRoughness: (config as any).sheenRoughness,
            sheenColor: (config as any).sheenColor,
            emissive: (config as any).emissive,
            emissiveIntensity: (config as any).emissiveIntensity,
            envMapIntensity: (config as any).envMapIntensity,
          },
          geometry: {
            scale: (config as any).scale,
            radius: (config as any).radius,
            tube: (config as any).tube,
            sphereScale: (config as any).sphereScale,
          },
          transform: {
            positionX: (config as any).positionX,
            positionY: (config as any).positionY,
            positionZ: (config as any).positionZ,
          },
          animation: {
            autoRotate: (config as any).autoRotate,
            rotationSpeed: (config as any).rotationSpeed,
            breathing: (config as any).breathing,
            breathingSpeed: (config as any).breathingSpeed,
            breathingIntensity: (config as any).breathingIntensity,
          },
          environment: {
            preset: (config as any).preset,
            background: (config as any).background,
            backgroundBlur: (config as any).backgroundBlur,
          },
          lighting: {
            ambientIntensity: (config as any).ambientIntensity,
            ambientColor: (config as any).ambientColor,
            keyLightEnabled: (config as any).keyLightEnabled,
            keyLightIntensity: (config as any).keyLightIntensity,
            keyLightColor: (config as any).keyLightColor,
            keyLightX: (config as any).keyLightX,
            keyLightY: (config as any).keyLightY,
            keyLightZ: (config as any).keyLightZ,
            fillLightEnabled: (config as any).fillLightEnabled,
            fillLightIntensity: (config as any).fillLightIntensity,
            fillLightColor: (config as any).fillLightColor,
            fillLightX: (config as any).fillLightX,
            fillLightY: (config as any).fillLightY,
            fillLightZ: (config as any).fillLightZ,
            rimLightEnabled: (config as any).rimLightEnabled,
            rimLightIntensity: (config as any).rimLightIntensity,
            rimLightColor: (config as any).rimLightColor,
            rimLightX: (config as any).rimLightX,
            rimLightY: (config as any).rimLightY,
            rimLightZ: (config as any).rimLightZ,
          },
          stage: {
            showGround: (config as any).showGround,
            groundColor: (config as any).groundColor,
            groundRoughness: (config as any).groundRoughness,
            groundMetalness: (config as any).groundMetalness,
            groundBlur: (config as any).groundBlur,
            groundMixBlur: (config as any).groundMixBlur,
            groundMixStrength: (config as any).groundMixStrength,
            groundDepthScale: (config as any).groundDepthScale,
            showShadows: (config as any).showShadows,
          },
          camera: {
            fov: (config as any).fov,
            cameraX: (config as any).cameraX,
            cameraY: (config as any).cameraY,
            cameraZ: (config as any).cameraZ,
            autoRotateCamera: (config as any).autoRotateCamera,
            autoRotateCameraSpeed: (config as any).autoRotateCameraSpeed,
          },
        };

        const configString = JSON.stringify(exportData, null, 2);
        const blob = new Blob([configString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `monad-config-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }),
      takeScreenshot: button(() => {
        const canvas = document.querySelector('canvas');
        if (canvas) {
          canvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `monad-${Date.now()}.png`;
              a.click();
              URL.revokeObjectURL(url);
            }
          });
        }
      }),
    }),
  }), [presetConfig]);  // Add dependency on presetConfig to trigger updates

  // Function to apply preset in real-time
  const applyPreset = (preset: MonadPreset) => {
    console.log('Applying preset:', preset.name);
    // Update the preset config state
    setPresetConfig(preset.config);
    
    // Use Leva's set function to update all control values
    const updates: Record<string, any> = {};
    
    // Material properties
    if (preset.config.material) {
      if (preset.config.material.color) updates.color = preset.config.material.color;
      if (preset.config.material.emissive) updates.emissive = preset.config.material.emissive;
      if (preset.config.material.emissiveIntensity !== undefined) updates.emissiveIntensity = preset.config.material.emissiveIntensity;
      if (preset.config.material.metalness !== undefined) updates.metalness = preset.config.material.metalness;
      if (preset.config.material.roughness !== undefined) updates.roughness = preset.config.material.roughness;
      if (preset.config.material.transmission !== undefined) updates.transmission = preset.config.material.transmission;
      if (preset.config.material.thickness !== undefined) updates.thickness = preset.config.material.thickness;
      if (preset.config.material.ior !== undefined) updates.ior = preset.config.material.ior;
      if (preset.config.material.reflectivity !== undefined) updates.reflectivity = preset.config.material.reflectivity;
      if (preset.config.material.clearcoat !== undefined) updates.clearcoat = preset.config.material.clearcoat;
      if (preset.config.material.clearcoatRoughness !== undefined) updates.clearcoatRoughness = preset.config.material.clearcoatRoughness;
      if (preset.config.material.sheen !== undefined) updates.sheen = preset.config.material.sheen;
      if (preset.config.material.sheenColor) updates.sheenColor = preset.config.material.sheenColor;
      if (preset.config.material.sheenRoughness !== undefined) updates.sheenRoughness = preset.config.material.sheenRoughness;
      if (preset.config.material.specularIntensity !== undefined) updates.specularIntensity = preset.config.material.specularIntensity;
      if (preset.config.material.specularColor) updates.specularColor = preset.config.material.specularColor;
      if (preset.config.material.attenuationDistance !== undefined) updates.attenuationDistance = preset.config.material.attenuationDistance;
      if (preset.config.material.attenuationColor) updates.attenuationColor = preset.config.material.attenuationColor;
      if (preset.config.material.anisotropy !== undefined) updates.anisotropy = preset.config.material.anisotropy;
      if (preset.config.material.anisotropyRotation !== undefined) updates.anisotropyRotation = preset.config.material.anisotropyRotation;
    }
    
    // Geometry properties
    if (preset.config.geometry) {
      if (preset.config.geometry.scale !== undefined) updates.scale = preset.config.geometry.scale;
      if (preset.config.geometry.radius !== undefined) updates.radius = preset.config.geometry.radius;
      if (preset.config.geometry.tube !== undefined) updates.tube = preset.config.geometry.tube;
      if (preset.config.geometry.sphereScale !== undefined) updates.sphereScale = preset.config.geometry.sphereScale;
    }
    
    // Transform properties
    if (preset.config.transform) {
      if (preset.config.transform.positionX !== undefined) updates.positionX = preset.config.transform.positionX;
      if (preset.config.transform.positionY !== undefined) updates.positionY = preset.config.transform.positionY;
      if (preset.config.transform.positionZ !== undefined) updates.positionZ = preset.config.transform.positionZ;
      if (preset.config.transform.rotationX !== undefined) updates.rotationX = preset.config.transform.rotationX;
      if (preset.config.transform.rotationY !== undefined) updates.rotationY = preset.config.transform.rotationY;
      if (preset.config.transform.rotationZ !== undefined) updates.rotationZ = preset.config.transform.rotationZ;
    }
    
    // Animation properties
    if (preset.config.animation) {
      if (preset.config.animation.autoRotate !== undefined) updates.autoRotate = preset.config.animation.autoRotate;
      if (preset.config.animation.rotationSpeed !== undefined) updates.rotationSpeed = preset.config.animation.rotationSpeed;
      if (preset.config.animation.floatAnimation !== undefined) updates.floatAnimation = preset.config.animation.floatAnimation;
      if (preset.config.animation.floatSpeed !== undefined) updates.floatSpeed = preset.config.animation.floatSpeed;
      if (preset.config.animation.floatIntensity !== undefined) updates.floatIntensity = preset.config.animation.floatIntensity;
      if (preset.config.animation.pulseAnimation !== undefined) updates.pulseAnimation = preset.config.animation.pulseAnimation;
      if (preset.config.animation.pulseSpeed !== undefined) updates.pulseSpeed = preset.config.animation.pulseSpeed;
      if (preset.config.animation.pulseIntensity !== undefined) updates.pulseIntensity = preset.config.animation.pulseIntensity;
    }
    
    // Environment properties
    if (preset.config.environment) {
      if (preset.config.environment.background) updates.background = preset.config.environment.background;
      if (preset.config.environment.backgroundBlur !== undefined) updates.backgroundBlur = preset.config.environment.backgroundBlur;
      if (preset.config.environment.environmentIntensity !== undefined) updates.environmentIntensity = preset.config.environment.environmentIntensity;
      if (preset.config.environment.preset) updates.preset = preset.config.environment.preset;
    }
    
    // Lighting properties
    if (preset.config.lighting) {
      if (preset.config.lighting.ambientIntensity !== undefined) updates.ambientIntensity = preset.config.lighting.ambientIntensity;
      if (preset.config.lighting.pointLightIntensity !== undefined) updates.pointLightIntensity = preset.config.lighting.pointLightIntensity;
      if (preset.config.lighting.pointLightColor) updates.pointLightColor = preset.config.lighting.pointLightColor;
      if (preset.config.lighting.spotLightIntensity !== undefined) updates.spotLightIntensity = preset.config.lighting.spotLightIntensity;
      if (preset.config.lighting.spotLightColor) updates.spotLightColor = preset.config.lighting.spotLightColor;
      if (preset.config.lighting.spotLightAngle !== undefined) updates.spotLightAngle = preset.config.lighting.spotLightAngle;
      if (preset.config.lighting.spotLightPenumbra !== undefined) updates.spotLightPenumbra = preset.config.lighting.spotLightPenumbra;
    }
    
    // Stage properties
    if (preset.config.stage) {
      if (preset.config.stage.shadows !== undefined) updates.shadows = preset.config.stage.shadows;
      if (preset.config.stage.shadowOpacity !== undefined) updates.shadowOpacity = preset.config.stage.shadowOpacity;
      if (preset.config.stage.shadowBlur !== undefined) updates.shadowBlur = preset.config.stage.shadowBlur;
      if (preset.config.stage.groundReflection !== undefined) updates.groundReflection = preset.config.stage.groundReflection;
      if (preset.config.stage.groundReflectivity !== undefined) updates.groundReflectivity = preset.config.stage.groundReflectivity;
      if (preset.config.stage.gridHelper !== undefined) updates.gridHelper = preset.config.stage.gridHelper;
      if (preset.config.stage.gridSize !== undefined) updates.gridSize = preset.config.stage.gridSize;
      if (preset.config.stage.gridDivisions !== undefined) updates.gridDivisions = preset.config.stage.gridDivisions;
    }
    
    // Camera properties
    if (preset.config.camera) {
      if (preset.config.camera.fov !== undefined) updates.fov = preset.config.camera.fov;
      if (preset.config.camera.zoom !== undefined) updates.zoom = preset.config.camera.zoom;
      if (preset.config.camera.near !== undefined) updates.near = preset.config.camera.near;
      if (preset.config.camera.far !== undefined) updates.far = preset.config.camera.far;
    }
    
    // Apply all updates to Leva controls
    if (Object.keys(updates).length > 0) {
      set(updates);
    }
  };

  // Helper function to extract value from Leva controls
  const getLevaValue = (val: any, defaultValue: any) => {
    // Handle undefined or null
    if (val === undefined || val === null) {
      return defaultValue;
    }
    
    // Handle arrays (for range values that might return tuples)
    if (Array.isArray(val)) {
      // If it's a tuple from a slider range, take the first value
      if (val.length > 0 && typeof val[0] === 'number') {
        return val[0];
      }
      return val; // Return array as-is for things like iridescenceThicknessRange
    }
    
    // Handle Leva value objects
    if (typeof val === 'object' && 'value' in val) {
      return getLevaValue(val.value, defaultValue);
    }
    
    // Handle objects that might have nested properties
    if (typeof val === 'object' && !Array.isArray(val)) {
      const keys = Object.keys(val);
      // If it has a single property, extract it
      if (keys.length === 1 && keys[0] !== 'value') {
        return getLevaValue(val[keys[0]], defaultValue);
      }
    }
    
    return val;
  };

  // Structure config for PresetGallery with default values
  // Check if config exists and provide complete defaults if not
  const structuredConfig = config ? (() => {
    // Leva returns a flat object - access properties directly
    return {
      material: {
        color: getLevaValue((config as any).color, "#ffffff"),
        metalness: getLevaValue((config as any).metalness, 1.0),
        roughness: getLevaValue((config as any).roughness, 0.0),
        reflectivity: getLevaValue((config as any).reflectivity, 0.5),
        clearcoat: getLevaValue((config as any).clearcoat, 0),
        clearcoatRoughness: getLevaValue((config as any).clearcoatRoughness, 0),
        transmission: getLevaValue((config as any).transmission, 0),
        ior: getLevaValue((config as any).ior, 1.5),
        thickness: getLevaValue((config as any).thickness, 0),
        specularIntensity: getLevaValue((config as any).specularIntensity, 1),
        specularColor: getLevaValue((config as any).specularColor, "#ffffff"),
        iridescence: getLevaValue((config as any).iridescence, 0),
        iridescenceIOR: getLevaValue((config as any).iridescenceIOR, 1.3),
        iridescenceThicknessRange: getLevaValue((config as any).iridescenceThicknessRange, [100, 400]),
        sheen: getLevaValue((config as any).sheen, 0),
        sheenRoughness: getLevaValue((config as any).sheenRoughness, 1),
        sheenColor: getLevaValue((config as any).sheenColor, "#ffffff"),
        emissive: getLevaValue((config as any).emissive, "#000000"),
        emissiveIntensity: getLevaValue((config as any).emissiveIntensity, 0),
        envMapIntensity: getLevaValue((config as any).envMapIntensity, 1),
      },
      geometry: {
        scale: getLevaValue((config as any).scale, 1.4),
        radius: getLevaValue((config as any).radius, 1.79),
        tube: getLevaValue((config as any).tube, 0.30),
        sphereScale: getLevaValue((config as any).sphereScale, 1.38),
      },
      transform: {
        positionX: getLevaValue((config as any).positionX, 0),
        positionY: getLevaValue((config as any).positionY, 0),
        positionZ: getLevaValue((config as any).positionZ, 0),
      },
      animation: {
        autoRotate: getLevaValue((config as any).autoRotate, true),
        rotationSpeed: getLevaValue((config as any).rotationSpeed, 0.5),
        breathing: getLevaValue((config as any).breathing, false),
        breathingSpeed: getLevaValue((config as any).breathingSpeed, 1),
        breathingIntensity: getLevaValue((config as any).breathingIntensity, 0.1),
      },
      environment: {
        preset: getLevaValue((config as any).preset, "studio"),
        background: getLevaValue((config as any).background, false),
        backgroundBlur: getLevaValue((config as any).backgroundBlur, 0.5),
      },
      lighting: {
        ambientIntensity: getLevaValue((config as any).ambientIntensity, 0.3),
        ambientColor: getLevaValue((config as any).ambientColor, "#ffffff"),
        keyLightEnabled: getLevaValue((config as any).keyLightEnabled, true),
        keyLightIntensity: getLevaValue((config as any).keyLightIntensity, 1),
        keyLightColor: getLevaValue((config as any).keyLightColor, "#ffffff"),
        keyLightX: getLevaValue((config as any).keyLightX, 5),
        keyLightY: getLevaValue((config as any).keyLightY, 5),
        keyLightZ: getLevaValue((config as any).keyLightZ, 5),
        fillLightEnabled: getLevaValue((config as any).fillLightEnabled, true),
        fillLightIntensity: getLevaValue((config as any).fillLightIntensity, 0.5),
        fillLightColor: getLevaValue((config as any).fillLightColor, "#4169e1"),
        fillLightX: getLevaValue((config as any).fillLightX, -5),
        fillLightY: getLevaValue((config as any).fillLightY, 0),
        fillLightZ: getLevaValue((config as any).fillLightZ, 5),
        rimLightEnabled: getLevaValue((config as any).rimLightEnabled, false),
        rimLightIntensity: getLevaValue((config as any).rimLightIntensity, 0.5),
        rimLightColor: getLevaValue((config as any).rimLightColor, "#ffd700"),
        rimLightX: getLevaValue((config as any).rimLightX, 0),
        rimLightY: getLevaValue((config as any).rimLightY, 0),
        rimLightZ: getLevaValue((config as any).rimLightZ, -5),
      },
      stage: {
        showGround: getLevaValue((config as any).showGround, false),
        groundColor: getLevaValue((config as any).groundColor, "#191919"),
        groundRoughness: getLevaValue((config as any).groundRoughness, 0.8),
        groundMetalness: getLevaValue((config as any).groundMetalness, 0),
        groundBlur: getLevaValue((config as any).groundBlur, 300),
        groundMixBlur: getLevaValue((config as any).groundMixBlur, 1),
        groundMixStrength: getLevaValue((config as any).groundMixStrength, 80),
        groundDepthScale: getLevaValue((config as any).groundDepthScale, 1.2),
        showShadows: getLevaValue((config as any).showShadows, true),
      },
      camera: {
        fov: getLevaValue((config as any).fov, 50),
        cameraX: getLevaValue((config as any).cameraX, 3),
        cameraY: getLevaValue((config as any).cameraY, 2),
        cameraZ: getLevaValue((config as any).cameraZ, 5),
        autoRotateCamera: getLevaValue((config as any).autoRotateCamera, false),
        autoRotateCameraSpeed: getLevaValue((config as any).autoRotateCameraSpeed, 1),
      },
    };
  })() : {
    // Complete default config when config is undefined
    material: {
      color: "#ffffff",
      metalness: 1.0,
      roughness: 0.0,
      reflectivity: 0.5,
      clearcoat: 0,
      clearcoatRoughness: 0,
      transmission: 0,
      ior: 1.5,
      thickness: 0,
      specularIntensity: 1,
      specularColor: "#ffffff",
      iridescence: 0,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [100, 400],
      sheen: 0,
      sheenRoughness: 1,
      sheenColor: "#ffffff",
      emissive: "#000000",
      emissiveIntensity: 0,
      envMapIntensity: 1,
    },
    geometry: {
      scale: 1.4,
      radius: 1.79,
      tube: 0.30,
      sphereScale: 1.38,
    },
    transform: {
      positionX: 0,
      positionY: 0,
      positionZ: 0,
    },
    animation: {
      autoRotate: true,
      rotationSpeed: 0.5,
      breathing: false,
      breathingSpeed: 1,
      breathingIntensity: 0.1,
    },
    environment: {
      preset: "studio",
      background: false,
      backgroundBlur: 0.5,
    },
    lighting: {
      ambientIntensity: 0.3,
      ambientColor: "#ffffff",
      keyLightEnabled: true,
      keyLightIntensity: 1,
      keyLightColor: "#ffffff",
      keyLightX: 5,
      keyLightY: 5,
      keyLightZ: 5,
      fillLightEnabled: true,
      fillLightIntensity: 0.5,
      fillLightColor: "#4169e1",
      fillLightX: -5,
      fillLightY: 0,
      fillLightZ: 5,
      rimLightEnabled: false,
      rimLightIntensity: 0.5,
      rimLightColor: "#ffd700",
      rimLightX: 0,
      rimLightY: 0,
      rimLightZ: -5,
    },
    stage: {
      showGround: false,
      groundColor: "#191919",
      groundRoughness: 0.8,
      groundMetalness: 0,
      groundBlur: 300,
      groundMixBlur: 1,
      groundMixStrength: 80,
      groundDepthScale: 1.2,
      showShadows: true,
    },
    camera: {
      fov: 50,
      cameraX: 3,
      cameraY: 2,
      cameraZ: 5,
      autoRotateCamera: false,
      autoRotateCameraSpeed: 1,
    },
  };

  useEffect(() => {
    // Debug logging to see what config contains
    console.log('Config object:', config);
    console.log('Config type:', typeof config);
    if (config) {
      console.log('Config keys:', Object.keys(config));
      console.log('Config.color:', (config as any).color);
    }
    
    // Debug menu state
    console.log('Menu state - showMenus:', showMenus);
    
    // Set loaded immediately since we're using default values
    setIsLoaded(true);
  }, [config, showMenus]);

  // Add spacebar toggle for menus
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Check for spacebar without requiring document.body target
      // This fixes the issue where focus might be on other elements
      if (e.code === 'Space' && !e.ctrlKey && !e.altKey && !e.metaKey) {
        // Only prevent default if we're not in an input field
        const target = e.target as HTMLElement;
        if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
          e.preventDefault();
          console.log('Spacebar event detected');
          setShowMenus(prev => {
            const newValue = !prev;
            console.log('Spacebar pressed - toggling both panels from', prev, 'to:', newValue);
            return newValue;
          });
        } else {
          console.log('Spacebar ignored - focus on input field');
        }
      }
    };

    console.log('Setting up spacebar listener');
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      console.log('Removing spacebar listener');
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  // Show loading state only briefly during initial mount
  if (!isLoaded && !config) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-gray-300 text-xl font-light tracking-wider">Initializing Configurator...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Preset Gallery - Toggle with spacebar */}
      <div
        className="absolute left-0 top-0 z-[1000] h-full"
        style={{
          transform: showMenus ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.7s ease-in-out',
          width: '320px' // Ensure the container has width
        }}
      >
        <PresetGallery
          onSelectPreset={applyPreset}
          currentConfig={structuredConfig}
          onSavePreset={(name, category) => {
            console.log("Saving preset:", name, category);
          }}
          isEmbedded={true}
        />
      </div>

      {/* Leva Controls Panel - Toggle with spacebar */}
      <div
        className="absolute right-0 top-0 z-[1000] h-full"
        style={{
          transform: showMenus ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.7s ease-in-out',
          width: '380px' // Match Leva's rootWidth
        }}
      >
        <Leva
          collapsed={false}
          oneLineLabels={false}
          hideCopyButton={false}
          theme={{
            sizes: {
              rootWidth: "380px",
              controlWidth: "160px",
              numberInputMinWidth: "60px",
              scrubberWidth: "8px",
              scrubberHeight: "20px",
              folderTitleHeight: "24px",
              checkboxSize: "18px",
              rowHeight: "28px",
              colorPickerHeight: "100px",
              colorPickerWidth: "160px",
              imagePreviewHeight: "120px",
              imagePreviewWidth: "120px",
              monitorHeight: "60px",
              titleBarHeight: "32px",
            },
            space: {
              sm: "8px",
              md: "12px",
              rowGap: "10px",
            },
            fontSizes: {
              root: "13px",
              toolTip: "11px",
            },
            colors: {
              elevation1: "#000000",
              elevation2: "#0a0a0a",
              elevation3: "#1a1a1a",
              accent1: "#ffffff",
              accent2: "#ffffff",
              accent3: "#ffffff",
              highlight1: "#333333",
              highlight2: "#444444",
              highlight3: "#555555",
              vivid1: "#ffffff",
              folderWidgetColor: "#ffffff",
              folderTextColor: "#ffffff",
              toolTipBackground: "#000000",
              toolTipText: "#ffffff",
            },
            radii: {
              xs: "3px",
              sm: "6px",
              lg: "10px",
            },
            fonts: {
              mono: "'SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', monospace",
              sans: "'Inter', system-ui, sans-serif",
          },
        }}
        />
      </div>


      {/* Canvas */}
      <Canvas
        className="!absolute !inset-0"
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        shadows
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <Suspense fallback={null}>
          {/* Camera */}
          <PerspectiveCamera
            makeDefault
            position={[structuredConfig.camera.cameraX, structuredConfig.camera.cameraY, structuredConfig.camera.cameraZ]}
            fov={structuredConfig.camera.fov}
          />
          
          {/* Orbit Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            autoRotate={structuredConfig.camera.autoRotateCamera}
            autoRotateSpeed={structuredConfig.camera.autoRotateCameraSpeed}
            minDistance={2}
            maxDistance={12}
            maxPolarAngle={Math.PI * 0.85}
            enableDamping={true}
            dampingFactor={0.05}
            target={[0, 0, 0]}
            makeDefault
          />
          
          {/* Environment with proper lighting */}
          <Environment
            files={HDR_PRESETS[structuredConfig.environment.preset as keyof typeof HDR_PRESETS]}
            background={structuredConfig.environment.background}
            backgroundBlurriness={structuredConfig.environment.backgroundBlur}
          />
          
          {/* Lights */}
          <CustomLights config={structuredConfig} />
          
          {/* Ground */}
          <Ground config={structuredConfig} />
          
          {/* Main Monad */}
          <Float
            speed={2}
            rotationIntensity={0}
            floatIntensity={0.5}
            floatingRange={[-0.1, 0.1]}
          >
            <Monad config={structuredConfig} />
          </Float>
          
          {/* Shadows */}
          {structuredConfig.stage.showShadows && (
            <ContactShadows
              position={[0, -2, 0]}
              opacity={0.5}
              scale={10}
              blur={2.5}
              far={10}
            />
          )}
        </Suspense>
      </Canvas>

    </div>
  );
}