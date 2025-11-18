
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
    message: Message;
    currentUserUid?: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, currentUserUid }) => {
    const isCurrentUser = message.uid === currentUserUid;

    const messageAlignment = isCurrentUser ? 'justify-end' : 'justify-start';
    const messageBubbleColor = isCurrentUser 
        ? 'bg-blue-500 text-white' 
        : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    const bubbleRadius = isCurrentUser
        ? 'rounded-l-xl rounded-tr-xl'
        : 'rounded-r-xl rounded-tl-xl';
    
    return (
        <div className={`flex ${messageAlignment} w-full`}>
            <div className="flex items-end max-w-lg">
                <div className={`px-4 py-2 shadow-md ${messageBubbleColor} ${bubbleRadius}`}>
                    {!isCurrentUser && (
                       <p className="text-xs font-bold text-indigo-400 mb-1">{message.displayName}</p> 
                    )}
                    <p className="text-sm">{message.text}</p>
                </div>
            </div>
        </div>
    );
};
