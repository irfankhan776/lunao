import { useEffect } from 'react';
import { useNavigate, useSearchParams } from '@remix-run/react';
import { supabase } from '~/lib/supabase-client';
import { toast } from 'react-toastify';

export default function AuthCallback() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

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
                navigate('/');
                return;
            }

            // 2. Check if we already have a session (implicit flow or auto-recover)
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                navigate(next);
                return;
            }

            // 3. Handle PKCE flow (code exchange)
            if (code) {
                try {
                    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
                    if (exchangeError) throw exchangeError;

                    navigate(next);
                } catch (err: any) {
                    console.error('Code exchange error:', err);
                    toast.error('Failed to verify email link: ' + err.message);
                    navigate('/');
                }
            } else {
                // 4. Fallback: If no code and no session, check for hash fragment (handled by Supabase client automatically usually, but good to wait a tick)
                // If still nothing, redirect home
                const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
                    if (event === 'SIGNED_IN' && session) {
                        navigate(next);
                    }
                });

                // Give it a moment to detect hash-based auth
                setTimeout(() => {
                    supabase.auth.getSession().then(({ data: { session } }) => {
                        if (!session) {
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
                <p className="text-gray-400">Verifying link...</p>
            </div>
        </div>
    );
}
