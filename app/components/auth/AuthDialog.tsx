import * as Dialog from '@radix-ui/react-dialog';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from '@remix-run/react';
import { supabase } from '~/lib/supabase-client';
import { LoadingScreen } from '~/components/ui/LoadingScreen';
import { showLoading, hideLoading } from '~/lib/stores/loading';

interface AuthDialogProps {
    isOpen: boolean;
    onClose: () => void;
    defaultMode?: 'login' | 'signup';
}

type AuthView = 'login' | 'signup' | 'forgot_password';

export function AuthDialog({ isOpen, onClose, defaultMode = 'login' }: AuthDialogProps) {
    const navigate = useNavigate();
    const [view, setView] = useState<AuthView>(defaultMode);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    // Reset state when dialog opens/closes or mode changes
    const handleClose = () => {
        setView(defaultMode);
        setEmail('');
        setPassword('');
        setShowPassword(false);
        setError(null);
        setSuccess(null);
        onClose();
    };

    // Sync view with defaultMode when dialog opens
    useEffect(() => {
        if (isOpen) {
            setView(defaultMode);
        }
    }, [isOpen, defaultMode]);

    // Clear error and success when switching views
    useEffect(() => {
        setError(null);
        setSuccess(null);
    }, [view]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setSuccess(null);

        try {
            if (view === 'signup') {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                });

                if (error) throw error;

                setSuccess('Account created! Please check your email to confirm your subscription.');
                // Don't close immediately so they can see the message
            } else if (view === 'login') {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

                if (error) throw error;

                // Show loading screen with custom message
                showLoading('Preparing your workspace...');
                setSuccess('Login successful! Redirecting...');

                // Close dialog and navigate after showing loading screen
                setTimeout(() => {
                    handleClose();
                    navigate('/chat');
                    // Hide loading after navigation (will be handled by chat route)
                }, 1500);
            } else if (view === 'forgot_password') {
                const { error } = await supabase.auth.resetPasswordForEmail(email);

                if (error) throw error;

                setSuccess('Password reset link sent! Check your email.');
                setTimeout(() => setView('login'), 2000);
            }
        } catch (error: any) {
            // Robust check for duplicate user errors
            const message = error.message?.toLowerCase() || '';
            const isDuplicate =
                error.code === 'user_already_exists' ||
                message.includes('already registered') ||
                message.includes('user already exists') ||
                message.includes('duplicate key');

            if (isDuplicate) {
                setError('This email is already registered. Please log in instead.');
            } else {
                setError(error.message);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog.Root open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999]" />
                <div className="fixed inset-0 flex items-center justify-center z-[9999]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="w-[90vw] md:w-[400px] relative"
                    >
                        <Dialog.Content className="bg-bolt-elements-background-depth-1 rounded-xl border border-bolt-elements-borderColor shadow-2xl overflow-hidden relative z-[10000]">
                            <div className="p-6">
                                <div className="text-center mb-6">
                                    <img
                                        src="/lunao-logo.png"
                                        alt="Lunao"
                                        className="w-12 h-12 mx-auto mb-4 object-contain"
                                    />
                                    <h2 className="text-xl font-bold text-bolt-elements-textPrimary">
                                        {view === 'login' && 'Welcome Back'}
                                        {view === 'signup' && 'Create Account'}
                                        {view === 'forgot_password' && 'Reset Password'}
                                    </h2>
                                    <p className="text-sm text-bolt-elements-textSecondary mt-1">
                                        {view === 'login' && 'Enter your credentials to access your account'}
                                        {view === 'signup' && 'Sign up to start building with Lunao'}
                                        {view === 'forgot_password' && 'Enter your email to receive a reset link'}
                                    </p>
                                </div>

                                {/* Unified Inline Error/Success Component */}
                                <AnimatePresence mode="wait">
                                    {error ? (
                                        <motion.div
                                            key="error"
                                            initial={{ opacity: 0, y: -10, height: 0 }}
                                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                                            exit={{ opacity: 0, y: -10, height: 0 }}
                                            className="mb-4 overflow-hidden"
                                        >
                                            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 flex items-center gap-3 text-red-400 text-sm">
                                                <div className="i-ph:warning-circle-fill text-lg shrink-0" />
                                                <p className="font-medium">{error}</p>
                                            </div>
                                        </motion.div>
                                    ) : success ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, y: -10, height: 0 }}
                                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                                            exit={{ opacity: 0, y: -10, height: 0 }}
                                            className="mb-4 overflow-hidden"
                                        >
                                            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 flex items-center gap-3 text-green-400 text-sm">
                                                <div className="i-ph:check-circle-fill text-lg shrink-0" />
                                                <p className="font-medium">{success}</p>
                                            </div>
                                        </motion.div>
                                    ) : null}
                                </AnimatePresence>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-bolt-elements-textSecondary mb-1">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                if (error) setError(null);
                                                if (success) setSuccess(null);
                                            }}
                                            required
                                            className="w-full px-3 py-2 bg-bolt-elements-background-depth-2 border border-bolt-elements-borderColor rounded-lg text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                                            placeholder="you@example.com"
                                        />
                                    </div>

                                    {view !== 'forgot_password' && (
                                        <div>
                                            <div className="flex items-center justify-between mb-1">
                                                <label className="block text-xs font-medium text-bolt-elements-textSecondary">
                                                    Password
                                                </label>
                                                {view === 'login' && (
                                                    <button
                                                        type="button"
                                                        onClick={() => setView('forgot_password')}
                                                        className="text-xs text-purple-500 hover:text-purple-400 hover:underline"
                                                    >
                                                        Forgot Password?
                                                    </button>
                                                )}
                                            </div>
                                            <div className="relative">
                                                <input
                                                    type={showPassword ? 'text' : 'password'}
                                                    value={password}
                                                    onChange={(e) => {
                                                        setPassword(e.target.value);
                                                        if (error) setError(null);
                                                        if (success) setSuccess(null);
                                                    }}
                                                    required
                                                    minLength={6}
                                                    className="w-full px-3 py-2 bg-bolt-elements-background-depth-2 border border-bolt-elements-borderColor rounded-lg text-bolt-elements-textPrimary focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all pr-10"
                                                    placeholder="••••••••"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-bolt-elements-textSecondary hover:text-bolt-elements-textPrimary transition-colors focus:outline-none"
                                                >
                                                    <div className={showPassword ? "i-ph:eye-slash text-lg" : "i-ph:eye text-lg"} />
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-2.5 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isLoading ? (
                                            <div className="i-ph:spinner animate-spin text-lg" />
                                        ) : (
                                            <>
                                                {view === 'login' && 'Log In'}
                                                {view === 'signup' && 'Create Account'}
                                                {view === 'forgot_password' && 'Send Reset Link'}
                                            </>
                                        )}
                                    </button>
                                </form>

                                <div className="mt-6 pt-6 border-t border-bolt-elements-borderColor text-center">
                                    <p className="text-sm text-bolt-elements-textSecondary">
                                        {view === 'login' ? "Don't have an account? " : view === 'signup' ? "Already have an account? " : "Remember your password? "}
                                        <button
                                            onClick={() => setView(view === 'login' ? 'signup' : 'login')}
                                            className="text-purple-500 hover:text-purple-400 font-medium hover:underline"
                                        >
                                            {view === 'login' ? 'Sign Up' : 'Log In'}
                                        </button>
                                    </p>
                                </div>
                            </div>
                        </Dialog.Content>
                    </motion.div>
                </div>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
