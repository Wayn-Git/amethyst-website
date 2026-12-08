import React from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

/**
 * AmethystShaderGradient
 * 3D WebGL Mesh Wave Shader Gradient with procedural grain.
 * Color-tuned for Amethyst design system:
 * - Brand Purple: #873FFF
 * - Crystalline Lavender / Orchid: #C47CF9
 * - Deep Royal Indigo: #873FFF
 * - Obsidian backdrop: #000000
 */
export default function AmethystShaderGradient({
  color1 = '#ff5005',
  color2 = '#dbba95',
  color3 = '#d0bce1',
  bgColor1 = '#000000',
  bgColor2 = '#000000',
  brightness = 1.2,
  cAzimuthAngle = 180,
  cDistance = 3.6,
  cPolarAngle = 90,
  cameraZoom = 1,
  grain = 'on',
  lightType = '3d',
  positionX = -1.4,
  positionY = 0,
  positionZ = 0,
  rotationX = 0,
  rotationY = 10,
  rotationZ = 50,
  uAmplitude = 1,
  uDensity = 1.3,
  uFrequency = 5.5,
  uSpeed = 0.4,
  uStrength = 4,
  uTime = 0,
  className = '',
  style = {},
}) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden pointer-events-none select-none will-change-transform ${className}`}
      style={style}
    >
      <ShaderGradientCanvas
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
        lazyLoad={false}
      >
        <ShaderGradient
          animate="on"
          axesHelper="off"
          bgColor1={bgColor1}
          bgColor2={bgColor2}
          brightness={brightness}
          cAzimuthAngle={cAzimuthAngle}
          cDistance={cDistance}
          cPolarAngle={cPolarAngle}
          cameraZoom={cameraZoom}
          color1={color1}
          color2={color2}
          color3={color3}
          destination="onCanvas"
          embedMode="off"
          envPreset="city"
          format="gif"
          fov={45}
          frameRate={10}
          gizmoHelper="hide"
          grain={grain}
          lightType={lightType}
          pixelDensity={1}
          positionX={positionX}
          positionY={positionY}
          positionZ={positionZ}
          range="disabled"
          rangeEnd={40}
          rangeStart={0}
          reflection={0.1}
          rotationX={rotationX}
          rotationY={rotationY}
          rotationZ={rotationZ}
          shader="defaults"
          type="plane"
          uAmplitude={uAmplitude}
          uDensity={uDensity}
          uFrequency={uFrequency}
          uSpeed={uSpeed}
          uStrength={uStrength}
          uTime={uTime}
          wireframe={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
