
import React from 'react';
import { AppLink } from '../types';
import * as Icons from './icons';
import { MoreVertical, Edit, Trash2 } from 'lucide-react';

interface LinkCardProps {
  link: AppLink;
  onEdit: () => void;
  onDelete: () => void;
}

const LinkCard: React.FC<LinkCardProps> = ({ link, onEdit, onDelete }) => {
  const IconComponent = Icons[link.icon as keyof typeof Icons] || Icons['Globe'];

  return (
    <div className="group relative bg-gray-800 rounded-lg shadow-md hover:shadow-cyan-500/20 transition-all duration-300 transform hover:-translate-y-1">
      <a href={link.url} target="_blank" rel="noopener noreferrer" className="block p-4 aspect-square flex flex-col items-center justify-center text-center">
        <div className="mb-3 text-cyan-400 group-hover:text-cyan-300 transition-colors">
          <IconComponent size={48} strokeWidth={1.5} />
        </div>
        <h3 className="font-semibold text-sm text-gray-200 group-hover:text-white truncate w-full" title={link.title}>
          {link.title}
        </h3>
      </a>
      <div className="absolute top-2 right-2">
        <div className="relative dropdown">
          <button className="p-1 rounded-full text-gray-400 hover:bg-gray-700/80 focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreVertical size={20} />
          </button>
          <div className="absolute right-0 mt-2 w-32 bg-gray-700 border border-gray-600 rounded-md shadow-lg z-10 dropdown-menu opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto transition-opacity">
            <button onClick={onEdit} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:bg-gray-600 rounded-t-md">
              <Edit size={16} /> Edit
            </button>
            <button onClick={onDelete} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-gray-600 rounded-b-md">
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        .dropdown:hover .dropdown-menu {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }
      `}</style>
    </div>
  );
};

export default LinkCard;
