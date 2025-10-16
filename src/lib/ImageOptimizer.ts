// lib/imageOptimizer.ts

const IMAGE_OPTIMIZER_BASE_URL = 'https://d2hauql6q1eclq.cloudfront.net';

interface ImageOptions {
  width?: number;
  quality?: number;
  format?: 'webp' | 'avif' | 'jpeg' | 'png';
}

export function getOptimizedImageUrl(
  imagePath: string, 
  options: ImageOptions = {}
): string {
  const { width, quality, format } = options;
  
  const params = new URLSearchParams();
  
  if (width) params.append('w', width.toString());
  if (quality) params.append('q', quality.toString());
  if (format) params.append('f', format);
  params.append('noCache', Date.now().toString());
  
  const queryString = params.toString();
  const url = `${IMAGE_OPTIMIZER_BASE_URL}/${imagePath}`;
  
  return queryString ? `${url}?${queryString}` : url;
}
