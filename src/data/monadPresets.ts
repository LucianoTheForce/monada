// 30+ High-Quality Monad Presets with Consistent Branding
export interface MonadPreset {
  id: string;
  name: string;
  category: 'Chrome' | 'Glass' | 'Metallic' | 'Holographic' | 'Artistic' | 'Neon' | 'Classic';
  thumbnail?: string;
  config: any;
  description: string;
  author?: string;
  createdAt?: string;
  isDefault?: boolean;
}

export const defaultPresets: MonadPreset[] = [
  // Chrome Collection
  {
    id: 'chrome-classic',
    name: 'Chrome Classic',
    category: 'Chrome',
    description: 'Pure chrome with mirror finish',
    isDefault: true,
    config: {
      material: {
        color: '#ffffff',
        metalness: 1.0,
        roughness: 0.0,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.0,
        envMapIntensity: 3.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.5,
        breathing: true,
        breathingSpeed: 1.0,
        breathingIntensity: 0.1,
      },
      environment: {
        preset: 'studio',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 2.0,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'chrome-gold',
    name: 'Gold Chrome',
    category: 'Chrome',
    description: 'Luxurious golden chrome finish',
    config: {
      material: {
        color: '#FFD700',
        metalness: 1.0,
        roughness: 0.05,
        reflectivity: 1.0,
        clearcoat: 0.8,
        clearcoatRoughness: 0.1,
        envMapIntensity: 4.0,
        emissive: '#FFD700',
        emissiveIntensity: 0.1,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.3,
        breathing: true,
        breathingSpeed: 0.8,
        breathingIntensity: 0.08,
      },
      environment: {
        preset: 'sunset',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.6,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 2.0,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'chrome-rose',
    name: 'Rose Gold Chrome',
    category: 'Chrome',
    description: 'Elegant rose gold metallic',
    config: {
      material: {
        color: '#B76E79',
        metalness: 1.0,
        roughness: 0.02,
        reflectivity: 0.9,
        clearcoat: 0.9,
        clearcoatRoughness: 0.05,
        envMapIntensity: 3.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.4,
        breathing: true,
        breathingSpeed: 1.2,
        breathingIntensity: 0.06,
      },
      environment: {
        preset: 'apartment',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.4,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'chrome-black',
    name: 'Black Chrome',
    category: 'Chrome',
    description: 'Dark chrome with deep reflections',
    config: {
      material: {
        color: '#1a1a1a',
        metalness: 1.0,
        roughness: 0.01,
        reflectivity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.0,
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.6,
        breathing: false,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightIntensity: 1.0,
        rimLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },

  // Glass Collection
  {
    id: 'glass-crystal',
    name: 'Crystal Clear',
    category: 'Glass',
    description: 'Pure crystal glass with refraction',
    config: {
      material: {
        color: '#ffffff',
        metalness: 0,
        roughness: 0,
        transmission: 0.95,
        thickness: 0.5,
        ior: 1.5,
        envMapIntensity: 2.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.3,
        breathing: true,
        breathingSpeed: 0.7,
        breathingIntensity: 0.05,
      },
      environment: {
        preset: 'studio',
        background: true,
        backgroundBlur: 0.3,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'glass-emerald',
    name: 'Emerald Glass',
    category: 'Glass',
    description: 'Deep emerald tinted glass',
    config: {
      material: {
        color: '#50C878',
        metalness: 0,
        roughness: 0,
        transmission: 0.9,
        thickness: 0.8,
        ior: 1.8,
        envMapIntensity: 2.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.4,
        breathing: true,
        breathingSpeed: 1.0,
        breathingIntensity: 0.07,
      },
      environment: {
        preset: 'forest',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'glass-sapphire',
    name: 'Sapphire Glass',
    category: 'Glass',
    description: 'Royal blue sapphire glass',
    config: {
      material: {
        color: '#0F52BA',
        metalness: 0,
        roughness: 0,
        transmission: 0.85,
        thickness: 0.6,
        ior: 2.0,
        envMapIntensity: 3.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.35,
        breathing: true,
        breathingSpeed: 0.9,
        breathingIntensity: 0.06,
      },
      environment: {
        preset: 'beach',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'glass-ruby',
    name: 'Ruby Glass',
    category: 'Glass',
    description: 'Deep ruby red glass',
    config: {
      material: {
        color: '#E0115F',
        metalness: 0,
        roughness: 0,
        transmission: 0.88,
        thickness: 0.7,
        ior: 1.7,
        envMapIntensity: 2.8,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.45,
        breathing: true,
        breathingSpeed: 1.1,
        breathingIntensity: 0.08,
      },
      environment: {
        preset: 'sunset',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },

  // Holographic Collection
  {
    id: 'holo-rainbow',
    name: 'Rainbow Holographic',
    category: 'Holographic',
    description: 'Iridescent rainbow effect',
    config: {
      material: {
        color: '#ffffff',
        metalness: 0.9,
        roughness: 0.1,
        iridescence: 1.0,
        iridescenceIOR: 2.0,
        iridescenceThicknessRange: [100, 400],
        envMapIntensity: 4.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.5,
        breathing: true,
        breathingSpeed: 1.0,
        breathingIntensity: 0.1,
      },
      environment: {
        preset: 'studio',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 2.0,
        keyLightColor: '#ffffff',
        point1Enabled: true,
        point1Color: '#ff00ff',
        point1Intensity: 1.5,
        point2Enabled: true,
        point2Color: '#00ffff',
        point2Intensity: 1.5,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'holo-prism',
    name: 'Prism Effect',
    category: 'Holographic',
    description: 'Prismatic light splitting',
    config: {
      material: {
        color: '#f0f0f0',
        metalness: 0.95,
        roughness: 0.05,
        iridescence: 1.0,
        iridescenceIOR: 2.2,
        iridescenceThicknessRange: [200, 500],
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.6,
        breathing: true,
        breathingSpeed: 0.8,
        breathingIntensity: 0.12,
      },
      environment: {
        preset: 'warehouse',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 2.0,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'holo-cosmic',
    name: 'Cosmic Hologram',
    category: 'Holographic',
    description: 'Deep space holographic',
    config: {
      material: {
        color: '#4B0082',
        metalness: 0.85,
        roughness: 0.15,
        iridescence: 1.0,
        iridescenceIOR: 1.8,
        iridescenceThicknessRange: [150, 450],
        envMapIntensity: 3.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.4,
        breathing: true,
        breathingSpeed: 1.5,
        breathingIntensity: 0.15,
      },
      environment: {
        preset: 'night',
        background: true,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },

  // Metallic Collection
  {
    id: 'metal-platinum',
    name: 'Platinum',
    category: 'Metallic',
    description: 'Premium platinum finish',
    config: {
      material: {
        color: '#E5E4E2',
        metalness: 0.95,
        roughness: 0.1,
        envMapIntensity: 3.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.35,
        breathing: true,
        breathingSpeed: 0.9,
        breathingIntensity: 0.07,
      },
      environment: {
        preset: 'studio',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'metal-copper',
    name: 'Copper',
    category: 'Metallic',
    description: 'Warm copper metal',
    config: {
      material: {
        color: '#B87333',
        metalness: 0.9,
        roughness: 0.2,
        emissive: '#B87333',
        emissiveIntensity: 0.05,
        envMapIntensity: 2.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.4,
        breathing: true,
        breathingSpeed: 1.0,
        breathingIntensity: 0.08,
      },
      environment: {
        preset: 'warehouse',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'metal-titanium',
    name: 'Titanium',
    category: 'Metallic',
    description: 'Strong titanium alloy',
    config: {
      material: {
        color: '#878681',
        metalness: 0.85,
        roughness: 0.15,
        envMapIntensity: 3.2,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.5,
        breathing: false,
      },
      environment: {
        preset: 'city',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'metal-bronze',
    name: 'Bronze',
    category: 'Metallic',
    description: 'Ancient bronze patina',
    config: {
      material: {
        color: '#CD7F32',
        metalness: 0.8,
        roughness: 0.3,
        envMapIntensity: 2.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.3,
        breathing: true,
        breathingSpeed: 0.6,
        breathingIntensity: 0.05,
      },
      environment: {
        preset: 'forest',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },

  // Neon Collection
  {
    id: 'neon-cyan',
    name: 'Neon Cyan',
    category: 'Neon',
    description: 'Bright cyan neon glow',
    config: {
      material: {
        color: '#00FFFF',
        metalness: 0.7,
        roughness: 0.1,
        emissive: '#00FFFF',
        emissiveIntensity: 0.5,
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.8,
        breathing: true,
        breathingSpeed: 2.0,
        breathingIntensity: 0.2,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightColor: '#00FFFF',
        rimLightIntensity: 2.0,
      },
      effects: {
        bloomEnabled: true,
        bloomIntensity: 2.0,
        bloomThreshold: 0.8,
        bloomRadius: 0.5,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'neon-magenta',
    name: 'Neon Magenta',
    category: 'Neon',
    description: 'Vibrant magenta neon',
    config: {
      material: {
        color: '#FF00FF',
        metalness: 0.7,
        roughness: 0.1,
        emissive: '#FF00FF',
        emissiveIntensity: 0.5,
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.7,
        breathing: true,
        breathingSpeed: 1.8,
        breathingIntensity: 0.18,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightColor: '#FF00FF',
        rimLightIntensity: 2.0,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'neon-lime',
    name: 'Neon Lime',
    category: 'Neon',
    description: 'Electric lime green',
    config: {
      material: {
        color: '#32CD32',
        metalness: 0.7,
        roughness: 0.1,
        emissive: '#32CD32',
        emissiveIntensity: 0.5,
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.9,
        breathing: true,
        breathingSpeed: 1.5,
        breathingIntensity: 0.15,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightColor: '#32CD32',
        rimLightIntensity: 2.0,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'neon-orange',
    name: 'Neon Orange',
    category: 'Neon',
    description: 'Blazing orange neon',
    config: {
      material: {
        color: '#FFA500',
        metalness: 0.7,
        roughness: 0.1,
        emissive: '#FFA500',
        emissiveIntensity: 0.5,
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.6,
        breathing: true,
        breathingSpeed: 1.3,
        breathingIntensity: 0.14,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightColor: '#FFA500',
        rimLightIntensity: 2.0,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },

  // Artistic Collection
  {
    id: 'art-vaporwave',
    name: 'Vaporwave',
    category: 'Artistic',
    description: '80s aesthetic vaporwave',
    config: {
      material: {
        color: '#FF6EC7',
        metalness: 0.8,
        roughness: 0.2,
        envMapIntensity: 4.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.4,
        breathing: true,
        breathingSpeed: 0.8,
        breathingIntensity: 0.1,
      },
      environment: {
        preset: 'sunset',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.4,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
        point1Enabled: true,
        point1Color: '#FF00FF',
        point1Intensity: 2.0,
        point2Enabled: true,
        point2Color: '#00FFFF',
        point2Intensity: 2.0,
      },
      effects: {
        vignetteEnabled: true,
        vignetteDarkness: 0.5,
        vignetteOffset: 0.5,
      },
      stage: {
        showGround: false,
        groundColor: '#1a0033',
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'art-cyberpunk',
    name: 'Cyberpunk',
    category: 'Artistic',
    description: 'Futuristic cyberpunk style',
    config: {
      material: {
        color: '#00FFF0',
        metalness: 0.9,
        roughness: 0.05,
        emissive: '#00FFF0',
        emissiveIntensity: 0.3,
        envMapIntensity: 6.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 1.0,
        breathing: true,
        breathingSpeed: 2.5,
        breathingIntensity: 0.25,
      },
      environment: {
        preset: 'city',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightColor: '#FF00FF',
        rimLightIntensity: 3.0,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'art-steampunk',
    name: 'Steampunk',
    category: 'Artistic',
    description: 'Victorian brass and copper',
    config: {
      material: {
        color: '#B87333',
        metalness: 0.7,
        roughness: 0.4,
        envMapIntensity: 2.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.2,
        breathing: false,
      },
      environment: {
        preset: 'warehouse',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.8,
        ambientColor: '#8B4513',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      decorations: {
        showOctahedron: true,
        showCube: true,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'art-minimalist',
    name: 'Minimalist',
    category: 'Artistic',
    description: 'Clean minimal design',
    config: {
      material: {
        color: '#f0f0f0',
        metalness: 0,
        roughness: 1,
        envMapIntensity: 0.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: false,
        breathing: false,
      },
      environment: {
        preset: 'studio',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 1.0,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'art-gothic',
    name: 'Gothic',
    category: 'Artistic',
    description: 'Dark gothic aesthetic',
    config: {
      material: {
        color: '#2F1B8D',
        metalness: 0.95,
        roughness: 0.02,
        emissive: '#4B0082',
        emissiveIntensity: 0.2,
        envMapIntensity: 2.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.3,
        breathing: true,
        breathingSpeed: 0.5,
        breathingIntensity: 0.05,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        rimLightEnabled: true,
        rimLightColor: '#4B0082',
        rimLightIntensity: 1.5,
      },
      stage: {
        showGround: false,
        groundColor: '#000000',
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },

  // Classic Collection
  {
    id: 'classic-silver',
    name: 'Classic Silver',
    category: 'Classic',
    description: 'Traditional silver finish',
    config: {
      material: {
        color: '#C0C0C0',
        metalness: 0.95,
        roughness: 0.05,
        envMapIntensity: 3.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.4,
        breathing: true,
        breathingSpeed: 1.0,
        breathingIntensity: 0.08,
      },
      environment: {
        preset: 'studio',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 2.0,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'classic-pearl',
    name: 'Pearl White',
    category: 'Classic',
    description: 'Elegant pearl finish',
    config: {
      material: {
        color: '#F8F8FF',
        metalness: 0.1,
        roughness: 0.4,
        envMapIntensity: 2.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.3,
        breathing: true,
        breathingSpeed: 0.8,
        breathingIntensity: 0.06,
      },
      environment: {
        preset: 'apartment',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'classic-obsidian',
    name: 'Obsidian',
    category: 'Classic',
    description: 'Deep black volcanic glass',
    config: {
      material: {
        color: '#0A0A0A',
        metalness: 0,
        roughness: 0,
        transmission: 0.8,
        thickness: 1.0,
        ior: 1.48,
        envMapIntensity: 1.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.25,
        breathing: false,
      },
      environment: {
        preset: 'night',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'classic-diamond',
    name: 'Diamond',
    category: 'Classic',
    description: 'Brilliant diamond sparkle',
    config: {
      material: {
        color: '#ffffff',
        metalness: 0,
        roughness: 0,
        transmission: 1.0,
        thickness: 0.3,
        ior: 2.42,
        envMapIntensity: 5.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.5,
        breathing: true,
        breathingSpeed: 1.0,
        breathingIntensity: 0.1,
      },
      environment: {
        preset: 'studio',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 2.5,
        keyLightColor: '#ffffff',
        point1Enabled: true,
        point1Color: '#ffffff',
        point1Intensity: 3.0,
        point2Enabled: true,
        point2Color: '#ffffff',
        point2Intensity: 3.0,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'classic-amber',
    name: 'Amber',
    category: 'Classic',
    description: 'Warm amber resin',
    config: {
      material: {
        color: '#FFBF00',
        metalness: 0,
        roughness: 0.1,
        transmission: 0.85,
        thickness: 0.8,
        ior: 1.55,
        envMapIntensity: 2.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.2,
        breathing: true,
        breathingSpeed: 0.6,
        breathingIntensity: 0.04,
      },
      environment: {
        preset: 'sunset',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'classic-jade',
    name: 'Jade',
    category: 'Classic',
    description: 'Precious jade stone',
    config: {
      material: {
        color: '#00A86B',
        metalness: 0.2,
        roughness: 0.3,
        emissive: '#00A86B',
        emissiveIntensity: 0.02,
        envMapIntensity: 1.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.15,
        breathing: false,
      },
      environment: {
        preset: 'forest',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'classic-marble',
    name: 'Marble',
    category: 'Classic',
    description: 'Polished marble stone',
    config: {
      material: {
        color: '#FFF8DC',
        metalness: 0.05,
        roughness: 0.2,
        envMapIntensity: 1.0,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.1,
        breathing: false,
      },
      environment: {
        preset: 'apartment',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'art-sunset',
    name: 'Sunset Dreams',
    category: 'Artistic',
    description: 'Warm sunset gradient',
    config: {
      material: {
        color: '#FF6B35',
        metalness: 0.8,
        roughness: 0.15,
        emissive: '#FF4500',
        emissiveIntensity: 0.15,
        envMapIntensity: 4.5,
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.35,
        breathing: true,
        breathingSpeed: 0.9,
        breathingIntensity: 0.12,
      },
      environment: {
        preset: 'sunset',
        background: false,
        backgroundBlur: 0.5,
      },
      lighting: {
        ambientIntensity: 0.5,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.5,
        keyLightColor: '#ffffff',
        point1Enabled: true,
        point1Color: '#FFD700',
        point1Intensity: 1.5,
        point2Enabled: true,
        point2Color: '#FF1493',
        point2Intensity: 1.5,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  },
  {
    id: 'art-aurora',
    name: 'Aurora Borealis',
    category: 'Artistic',
    description: 'Northern lights effect',
    config: {
      material: {
        color: '#00FF7F',
        metalness: 0.85,
        roughness: 0.1,
        envMapIntensity: 5.0,
        iridescence: 1.0,
        iridescenceIor: 2.0,
        iridescenceThicknessRange: [100, 400],
      },
      geometry: {
        scale: 1.4,
        radius: 1.79,
        tube: 0.30,
        sphereScale: 1.38,
      },
      animation: {
        autoRotate: true,
        rotationSpeed: 0.6,
        breathing: true,
        breathingSpeed: 1.5,
        breathingIntensity: 0.2,
      },
      environment: {
        preset: 'night',
        background: true,
        backgroundBlur: 0.7,
      },
      lighting: {
        ambientIntensity: 0.3,
        ambientColor: '#ffffff',
        keyLightEnabled: true,
        keyLightIntensity: 1.0,
        keyLightColor: '#ffffff',
        point1Enabled: true,
        point1Color: '#00FF00',
        point1Intensity: 2.0,
        point2Enabled: true,
        point2Color: '#00FFFF',
        point2Intensity: 2.0,
        rimLightEnabled: true,
        rimLightColor: '#FF00FF',
        rimLightIntensity: 1.5,
      },
      stage: {
        showGround: false,
        showShadows: true,
      },
      camera: {
        fov: 50,
        cameraX: 3,
        cameraY: 2,
        cameraZ: 5,
      }
    }
  }
];