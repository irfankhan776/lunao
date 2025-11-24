import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@remix-run/react';
import { useState } from 'react';
import { AuthDialog } from '~/components/auth/AuthDialog';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
    >
        {children}
    </motion.div>
);

const Section = ({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) => (
    <section id={id} className={`py-12 md:py-32 border-b border-white/5 ${className}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">{children}</div>
    </section>
);

const TestimonialCarousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            name: "Alex K.",
            role: "Senior Developer",
            image: "/testimonials/alex.png",
            rating: 5,
            quote: "I was devastated when my proprietary code got leaked by another AI tool. Lunao's privacy-first approach means my intellectual property stays mine. No more sleepless nights!"
        },
        {
            name: "Sarah M.",
            role: "Startup Founder",
            image: "/testimonials/sarah.png",
            rating: 4.5,
            quote: "Built my entire SaaS in a weekend with Lunao. The one-click Supabase integration and free deployment saved me thousands in development costs. Finally, a tool that doesn't charge $50/month!"
        },
        {
            name: "Marcus T.",
            role: "Freelance Developer",
            image: "/testimonials/marcus.png",
            rating: 5,
            quote: "Other platforms trained their AI on my client's code without permission. That's a lawsuit waiting to happen. Lunao's guarantee that data never gets used for training is a game-changer for freelancers."
        },
        {
            name: "Priya R.",
            role: "Tech Lead",
            image: "/testimonials/priya.png",
            rating: 4,
            quote: "We got hacked because our previous AI tool exposed our API keys in training data. Lunao's local-first architecture means our secrets stay secret. Worth every penny... except it's free!"
        },
        {
            name: "James L.",
            role: "Full Stack Engineer",
            image: "/testimonials/james.png",
            rating: 5,
            quote: "The advanced AI agents that Lunao offers for FREE would cost hundreds elsewhere. Plus, the one-click deploy to Netlify/Vercel integration is seamless. No more complex deployment headaches!"
        },
        {
            name: "Elena V.",
            role: "Product Manager",
            image: "/testimonials/elena.png",
            rating: 4,
            quote: "Paying $20-50/month for tools that spy on you is insane. Lunao gives me enterprise-grade features, built-in Supabase integration, and complete privacy for $0. This is the future of coding."
        }
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <div className="relative">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <img
                            src={currentTestimonial.image}
                            alt={currentTestimonial.name}
                            className="w-14 h-14 rounded-full object-cover border-2 border-purple-500/50"
                        />
                        <div>
                            <p className="font-bold text-white">{currentTestimonial.name}</p>
                            <p className="text-sm text-gray-400">{currentTestimonial.role}</p>
                        </div>
                    </div>

                    <div className="flex gap-1 text-yellow-500 mb-4">
                        {Array.from({ length: 5 }).map((_, index) => {
                            const starValue = index + 1;
                            if (currentTestimonial.rating >= starValue) {
                                return <div key={index} className="i-ph:star-fill text-base" />;
                            } else if (currentTestimonial.rating >= starValue - 0.5) {
                                return <div key={index} className="i-ph:star-half-fill text-base" />;
                            } else {
                                return <div key={index} className="i-ph:star text-base opacity-30" />;
                            }
                        })}
                    </div>

                    <p className="text-sm text-gray-300 leading-relaxed mb-6">"{currentTestimonial.quote}"</p>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mt-6">
                <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                    aria-label="Previous testimonial"
                >
                    <div className="i-ph:caret-left text-xl text-white" />
                </button>

                {/* Dot Indicators */}
                <div className="flex gap-2">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                                ? 'bg-purple-500 w-6'
                                : 'bg-white/20 hover:bg-white/40'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>

                <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                    aria-label="Next testimonial"
                >
                    <div className="i-ph:caret-right text-xl text-white" />
                </button>
            </div>
        </div>
    );
};

// Smooth scroll handler
const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
        const navHeight = 64; // Height of fixed navbar
        const targetPosition = element.offsetTop - navHeight;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
};

export function LandingPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

    const openAuth = (mode: 'login' | 'signup') => {
        setAuthMode(mode);
        setIsAuthOpen(true);
        setIsMenuOpen(false);
    };

    const testimonials = [
        {
            name: "Alex K.",
            role: "Senior Developer",
            image: "/testimonials/alex.png",
            rating: 5,
            quote: "I was devastated when my proprietary code got leaked by another AI tool. Lunao's privacy-first approach means my intellectual property stays mine. No more sleepless nights!"
        },
        {
            name: "Sarah M.",
            role: "Startup Founder",
            image: "/testimonials/sarah.png",
            rating: 4.5,
            quote: "Built my entire SaaS in a weekend with Lunao. The one-click Supabase integration and free deployment saved me thousands in development costs. Finally, a tool that doesn't charge $50/month!"
        },
        {
            name: "Marcus T.",
            role: "Freelance Developer",
            image: "/testimonials/marcus.png",
            rating: 5,
            quote: "Other platforms trained their AI on my client's code without permission. That's a lawsuit waiting to happen. Lunao's guarantee that data never gets used for training is a game-changer for freelancers."
        },
        {
            name: "Priya R.",
            role: "Tech Lead",
            image: "/testimonials/priya.png",
            rating: 4,
            quote: "We got hacked because our previous AI tool exposed our API keys in training data. Lunao's local-first architecture means our secrets stay secret. Worth every penny... except it's free!"
        },
        {
            name: "James L.",
            role: "Full Stack Engineer",
            image: "/testimonials/james.png",
            rating: 5,
            quote: "The advanced AI agents that Lunao offers for FREE would cost hundreds elsewhere. Plus, the one-click deploy to Netlify/Vercel integration is seamless. No more complex deployment headaches!"
        },
        {
            name: "Elena V.",
            role: "Product Manager",
            image: "/testimonials/elena.png",
            rating: 4,
            quote: "Paying $20-50/month for tools that spy on you is insane. Lunao gives me enterprise-grade features, built-in Supabase integration, and complete privacy for $0. This is the future of coding."
        }
    ];

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-purple-500/30 antialiased">
            {/* 1. NAV BAR */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <img src="/lunao-logo.png" alt="Lunao" className="w-8 h-8 md:w-9 md:h-9 object-contain" />
                        <span className="text-lg md:text-xl font-bold tracking-tight">Lunao</span>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                        <a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="hover:text-white transition-colors cursor-pointer">Features</a>
                        <a href="#how-it-works" onClick={(e) => handleSmoothScroll(e, 'how-it-works')} className="hover:text-white transition-colors cursor-pointer">How it Works</a>
                        <a href="#pricing" onClick={(e) => handleSmoothScroll(e, 'pricing')} className="hover:text-white transition-colors cursor-pointer">Pricing</a>
                        <a href="#faq" onClick={(e) => handleSmoothScroll(e, 'faq')} className="hover:text-white transition-colors cursor-pointer">FAQ</a>
                    </div>

                    {/* Desktop Auth */}
                    <div className="hidden md:flex items-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => openAuth('login')}
                            className="px-4 py-2 text-sm font-medium text-white bg-white/5 border border-white/20 rounded-full hover:bg-white/10 hover:border-white/30 transition-all"
                        >
                            Log In
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => openAuth('signup')}
                            className="px-4 py-2 text-sm font-medium bg-purple-500 text-white rounded-full hover:bg-purple-600 transition-colors"
                        >
                            Sign Up
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-400"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <div className="i-ph:list text-xl" />
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-white/5 bg-[#0A0A0A]">
                        <div className="flex flex-col p-4 gap-3 text-sm font-medium text-gray-400">
                            <a
                                href="#features"
                                onClick={(e) => { handleSmoothScroll(e, 'features'); setIsMenuOpen(false); }}
                                className="py-1 cursor-pointer hover:text-white transition-colors"
                            >
                                Features
                            </a>
                            <a
                                href="#how-it-works"
                                onClick={(e) => { handleSmoothScroll(e, 'how-it-works'); setIsMenuOpen(false); }}
                                className="py-1 cursor-pointer hover:text-white transition-colors"
                            >
                                How it Works
                            </a>
                            <a
                                href="#pricing"
                                onClick={(e) => { handleSmoothScroll(e, 'pricing'); setIsMenuOpen(false); }}
                                className="py-1 cursor-pointer hover:text-white transition-colors"
                            >
                                Pricing
                            </a>
                            <a
                                href="#faq"
                                onClick={(e) => { handleSmoothScroll(e, 'faq'); setIsMenuOpen(false); }}
                                className="py-1 cursor-pointer hover:text-white transition-colors"
                            >
                                FAQ
                            </a>
                            <button onClick={() => openAuth('login')} className="text-white py-1 text-left">Log In</button>
                            <button onClick={() => openAuth('signup')} className="text-purple-400 py-1 text-left">Sign Up</button>
                        </div>
                    </div>
                )}
            </nav>

            <AuthDialog
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
                defaultMode={authMode}
            />

            {/* 2. HERO SECTION */}
            <section className="pt-24 pb-16 md:pt-48 md:pb-32 border-b border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
                    <FadeIn>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-300 mb-6 md:mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                            </span>
                            Vibe Coding is Here
                        </div>
                        <h1 className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 md:mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 leading-tight">
                            Code at the Speed<br />of Thought. <span className="text-purple-500">100% Private.</span>
                        </h1>
                        <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed px-2">
                            The AI Coding Assistant created by the <strong className="text-white">Lunao Team</strong> for true Vibe Coders.
                            Your data stays yours. Never trained on. Never sold.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => openAuth('signup')}
                                className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 text-sm md:text-base bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all"
                            >
                                Start Vibe Coding - It's Free
                            </motion.button>
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#how-it-works"
                                className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 text-sm md:text-base bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all inline-flex items-center justify-center"
                            >
                                How it Works
                            </motion.a>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* 3. SOCIAL PROOF */}
            <section className="py-8 md:py-12 border-b border-white/5 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <p className="text-center text-xs md:text-sm text-gray-500 mb-6 md:mb-8 uppercase tracking-widest">Trusted by Vibe Coders who value their IP</p>
                    <div className="flex flex-wrap justify-center items-center gap-4 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Remix', 'Vite', 'React', 'TypeScript', 'Tailwind'].map((tech) => (
                            <span key={tech} className="text-base md:text-2xl font-bold text-white">{tech}</span>
                        ))}
                        <div className="flex items-center gap-2 text-green-500">
                            <div className="i-ph:shield-check-fill text-lg md:text-2xl" />
                            <span className="text-sm md:text-base font-bold">Privacy Verified</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. USE CASES */}
            <Section id="features">
                <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {[
                        { title: 'Web Apps', desc: 'Build full-stack apps in minutes with modern frameworks.', icon: 'i-ph:globe' },
                        { title: 'Dashboards', desc: 'Visualize complex data without leaking it to the cloud.', icon: 'i-ph:chart-bar' },
                        { title: 'Prototypes', desc: 'Go from idea to live URL instantly. Iterate faster.', icon: 'i-ph:rocket-launch' },
                    ].map((item, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors group">
                                <div className={`${item.icon} text-3xl md:text-4xl text-purple-500 mb-4 md:mb-6 group-hover:scale-110 transition-transform`} />
                                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{item.title}</h3>
                                <p className="text-sm md:text-base text-gray-400 leading-relaxed">{item.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* 5. PAIN POINTS */}
            <Section className="bg-red-500/5">
                <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                    <FadeIn>
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Stop Feeding the Machine.</h2>
                        <p className="text-base md:text-xl text-gray-400 mb-6 md:mb-8">
                            Other AI tools steal your code to train their models. Your unique algorithms become public property.
                            You get hacked without even knowing it.
                        </p>
                        <div className="flex items-center gap-3 md:gap-4 text-red-400">
                            <div className="i-ph:warning-circle-fill text-xl md:text-2xl" />
                            <span className="text-sm md:text-base font-medium">Don't let your IP leak.</span>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="p-6 md:p-8 rounded-3xl bg-black/50 border border-red-500/20 relative overflow-hidden">
                            <div className="absolute inset-0 bg-red-500/10 animate-pulse" />
                            <div className="relative z-10 font-mono text-xs md:text-sm text-red-300 space-y-2 opacity-70">
                                <p>{'>'} Uploading proprietary_algo.ts...</p>
                                <p>{'>'} Training public_model_v4...</p>
                                <p>{'>'} ERROR: IP LEAK DETECTED</p>
                                <p>{'>'} YOUR CODE IS NOW PUBLIC</p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </Section>

            {/* 6. WHY US */}
            <Section>
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">The Lunao Difference</h2>
                    <p className="text-base md:text-xl text-gray-400">We are the shield for Vibe Coders.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-6 md:gap-8">
                    {[
                        { title: 'Privacy First', desc: 'Local-first architecture ensures your code never leaves your machine unless you deploy.', icon: 'i-ph:lock-key' },
                        { title: 'Lunao Team', desc: 'Built by coders, for coders. We understand the value of intellectual property.', icon: 'i-ph:users' },
                        { title: 'No Subscriptions', desc: 'Stop paying $20/mo for tools that spy on you. Pay only for what you use.', icon: 'i-ph:credit-card' },
                    ].map((item, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="flex flex-col items-center text-center">
                                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 md:mb-6 border border-white/10`}>
                                    <div className={`${item.icon} text-2xl md:text-3xl text-white`} />
                                </div>
                                <h3 className="text-lg md:text-xl font-bold mb-2 md:mb-3">{item.title}</h3>
                                <p className="text-sm md:text-base text-gray-400">{item.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </Section>

            {/* 7. HOW IT WORKS */}
            <Section id="how-it-works" className="bg-white/[0.02]">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16">How it Works</h2>
                    <div className="space-y-8 md:space-y-12">
                        {[
                            { step: '01', title: 'Bring Your Key', desc: 'Use your own API key (OpenAI, Anthropic, Ollama, etc.). We store it locally.' },
                            { step: '02', title: 'Describe Your Dream', desc: 'Tell Lunao what to build in plain English. Watch the magic happen.' },
                            { step: '03', title: 'Launch', desc: 'Deploy your creation with one click. Share it with the world.' },
                        ].map((item, i) => (
                            <FadeIn key={i} delay={i * 0.1}>
                                <div className="flex gap-4 md:gap-8 items-start">
                                    <span className="text-4xl md:text-6xl font-bold text-white/10">{item.step}</span>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold mb-2">{item.title}</h3>
                                        <p className="text-sm md:text-lg text-gray-400">{item.desc}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </Section>

            {/* 8. BENEFITS */}
            <Section>
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                    <div className="space-y-6 md:space-y-8">
                        <h2 className="text-3xl md:text-5xl font-bold">Unlock Your Potential</h2>
                        <div className="space-y-4 md:space-y-6">
                            {[
                                'Zero Data Leaks - Guaranteed',
                                'Unlimited Potential with any Model',
                                'Full Cost Control',
                                'Enterprise-Grade Security'
                            ].map((benefit, i) => (
                                <div key={i} className="flex items-center gap-3 md:gap-4">
                                    <div className="i-ph:check-circle-fill text-purple-500 text-lg md:text-xl" />
                                    <span className="text-base md:text-lg text-gray-300">{benefit}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative h-48 md:h-auto rounded-3xl overflow-hidden border border-white/10">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-blue-900/50" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-24 h-24 md:w-32 md:h-32 border-4 border-white/20 rounded-full animate-spin-slow" />
                            <div className="absolute w-16 h-16 md:w-24 md:h-24 border-4 border-purple-500/50 rounded-full animate-reverse-spin" />
                        </div>
                    </div>
                </div>
            </Section>

            {/* 9. PRICING */}
            <Section id="pricing" className="bg-purple-900/10">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Pricing</h2>
                    <p className="text-base md:text-xl text-gray-400">Simple. Transparent. Free.</p>
                </div>
                <FadeIn>
                    <div className="max-w-lg mx-auto p-6 md:p-8 rounded-3xl bg-[#0A0A0A] border border-purple-500/50 relative overflow-hidden">
                        <div className="absolute top-0 right-0 px-3 py-1 bg-purple-500 text-white text-xs font-bold rounded-bl-xl">POPULAR</div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2">The Vibe Tier</h3>
                        <div className="flex items-baseline gap-1 mb-4 md:mb-6">
                            <span className="text-4xl md:text-5xl font-bold">$0</span>
                            <span className="text-gray-400">/ month</span>
                        </div>
                        <p className="text-sm md:text-base text-gray-400 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-white/10">
                            Completely free to use. Just bring your own API key.
                        </p>
                        <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-left">
                            {[
                                'Unlimited Projects',
                                'All AI Models Supported',
                                'Local-First Privacy',
                                'Community Support',
                                'Direct Deployment'
                            ].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm md:text-base">
                                    <div className="i-ph:check text-purple-500" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => openAuth('signup')}
                            className="block w-full py-3 md:py-4 text-sm md:text-base bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors text-center"
                        >
                            Start for Free
                        </motion.button>
                    </div>
                </FadeIn>
            </Section>

            {/* 10. TESTIMONIALS */}
            <Section>
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16">Vibe Check</h2>

                {/* Desktop Grid - 3x2 */}
                <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
                    {testimonials.map((testimonial, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all">
                                <div className="flex items-center gap-4 mb-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/50"
                                    />
                                    <div>
                                        <p className="font-bold text-white">{testimonial.name}</p>
                                        <p className="text-sm text-gray-400">{testimonial.role}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1 text-yellow-500 mb-4">
                                    {Array.from({ length: 5 }).map((_, index) => {
                                        const starValue = index + 1;
                                        if (testimonial.rating >= starValue) {
                                            return <div key={index} className="i-ph:star-fill text-base" />;
                                        } else if (testimonial.rating >= starValue - 0.5) {
                                            return <div key={index} className="i-ph:star-half-fill text-base" />;
                                        } else {
                                            return <div key={index} className="i-ph:star text-base opacity-30" />;
                                        }
                                    })}
                                </div>
                                <p className="text-sm lg:text-base text-gray-300 leading-relaxed">"{testimonial.quote}"</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                {/* Mobile Carousel */}
                <div className="md:hidden">
                    <TestimonialCarousel />
                </div>
            </Section>

            {/* 11. CTA */}
            <section className="py-20 md:py-32 border-b border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent pointer-events-none" />
                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-7xl font-bold mb-6 md:mb-8">Ready to Vibe?</h2>
                    <p className="text-base md:text-xl text-gray-400 mb-8 md:mb-12">
                        Join thousands of developers who code faster and safer with Lunao.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => openAuth('signup')}
                        className="inline-block px-8 md:px-12 py-4 md:py-5 text-base md:text-lg bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all shadow-2xl shadow-purple-500/20"
                    >
                        Launch Lunao Now
                    </motion.button>
                </div>
            </section>

            {/* 12. FAQ */}
            <Section id="faq" className="bg-black">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-4 md:space-y-6">
                        {[
                            { q: "Is it really free?", a: "Yes! Lunao is completely free to use. You only pay the AI providers directly for your API usage." },
                            { q: "Who is the Lunao Team?", a: "We are a group of passionate developers dedicated to protecting your privacy and intellectual property." },
                            { q: "Will you train on my code?", a: "NEVER. This is our core promise. Your code stays local or on your own cloud." },
                        ].map((item, i) => (
                            <div key={i} className="p-5 md:p-6 rounded-xl bg-white/5 border border-white/10">
                                <h3 className="text-base md:text-lg font-bold mb-2">{item.q}</h3>
                                <p className="text-sm md:text-base text-gray-400">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Footer */}
            <footer className="py-8 md:py-12 border-t border-white/10 text-center text-gray-500 text-xs md:text-sm">
                <p>&copy; {new Date().getFullYear()} Lunao Team. All rights reserved.</p>
                <p className="mt-2">Built with ❤️ for Vibe Coders.</p>
            </footer>
        </div>
    );
}
