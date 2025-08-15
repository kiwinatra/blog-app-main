import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass';
import { Stats } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { suspend } from 'suspend-react';

export default function AdvancedStatsChart({ data }) {
  const canvasRef = useRef();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const controls = new OrbitControls(camera, renderer.domElement);
  const composer = new EffectComposer(renderer);

  useEffect(() => {
    // Initialize Three.js scene
    renderer.setSize(window.innerWidth, window.innerHeight);
    canvasRef.current.appendChild(renderer.domElement);

    // Post-processing effects
    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.5, 0.4, 0.85
    );
    composer.addPass(renderPass);
    composer.addPass(bloomPass);

    // Load 3D model for stats visualization
    const loader = new GLTFLoader();
    loader.load('/models/stats_chart.glb', (gltf) => {
      scene.add(gltf.scene);
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      composer.render();
    };
    animate();

    return () => canvasRef.current?.removeChild(renderer.domElement);
  }, [data]);

  return (
    <div ref={canvasRef} style={{ width: '100%', height: '600px' }}>
      <Stats className="stats-panel" />
    </div>
  );
}