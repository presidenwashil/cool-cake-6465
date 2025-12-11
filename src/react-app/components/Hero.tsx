import '../index.css';

export default function Hero() {
    return (
        <section style={styles.hero} id="home">
            <div className="container" style={styles.container}>
                <div style={styles.content} className="fade-in">
                    <h1 style={styles.title}>
                        Indulge in <span className="gradient-text">Premium</span> Cakes
                    </h1>
                    <p style={styles.subtitle}>
                        Handcrafted with love, baked to perfection. Experience the finest cakes
                        that will make every moment sweeter.
                    </p>
                    <div style={styles.cta}>
                        <a href="#products" className="btn btn-primary">
                            Explore Our Collection
                        </a>
                        <button className="btn btn-secondary">
                            Learn More
                        </button>
                    </div>
                </div>

                <div style={styles.decorations}>
                    <div style={styles.circle1}></div>
                    <div style={styles.circle2}></div>
                    <div style={styles.circle3}></div>
                </div>
            </div>
        </section>
    );
}

const styles: Record<string, React.CSSProperties> = {
    hero: {
        position: 'relative' as const,
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '4rem 0',
    },
    container: {
        position: 'relative' as const,
        zIndex: 2,
    },
    content: {
        textAlign: 'center' as const,
        maxWidth: '800px',
        margin: '0 auto',
    },
    title: {
        marginBottom: '1.5rem',
        lineHeight: 1.1,
    },
    subtitle: {
        fontSize: '1.25rem',
        marginBottom: '2.5rem',
        maxWidth: '600px',
        margin: '0 auto 2.5rem',
        color: 'var(--text-secondary)',
    },
    cta: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        flexWrap: 'wrap' as const,
    },
    decorations: {
        position: 'absolute' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'hidden',
        zIndex: 1,
        pointerEvents: 'none' as const,
    },
    circle1: {
        position: 'absolute' as const,
        top: '10%',
        right: '10%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 107, 157, 0.2) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite',
    },
    circle2: {
        position: 'absolute' as const,
        bottom: '20%',
        left: '5%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(156, 39, 176, 0.2) 0%, transparent 70%)',
        filter: 'blur(40px)',
        animation: 'float 8s ease-in-out infinite',
        animationDelay: '1s',
    },
    circle3: {
        position: 'absolute' as const,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255, 213, 79, 0.1) 0%, transparent 70%)',
        filter: 'blur(60px)',
        animation: 'pulse 4s ease-in-out infinite',
    },
};
