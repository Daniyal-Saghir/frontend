import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useCreateOrderMutation } from '@/redux/slices/ordersApiSlice';
import { clearCartItems } from '@/redux/slices/cartSlice';
import CheckoutSteps from '@/components/CheckoutSteps';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, ShoppingBag, ArrowRight, Loader2, Info } from 'lucide-react';

const PlaceOrderPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const [createOrder, { isLoading, error }] = useCreateOrderMutation();

  useEffect(() => {
    if (!cart.shippingAddress.address) {
      navigate('/shipping');
    } else if (!cart.paymentMethod) {
      navigate('/payment');
    }
  }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

  const placeOrderHandler = async () => {
    try {
      const res = await createOrder({
        orderItems: cart.cartItems.map((item) => ({
          ...item,
          product: item._id,
        })),
        shippingAddress: cart.shippingAddress,
        paymentMethod: cart.paymentMethod,
        itemsPrice: cart.itemsPrice,
        shippingPrice: cart.shippingPrice,
        taxPrice: cart.taxPrice,
        totalPrice: cart.totalPrice,
      }).unwrap();
      dispatch(clearCartItems());
      navigate(`/order/${res.data._id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <CheckoutSteps step1 step2 step3 step4 />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 bg-card rounded-2xl border shadow-sm space-y-4"
          >
            <div className="flex items-center space-x-2 text-primary">
              <MapPin className="w-5 h-5" />
              <h2 className="text-xl font-bold">Shipping</h2>
            </div>
            <div className="text-muted-foreground text-sm space-y-1">
              <p className="font-medium text-foreground">{cart.shippingAddress.address}</p>
              <p>{cart.shippingAddress.city}, {cart.shippingAddress.postalCode}</p>
              <p>{cart.shippingAddress.country}</p>
            </div>
          </motion.div>

          {/* Payment Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-card rounded-2xl border shadow-sm space-y-4"
          >
            <div className="flex items-center space-x-2 text-primary">
              <CreditCard className="w-5 h-5" />
              <h2 className="text-xl font-bold">Payment Method</h2>
            </div>
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <div className="w-4 h-4 bg-primary rounded-full" />
              </div>
              <p className="text-sm font-medium">{cart.paymentMethod}</p>
            </div>
          </motion.div>

          {/* Items Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-card rounded-2xl border shadow-sm space-y-6"
          >
            <div className="flex items-center space-x-2 text-primary">
              <ShoppingBag className="w-5 h-5" />
              <h2 className="text-xl font-bold">Order Items</h2>
            </div>
            
            {cart.cartItems.length === 0 ? (
              <div className="p-4 bg-muted/30 rounded-lg text-sm italic">Your cart is empty</div>
            ) : (
              <div className="divide-y">
                {cart.cartItems.map((item, index) => (
                  <div key={index} className="py-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden border flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-1">
                        <Link to={`/product/${item._id}`} className="text-sm font-semibold hover:text-primary transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">{item.qty} x ${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="font-bold text-sm">${(item.qty * item.price).toFixed(2)}</div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-8 bg-card rounded-2xl border shadow-lg space-y-8">
            <h3 className="text-2xl font-bold border-b pb-4">Order Summary</h3>

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/20 text-destructive text-sm rounded-xl flex items-start space-x-3">
                <Info className="w-5 h-5 flex-shrink-0" />
                <span>{error?.data?.message || 'Order creation failed'}</span>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${cart.itemsPrice}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-emerald-600">
                  {cart.shippingPrice === '0.00' ? 'FREE' : `$${cart.shippingPrice}`}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium">${cart.taxPrice}</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4 border-t">
                <span>Total</span>
                <span className="text-primary">${cart.totalPrice}</span>
              </div>
            </div>

            <button
              disabled={cart.cartItems.length === 0 || isLoading}
              onClick={placeOrderHandler}
              className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground h-14 rounded-xl font-bold hover:bg-primary/95 transition-all shadow-lg hover:shadow-primary/20 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Complete Purchase</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-muted-foreground leading-tight">
              By placing your order, you agree to our Terms of Use and Privacy Policy. All sales are final.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrderPage;
