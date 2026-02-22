import React, { useState, useEffect, useRef } from 'react';
import './TerminalHero.css';

interface Skill {
    icon: string;
    name: string;
}

interface TerminalHeroProps {
    name?: string;
    role?: string;
    command?: string;
    skills?: Skill[];
    accentColor?: string;
    accentColor2?: string;
    accentColor3?: string;
    title?: string;
    onComplete?: () => void;
    speedMultiplier?: number;
}

export const TerminalHero: React.FC<TerminalHeroProps> = ({
    name = "YOUR NAME",
    role = "Software Engineer",
    command = `npx create-awesome-project@latest`,
    skills = [
        { icon: '⚛', name: 'React' },
        { icon: '📘', name: 'TypeScript' },
        { icon: '🎨', name: 'Tailwind' },
        { icon: '⚡', name: 'Vite' },
        { icon: '🚀', name: 'Next.js' },
        { icon: '📦', name: 'NPM' },
    ],
    accentColor = "#64ffda",
    accentColor2 = "#7c6aff",
    accentColor3 = "#ff6b9d",
    title = "Terminal — 80x24",
    onComplete,
    speedMultiplier = 1,
}) => {
    const [phase, setPhase] = useState(0);
    const [typedCommand, setTypedCommand] = useState("");
    const [progress, setProgress] = useState(0);
    const [visibleSkills, setVisibleSkills] = useState<number>(0);
    const [isExiting, setIsExiting] = useState(false);
    const [isSkipped, setIsSkipped] = useState(false);
    const [lastLogin, setLastLogin] = useState("");

    const containerRef = useRef<HTMLDivElement>(null);

    // Set CSS Variables dynamically
    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.style.setProperty('--accent', accentColor);
            containerRef.current.style.setProperty('--accent-2', accentColor2);
            containerRef.current.style.setProperty('--accent-3', accentColor3);
        }
    }, [accentColor, accentColor2, accentColor3]);

    // Handle Last Login
    useEffect(() => {
        const now = new Date();
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        setLastLogin(`Last login: ${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()} on ttys001 at ${now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}`);
    }, []);

    // Animation Sequence Logic
    useEffect(() => {
        if (isSkipped) return;

        const runSequence = async () => {
            // Phase 1: Wait for entrance
            await wait(1000 / speedMultiplier);
            setPhase(1); // Show cmd line

            // Phase 2: Typing Command
            await typeText(command, setTypedCommand, 40 / speedMultiplier);
            await wait(500 / speedMultiplier);
            setPhase(2); // Hide cursor, show resolving

            // Phase 3: Progress Bar
            await wait(500 / speedMultiplier);
            setPhase(3); // Show progress/wave
            await animateProgress(2400 / speedMultiplier);

            // Phase 4: Installed & Skills
            setPhase(4);
            await wait(800 / speedMultiplier);
            setPhase(5); // Show skills header

            // Phase 5: Stagger Skills
            for (let i = 0; i <= skills.length; i++) {
                setVisibleSkills(i);
                await wait(150 / speedMultiplier);
            }

            // Phase 6: Success
            await wait(800 / speedMultiplier);
            setPhase(6);

            // Phase 7: Name Reveal
            await wait(1000 / speedMultiplier);
            setPhase(7);

            // Phase 8: Final Appreciation & Exit
            await wait(3000 / speedMultiplier);
            setIsExiting(true);
            if (onComplete) onComplete();
        };

        runSequence();
    }, [isSkipped, speedMultiplier, command, skills.length, onComplete]);

    // --- Utilities ---
    const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

    const typeText = async (text: string, setter: (val: string) => void, speed: number) => {
        let current = "";
        for (const char of text) {
            current += char;
            setter(current);
            await wait(speed + (Math.random() * 20 - 10));
        }
    };

    const animateProgress = (duration: number) => {
        return new Promise<void>((resolve) => {
            const start = performance.now();
            const frame = (now: number) => {
                const elapsed = now - start;
                const raw = Math.min(elapsed / duration, 1);
                const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
                setProgress(Math.round(eased * 100));
                if (raw < 1) requestAnimationFrame(frame);
                else resolve();
            };
            requestAnimationFrame(frame);
        });
    };

    const skip = () => {
        setIsSkipped(true);
        setPhase(7);
        setTypedCommand(command);
        setProgress(100);
        setVisibleSkills(skills.length);
    };

    const [particles, setParticles] = useState<{ id: number; left: string; duration: string; delay: string; size: string }[]>([]);

    // Particle Generation
    useEffect(() => {
        const count = window.innerWidth < 768 ? 8 : 16;
        const newParticles = Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            duration: `${12 + Math.random() * 18}s`,
            delay: `${Math.random() * 10}s`,
            size: `${1 + Math.random() * 2}px`,
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className={`terminal-hero-root ${isExiting ? 'exit' : ''}`} ref={containerRef}>
            {/* Background Layer */}
            <div className="ambient-bg">
                <div className="spotlight"></div>
                <div className="spotlight spotlight-2"></div>
                <div className="grain-overlay"></div>
                <div className="particles">
                    {particles.map(p => (
                        <div
                            key={p.id}
                            className="particle"
                            style={{
                                left: p.left,
                                animationDuration: p.duration,
                                animationDelay: p.delay,
                                width: p.size,
                                height: p.size
                            } as React.CSSProperties}
                        />
                    ))}
                </div>
            </div>

            <div className="loader-container">
                <div className={`terminal ${phase >= 0 ? 'enter' : ''}`}>
                    <div className={`glow-ring ${phase >= 6 ? 'active' : ''}`}></div>

                    <div className="terminal-titlebar">
                        <div className="terminal-buttons">
                            <span className="btn btn-close"></span>
                            <span className="btn btn-minimize"></span>
                            <span className="btn btn-maximize"></span>
                        </div>
                        <div className="terminal-title">
                            <span className="title-icon">⚡</span>
                            <span className="title-text">{phase >= 4 ? "Complete" : phase >= 2 ? "Installing..." : title}</span>
                            <span className="title-login">{lastLogin}</span>
                        </div>
                        <div className="terminal-buttons-spacer"></div>
                    </div>

                    <div className="terminal-body">
                        <div className="terminal-lines">
                            {/* Line 1: Welcome */}
                            <div className="t-line">
                                <span className="line-prefix comment">// welcome to the interface</span>
                            </div>

                            {/* Line 2: Command */}
                            <div className={`t-line ${phase >= 1 ? 'reveal' : 'hidden'}`}>
                                <span className="prompt">❯</span>
                                <span className="cmd-text">{typedCommand}</span>
                                {phase === 1 && <span className="cursor">▎</span>}
                            </div>

                            {/* Phase 2: Resolving */}
                            <div className={`t-line ${phase >= 2 ? 'reveal' : 'hidden'}`}>
                                <span className="line-prefix info">info</span>
                                <span className="output-text dim">Resolving packages...</span>
                            </div>

                            {/* Phase 3: Progress */}
                            <div className={`t-line ${phase >= 3 ? 'reveal' : 'hidden'}`}>
                                <div className="progress-track">
                                    <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                                </div>
                                <span className="progress-pct">{progress}%</span>
                            </div>

                            {/* Phase 4: Success Message */}
                            <div className={`t-line ${phase >= 4 ? 'reveal' : 'hidden'}`}>
                                <span className="line-prefix success">✓</span>
                                <span className="output-text dim">Installed 47 packages in 2.1s</span>
                            </div>

                            {/* Skills Headers */}
                            <div className={`t-line ${phase >= 5 ? 'reveal' : 'hidden'}`}>
                                <span className="line-prefix success">✓</span>
                                <span className="output-text dim">Capabilities loaded:</span>
                            </div>

                            <div className={`t-line ${phase >= 5 ? 'reveal' : 'hidden'}`}>
                                <div className="skill-badges">
                                    {skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className={`skill-tag ${idx < visibleSkills ? 'show' : ''}`}
                                        >
                                            <span className="tag-icon">{skill.icon}</span> {skill.name}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Final Success Badge */}
                            <div className={`t-line ${phase >= 6 ? 'reveal' : 'hidden'}`}>
                                <span className="success-badge show">
                                    <span className="success-icon">🚀</span>
                                    <span className="success-msg">Ready — launching</span>
                                </span>
                            </div>

                            {/* Name Reveal */}
                            <div className={`t-line ${phase >= 7 ? 'reveal' : 'hidden'}`}>
                                <div className="name-reveal show">
                                    <span className="name-text">{name}</span>
                                    <span className="name-role">{role}</span>
                                </div>
                            </div>
                        </div>

                        {/* Wave Loader */}
                        <div className={`wave-loader ${phase === 3 ? 'show' : 'hidden'}`}>
                            <span></span><span></span><span></span><span></span><span></span>
                        </div>
                    </div>
                </div>

                {!isSkipped && !isExiting && (
                    <button className="skip-btn" onClick={skip}>Skip Intro</button>
                )}
            </div>
        </div>
    );
};
