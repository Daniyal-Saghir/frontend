import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { addToCart, removeFromCart } from '@/redux/slices/cartSlice';
import { motion } from 'framer-motion';

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const addToCartHandler = (product, qty) => {
    dispatch(addToCart({ ...product, qty }));
  };

  const removeFromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    navigate('/login?redirect=/shipping');
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4 bg-muted/20 rounded-2xl border-2 border-dashed">
          <div className="p-4 bg-background rounded-full border shadow-sm">
            <ShoppingBag className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="text-center">
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <p className="text-muted-foreground mt-1">Looks like you haven&apos;t added anything to your cart yet.</p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <motion.div
                key={item._id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center space-x-4 p-4 bg-card rounded-xl border shadow-sm"
              >
                <div className="w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow space-y-1">
                  <Link to={`/product/${item._id}`} className="font-semibold hover:text-primary transition-colors line-clamp-1">
                    {item.name}
                  </Link>
                  <p className="text-sm text-muted-foreground">{item.category}</p>
                  <div className="font-bold mt-2">${item.price.toFixed(2)}</div>
                </div>

                <div className="flex items-center space-x-2 border rounded-lg p-1">
                  <button
                    onClick={() => addToCartHandler(item, Math.max(1, item.qty - 1))}
                    className="p-1 hover:bg-accent rounded-md transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                  <button
                    onClick={() => addToCartHandler(item, Math.min(item.countInStock, item.qty + 1))}
                    className="p-1 hover:bg-accent rounded-md transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCartHandler(item._id)}
                  className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 bg-card rounded-2xl border shadow-lg space-y-6">
              <h3 className="text-xl font-bold border-b pb-4">Order Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</span>
                  <span>${cart.itemsPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>${cart.shippingPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${cart.taxPrice}</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-4 border-t">
                  <span>Total</span>
                  <span>${cart.totalPrice}</span>
                </div>
              </div>

              <button
                disabled={cartItems.length === 0}
                onClick={checkoutHandler}
                className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground h-12 rounded-xl font-bold hover:bg-primary/90 transition-all disabled:opacity-50"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
