import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";

type LinkType = {
  url: string;
  pageTitle: string;
  description?: string;
  category?: string;
  icon?: React.ReactNode;
  shortcut?: string;
};

type GroupType = {
  groupLabel: string;
  links: LinkType[];
};

type SearchBarProps = {
  links: GroupType[];
};

export default function SearchBar({ links }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredLinks, setFilteredLinks] = useState<LinkType[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ✅ Flatten all grouped links
  const allLinks: LinkType[] = links.flatMap((group) =>
    group.links.map((link) => ({
      ...link,
      description: link.description || "Navigate to this page",
      category: group.groupLabel || "General",
      shortcut: link.shortcut || "",
    }))
  );

  // ✅ Debounce search
  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);

    debounceTimeout.current = setTimeout(() => {
      if (searchTerm.trim()) {
        const lower = searchTerm.toLowerCase();
        const filtered = allLinks.filter(
          (link) =>
            link.pageTitle.toLowerCase().includes(lower) ||
            // link.category.toLowerCase().includes(lower) ||
            link.description?.toLowerCase().includes(lower)
        );
        setFilteredLinks(filtered);
        setShowDropdown(true);
      } else {
        setShowDropdown(false);
      }
    }, 250);
  }, [searchTerm, links]);

  // ✅ Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Close on Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowDropdown(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative w-96" ref={searchRef}>
      {/* 🔍 Input */}
      <input
        type="text"
        placeholder="Search pages, features..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => searchTerm && setShowDropdown(true)}
        className="w-full px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
      />

      {/* 🔍 Icon */}
      <svg
        className="absolute right-3 top-2.5 w-5 h-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m2.85-5.4A7.5 7.5 0 1110.5 3a7.5 7.5 0 019 9z"
        />
      </svg>

      {/* 🔽 Dropdown */}
      {showDropdown && (
        <div className="absolute top-11 left-0 w-full bg-white dark:bg-gray-800 shadow-xl rounded-lg z-50 max-h-72 overflow-y-auto border border-gray-200 dark:border-gray-700 animate-fadeIn">
          {filteredLinks.length > 0 ? (
            filteredLinks.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.url}
                onClick={() => {
                  setSearchTerm("");
                  setShowDropdown(false);
                }}
                className="flex items-center gap-3 px-4 py-2 hover:bg-orange-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 transition-colors"
              >
                {/* Icon */}
                {link.icon && <span className="text-orange-400">{link.icon}</span>}

                <div className="flex flex-col">
                  <p className="font-semibold text-sm">{link.pageTitle}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{link.description}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {link.category} {link.shortcut && `• ⌨ ${link.shortcut}`}
                  </p>
                </div>
              </NavLink>
            ))
          ) : (
            <p className="px-4 py-2 text-gray-500 dark:text-gray-400 text-sm">
              No results found
            </p>
          )}
        </div>
      )}
    </div>
  );
}
