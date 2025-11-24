import { atom } from 'nanostores';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '~/lib/supabase-client';

export interface AuthState {
    user: User | null;
    session: Session | null;
    loading: boolean;
}

export const authStore = atom<AuthState>({
    user: null,
    session: null,
    loading: true,
});

// Initialize auth listener
export function initAuth() {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
        authStore.set({
            user: session?.user ?? null,
            session: session,
            loading: false,
        });
    });

    // Listen for changes
    supabase.auth.onAuthStateChange((_event, session) => {
        authStore.set({
            user: session?.user ?? null,
            session: session,
            loading: false,
        });
    });
}

export async function signOut() {
    await supabase.auth.signOut();
}
