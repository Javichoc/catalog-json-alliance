import { create } from "zustand";

interface QueueState {
    queueIdentifier: string;
    token: string;
    jsonMessage: string;
    setQueueIdentifier: (queueIdentifier: string) => void;
    setToken: (token: string) => void;
    setJsonMessage: (jsonMessage: string) => void;
}

export const useQueueStore = create<QueueState>((set) => ({
    queueIdentifier: '',
    token: '',
    jsonMessage: '',
    setQueueIdentifier: (queueIdentifier) => set({ queueIdentifier }),
    setToken: (token) => set({ token }),
    setJsonMessage: (jsonMessage) => set({ jsonMessage }),
}));
