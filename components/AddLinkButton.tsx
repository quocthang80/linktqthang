
import React from 'react';
import { Plus } from 'lucide-react';

interface AddLinkButtonProps {
  onClick: () => void;
}

const AddLinkButton: React.FC<AddLinkButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full p-4 shadow-lg hover:shadow-cyan-500/40 transform hover:scale-110 transition-all duration-300 z-20 focus:outline-none focus:ring-4 focus:ring-cyan-500/50"
      aria-label="Add new link"
    >
      <Plus size={28} />
    </button>
  );
};

export default AddLinkButton;
