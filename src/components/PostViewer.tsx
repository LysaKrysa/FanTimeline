import { X, Link as LinkIcon, Image, ChevronLeft, ChevronRight } from 'lucide-react';
import { Post, AppData } from '@/types';
import { useState } from 'react';

interface PostViewerProps {
  post: Post;
  data: AppData;
  onClose: () => void;
}

export function PostViewer({ post, data, onClose }: PostViewerProps) {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  
  const linkedEvent = post.eventId ? data.events.find(e => e.id === post.eventId) : null;
  const allMedia = post.mainMedia 
    ? [post.mainMedia, ...post.additionalMedia]
    : post.additionalMedia;

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % allMedia.length);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + allMedia.length) % allMedia.length);
  };

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      <div 
        className="absolute inset-0 bg-background/95 backdrop-blur-xl"
        onClick={onClose}
      />
      
      <div className="relative h-full flex flex-col lg:flex-row overflow-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-muted/50 backdrop-blur-sm hover:bg-muted transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex-1 flex items-center justify-center p-4 lg:p-8 min-h-[50vh] lg:min-h-0">
          {allMedia.length > 0 ? (
            <div className="relative w-full max-w-4xl">
              <div className="aspect-video rounded-2xl overflow-hidden bg-muted">
                {allMedia[currentMediaIndex].type === 'image' ? (
                  <img
                    src={allMedia[currentMediaIndex].url}
                    alt={post.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <video
                    src={allMedia[currentMediaIndex].url}
                    controls
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {allMedia.length > 1 && (
                <>
                  <button
                    onClick={prevMedia}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextMedia}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {allMedia.length > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                  {allMedia.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentMediaIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        idx === currentMediaIndex ? 'bg-primary' : 'bg-muted-foreground/30'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="w-full max-w-4xl aspect-video rounded-2xl bg-muted/30 flex items-center justify-center">
              <Image className="w-16 h-16 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="w-full lg:w-96 glass-panel-solid p-6 lg:h-full lg:overflow-y-auto animate-slide-up">
          <h1 className="text-2xl font-display font-bold mb-4">{post.title}</h1>
          
          {linkedEvent && (
            <div className="flex items-center gap-2 mb-4 text-sm text-primary">
              <LinkIcon className="w-4 h-4" />
              <span>{linkedEvent.name}</span>
            </div>
          )}
          
          {post.description && (
            <div className="mb-6">
              <p className="text-muted-foreground whitespace-pre-wrap">{post.description}</p>
            </div>
          )}

          <div className="text-sm text-muted-foreground">
            {new Date(post.createdAt).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </div>

          {allMedia.length > 1 && (
            <div className="mt-6 border-t border-border/50 pt-6">
              <h3 className="text-sm font-medium mb-3">Gallery</h3>
              <div className="grid grid-cols-4 gap-2">
                {allMedia.map((media, idx) => (
                  <button
                    key={media.id}
                    onClick={() => setCurrentMediaIndex(idx)}
                    className={`aspect-square rounded-lg overflow-hidden ring-2 transition-all ${
                      idx === currentMediaIndex 
                        ? 'ring-primary' 
                        : 'ring-transparent hover:ring-muted-foreground/30'
                    }`}
                  >
                    {media.type === 'image' ? (
                      <img
                        src={media.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">Video</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
