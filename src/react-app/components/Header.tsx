import { ShoppingCart } from 'lucide-react';
import '../index.css';

interface HeaderProps {
    cartItemCount: number;
    onCartClick: () => void;
}

export default function Header({ cartItemCount, onCartClick }: HeaderProps) {
    return (
        <header style={styles.header}>
            <div className="container" style={styles.container}>
                <div style={styles.logo}>
                    <span style={styles.logoIcon}>🍰</span>
                    <span style={styles.logoText}>Cool Cake</span>
                </div>

                <nav style={styles.nav}>
                    <a href="#home" style={styles.navLink}>Home</a>
                    <a href="#products" style={styles.navLink}>Products</a>
                    <a href="#about" style={styles.navLink}>About</a>
                    <a href="#contact" style={styles.navLink}>Contact</a>
                </nav>

                <button
                    onClick={onCartClick}
                    style={styles.cartButton}
                    className="btn-secondary"
                    aria-label="Shopping cart"
                >
                    <ShoppingCart size={20} />
                    {cartItemCount > 0 && (
                        <span style={styles.badge}>{cartItemCount}</span>
                    )}
                </button>
            </div>
        </header>
    );
}

const styles: Record<string, React.CSSProperties> = {
    header: {
        position: 'sticky' as const,
        top: 0,
        zIndex: 1000,
        background: 'rgba(15, 10, 30, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        padding: '1rem 0',
    },
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '2rem',
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontSize: '1.5rem',
        fontWeight: 700,
        fontFamily: 'var(--font-heading)',
        cursor: 'pointer',
    },
    logoIcon: {
        fontSize: '2rem',
        animation: 'float 3s ease-in-out infinite',
    },
    logoText: {
        background: 'var(--gradient-primary)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    },
    nav: {
        display: 'flex',
        gap: '2rem',
        flex: 1,
        justifyContent: 'center',
    },
    navLink: {
        color: 'var(--text-secondary)',
        textDecoration: 'none',
        fontWeight: 500,
        transition: 'color var(--transition-fast)',
        position: 'relative' as const,
    },
    cartButton: {
        position: 'relative' as const,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.75rem 1.25rem',
    },
    badge: {
        position: 'absolute' as const,
        top: '-5px',
        right: '-5px',
        background: 'var(--gradient-primary)',
        color: 'white',
        borderRadius: '50%',
        width: '20px',
        height: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.75rem',
        fontWeight: 700,
    },
};
