
import { useState, useCallback, useEffect } from "react";

interface ImageData {
  url: string;
  name: string;
  followers: string;
}

export const useImagePreloader = (images: ImageData[], currentIndex: number) => {
  const [loadedImages, setLoadedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const preloadImages = useCallback(() => {
    setIsLoading(true);
    
    // Preload the current image plus the next few images for smoother transitions
    const imagesToPreload = [];
    const preloadCount = 3; // Preload current plus next 2 images
    
    for (let i = 0; i < preloadCount; i++) {
      const idx = (currentIndex + i) % images.length;
      if (!loadedImages.includes(images[idx].url)) {
        imagesToPreload.push(images[idx].url);
      }
    }
    
    // Also preload previous image for smoother backward navigation
    const prevIdx = (currentIndex - 1 + images.length) % images.length;
    if (!loadedImages.includes(images[prevIdx].url)) {
      imagesToPreload.push(images[prevIdx].url);
    }
    
    if (imagesToPreload.length > 0) {
      Promise.all(
        imagesToPreload.map(url => {
          return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              resolve(url);
            };
            img.onerror = () => {
              // Handle loading error
              console.error(`Failed to load image: ${url}`);
              resolve(url); // Resolve anyway to avoid hanging
            };
            img.src = url;
          });
        })
      ).then((loadedUrls) => {
        setLoadedImages(prev => [...prev, ...loadedUrls as string[]]);
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }
  }, [currentIndex, images, loadedImages]);

  // Effect to reset loaded images when the image array changes
  useEffect(() => {
    setLoadedImages([]);
  }, [images]);

  // Preload all images in the background to ensure smooth navigation
  useEffect(() => {
    const preloadAllImages = async () => {
      // Don't block UI, run in background
      setTimeout(() => {
        images.forEach(image => {
          if (!loadedImages.includes(image.url)) {
            const img = new Image();
            img.src = image.url;
          }
        });
      }, 5000); // Wait 5s after component mount
    };
    
    preloadAllImages();
  }, [images, loadedImages]);

  return { isLoading, loadedImages, preloadImages };
};
