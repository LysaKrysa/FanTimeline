import { useState } from 'react';
import { Plus, X, Image, FileText, Link as LinkIcon, Trash2, Edit2 } from 'lucide-react';
import { Post, PostMedia, AppData } from '@/types';
import { ImageUpload } from './ImageUpload';

interface PostsTabProps {
  data: AppData;
  onAddPost: (post: Post) => void;
  onUpdatePost: (id: string, updates: Partial<Post>) => void;
  onDeletePost: (id: string) => void;
  onViewPost: (post: Post) => void;
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function PostsTab({ data, onAddPost, onUpdatePost, onDeletePost, onViewPost }: PostsTabProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    mainMediaUrl: '',
    mainMediaType: 'image' as 'image' | 'video',
    eventId: '',
  });
  const [additionalMedia, setAdditionalMedia] = useState<{ url: string; type: 'image' | 'video' }[]>([]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      mainMediaUrl: '',
      mainMediaType: 'image',
      eventId: '',
    });
    setAdditionalMedia([]);
    setEditingPost(null);
    setShowForm(false);
  };

  const handleEdit = (post: Post) => {
    setFormData({
      title: post.title,
      description: post.description,
      mainMediaUrl: post.mainMedia?.url || '',
      mainMediaType: post.mainMedia?.type || 'image',
      eventId: post.eventId || '',
    });
    setAdditionalMedia(post.additionalMedia.map(m => ({ url: m.url, type: m.type })));
    setEditingPost(post);
    setShowForm(true);
  };

  const handleSubmit = () => {
    if (!formData.title) return;

    const postData: Post = {
      id: editingPost?.id || generateId(),
      title: formData.title,
      description: formData.description,
      mainMedia: formData.mainMediaUrl ? {
        id: generateId(),
        type: formData.mainMediaType,
        url: formData.mainMediaUrl,
      } : undefined,
      additionalMedia: additionalMedia
        .filter(m => m.url)
        .map(m => ({ id: generateId(), type: m.type, url: m.url })),
      eventId: formData.eventId || undefined,
      createdAt: editingPost?.createdAt || new Date().toISOString(),
    };

    if (editingPost) {
      onUpdatePost(editingPost.id, postData);
    } else {
      onAddPost(postData);
    }
    resetForm();
  };

  const addAdditionalMedia = () => {
    setAdditionalMedia([...additionalMedia, { url: '', type: 'image' }]);
  };

  const updateAdditionalMedia = (index: number, url: string) => {
    const newMedia = [...additionalMedia];
    newMedia[index] = { ...newMedia[index], url };
    setAdditionalMedia(newMedia);
  };

  const removeAdditionalMedia = (index: number) => {
    setAdditionalMedia(additionalMedia.filter((_, i) => i !== index));
  };

  const getEventName = (eventId: string) => {
    return data.events.find(e => e.id === eventId)?.name || 'Unknown Event';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold">Posts</h2>
        <button
          onClick={() => setShowForm(true)}
          className="glass-button flex items-center gap-2 text-primary"
        >
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="glass-panel-solid p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold">
                {editingPost ? 'Edit Post' : 'Create New Post'}
              </h2>
              <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="input-glass"
                  placeholder="Post title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-glass min-h-[100px] resize-y"
                  placeholder="Write about your experience..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Link to Event (optional)</label>
                <select
                  value={formData.eventId}
                  onChange={(e) => setFormData({ ...formData, eventId: e.target.value })}
                  className="input-glass"
                >
                  <option value="">No linked event</option>
                  {data.events.map(event => (
                    <option key={event.id} value={event.id}>{event.name}</option>
                  ))}
                </select>
              </div>

              <div className="border-t border-border/50 pt-4">
                <h3 className="font-medium mb-4">Main Image (optional)</h3>
                <ImageUpload
                  currentImage={formData.mainMediaUrl}
                  onUpload={(url) => setFormData({ ...formData, mainMediaUrl: url })}
                  aspectRatio="video"
                />
              </div>

              <div className="border-t border-border/50 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium">Additional Images</h3>
                  <button
                    onClick={addAdditionalMedia}
                    className="text-sm text-primary flex items-center gap-1 hover:underline"
                  >
                    <Plus className="w-3 h-3" /> Add Image
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {additionalMedia.map((media, idx) => (
                    <div key={idx} className="relative">
                      <ImageUpload
                        currentImage={media.url}
                        onUpload={(url) => updateAdditionalMedia(idx, url)}
                        aspectRatio="square"
                      />
                      <button
                        onClick={() => removeAdditionalMedia(idx)}
                        className="absolute -top-2 -right-2 p-1 rounded-full bg-destructive text-destructive-foreground"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handleSubmit}
                disabled={!formData.title}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {editingPost ? 'Save Changes' : 'Create Post'}
              </button>
            </div>
          </div>
        </div>
      )}

      {data.posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.posts.map((post) => (
            <div
              key={post.id}
              className="glass-panel overflow-hidden group animate-slide-up cursor-pointer"
              onClick={() => onViewPost(post)}
            >
              {post.mainMedia && (
                <div className="aspect-video overflow-hidden">
                  {post.mainMedia.type === 'image' ? (
                    <img
                      src={post.mainMedia.url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <video
                      src={post.mainMedia.url}
                      className="w-full h-full object-cover"
                      muted
                    />
                  )}
                </div>
              )}
              
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-semibold truncate">{post.title}</h3>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleEdit(post); }}
                      className="p-1.5 rounded-lg hover:bg-muted/50"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDeletePost(post.id); }}
                      className="p-1.5 rounded-lg hover:bg-destructive/20 text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                {post.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {post.description}
                  </p>
                )}
                
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  {post.eventId && (
                    <span className="flex items-center gap-1">
                      <LinkIcon className="w-3 h-3" />
                      {getEventName(post.eventId)}
                    </span>
                  )}
                  {post.additionalMedia.length > 0 && (
                    <span className="flex items-center gap-1">
                      <Image className="w-3 h-3" />
                      +{post.additionalMedia.length}
                    </span>
                  )}
                  <span>
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center">
          <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-display font-semibold text-lg mb-2">No Posts Yet</h3>
          <p className="text-muted-foreground mb-4">Share your concert experiences and memories</p>
          <button
            onClick={() => setShowForm(true)}
            className="glass-button text-primary"
          >
            Create Your First Post
          </button>
        </div>
      )}
    </div>
  );
}
