"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// โมเดลนกแดง Angry Birds แบบ 3D (ใส่หมวกกันฝนสีเหลือง) สร้างด้วย Three.js
// ผู้ใช้สามารถคลิกลากหมุนดูน้องได้ 360 องศา!
export default function HeroRedBird3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 180;
    const height = container.clientHeight || 180;

    // 1. Scene & Camera & Renderer (พื้นหลังโปร่งใส)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 4.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. แสงเงาสดใสสไตล์การ์ตูน
    const ambient = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.75);
    rimLight.position.set(-4, 2, -2);
    scene.add(rimLight);

    // 3. กลุ่มตัวนกแดง 3D
    const bird = new THREE.Group();
    scene.add(bird);

    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42, metalness: 0.05 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6 });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 });
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.28, metalness: 0.08 });
    const hatRimMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.32 });

    // ลำตัวกลม ๆ
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.05, 36, 36), redMat);
    body.scale.set(1.0, 0.96, 1.0);
    bird.add(body);

    // ท้องสีครีม
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.76, 28, 28), bellyMat);
    belly.position.set(0, -0.45, 0.38);
    belly.scale.set(0.95, 0.7, 0.75);
    bird.add(belly);

    // ตาซ้าย - ขวา
    const eyeGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const pupilGeo = new THREE.SphereGeometry(0.09, 16, 16);

    const leftEye = new THREE.Mesh(eyeGeo, whiteMat);
    leftEye.position.set(-0.24, 0.14, 0.88);
    const leftPupil = new THREE.Mesh(pupilGeo, blackMat);
    leftPupil.position.set(-0.19, 0.14, 1.08);
    bird.add(leftEye, leftPupil);

    const rightEye = new THREE.Mesh(eyeGeo, whiteMat);
    rightEye.position.set(0.24, 0.14, 0.88);
    const rightPupil = new THREE.Mesh(pupilGeo, blackMat);
    rightPupil.position.set(0.19, 0.14, 1.08);
    bird.add(rightEye, rightPupil);

    // คิ้วเข้มดุ๊กดิ๊ก
    const browGeo = new THREE.BoxGeometry(0.54, 0.14, 0.14);
    const leftBrow = new THREE.Mesh(browGeo, blackMat);
    leftBrow.position.set(-0.25, 0.39, 0.94);
    leftBrow.rotation.z = -0.32;
    const rightBrow = new THREE.Mesh(browGeo, blackMat);
    rightBrow.position.set(0.25, 0.39, 0.94);
    rightBrow.rotation.z = 0.32;
    bird.add(leftBrow, rightBrow);

    // ปากบน + ปากล่าง (กรวยสีเหลือง)
    const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.56, 4), beakMat);
    upperBeak.position.set(0, -0.06, 1.08);
    upperBeak.rotation.x = Math.PI / 2 - 0.12;
    upperBeak.rotation.y = Math.PI / 4;
    bird.add(upperBeak);

    const lowerBeak = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.42, 4), beakMat);
    lowerBeak.position.set(0, -0.22, 1.02);
    lowerBeak.rotation.x = Math.PI / 2 + 0.38;
    lowerBeak.rotation.y = Math.PI / 4;
    bird.add(lowerBeak);

    // หางสีดำ 3 เส้น
    const tailGeo = new THREE.BoxGeometry(0.12, 0.42, 0.14);
    const t1 = new THREE.Mesh(tailGeo, blackMat);
    t1.position.set(0, 0.08, -1.08);
    t1.rotation.x = -0.9;
    const t2 = new THREE.Mesh(tailGeo, blackMat);
    t2.position.set(-0.14, 0.0, -1.05);
    t2.rotation.set(-1.1, 0.2, 0.35);
    const t3 = new THREE.Mesh(tailGeo, blackMat);
    t3.position.set(0.14, 0.0, -1.05);
    t3.rotation.set(-1.1, -0.2, -0.35);
    bird.add(t1, t2, t3);

    // หมวกกันฝนสีเหลือง
    const hatGroup = new THREE.Group();
    const hatCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.84, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      hatMat
    );
    hatCrown.scale.set(1, 0.85, 1);
    hatGroup.add(hatCrown);

    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.08, 36), hatRimMat);
    hatBrim.position.y = 0.02;
    hatGroup.add(hatBrim);

    const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.055, 12, 32), new THREE.MeshStandardMaterial({ color: 0xeab308 }));
    hatBand.rotation.x = Math.PI / 2;
    hatBand.position.y = 0.06;
    hatGroup.add(hatBand);

    hatGroup.position.set(0, 0.56, -0.02);
    hatGroup.rotation.x = -0.14;
    bird.add(hatGroup);

    // ตั้งมุมเริ่มต้นให้หันเข้าหาฝั่งซ้ายนิด ๆ ดูมีมิติ
    bird.rotation.y = -0.35;

    // 4. ระบบคลิกลากหมุน 3D
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.35;
    let targetRotX = 0.05;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetRotY += (e.clientX - prevX) * 0.015;
      targetRotX = Math.max(-0.5, Math.min(0.5, targetRotX + (e.clientY - prevY) * 0.01));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // 5. Animation loop (ลอยขึ้นลงนุ่ม ๆ + หมุนตามมือ)
    let animId = 0;
    const startTime = performance.now();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = (performance.now() - startTime) / 1000;
      bird.position.y = Math.sin(t * 2.2) * 0.1;
      if (!isDragging) {
        bird.rotation.y += (targetRotY + Math.sin(t * 0.9) * 0.22 - bird.rotation.y) * 0.06;
        bird.rotation.x += (targetRotX - bird.rotation.x) * 0.06;
      } else {
        bird.rotation.y += (targetRotY - bird.rotation.y) * 0.2;
        bird.rotation.x += (targetRotX - bird.rotation.x) * 0.2;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      title="ลากหมุนน้องนกแดง 3D ได้เลย!"
      className="h-[175px] w-[175px] cursor-grab active:cursor-grabbing"
    />
  );
}
