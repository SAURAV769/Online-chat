
import React, { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { ChatMessage } from './components/ChatMessage';
import { MessageInput } from './components/MessageInput';
import { useAuth } from './hooks/useAuth';
import { useMessages } from './hooks/useMessages';
import { Message } from './types';

const App: React.FC = () => {
    const { user, loading: authLoading } = useAuth();
    const { messages, loading: messagesLoading, sendMessage } = useMessages();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = (text: string) => {
        if (user) {
            sendMessage(text, user);
        }
    };

    const isLoading = authLoading || messagesLoading;

    return (
        <div className="flex flex-col h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
            <Header />
            <main className="flex-grow p-4 overflow-y-auto">
                <div className="max-w-4xl mx-auto space-y-4">
                    {isLoading ? (
                        <div className="flex justify-center items-center h-full">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
                        </div>
                    ) : (
                        messages.map((msg: Message) => (
                            <ChatMessage key={msg.id} message={msg} currentUserUid={user?.uid} />
                        ))
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </main>
            <footer className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto">
                    {user ? (
                        <MessageInput onSendMessage={handleSendMessage} />
                    ) : (
                        <p className="text-center text-gray-500">Authenticating...</p>
                    )}
                </div>
            </footer>
        </div>
    );
};

export default App;
