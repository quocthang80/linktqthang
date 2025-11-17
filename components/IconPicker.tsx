
import React, { useState, useMemo } from 'react';
import * as Icons from './icons';
import { Search } from 'lucide-react';

interface IconPickerProps {
  selectedIcon: string;
  onSelectIcon: (iconName: string) => void;
}

const iconNames = Object.keys(Icons);

const IconPicker: React.FC<IconPickerProps> = ({ selectedIcon, onSelectIcon }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIcons = useMemo(() => {
    return iconNames.filter(name => name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  return (
    <div>
        <div className="relative mb-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search icons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-700/80 border border-gray-600 rounded-md py-1.5 pl-10 pr-3 text-sm text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
          />
        </div>
        <div className="h-48 overflow-y-auto bg-gray-900/50 p-2 rounded-md border border-gray-700 grid grid-cols-6 gap-2">
        {filteredIcons.map(name => {
            const IconComponent = Icons[name as keyof typeof Icons];
            const isSelected = name === selectedIcon;
            return (
            <button
                type="button"
                key={name}
                title={name}
                onClick={() => onSelectIcon(name)}
                className={`flex items-center justify-center p-2 rounded-md aspect-square transition-colors ${
                isSelected 
                    ? 'bg-cyan-500 text-white ring-2 ring-offset-2 ring-offset-gray-800 ring-cyan-500' 
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
            >
                <IconComponent size={24} />
            </button>
            );
        })}
        </div>
    </div>
  );
};

export default IconPicker;
