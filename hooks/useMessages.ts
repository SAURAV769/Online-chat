
import { useState, useEffect } from 'react';
import { ref, onValue, push, serverTimestamp, set } from 'firebase/database';
import { db } from '../services/firebase';
import { Message, User } from '../types';

export const useMessages = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const messagesRef = ref(db, 'messages');
        const unsubscribe = onValue(messagesRef, (snapshot) => {
            const data = snapshot.val();
            const loadedMessages: Message[] = [];
            if (data) {
                for (const key in data) {
                    loadedMessages.push({ id: key, ...data[key] });
                }
            }
            // Sort messages by timestamp
            loadedMessages.sort((a, b) => a.timestamp - b.timestamp);
            setMessages(loadedMessages);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching messages:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const sendMessage = (text: string, user: User) => {
        if (!text.trim()) return;

        const messagesRef = ref(db, 'messages');
        const newMessageRef = push(messagesRef);
        set(newMessageRef, {
            text: text,
            uid: user.uid,
            displayName: user.displayName,
            timestamp: serverTimestamp(),
        }).catch(error => {
            console.error("Error sending message:", error);
        });
    };

    return { messages, loading, sendMessage };
};
