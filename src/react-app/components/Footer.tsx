import '../index.css';

export default function Footer() {
    return (
        <footer style={styles.footer}>
            <div className="container" style={styles.container}>
                <div style={styles.content}>
                    <div style={styles.section}>
                        <h3 style={styles.logo}>
                            <span style={styles.logoIcon}>🍰</span>
                            Cool Cake
                        </h3>
                        <p style={styles.tagline}>
                            Crafting sweet memories, one cake at a time.
                        </p>
                    </div>

                    <div style={styles.section}>
                        <h4 style={styles.heading}>Quick Links</h4>
                        <ul style={styles.links}>
                            <li><a href="#home" style={styles.link}>Home</a></li>
                            <li><a href="#products" style={styles.link}>Products</a></li>
                            <li><a href="#about" style={styles.link}>About Us</a></li>
                            <li><a href="#contact" style={styles.link}>Contact</a></li>
                        </ul>
                    </div>

                    <div style={styles.section}>
                        <h4 style={styles.heading}>Contact</h4>
                        <ul style={styles.links}>
                            <li style={styles.contactItem}>📧 hello@coolcake.com</li>
                            <li style={styles.contactItem}>📱 +1 (555) 123-4567</li>
                            <li style={styles.contactItem}>📍 123 Sweet Street, Cake City</li>
                        </ul>
                    </div>

                    <div style={styles.section}>
                        <h4 style={styles.heading}>Follow Us</h4>
                        <div style={styles.social}>
                            <a href="#" style={styles.socialLink} aria-label="Facebook">📘</a>
                            <a href="#" style={styles.socialLink} aria-label="Instagram">📷</a>
                            <a href="#" style={styles.socialLink} aria-label="Twitter">🐦</a>
                            <a href="#" style={styles.socialLink} aria-label="Pinterest">📌</a>
                        </div>
                    </div>
                </div>

                <div style={styles.bottom}>
                    <p style={styles.copyright}>
                        © 2024 Cool Cake. All rights reserved. Made with ❤️ and 🍰
                    </p>
                </div>
            </div>
        </footer>
    );
}

const styles: Record<string, React.CSSProperties> = {
    footer: {
        background: 'linear-gradient(180deg, transparent 0%, rgba(15, 10, 30, 0.8) 100%)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: 'auto',
        padding: '4rem 0 2rem',
    },
    container: {
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 var(--spacing-lg)',
    },
    content: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem',
    },
    section: {
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '1rem',
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: 700,
        fontFamily: 'var(--font-heading)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        margin: 0,
    },
    logoIcon: {
        fontSize: '1.75rem',
    },
    tagline: {
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
        margin: 0,
    },
    heading: {
        fontSize: '1.1rem',
        fontWeight: 600,
        marginBottom: '0.5rem',
        color: 'var(--text-primary)',
    },
    links: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column' as const,
        gap: '0.5rem',
    },
    link: {
        color: 'var(--text-secondary)',
        textDecoration: 'none',
        transition: 'color var(--transition-fast)',
        fontSize: '0.95rem',
    },
    contactItem: {
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
    },
    social: {
        display: 'flex',
        gap: '1rem',
    },
    socialLink: {
        fontSize: '1.5rem',
        textDecoration: 'none',
        transition: 'transform var(--transition-fast)',
        display: 'inline-block',
    },
    bottom: {
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        textAlign: 'center' as const,
    },
    copyright: {
        color: 'var(--text-muted)',
        fontSize: '0.9rem',
        margin: 0,
    },
};
