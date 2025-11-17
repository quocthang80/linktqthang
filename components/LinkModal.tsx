
import React, { useState, useEffect } from 'react';
import { AppLink } from '../types';
import IconPicker from './IconPicker';
import { X } from 'lucide-react';

interface LinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (linkData: Omit<AppLink, 'id' | 'createdAt'>) => void;
  linkToEdit: AppLink | null;
}

const LinkModal: React.FC<LinkModalProps> = ({ isOpen, onClose, onSave, linkToEdit }) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [icon, setIcon] = useState('Globe');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (linkToEdit) {
      setTitle(linkToEdit.title);
      setUrl(linkToEdit.url);
      setIcon(linkToEdit.icon);
      setTags(linkToEdit.tags || []);
    } else {
      setTitle('');
      setUrl('');
      setIcon('Globe');
      setTags([]);
    }
    setTagInput('');
  }, [linkToEdit, isOpen]);

  const handleTagInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && url) {
        let formattedUrl = url;
        if (!/^https?:\/\//i.test(url)) {
            formattedUrl = 'https://' + url;
        }
        onSave({ title, url: formattedUrl, icon, tags });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-md p-6 relative transform transition-all animate-fade-in-up" 
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
          <X size={24} />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-white">{linkToEdit ? 'Edit Link' : 'Add New Link'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="title" className="block text-sm font-medium text-gray-400 mb-1">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
              placeholder="e.g., Google Drive"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="url" className="block text-sm font-medium text-gray-400 mb-1">URL</label>
            <input
              type="text"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
              placeholder="e.g., drive.google.com"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="tags" className="block text-sm font-medium text-gray-400 mb-1">Tags</label>
            <div className="flex flex-wrap gap-2 mb-2 min-h-[24px]">
              {tags.map(tag => (
                  <span key={tag} className="flex items-center bg-gray-600 text-gray-200 text-xs font-medium px-2.5 py-1 rounded-full">
                      {tag}
                      <button type="button" onClick={() => handleRemoveTag(tag)} className="ml-1.5 -mr-1 text-gray-400 hover:text-white">
                          <X size={14} />
                      </button>
                  </span>
              ))}
            </div>
            <input
                type="text"
                id="tags"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagInputKeyDown}
                className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                placeholder="Add a tag and press Enter"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-400 mb-2">Icon</label>
            <IconPicker selectedIcon={icon} onSelectIcon={setIcon} />
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="py-2 px-4 bg-gray-600 hover:bg-gray-500 rounded-md text-white font-semibold transition-colors">
              Cancel
            </button>
            <button type="submit" className="py-2 px-4 bg-cyan-600 hover:bg-cyan-700 rounded-md text-white font-semibold transition-colors">
              {linkToEdit ? 'Save Changes' : 'Add Link'}
            </button>
          </div>
        </form>
      </div>
       <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LinkModal;
