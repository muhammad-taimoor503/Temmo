import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../store/cart';
import { useState } from 'react';

const strapLabels: Record<string, string> = {
  leather: 'Leather',
  steel: 'Steel',
  rubber: 'Rubber',
};

export default function CartDrawer() {
  const { items, isOpen, closeCart, totalPrice, totalItems, updateQuantity, removeItem } = useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);

  const handleCheckout = () => {
    setCheckoutDone(true);
    setTimeout(() => {
      setCheckoutDone(false);
      closeCart();
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cart-drawer__header">
              <h2 className="cart-drawer__title">
                <ShoppingBag size={20} style={{ color: 'var(--gold)' }} />
                Your Bag
                {totalItems > 0 && <span className="cart-drawer__count">{totalItems}</span>}
              </h2>
              <button className="cart-drawer__close" onClick={closeCart}>
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="cart-drawer__empty">
                <ShoppingBag size={48} className="cart-drawer__empty-icon" />
                <h3 className="cart-drawer__empty-title">Your bag is empty</h3>
                <p className="cart-drawer__empty-sub">
                  Explore the collection and find your timepiece.
                </p>
                <button className="btn btn--gold" onClick={closeCart}>
                  Browse Collection
                </button>
              </div>
            ) : (
              <>
                <div className="cart-drawer__items">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        className="cart-item"
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        transition={{ duration: 0.3 }}
                      >
                        <img className="cart-item__img" src={item.product.image} alt={item.product.name} />
                        <div className="cart-item__info">
                          <h4 className="cart-item__name">{item.product.name}</h4>
                          <p className="cart-item__variant">
                            {item.selectedDial ?? item.product.dialColors[0].name} · {strapLabels[item.selectedStrap ?? 'leather']}
                          </p>
                          <p className="cart-item__price">${item.product.price.toLocaleString()}</p>
                          <div className="cart-item__qty">
                            <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                              <Minus size={14} />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                        <button className="cart-item__remove" onClick={() => removeItem(item.product.id)}>
                          <Trash2 size={16} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="cart-drawer__footer">
                  {checkoutDone ? (
                    <div style={{ textAlign: 'center', padding: '20px 0' }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--gold)', marginBottom: 8 }}>
                        Order placed
                      </h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: 14, fontWeight: 300 }}>
                        Thank you. A confirmation has been sent to your email.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="cart-drawer__subtotal">
                        <span>Subtotal</span>
                        <span className="cart-drawer__subtotal-price">${totalPrice.toLocaleString()}</span>
                      </div>
                      <p className="cart-drawer__shipping-note">
                        Complimentary insured shipping · {totalItems} item{totalItems !== 1 ? 's' : ''}
                      </p>
                      <button className="btn btn--gold btn--block btn--lg" onClick={handleCheckout}>
                        <CreditCard size={16} /> Secure Checkout
                      </button>
                      <button className="btn btn--ghost btn--block" style={{ marginTop: 10 }} onClick={closeCart}>
                        Continue shopping
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
