import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Product } from './ProductCard';
import '../index.css';

export interface CartItem extends Product {
    quantity: number;
}

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
    items: CartItem[];
    onUpdateQuantity: (id: number, quantity: number) => void;
    onRemoveItem: (id: number) => void;
}

export default function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem }: CartProps) {
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!isOpen) return null;

    return (
        <>
            <div style={styles.overlay} onClick={onClose}></div>
            <div style={styles.cart} className="slide-in-right glass">
                <div style={styles.header}>
                    <h2 style={styles.title}>
                        <ShoppingBag size={24} />
                        Shopping Cart
                    </h2>
                    <button
                        onClick={onClose}
                        style={styles.closeButton}
                        aria-label="Close cart"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div style={styles.items}>
                    {items.length === 0 ? (
                        <div style={styles.empty}>
                            <ShoppingBag size={64} style={{ opacity: 0.3 }} />
                            <p>Your cart is empty</p>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                Add some delicious cakes!
                            </p>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={item.id} style={styles.item}>
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={styles.itemImage}
                                />
                                <div style={styles.itemInfo}>
                                    <h4 style={styles.itemName}>{item.name}</h4>
                                    <p style={styles.itemPrice}>${item.price.toFixed(2)}</p>

                                    <div style={styles.quantity}>
                                        <button
                                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                            style={styles.quantityButton}
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span style={styles.quantityValue}>{item.quantity}</span>
                                        <button
                                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                            style={styles.quantityButton}
                                            aria-label="Increase quantity"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={() => onRemoveItem(item.id)}
                                    style={styles.removeButton}
                                    aria-label="Remove item"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div style={styles.footer}>
                        <div style={styles.total}>
                            <span>Total:</span>
                            <span style={styles.totalAmount}>${total.toFixed(2)}</span>
                        </div>
                        <button className="btn btn-primary" style={styles.checkoutButton}>
                            Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

const styles: Record<string, React.CSSProperties> = {
    overlay: {
        position: 'fixed' as const,
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(5px)',
        zIndex: 9998,
    },
    cart: {
        position: 'fixed' as const,
        top: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        maxWidth: '450px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column' as const,
        borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.5rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    },
    title: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontSize: '1.5rem',
        margin: 0,
    },
    closeButton: {
        background: 'transparent',
        border: 'none',
        color: 'var(--text-primary)',
        cursor: 'pointer',
        padding: '0.5rem',
        borderRadius: 'var(--radius-sm)',
        transition: 'background var(--transition-fast)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    items: {
        flex: 1,
        overflowY: 'auto' as const,
        padding: '1.5rem',
    },
    empty: {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        gap: '1rem',
        color: 'var(--text-secondary)',
    },
    item: {
        display: 'flex',
        gap: '1rem',
        padding: '1rem',
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-md)',
        marginBottom: '1rem',
        position: 'relative' as const,
        border: '1px solid rgba(255, 255, 255, 0.05)',
    },
    itemImage: {
        width: '80px',
        height: '80px',
        objectFit: 'cover' as const,
        borderRadius: 'var(--radius-sm)',
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: '1rem',
        marginBottom: '0.25rem',
        color: 'var(--text-primary)',
    },
    itemPrice: {
        fontSize: '1.1rem',
        fontWeight: 700,
        color: 'var(--primary)',
        marginBottom: '0.5rem',
    },
    quantity: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    },
    quantityButton: {
        background: 'var(--bg-card)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        color: 'var(--text-primary)',
        width: '28px',
        height: '28px',
        borderRadius: 'var(--radius-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        padding: 0,
    },
    quantityValue: {
        minWidth: '30px',
        textAlign: 'center' as const,
        fontWeight: 600,
    },
    removeButton: {
        position: 'absolute' as const,
        top: '0.5rem',
        right: '0.5rem',
        background: 'rgba(255, 0, 0, 0.1)',
        border: 'none',
        color: '#ff4444',
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all var(--transition-fast)',
        padding: 0,
    },
    footer: {
        padding: '1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    },
    total: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '1.25rem',
        fontWeight: 600,
        marginBottom: '1rem',
    },
    totalAmount: {
        fontSize: '1.75rem',
        fontWeight: 700,
        background: 'var(--gradient-primary)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
    },
    checkoutButton: {
        width: '100%',
        padding: '1rem',
        fontSize: '1.1rem',
    },
};
