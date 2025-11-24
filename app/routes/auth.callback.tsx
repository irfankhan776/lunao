import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from '@remix-run/react';
import { supabase, getGitHubAccessToken } from '~/lib/supabase-client';
import { githubConnectionStore } from '~/lib/stores/githubConnection';
import { toast } from 'react-toastify';
import { showLoading, hideLoading } from '~/lib/stores/loading';

export default function AuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState('Verifying...');

    useEffect(() => {
        const handleCallback = async () => {
            const next = searchParams.get('next') || '/';
            const code = searchParams.get('code');
            const error = searchParams.get('error');
            const errorDescription = searchParams.get('error_description');

            // 1. Handle explicit errors from the provider
            if (error) {
                console.error('Auth callback error:', error, errorDescription);
                toast.error(errorDescription || 'Authentication failed');
                hideLoading();
                navigate('/');
                return;
            }

            // 2. Check if we already have a session (implicit flow or auto-recover)
            const { data: { session } } = await supabase.auth.getSession();

            if (session) {
                // Check if this is a GitHub OAuth session
                const isGitHubAuth = session.user?.app_metadata?.provider === 'github';

                if (isGitHubAuth && session.provider_token) {
                    setStatus('Connecting to GitHub...');
                    showLoading('Connecting to GitHub...');

                    try {
                        // Initialize GitHub connection with OAuth token
                        await githubConnectionStore.connect(session.provider_token, 'fine-grained');
                        toast.success('Successfully connected to GitHub!');
                        hideLoading();

                        // Redirect to GitHub settings tab
                        navigate('/chat?settings=github');
                    } catch (err: any) {
                        console.error('Failed to initialize GitHub connection:', err);
                        toast.error('Failed to connect GitHub: ' + err.message);
                        hideLoading();
                        navigate(next);
                    }
                } else {
                    hideLoading();
                    navigate(next);
                }
                return;
            }

            // 3. Handle PKCE flow (code exchange)
            if (code) {
                try {
                    setStatus('Exchanging code for session...');
                    const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

                    if (exchangeError) throw exchangeError;

                    // Check if this is GitHub OAuth
                    if (data?.session?.user?.app_metadata?.provider === 'github' && data.session.provider_token) {
                        setStatus('Connecting to GitHub...');
                        showLoading('Connecting to GitHub...');

                        try {
                            await githubConnectionStore.connect(data.session.provider_token, 'fine-grained');
                            toast.success('Successfully connected to GitHub!');
                            hideLoading();
                            navigate('/chat?settings=github');
                        } catch (err: any) {
                            console.error('Failed to initialize GitHub connection:', err);
                            toast.error('Failed to connect GitHub: ' + err.message);
                            hideLoading();
                            navigate(next);
                        }
                    } else {
                        hideLoading();
                        navigate(next);
                    }
                } catch (err: any) {
                    console.error('Code exchange error:', err);
                    toast.error('Failed to verify authentication: ' + err.message);
                    hideLoading();
                    navigate('/');
                }
            } else {
                // 4. Fallback: If no code and no session, check for hash fragment
                const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
                    if (event === 'SIGNED_IN' && session) {
                        const isGitHubAuth = session.user?.app_metadata?.provider === 'github';

                        if (isGitHubAuth && session.provider_token) {
                            setStatus('Connecting to GitHub...');
                            showLoading('Connecting to GitHub...');

                            try {
                                await githubConnectionStore.connect(session.provider_token, 'fine-grained');
                                toast.success('Successfully connected to GitHub!');
                                hideLoading();
                                navigate('/chat?settings=github');
                            } catch (err: any) {
                                console.error('Failed to initialize GitHub connection:', err);
                                toast.error('Failed to connect GitHub: ' + err.message);
                                hideLoading();
                                navigate(next);
                            }
                        } else {
                            hideLoading();
                            navigate(next);
                        }
                    }
                });

                // Give it a moment to detect hash-based auth
                setTimeout(() => {
                    supabase.auth.getSession().then(({ data: { session } }) => {
                        if (!session) {
                            hideLoading();
                            navigate('/');
                        }
                    });
                }, 1000);

                return () => {
                    subscription.unsubscribe();
                };
            }
        };

        handleCallback();
    }, [searchParams, navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] text-white">
            <div className="flex flex-col items-center gap-4">
                <div className="i-ph:spinner animate-spin text-4xl text-purple-500" />
                <p className="text-gray-400">{status}</p>
            </div>
        </div>
    );
}
