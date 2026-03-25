

import { useState } from "react";
import { TableCategoryNavbarProps } from "./config/types";


export default function MiniNavbar({
    categories,
    defaultActive,
    onTabChange,
}: TableCategoryNavbarProps) {
    const [activeTab, setActiveTab] = useState<string>(
        defaultActive || categories[0]?.name
    );

    const handleTabClick = (tabName: string) => {
        setActiveTab(tabName);
        onTabChange?.(tabName);
    };

    return (
        <nav className="flex border-b border-gray-200 bg-white dark:bg-gray-800 rounded-t-lg scrollbar-hide">
            {categories.map((tab) => (
                <button
                    key={tab.name}
                    onClick={() => handleTabClick(tab.name)}
                    className={`flex items-center gap-2 px-5 py-3 font-medium text-sm whitespace-nowrap transition-all
            ${activeTab === tab.name
                            ? "text-blue-600 border-b-2 border-blue-600 bg-gray-50 dark:bg-gray-700"
                            : "text-gray-600 hover:text-blue-500 dark:text-gray-300"
                        }`}
                >
                    {tab.icon && tab.icon}
                    {tab.name}
                </button>
            ))}
        </nav>
    );
}
