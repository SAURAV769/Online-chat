
export interface User {
    uid: string;
    displayName: string;
}

export interface Message {
    id: string;
    text: string;
    timestamp: number;
    uid: string;
    displayName: string;
}
