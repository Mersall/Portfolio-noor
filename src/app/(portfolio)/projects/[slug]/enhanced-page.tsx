'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';
import { Project } from '@/lib/data';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2, 
  Grid3X3, 
  Layers,
  ZoomIn,
  Share2,
  Play,
  Pause,
  Sparkles,
  Camera,
  Film,
  Eye,
  ArrowUp
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProjectHero } from '@/components/project-hero';
import styles from './enhanced-page.module.css';

interface EnhancedProjectPageProps {
  project: Project;
}

export default function EnhancedProjectPage({ project }: EnhancedProjectPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewMode, setViewMode] = useState<'gallery' | 'slider' | 'masonry' | 'immersive'>('gallery');
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showDetails, setShowDetails] = useState(true);
  const [imageLoaded, setImageLoaded] = useState<boolean[]>([]);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // All images including cover
  const allImages = [project.coverImageUrl, ...(project.additionalImageUrls || [])].filter(Boolean);
  
  // Initialize image loaded state
  useEffect(() => {
    setImageLoaded(new Array(allImages.length).fill(false));
  }, [allImages.length]);
  
  // Scroll detection for scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying && !isFullscreen) {
      const timer = setInterval(() => {
        setSelectedImage((prev) => (prev + 1) % allImages.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [isAutoPlaying, isFullscreen, allImages.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isFullscreen) {
        switch (e.key) {
          case 'ArrowLeft':
            setSelectedImage((prev) => (prev - 1 + allImages.length) % allImages.length);
            break;
          case 'ArrowRight':
            setSelectedImage((prev) => (prev + 1) % allImages.length);
            break;
          case 'Escape':
            setIsFullscreen(false);
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isFullscreen, allImages.length]);

  const handleZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
    setZoom(zoom === 1 ? 2 : 1);
  };

  const shareProject = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: project.title,
          text: project.summary,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };


  return (
    <div>
      <ProjectHero 
        title={project.title}
        coverImage={project.coverImageUrl || 'https://placehold.co/1920x1080.png'}
        role={project.role}
        year={project.year}
      />
      
      <div className={cn('container mx-auto px-4 md:px-8', styles.galleryContainer)} ref={containerRef}>
        <motion.article 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-8 pt-8"
        >
          {/* Enhanced Header */}
          <motion.header 
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="space-y-6 pb-8 border-b"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-4">
                <p className="text-xl text-muted-foreground max-w-3xl">{project.summary}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={shareProject}
                className="shrink-0"
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.header>

        {/* View Mode Selector */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'gallery' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('gallery')}
            >
              <Grid3X3 className="h-4 w-4 mr-2" />
              Gallery
            </Button>
            <Button
              variant={viewMode === 'slider' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('slider')}
            >
              <Layers className="h-4 w-4 mr-2" />
              Slider
            </Button>
            <Button
              variant={viewMode === 'masonry' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('masonry')}
            >
              <Grid3X3 className="h-4 w-4 mr-2" />
              Masonry
            </Button>
            <Button
              variant={viewMode === 'immersive' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('immersive')}
              className="relative"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Immersive
              <span className="absolute -top-1 -right-1 h-2 w-2 bg-primary rounded-full animate-pulse" />
            </Button>
          </div>
          
          <div className="flex gap-2">
            {viewMode === 'slider' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              >
                {isAutoPlaying ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                {isAutoPlaying ? 'Pause' : 'Auto Play'}
              </Button>
            )}
            {viewMode === 'immersive' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowDetails(!showDetails)}
              >
                <Eye className="h-4 w-4 mr-2" />
                {showDetails ? 'Hide' : 'Show'} Details
              </Button>
            )}
          </div>
        </div>

        {/* Gallery View */}
        {viewMode === 'gallery' && (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {allImages.map((url, index) => (
              <motion.div
                key={index}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative aspect-video overflow-hidden rounded-lg border cursor-pointer group"
                onClick={() => {
                  setSelectedImage(index);
                  setIsFullscreen(true);
                }}
              >
                <Image 
                  src={url || 'https://placehold.co/800x600.png'}
                  alt={`${project.title} image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105 select-none"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onLoad={() => {
                    const newLoaded = [...imageLoaded];
                    newLoaded[index] = true;
                    setImageLoaded(newLoaded);
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ZoomIn className="text-white transform scale-0 group-hover:scale-100 transition-transform duration-300 h-8 w-8" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-medium">Image {index + 1} of {allImages.length}</p>
                  </div>
                </div>
                {index === 0 && (
                  <Badge className="absolute top-2 left-2">Cover</Badge>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Slider View */}
        {viewMode === 'slider' && (
          <div className="space-y-4">
            <motion.div 
              className="relative aspect-video overflow-hidden rounded-lg border"
              onClick={() => setIsFullscreen(true)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="relative w-full h-full cursor-pointer"
                >
                  <Image 
                    src={allImages[selectedImage] || 'https://placehold.co/1200x675.png'}
                    alt={`${project.title} image ${selectedImage + 1}`}
                    fill
                    className="object-cover select-none"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              
              {/* Navigation Buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((prev) => (prev - 1 + allImages.length) % allImages.length);
                }}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((prev) => (prev + 1) % allImages.length);
                }}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFullscreen(true);
                }}
              >
                <Maximize2 className="h-5 w-5" />
              </Button>
            </motion.div>
            
            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {allImages.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "relative shrink-0 w-24 h-16 rounded overflow-hidden border-2 transition-all",
                    selectedImage === index ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <Image 
                    src={url || 'https://placehold.co/96x64.png'}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover select-none"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    sizes="96px"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Masonry View */}
        {viewMode === 'masonry' && (
          <motion.div 
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-4"
          >
            {allImages.map((url, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative mb-4 break-inside-avoid overflow-hidden rounded-lg border cursor-pointer group"
                onClick={() => {
                  setSelectedImage(index);
                  setIsFullscreen(true);
                }}
              >
                <Image 
                  src={url || 'https://placehold.co/800x600.png'}
                  alt={`${project.title} image ${index + 1}`}
                  width={400}
                  height={index % 2 === 0 ? 500 : 300}
                  className="w-full h-auto select-none"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ZoomIn className="text-white transform scale-0 group-hover:scale-100 transition-transform duration-300 h-8 w-8" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-medium">Image {index + 1} of {allImages.length}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Immersive View */}
        {viewMode === 'immersive' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-0 -mx-4 md:-mx-8"
          >
            {allImages.map((url, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: imageLoaded[index] ? 1 : 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative h-screen w-full group"
                onClick={() => {
                  setSelectedImage(index);
                  setIsFullscreen(true);
                }}
              >
                {/* Image Container with Hover Effects */}
                <div className="relative h-full w-full overflow-hidden">
                  <motion.div
                    className="relative h-full w-full cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <Image 
                      src={url || 'https://placehold.co/1920x1080.png'}
                      alt={`${project.title} image ${index + 1}`}
                      fill
                      className={cn(
                        "object-cover transition-opacity duration-1000 select-none",
                        imageLoaded[index] ? "opacity-100" : "opacity-0"
                      )}
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      quality={95}
                      priority={index === 0}
                      onLoad={() => {
                        const newLoaded = [...imageLoaded];
                        newLoaded[index] = true;
                        setImageLoaded(newLoaded);
                      }}
                    />
                  </motion.div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
                  
                  {/* Hover Effects */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
                </div>
                  
                  {/* Image Details Overlay */}
                  <AnimatePresence>
                    {showDetails && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="absolute bottom-0 left-0 right-0 p-8 md:p-16 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
                      >
                        <div className="max-w-2xl">
                          <div className="flex items-center gap-2 mb-4">
                            {index === 0 ? <Camera className="h-5 w-5 text-white/80" /> : <Film className="h-5 w-5 text-white/80" />}
                            <Badge variant="secondary" className="bg-white/20 text-white border-white/20">
                              {index === 0 ? 'Cover Image' : `Gallery ${index}`}
                            </Badge>
                          </div>
                          <h3 className="text-2xl md:text-4xl font-bold text-white mb-2">
                            {project.title}
                          </h3>
                          <p className="text-white/80 text-lg">
                            {index + 1} of {allImages.length} • Click to view fullscreen
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  
                  {/* Floating Action Button */}
                  <motion.div
                    className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="secondary"
                      size="icon"
                      className="bg-white/20 backdrop-blur-md border-white/20 hover:bg-white/30"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFullscreen(true);
                      }}
                    >
                      <Maximize2 className="h-5 w-5 text-white" />
                    </Button>
                  </motion.div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Project Description */}
        {viewMode !== 'immersive' && (
          <motion.div 
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="prose prose-lg max-w-none dark:prose-invert py-12"
          >
            <ReactMarkdown>{project.description}</ReactMarkdown>
          </motion.div>
        )}

        {/* Fullscreen Viewer */}
        <AnimatePresence>
          {isFullscreen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black flex items-center justify-center"
              onClick={() => setIsFullscreen(false)}
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-white hover:bg-white/20 z-50"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFullscreen(false);
                }}
              >
                <X className="h-6 w-6" />
              </Button>
              
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((prev) => (prev - 1 + allImages.length) % allImages.length);
                }}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage((prev) => (prev + 1) % allImages.length);
                }}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
              
              <motion.div
                key={selectedImage}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className="relative max-w-[90vw] max-h-[90vh]"
                onClick={(e) => {
                  e.stopPropagation();
                  handleZoom(e);
                }}
              >
                <Image 
                  src={allImages[selectedImage] || 'https://placehold.co/1920x1080.png'}
                  alt={`${project.title} fullscreen ${selectedImage + 1}`}
                  width={1920}
                  height={1080}
                  className="object-contain cursor-zoom-in select-none"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: `${position.x}% ${position.y}%`,
                    transition: 'transform 0.3s ease',
                  }}
                />
              </motion.div>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white">
                {selectedImage + 1} / {allImages.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Scroll to Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="fixed bottom-8 right-8 z-40"
            >
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full shadow-lg"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <ArrowUp className="h-5 w-5" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
    </div>
  );
}