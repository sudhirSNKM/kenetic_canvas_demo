'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface KineticCanvasProps {
  mouseMovementIntensity: number;
  proximityGlowIntensity: number;
}

export function KineticCanvas({ mouseMovementIntensity, proximityGlowIntensity }: KineticCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    scene.add(camera);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);
    
    // 3D Object
    const geometry = new THREE.TorusKnotGeometry(1, 0.4, 200, 32);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0xffffff, 
      metalness: 0.8,
      roughness: 0.2,
      transparent: true,
      opacity: 0,
    });
    const object = new THREE.Mesh(geometry, material);
    scene.add(object);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffbf00, 0.5); // Gold light
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffd700, 2); // Gold light
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const proximityLight = new THREE.PointLight(0xffd700, 0, 10); // Gold light
    scene.add(proximityLight);
    
    // Parallax background particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 5000;
    const posArray = new Float32Array(particlesCnt * 3);
    for(let i = 0; i < particlesCnt * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 20;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0xffd700, // Gold particles
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Mouse interaction
    const mouse = new THREE.Vector2();
    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Scroll Story Animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".scroll-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });
    
    const duration = 1;
    const startTime = 1; // Start animations after hero section

    // 1. Reveal
    tl.to(material, { opacity: 1, duration: duration }, startTime);
    tl.to(camera.position, { z: 3.5, duration: duration }, startTime);
    
    // 2. Exploration
    tl.to(object.rotation, { y: Math.PI * 0.5, x: Math.PI * 0.25, duration: duration }, startTime + duration * 1);
    
    // 3. Transformation
    tl.to(object.scale, { x: 1.5, y: 1.5, z: 0.5, duration: duration }, startTime + duration * 2);
    
    // 4. Meaning (Camera Circle)
    const cameraGroup = new THREE.Group();
    scene.add(cameraGroup);
    cameraGroup.add(camera);
    tl.to(cameraGroup.rotation, { y: Math.PI * 0.5, duration: duration }, startTime + duration * 3);

    // 5. Synthesis
    tl.to(object.scale, { x: 1, y: 1, z: 1, duration: duration }, startTime + duration * 4);
    tl.to(material, { metalness: 0.2, roughness: 0.8, duration: duration}, startTime + duration * 4);

    // 6. The Echo
    tl.to(cameraGroup.rotation, { y: Math.PI, duration: duration }, startTime + duration * 5);

    // 7. The Connection
    tl.to(object.rotation, { y: Math.PI, x: -Math.PI * 0.25, duration: duration }, startTime + duration * 6);

    // 8. The Expansion
    tl.to(object.scale, { x: 1.8, y: 1.8, z: 1.8, duration: duration }, startTime + duration * 7);
    tl.to(camera.position, { z: 8, duration: duration }, startTime + duration * 7);
    
    // 9. The Legacy
    tl.to(object.scale, { x: 0.8, y: 0.8, z: 0.8, duration: duration }, startTime + duration * 8);
    tl.to(cameraGroup.rotation, { y: Math.PI * 1.5, duration: duration }, startTime + duration * 8);

    // 10. The Horizon
    tl.to(object.rotation, { y: Math.PI * 2, duration: duration }, startTime + duration * 9);
    tl.to(camera.position, { z: 6, duration: duration }, startTime + duration * 9);

    // 11. Get in Touch
    tl.to(object.scale, { x: 0.6, y: 0.6, z: 0.6, duration: duration }, startTime + duration * 10);
    tl.to(camera.position, { z: 10, duration: duration }, startTime + duration * 10);
    
    // 12. Promotion
    tl.to(material, { opacity: 0, duration: duration }, startTime + duration * 11);


    // Animate Text Overlays
    gsap.utils.toArray('.scroll-section').forEach((section) => {
      const el = section as HTMLElement;
      gsap.fromTo(el, { autoAlpha: 0, y: 50 }, {
        autoAlpha: 1, y: 0, duration: 1,
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reverse",
        }
      });
    });

    // Animation Loop
    const clock = new THREE.Clock();
    let isIdle = true;
    let idleTimer: number;

    const scrollListener = () => {
        isIdle = false;
        clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => { isIdle = true; }, 300);
    };

    window.addEventListener('scroll', scrollListener);
    
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      if (isIdle) {
        object.rotation.y += 0.001 * Math.sin(elapsedTime * 0.5);
        object.rotation.x += 0.001 * Math.cos(elapsedTime * 0.5);
      }
      
      // Mouse interactions
      const targetRotationY = object.rotation.y + (mouse.x * mouseMovementIntensity - object.rotation.y) * 0.05;
      const targetRotationX = object.rotation.x + (-mouse.y * mouseMovementIntensity - object.rotation.x) * 0.05;
      object.rotation.y = targetRotationY;
      object.rotation.x = targetRotationX;

      proximityLight.position.set(mouse.x * 3, mouse.y * 3, 2);
      const distance = proximityLight.position.distanceTo(object.position);
      const targetIntensity = gsap.utils.clamp(0, 5, (1 / (distance + 0.1)) * proximityGlowIntensity);
      proximityLight.intensity = gsap.utils.interpolate(proximityLight.intensity, targetIntensity, 0.1);
      
      // Parallax for particles
      particlesMesh.rotation.y = elapsedTime * 0.01;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Handle resize
    const onResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', onResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', scrollListener);
      clearTimeout(idleTimer);
      ScrollTrigger.getAll().forEach(st => st.kill());
      tl.kill();
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();
    };
  }, [mouseMovementIntensity, proximityGlowIntensity]);

  return <div ref={mountRef} className="fixed top-0 left-0 w-full h-screen -z-10" />;
}
