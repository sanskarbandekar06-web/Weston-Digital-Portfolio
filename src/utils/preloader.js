/**
 * WESTON DIGITAL — ASSET PRELOADER
 * Prioritizes above-the-fold hero rendering, then preloads all portfolio
 * images and reel videos in the background for instant modal & carousel transitions.
 */

import { TEAM_MEMBERS } from '../data/team.js';
import { DIGITAL_SYSTEMS_PROJECTS } from '../data/projects.js';
import { CLIENTS } from '../data/clients.js';
import { LANDING_PAGE_REELS, ALL_REELS } from '../data/reels.js';

const preloadedImages = new Set();
const preloadedVideos = new Set();

function preloadSingleImage(src) {
  if (!src || preloadedImages.has(src)) return Promise.resolve();
  preloadedImages.add(src);

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.fetchPriority = 'low';
    img.src = src;

    const done = () => resolve();
    const timer = setTimeout(done, 4000);
    const finish = () => {
      clearTimeout(timer);
      done();
    };

    if (img.complete) {
      if (img.decode) img.decode().then(finish).catch(finish);
      else finish();
      return;
    }

    img.onload = () => {
      if (img.decode) img.decode().then(finish).catch(finish);
      else finish();
    };
    img.onerror = finish;
  });
}

async function preloadImageQueue(urls, concurrency = 6) {
  const unique = [...new Set(urls.filter(Boolean))];
  for (let i = 0; i < unique.length; i += concurrency) {
    const batch = unique.slice(i, i + concurrency);
    await Promise.all(batch.map(preloadSingleImage));
  }
}

function warmVideoElement(src, preloadMode = 'metadata') {
  if (!src || preloadedVideos.has(`${preloadMode}:${src}`)) return Promise.resolve();
  preloadedVideos.add(`${preloadMode}:${src}`);

  return new Promise((resolve) => {
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = preloadMode;
    video.src = src;

    const cleanup = () => {
      video.removeEventListener('loadedmetadata', cleanup);
      video.removeEventListener('canplay', cleanup);
      video.removeEventListener('error', cleanup);
      resolve();
    };

    video.addEventListener('loadedmetadata', cleanup, { once: true });
    video.addEventListener('canplay', cleanup, { once: true });
    video.addEventListener('error', cleanup, { once: true });
    setTimeout(cleanup, 3500);
  });
}

function collectAllPortfolioImages() {
  const urls = [];

  for (const member of TEAM_MEMBERS) {
    if (member.photo) urls.push(member.photo);
    if (member.suppliedPhoto) urls.push(member.suppliedPhoto);
  }

  for (const project of DIGITAL_SYSTEMS_PROJECTS) {
    if (Array.isArray(project.photos)) {
      urls.push(...project.photos);
    }
  }

  for (const client of CLIENTS) {
    if (client.logo) urls.push(client.logo);
    if (client.heroImage) urls.push(client.heroImage);
    if (Array.isArray(client.photos)) {
      urls.push(...client.photos);
    }
  }

  return urls;
}

export function initAssetPreloader() {
  setTimeout(async () => {
    // 1. Preload all portfolio images in controlled batches
    const allImages = collectAllPortfolioImages();
    await preloadImageQueue(allImages, 8);

    // 2. Upgrade visible landing-page reels to full buffer preload after images settle
    const landingVideos = document.querySelectorAll('#reels .phone-media-video');
    landingVideos.forEach((v) => {
      v.preload = 'auto';
      if (v.paused) {
        v.muted = true;
        v.play().catch(() => {});
      }
    });

    for (const reel of LANDING_PAGE_REELS) {
      preloadedVideos.add(`auto:${reel.videoSrc}`);
    }

    // 3. Preload metadata for remaining Reels Vault videos in background
    const extraReels = ALL_REELS.filter(
      (r) => !LANDING_PAGE_REELS.some((lr) => lr.id === r.id)
    );
    for (const reel of extraReels) {
      await warmVideoElement(reel.videoSrc, 'metadata');
    }
  }, 50);
}
