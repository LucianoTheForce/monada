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
  warehouse: "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/warehouse_with_lights_1k.hdr",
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
    
    // Breathing animation
    const scale = geometry.scale ?? 1.5;
    if (animation.breathing) {
      const breathSpeed = animation.breathingSpeed ?? 1;
      const breathIntensity = animation.breathingIntensity ?? 0.1;
      const breathScale = 1 + Math.sin(state.clock.elapsedTime * breathSpeed) * breathIntensity;
      meshRef.current.scale.setScalar(scale * breathScale);
    } else {
      meshRef.current.scale.setScalar(scale);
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
          (geometry.tube ?? 0.3) * 0.8,  // Sphere radius slightly smaller than tube thickness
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
  const [showGallery, setShowGallery] = useState(true);
  const [presetConfig, setPresetConfig] = useState<any>(null);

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
  const config = useControls(() => ({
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
      scale: { value: getPresetValue('geometry', 'scale', 1.5), min: 0.1, max: 5, step: 0.1 },
      radius: { value: getPresetValue('geometry', 'radius', 1), min: 0.1, max: 3, step: 0.01 },
      tube: { value: getPresetValue('geometry', 'tube', 0.3), min: 0.01, max: 1, step: 0.01 },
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
      toggleGallery: button(() => {
        setShowGallery(!showGallery);
      }),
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
    setPresetConfig(preset.config);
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
        scale: getLevaValue((config as any).scale, 1.5),
        radius: getLevaValue((config as any).radius, 1),
        tube: getLevaValue((config as any).tube, 0.3),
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
      scale: 1.5,
      radius: 1,
      tube: 0.3,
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
    // Set loaded when config is ready - check for a key property
    if (config && (config as any).color !== undefined) {
      setIsLoaded(true);
    }
  }, [config]);

  // Don't render anything until config is ready
  if (!config || (config as any).color === undefined) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-black">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-purple-300 text-xl font-light tracking-wider">Initializing Configurator...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      {/* Preset Gallery */}
      {showGallery && (
        <PresetGallery
          onSelectPreset={applyPreset}
          currentConfig={structuredConfig}
          onSavePreset={(name, category) => {
            console.log("Saving preset:", name, category);
          }}
        />
      )}

      {/* Leva Controls Panel */}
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
            elevation1: "rgba(20, 10, 40, 0.95)",
            elevation2: "rgba(30, 15, 50, 0.98)",
            elevation3: "rgba(40, 20, 60, 1)",
            accent1: "#9333ea",
            accent2: "#a855f7",
            accent3: "#c084fc",
            highlight1: "rgba(147, 51, 234, 0.4)",
            highlight2: "rgba(168, 85, 247, 0.5)",
            highlight3: "rgba(192, 132, 252, 0.6)",
            vivid1: "#ff00ff",
            folderWidgetColor: "#a855f7",
            folderTextColor: "#e9d5ff",
            toolTipBackground: "rgba(20, 10, 40, 0.98)",
            toolTipText: "#e9d5ff",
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

      {/* Floating Header */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 text-center pointer-events-none">
        <h1 className="text-2xl font-thin text-white/80 tracking-[0.4em] uppercase">
          Monad <span className="font-bold">Configurator</span>
        </h1>
        <div className="mt-1 h-[1px] w-32 mx-auto bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
      </div>

      {/* Control Hints */}
      <div className="absolute bottom-4 right-4 z-10 text-right pointer-events-none">
        <div className="bg-gradient-to-br from-purple-950/90 to-black/80 backdrop-blur-xl rounded-2xl px-6 py-4 space-y-2 border border-purple-400/30 shadow-2xl">
          <h3 className="text-sm font-bold text-purple-300 mb-2">Controls</h3>
          <p className="text-xs text-purple-200 flex items-center justify-end gap-2">
            <span>Zoom</span>
            <span className="bg-purple-800/50 px-2 py-1 rounded">Scroll</span>
          </p>
          <p className="text-xs text-purple-200 flex items-center justify-end gap-2">
            <span>Rotate</span>
            <span className="bg-purple-800/50 px-2 py-1 rounded">Left Drag</span>
          </p>
          <p className="text-xs text-purple-200 flex items-center justify-end gap-2">
            <span>Pan</span>
            <span className="bg-purple-800/50 px-2 py-1 rounded">Right Drag</span>
          </p>
        </div>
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