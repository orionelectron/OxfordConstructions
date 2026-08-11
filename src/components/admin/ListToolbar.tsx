'use client';

import { Search } from 'lucide-react';

export interface FilterGroup {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

interface ListToolbarProps {
  search: string;
  onSearch: (value: string) => void;
  placeholder?: string;
  filterGroups?: FilterGroup[];
  filters: Record<string, string>;
  onFilter: (key: string, value: string) => void;
}

export function ListToolbar({
  search,
  onSearch,
  placeholder = 'Search…',
  filterGroups,
  filters,
  onFilter,
}: ListToolbarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative sm:max-w-xs w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={placeholder}
          className="input-field pl-9 !py-2.5"
        />
      </div>
      {filterGroups && filterGroups.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {filterGroups.map((group) => (
            <div key={group.key} className="flex items-center gap-1.5">
              {filterGroups.length > 1 && (
                <span className="text-xs font-semibold text-brand-500 uppercase tracking-wider">
                  {group.label}
                </span>
              )}
              <div className="flex items-center gap-1 p-1 bg-brand-100/70 rounded-md">
                {group.options.map((opt) => {
                  const active = (filters[group.key] || '') === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onFilter(group.key, opt.value)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded transition ${
                        active
                          ? 'bg-white text-brand-900 shadow-sm'
                          : 'text-brand-500 hover:text-brand-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
