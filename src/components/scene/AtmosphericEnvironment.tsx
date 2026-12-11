"use client";

import { useMemo } from "react";
import * as THREE from "three";

export function AtmosphericEnvironment() {
  // Custom alpine sunrise sky dome transitioning from Deep Alpine zenith -> Frozen Blue -> Sunrise Amber/Orange horizon
  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uZenith: { value: new THREE.Color("#101A22") },
        uMidSky: { value: new THREE.Color("#243E50") },
        uHorizonCool: { value: new THREE.Color("#7B95A6") },
        uHorizonWarm: { value: new THREE.Color("#FF8D42") },
        uSunriseGlow: { value: new THREE.Color("#FFB647") },
        uSunDir: { value: new THREE.Vector3(0.18, 0.24, -0.95).normalize() },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldPos;
        uniform vec3 uZenith;
        uniform vec3 uMidSky;
        uniform vec3 uHorizonCool;
        uniform vec3 uHorizonWarm;
        uniform vec3 uSunriseGlow;
        uniform vec3 uSunDir;

        void main() {
          vec3 dir = normalize(vWorldPos);
          float h = clamp(dir.y, -0.15, 1.0);

          // Vertical sky gradient
          vec3 sky = mix(uHorizonCool, uMidSky, smoothstep(-0.04, 0.32, h));
          sky = mix(sky, uZenith, smoothstep(0.24, 0.85, h));

          // Directional sunrise bloom behind the mountain
          float sunDot = max(dot(dir, uSunDir), 0.0);
          float horizonBand = exp(-abs(dir.y - 0.08) * 5.2);
          sky = mix(sky, uHorizonWarm, horizonBand * pow(sunDot, 1.5) * 0.78);
          sky += uSunriseGlow * pow(sunDot, 7.0) * 0.35;

          // Subtle Alpine Ivory lower haze
          float lowerMist = smoothstep(0.06, -0.14, dir.y);
          sky = mix(sky, vec3(0.10, 0.16, 0.21), lowerMist * 0.85);

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });
  }, []);

  return (
    <group>
      <fogExp2 attach="fog" args={["#223542", 0.0175]} />
      <mesh material={skyMaterial} scale={[95, 95, 95]}>
        <sphereGeometry args={[1, 32, 24]} />
      </mesh>
    </group>
  );
}
