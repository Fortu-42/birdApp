import React, { useState, useRef, useEffect } from 'react';

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
  children?: React.ReactNode;
}

const ImageZoom = ({ src, alt, className = '', children }: ImageZoomProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    setScale(1);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.5, Math.min(5, scale * delta));
    setScale(newScale);
  };

  const resetZoom = () => {
    setScale(1);
  };

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          closeModal();
          break;
        case 'r':
        case 'R':
          resetZoom();
          break;
        case '+':
        case '=':
          setScale(prev => Math.min(5, prev * 1.2));
          break;
        case '-':
          setScale(prev => Math.max(0.5, prev * 0.8));
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <div 
        className={`cursor-pointer ${className}`}
        onClick={openModal}
      >
        {children || (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
          onClick={closeModal}
        >
          <div 
            ref={containerRef}
            className="relative max-w-[90vw] max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
                         <img
               ref={imageRef}
               src={src}
               alt={alt}
               className="max-w-full max-h-full object-contain select-none"
               style={{
                 transform: `scale(${scale})`,
                 transformOrigin: 'center center',
                 cursor: 'zoom-in',
                 transition: 'transform 0.1s ease-out',
               }}
               onWheel={handleWheel}
               draggable={false}
             />
            
                         {/* Controls */}
             <div className="absolute top-4 right-4 flex gap-2">
               <button
                 onClick={(e) => {
                   e.stopPropagation();
                   setScale(prev => Math.min(5, prev * 1.2));
                 }}
                 className="bg-blue-600 bg-opacity-80 hover:bg-opacity-100 text-white p-2 rounded-full transition-all shadow-lg"
                 title="Zoom In (+)"
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                 </svg>
               </button>
               
               <button
                 onClick={(e) => {
                   e.stopPropagation();
                   setScale(prev => Math.max(0.5, prev * 0.8));
                 }}
                 className="bg-blue-600 bg-opacity-80 hover:bg-opacity-100 text-white p-2 rounded-full transition-all shadow-lg"
                 title="Zoom Out (-)"
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
                 </svg>
               </button>
               
               <button
                 onClick={(e) => {
                   e.stopPropagation();
                   resetZoom();
                 }}
                 className="bg-green-600 bg-opacity-80 hover:bg-opacity-100 text-white p-2 rounded-full transition-all shadow-lg"
                 title="Reset (R)"
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                 </svg>
               </button>
               
               <button
                 onClick={closeModal}
                 className="bg-red-600 bg-opacity-80 hover:bg-opacity-100 text-white p-2 rounded-full transition-all shadow-lg"
                 title="Close (Esc)"
               >
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                 </svg>
               </button>
             </div>

                         {/* Instructions */}
             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-lg text-sm">
               <div className="text-center">
                 <div>Scroll to zoom • R to reset • Esc to close</div>
                 <div className="text-xs opacity-75 mt-1">Scale: {Math.round(scale * 100)}%</div>
               </div>
             </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImageZoom;
