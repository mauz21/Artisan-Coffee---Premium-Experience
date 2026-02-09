
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useVelocity } from 'framer-motion';

const TOTAL_FRAMES = 120;
const FRAME_PATH = '/frames'; // Production path: frame_0.webp ... frame_119.webp

export default function HeroCanvasAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Scroll progress tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  // Smooth spring for buttery motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Anti-gravity effect based on scroll velocity
  const scrollVelocity = useVelocity(scrollYProgress);
  const yOffset = useTransform(
    scrollVelocity,
    [-1, 0, 1],
    [20, 0, -20] // Floats up when scrolling down fast
  );

  // Map scroll to frame index
  const frameIndex = useTransform(
    smoothProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1]
  );

  // Preload frames logic
  useEffect(() => {
    const loadImages = async () => {
      let loadedCount = 0;
      const imagePromises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
        return new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.src = `${FRAME_PATH}/frame_${i}.webp`;
          
          img.onload = () => {
            loadedCount++;
            setLoadProgress((loadedCount / TOTAL_FRAMES) * 100);
            resolve(img);
          };
          img.onerror = () => {
            const fallbackImg = new Image();
            fallbackImg.src = `https://picsum.photos/seed/${i}/1920/1080`;
            fallbackImg.onload = () => {
              loadedCount++;
              setLoadProgress((loadedCount / TOTAL_FRAMES) * 100);
              resolve(fallbackImg);
            };
          };
        });
      });

      const loadedImages = await Promise.all(imagePromises);
      setImages(loadedImages);
      setImagesLoaded(true);
    };

    loadImages();
  }, []);

  // Canvas rendering
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderFrame = () => {
      const currentFrame = Math.round(frameIndex.get());
      const img = images[Math.max(0, Math.min(currentFrame, TOTAL_FRAMES - 1))];
      if (img) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        let drawWidth, drawHeight, x, y;

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          x = 0;
          y = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          x = (canvas.width - drawWidth) / 2;
          y = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
      }
    };

    const unsubscribe = frameIndex.on('change', renderFrame);
    renderFrame();

    const handleResize = () => renderFrame();
    window.addEventListener('resize', handleResize);
    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [imagesLoaded, images, frameIndex]);

  // Text overlay transforms
  const s1Opacity = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const s2Opacity = useTransform(smoothProgress, [0.3, 0.35, 0.5, 0.55], [0, 1, 1, 0]);
  const s3Opacity = useTransform(smoothProgress, [0.6, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
  const s4Opacity = useTransform(smoothProgress, [0.9, 0.95, 0.98, 1], [0, 1, 1, 1]);
  const scrollIndicatorOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);

  if (!imagesLoaded) {
    return (
      <div className="fixed inset-0 bg-[#1A0F0A] flex flex-col items-center justify-center z-50">
        <div className="w-64 h-1 bg-amber-900/30 rounded-full overflow-hidden mb-6">
          <motion.div
            className="h-full bg-coffee-accent shadow-[0_0_15px_rgba(79,156,143,0.5)]"
            initial={{ width: '0%' }}
            animate={{ width: `${loadProgress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-coffee-muted text-sm font-medium tracking-[0.2em] uppercase">
          Brewing Excellence... {Math.round(loadProgress)}%
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[600vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1A0F0A]">
        <motion.div style={{ y: yOffset }} className="w-full h-full">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-center">
          
          <motion.div style={{ opacity: s1Opacity }} className="absolute px-6">
            <h1 className="text-7xl md:text-9xl font-bold text-coffee-text mb-4 tracking-tighter">
              Experience Coffee
            </h1>
            <p className="text-xl md:text-2xl text-coffee-muted max-w-lg mx-auto font-light">
              Where Every Sip Defies Gravity
            </p>
          </motion.div>

          <motion.div style={{ opacity: s2Opacity }} className="absolute px-6 text-left w-full max-w-6xl">
            <h2 className="text-5xl md:text-8xl font-bold text-coffee-text mb-6">
              Crafted To<br/>Perfection
            </h2>
            <p className="text-lg md:text-xl text-coffee-muted max-w-md font-light leading-relaxed">
              From hand-picked beans to precision brewing, excellence floats in every drop.
            </p>
          </motion.div>

          <motion.div style={{ opacity: s3Opacity }} className="absolute px-6 text-right w-full max-w-6xl ml-auto">
            <h2 className="text-5xl md:text-8xl font-bold text-coffee-text mb-6">
              Anti-Gravity<br/>Flavor
            </h2>
            <p className="text-lg md:text-xl text-coffee-muted max-w-md ml-auto font-light leading-relaxed">
              Defying expectations and elevating taste beyond the limits of a traditional café.
            </p>
          </motion.div>

          <motion.div style={{ opacity: s4Opacity }} className="absolute px-6 w-full flex flex-col items-center">
            <h2 className="text-6xl md:text-9xl font-bold text-coffee-text mb-12">
              Discover Your Blend
            </h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-gradient-to-r from-coffee-accent to-[#3D8B7F] text-white rounded-full text-lg font-semibold shadow-2xl pointer-events-auto border border-coffee-accent/20 outline-none focus:outline-none"
              onClick={() => {
                const element = document.getElementById('menu');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Explore Collection ↓
            </motion.button>
          </motion.div>

        </div>

        <motion.div
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-coffee-muted text-[10px] font-semibold tracking-[0.3em] uppercase">
            Scroll to Experience
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-12 bg-gradient-to-b from-coffee-accent to-transparent"
          />
        </motion.div>
      </div>
    </div>
  );
}
