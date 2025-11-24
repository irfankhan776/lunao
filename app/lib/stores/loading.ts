import { atom } from 'nanostores';

export interface LoadingState {
    isLoading: boolean;
    message: string;
}

export const loadingStore = atom<LoadingState>({
    isLoading: false,
    message: 'Loading...',
});

export function showLoading(message: string = 'Loading...') {
    loadingStore.set({ isLoading: true, message });
}

export function hideLoading() {
    loadingStore.set({ isLoading: false, message: 'Loading...' });
}
