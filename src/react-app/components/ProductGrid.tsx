import { useState, useEffect } from 'react';
import ProductCard, { Product } from './ProductCard';
import '../index.css';

interface ProductGridProps {
    onAddToCart: (product: Product) => void;
}

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <section style={styles.section} id="products">
                <div className="container">
                    <h2 style={styles.title} className="text-center">Our Collection</h2>
                    <div style={styles.loading}>Loading delicious cakes...</div>
                </div>
            </section>
        );
    }

    return (
        <section style={styles.section} id="products">
            <div className="container">
                <h2 style={styles.title} className="text-center gradient-text">
                    Our Collection
                </h2>
                <p style={styles.subtitle} className="text-center">
                    Discover our handcrafted selection of premium cakes
                </p>

                <div style={styles.grid}>
                    {products.map((product, index) => (
                        <div
                            key={product.id}
                            className="fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <ProductCard
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

const styles: Record<string, React.CSSProperties> = {
    section: {
        padding: '5rem 0',
        position: 'relative' as const,
    },
    title: {
        fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
        marginBottom: '1rem',
    },
    subtitle: {
        fontSize: '1.25rem',
        color: 'var(--text-secondary)',
        marginBottom: '3rem',
        maxWidth: '600px',
        margin: '0 auto 3rem',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '3rem',
    },
    loading: {
        textAlign: 'center' as const,
        padding: '4rem 0',
        fontSize: '1.25rem',
        color: 'var(--text-secondary)',
    },
};
