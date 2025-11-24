import { supabase } from '~/lib/supabase-client';
import { logStore } from '~/lib/stores/logs';

export interface GitHubOAuthConfig {
    scopes?: string;
    redirectTo?: string;
}

/**
 * Service for managing GitHub OAuth authentication flow
 */
export class GitHubOAuthService {
    private readonly defaultScopes = 'repo read:user user:email';

    /**
     * Initiate GitHub OAuth sign-in flow
     */
    async signInWithGitHub(config?: GitHubOAuthConfig): Promise<void> {
        const redirectTo = config?.redirectTo || `${window.location.origin}/auth/callback`;
        const scopes = config?.scopes || this.defaultScopes;

        try {
            logStore.logInfo('Initiating GitHub OAuth flow', {
                type: 'system',
                message: 'Starting GitHub authentication',
            });

            const { data, error } = await supabase.auth.signInWithOAuth({
                provider: 'github',
                options: {
                    scopes,
                    redirectTo,
                    queryParams: {
                        access_type: 'offline',
                        prompt: 'consent',
                    },
                },
            });

            if (error) {
                throw error;
            }

            // OAuth flow will redirect to GitHub, then back to callback URL
            logStore.logInfo('GitHub OAuth flow initiated', {
                type: 'system',
                message: 'Redirecting to GitHub for authentication',
            });
        } catch (error) {
            logStore.logError('Failed to initiate GitHub OAuth', {
                type: 'system',
                message: error instanceof Error ? error.message : 'Unknown error',
            });
            throw error;
        }
    }

    /**
     * Get GitHub access token from current Supabase session
     */
    async getAccessToken(): Promise<string | null> {
        try {
            const {
                data: { session },
                error,
            } = await supabase.auth.getSession();

            if (error) {
                throw error;
            }

            // provider_token contains the GitHub OAuth token
            if (session?.provider_token) {
                return session.provider_token;
            }

            return null;
        } catch (error) {
            console.error('Failed to get GitHub access token:', error);
            return null;
        }
    }

    /**
     * Check if user has an active GitHub connection
     */
    async isConnected(): Promise<boolean> {
        const token = await this.getAccessToken();
        return token !== null;
    }

    /**
     * Get current user's GitHub provider metadata
     */
    async getProviderMetadata(): Promise<any | null> {
        try {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (session?.user?.user_metadata?.provider_id) {
                return {
                    providerId: session.user.user_metadata.provider_id,
                    username: session.user.user_metadata.user_name,
                    avatarUrl: session.user.user_metadata.avatar_url,
                    email: session.user.email,
                };
            }

            return null;
        } catch (error) {
            console.error('Failed to get provider metadata:', error);
            return null;
        }
    }

    /**
     * Disconnect GitHub account (sign out from Supabase)
     */
    async disconnect(): Promise<void> {
        try {
            logStore.logInfo('Disconnecting GitHub account', {
                type: 'system',
                message: 'Signing out from GitHub',
            });

            const { error } = await supabase.auth.signOut();

            if (error) {
                throw error;
            }

            logStore.logInfo('GitHub account disconnected', {
                type: 'system',
                message: 'Successfully signed out from GitHub',
            });
        } catch (error) {
            logStore.logError('Failed to disconnect GitHub', {
                type: 'system',
                message: error instanceof Error ? error.message : 'Unknown error',
            });
            throw error;
        }
    }

    /**
     * Refresh the GitHub access token
     * Note: Supabase handles token refresh automatically
     */
    async refreshToken(): Promise<string | null> {
        try {
            const {
                data: { session },
                error,
            } = await supabase.auth.refreshSession();

            if (error) {
                throw error;
            }

            return session?.provider_token || null;
        } catch (error) {
            console.error('Failed to refresh GitHub token:', error);
            return null;
        }
    }

    /**
     * Listen for auth state changes
     */
    onAuthStateChange(callback: (event: string, session: any) => void) {
        return supabase.auth.onAuthStateChange((event, session) => {
            callback(event, session);
        });
    }
}

// Export singleton instance
export const githubOAuthService = new GitHubOAuthService();
