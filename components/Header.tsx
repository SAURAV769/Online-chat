
import React from 'react';

export const Header: React.FC = () => {
    return (
        <header className="flex-shrink-0 bg-white dark:bg-gray-800 shadow-md">
            <div className="max-w-4xl mx-auto p-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500 mr-3" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    <path d="M15 7v2a2 2 0 012 2v5a2 2 0 01-2 2H9.5l-3 3v-3H8a2 2 0 01-2-2V9a2 2 0 012-2h7z" />
                </svg>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                    Firebase Realtime Chat
                </h1>
            </div>
        </header>
    );
};
