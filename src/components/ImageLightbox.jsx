import { useEffect } from 'react'

export default function ImageLightbox({ isOpen, images = [], index = 0, onClose, onPrev, onNext, title = '' }) {
  if (!isOpen) return null;

  const hasMultiple = images.length > 1;

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <div className="relative max-w-5xl w-[92vw] md:w-[80vw] aspect-[16/9] bg-white rounded-2xl overflow-hidden shadow-2xl">
        <button aria-label="Close" onClick={onClose} className="absolute top-3 right-3 z-10 rounded-full bg-white/90 hover:bg-white p-2 shadow">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
        </button>
        {hasMultiple && (
          <>
            <button aria-label="Previous image" onClick={onPrev} className="absolute left-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/90 hover:bg-white p-2 shadow">‹</button>
            <button aria-label="Next image" onClick={onNext} className="absolute right-2 top-1/2 -translate-y-1/2 z-10 rounded-full bg-white/90 hover:bg-white p-2 shadow">›</button>
          </>
        )}
        <div className="h-full w-full bg-black/5 flex items-center justify-center">
          {images[index] ? (
            <img src={images[index]} alt={`${title} image ${index+1}`} className="h-full w-full object-contain" loading="lazy" />
          ) : (
            <div className="text-black/50">No image</div>
          )}
        </div>
      </div>
    </div>
  );
}
