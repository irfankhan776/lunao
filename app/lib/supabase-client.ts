import { createClient } from '@supabase/supabase-js';

// These environment variables must be set by the user in .env.local
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
    },
});

/**
 * Helper function to get GitHub access token from Supabase session
 * Returns the provider_token which contains the GitHub OAuth token
 */
export async function getGitHubAccessToken(): Promise<string | null> {
    try {
        const {
            data: { session },
            error,
        } = await supabase.auth.getSession();

        if (error) {
            console.error('Error getting session:', error);
            return null;
        }

        // provider_token contains the GitHub OAuth access token
        return session?.provider_token || null;
    } catch (error) {
        console.error('Failed to get GitHub access token:', error);
        return null;
    }
}

/**
 * Helper function to check if user is authenticated with GitHub
 */
export async function isGitHubAuthenticated(): Promise<boolean> {
    const token = await getGitHubAccessToken();
    return token !== null;
}
