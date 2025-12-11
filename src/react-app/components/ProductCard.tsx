import '../index.css';

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
}

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <div className="card" style={styles.card}>
            <div style={styles.imageContainer}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={styles.image}
                />
                <div style={styles.overlay}></div>
            </div>

            <div style={styles.content}>
                <h3 style={styles.name}>{product.name}</h3>
                <p style={styles.description}>{product.description}</p>

                <div style={styles.footer}>
                    <span style={styles.price}>${product.price.toFixed(2)}</span>
                    <button
                        onClick={() => onAddToCart(product)}
                        className="btn btn-primary"
                        style={styles.button}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles: Record<string, React.CSSProperties> = {
    card: {
        overflow: 'hidden',
        height: '100%',
        display: 'flex',
        flexDirection: 'column' as const,
    },
    imageContainer: {
        position: 'relative' as const,
        width: '100%',
        height: '250px',
        overflow: 'hidden',
        borderRadius: 'var(--radius-md)',
        marginBottom: '1rem',
    },
    image: {
        width: '100%',
        height: '100%',
        objectFit: 'cover' as const,
        transition: 'transform var(--transition-slow)',
    },
    overlay: {
        position: 'absolute' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 100%)',
        opacity: 0,
        transition: 'opacity var(--transition-normal)',
    },
    content: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column' as const,
    },
    name: {
        fontSize: '1.5rem',
        marginBottom: '0.5rem',
        color: 'var(--text-primary)',
    },
    description: {
        fontSize: '0.95rem',
        marginBottom: '1rem',
        flex: 1,
        color: 'var(--text-secondary)',
    },
    footer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginTop: 'auto',
    },
    price: {
        fontSize: '1.75rem',
        fontWeight: 700,
        background: 'var(--gradient-secondary)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        fontFamily: 'var(--font-heading)',
    },
    button: {
        padding: '0.75rem 1.5rem',
        fontSize: '0.9rem',
    },
};
