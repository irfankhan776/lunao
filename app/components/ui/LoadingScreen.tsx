import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@nanostores/react';
import { loadingStore } from '~/lib/stores/loading';

export function LoadingScreen() {
    const { isLoading, message } = useStore(loadingStore);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="fixed inset-0 z-[10000] flex items-center justify-center bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500"
                >
                    <div className="flex flex-col items-center justify-center space-y-8">
                        {/* Lunao Logo with Pulse Animation */}
                        <motion.div
                            animate={{
                                scale: [1, 1.05, 1],
                                opacity: [0.8, 1, 0.8],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="text-white"
                        >
                            <svg
                                width="120"
                                height="120"
                                viewBox="0 0 120 120"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="drop-shadow-2xl"
                            >
                                {/* Lunao Logo - Stylized "L" with modern design */}
                                <rect
                                    x="20"
                                    y="20"
                                    width="15"
                                    height="80"
                                    rx="7.5"
                                    fill="currentColor"
                                    className="opacity-90"
                                />
                                <rect
                                    x="20"
                                    y="85"
                                    width="60"
                                    height="15"
                                    rx="7.5"
                                    fill="currentColor"
                                    className="opacity-90"
                                />
                                {/* Accent circle */}
                                <circle
                                    cx="85"
                                    cy="35"
                                    r="15"
                                    fill="currentColor"
                                    className="opacity-70"
                                />
                                {/* Inner circle detail */}
                                <circle
                                    cx="85"
                                    cy="35"
                                    r="8"
                                    fill="white"
                                    className="opacity-30"
                                />
                            </svg>
                        </motion.div>

                        {/* Elegant Spinner */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                            className="relative"
                        >
                            <div className="h-16 w-16 rounded-full border-4 border-white/20 border-t-white"></div>
                        </motion.div>

                        {/* Loading Message */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.3 }}
                            className="text-xl font-medium text-white drop-shadow-lg"
                        >
                            {message}
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
