/**
 * Reads an uploaded image file as a compressed/resized Data URL so localStorage
 * persists screenshots and certificates reliably without exceeding quota.
 */
export function readImageAsDataUrl(file, maxWidth = 1200) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, WebP, SVG).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read the selected file.'));
    reader.onload = () => {
      const result = reader.result;
      if (file.type === 'image/svg+xml') {
        resolve(result);
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        if (img.width <= maxWidth) {
          resolve(result);
          return;
        }
        const scale = maxWidth / img.width;
        const canvas = document.createElement('canvas');
        canvas.width = maxWidth;
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.86));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Reads an uploaded video file as a Data URL (kept under 4MB for browser storage).
 */
export function readVideoAsDataUrl(file, maxSizeMb = 4) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('video/')) {
      reject(new Error('Please select a valid video file (MP4, WebM, MOV).'));
      return;
    }
    if (file.size > maxSizeMb * 1024 * 1024) {
      reject(
        new Error(
          `Video exceeds ${maxSizeMb}MB browser limit. For larger videos, paste a YouTube, Loom, Vimeo, or MP4 URL.`
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read video file.'));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

/**
 * Resolves a video URL into either an iframe embed (YouTube/Vimeo/Loom) or native <video> source.
 */
export function parseVideoSource(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('data:video/')) {
    return { kind: 'video', src: trimmed };
  }

  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return { kind: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }

  const loomMatch = trimmed.match(/loom\.com\/share\/([A-Za-z0-9]+)/);
  if (loomMatch) {
    return { kind: 'iframe', src: `https://www.loom.com/embed/${loomMatch[1]}` };
  }

  return { kind: 'video', src: trimmed };
}

/**
 * Normalizes a project's media into unified { images: string[], videos: string[] }.
 */
export function getProjectMedia(project) {
  const images = [];
  if (Array.isArray(project?.images)) {
    project.images.forEach((img) => {
      if (img && !images.includes(img)) images.push(img);
    });
  }
  if (project?.screenshot && !images.includes(project.screenshot)) {
    images.unshift(project.screenshot);
  }

  const videos = [];
  if (Array.isArray(project?.videos)) {
    project.videos.forEach((vid) => {
      if (vid && !videos.includes(vid)) videos.push(vid);
    });
  }
  if (project?.videoUrl && !videos.includes(project.videoUrl)) {
    videos.unshift(project.videoUrl);
  }

  return { images, videos };
}

/**
 * Triggers a client-side file download for text or JSON content.
 */
export function downloadTextFile(filename, content, mimeType = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Triggers a client-side JSON file download for backing up dynamic portfolio items.
 */
export function downloadJsonBackup(filename, data) {
  downloadTextFile(filename, JSON.stringify(data, null, 2), 'application/json');
}

/**
 * Generates an updated src/data/portfolioData.js module from live Owner Mode edits
 * so changes can be committed and deployed permanently for all visitors.
 */
export function generatePortfolioDataSource(data) {
  return [
    `export const LAYOUT_SETTINGS = ${JSON.stringify(data.layout || {}, null, 2)};\n`,
    `export const PROFILE = ${JSON.stringify(data.profile, null, 2)};\n`,
    `export const ABOUT_DATA = ${JSON.stringify(data.about, null, 2)};\n`,
    `export const SKILL_GROUPS = ${JSON.stringify(data.skills, null, 2)};\n`,
    `export const EXPERIENCE_LIST = ${JSON.stringify(data.experience, null, 2)};\n`,
    `export const EDUCATION_LIST = ${JSON.stringify(data.education, null, 2)};\n`,
    `export const INITIAL_PROJECTS = ${JSON.stringify(data.projects, null, 2)};\n`,
    `export const INITIAL_CERTIFICATIONS = ${JSON.stringify(data.certifications, null, 2)};\n`,
  ].join('\n');
}
