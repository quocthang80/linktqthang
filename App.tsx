
import React, { useState, useMemo } from 'react';
import { AppLink } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import Header from './components/Header';
import LinkCard from './components/LinkCard';
import LinkModal from './components/LinkModal';
import AddLinkButton from './components/AddLinkButton';
import { Plus } from 'lucide-react';

const App: React.FC = () => {
  const [links, setLinks] = useLocalStorage<AppLink[]>('app-links', []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLink, setEditingLink] = useState<AppLink | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    links.forEach(link => {
        link.tags?.forEach(tag => tagsSet.add(tag));
    });
    return Array.from(tagsSet).sort();
  }, [links]);

  const handleAddLink = () => {
    setEditingLink(null);
    setIsModalOpen(true);
  };

  const handleEditLink = (link: AppLink) => {
    setEditingLink(link);
    setIsModalOpen(true);
  };

  const handleDeleteLink = (id: string) => {
    if (window.confirm('Are you sure you want to delete this link?')) {
      setLinks(links.filter(link => link.id !== id));
    }
  };

  const handleSaveLink = (linkData: Omit<AppLink, 'id' | 'createdAt'>) => {
    if (editingLink) {
      setLinks(links.map(l => l.id === editingLink.id ? { ...l, ...linkData } : l));
    } else {
      const newLink: AppLink = {
        ...linkData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      setLinks([...links, newLink]);
    }
    setIsModalOpen(false);
    setEditingLink(null);
  };

  const filteredLinks = useMemo(() => {
    return links
      .filter(link => {
        if (selectedTag) {
          return link.tags?.includes(selectedTag);
        }
        return true;
      })
      .filter(link => link.title.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [links, searchTerm, selectedTag]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main className="container mx-auto p-4 md:p-6">
        {allTags.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag(null)}
              className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                selectedTag === null
                  ? 'bg-cyan-500 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              All
            </button>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                  selectedTag === tag
                    ? 'bg-cyan-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}
        {filteredLinks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {filteredLinks.map(link => (
              <LinkCard 
                key={link.id} 
                link={link} 
                onEdit={() => handleEditLink(link)} 
                onDelete={() => handleDeleteLink(link.id)} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-gray-400">No links found.</h2>
            <p className="text-gray-500 mt-2">
              {selectedTag 
                ? `No links found with the tag "${selectedTag}".` 
                : "Click the '+' button to add your first link!"
              }
            </p>
          </div>
        )}
      </main>
      <AddLinkButton onClick={handleAddLink} />
      {isModalOpen && (
        <LinkModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveLink}
          linkToEdit={editingLink}
        />
      )}
    </div>
  );
};

export default App;
