# Liquid Art Exhibition

![Design](https://img.shields.io/badge/Design-Neo--Brutalist-brightgreen?style=for-the-badge&labelColor=000000)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Visuals](https://img.shields.io/badge/Visuals-Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-GSAP-green?style=for-the-badge&logo=greensock&logoColor=white)
![Status](https://img.shields.io/badge/Status-Experimental-orange?style=for-the-badge)

An experimental, high-fidelity mock webpage exploring the intersection of digital perception and classical art. 

> [!IMPORTANT]
> **Experimental Webpage**: This is a mock project created as an experimental exploration using the new **Kimi model**. It serves as a high-fidelity design prototype demonstrating modern WebGL capabilities and smooth user experience patterns.

## 🎨 Overview

Liquid Art is a brutalist digital exhibition space featuring three cinematic sections:

1.  **Fluid Perception (Hero)** — A full-viewport WebGL shader experience that transforms static imagery into fluid, oil-painting-like flows using Simplex noise displacement.
2.  **Selected Works (Gallery)** — A 4-column parallax grid showcasing sixteen curated masterworks. Each artwork includes detailed metadata and an immersive detail view.
3.  **The Instant (Kinetic Text)** — A high-impact kinetic typography section layered over ambient atmospheric video loops.

## 🚀 Performance Features

This project includes advanced performance optimizations to ensure a smooth 60fps experience even with heavy shaders:
- **Visibility Culling**: WebGL rendering and animations automatically pause when scrolled out of view to save GPU resources.
- **Hardware Acceleration**: Optimized `InstancedMesh` loops and `will-change` hints for smooth parallax scrolling.
- **Lazy Loading**: Images and videos use native lazy loading and async decoding for fast initial loads.

## 🛠 Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Visuals**: Three.js (Custom GLSL Shaders)
- **Animation**: GSAP + ScrollTrigger
- **Styling**: Tailwind CSS + Vanilla CSS
- **Routing**: React Router v7

## 📦 Quick Start

1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Development server**:
    ```bash
    npm run dev
    ```
3.  **Production build**:
    ```bash
    npm run build
    ```

## ⚙️ Configuration

All content, including artwork details, descriptions, and paths, is centralized in `src/config.ts`. Modifying the gallery or hero section is as simple as editing the configuration objects.

---

*Built with light, gesture, and experimental AI exploration.*
