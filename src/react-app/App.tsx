import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Cart, { CartItem } from './components/Cart';
import Footer from './components/Footer';
import { Product } from './components/ProductCard';
import './index.css';

function App() {
	const [cartItems, setCartItems] = useState<CartItem[]>([]);
	const [isCartOpen, setIsCartOpen] = useState(false);

	const handleAddToCart = (product: Product) => {
		setCartItems(prevItems => {
			const existingItem = prevItems.find(item => item.id === product.id);

			if (existingItem) {
				return prevItems.map(item =>
					item.id === product.id
						? { ...item, quantity: item.quantity + 1 }
						: item
				);
			}

			return [...prevItems, { ...product, quantity: 1 }];
		});

		// Show cart briefly when item is added
		setIsCartOpen(true);
	};

	const handleUpdateQuantity = (id: number, quantity: number) => {
		if (quantity <= 0) {
			handleRemoveItem(id);
			return;
		}

		setCartItems(prevItems =>
			prevItems.map(item =>
				item.id === id ? { ...item, quantity } : item
			)
		);
	};

	const handleRemoveItem = (id: number) => {
		setCartItems(prevItems => prevItems.filter(item => item.id !== id));
	};

	const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

	return (
		<div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
			<Header
				cartItemCount={totalItems}
				onCartClick={() => setIsCartOpen(true)}
			/>

			<main style={{ flex: 1 }}>
				<Hero />
				<ProductGrid onAddToCart={handleAddToCart} />
			</main>

			<Footer />

			<Cart
				isOpen={isCartOpen}
				onClose={() => setIsCartOpen(false)}
				items={cartItems}
				onUpdateQuantity={handleUpdateQuantity}
				onRemoveItem={handleRemoveItem}
			/>
		</div>
	);
}

export default App;
