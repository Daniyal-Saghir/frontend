import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '@/redux/slices/cartSlice';
import CheckoutSteps from '@/components/CheckoutSteps';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, ArrowRight, ChevronLeft } from 'lucide-react';

const PaymentPage = () => {
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);
  const { shippingAddress } = cart;

  useEffect(() => {
    if (!shippingAddress.address) {
      navigate('/shipping');
    }
  }, [navigate, shippingAddress]);

  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(savePaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  const methods = [
    { id: 'PayPal', name: 'PayPal or Credit Card', icon: CreditCard },
    { id: 'Stripe', name: 'Stripe', icon: Wallet },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <CheckoutSteps step1 step2 step3 />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg mx-auto p-8 bg-card rounded-2xl border shadow-lg space-y-8"
      >
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Payment Method</h1>
          <p className="text-sm text-muted-foreground">Select how you would like to pay</p>
        </div>

        <form onSubmit={submitHandler} className="space-y-6">
          <div className="space-y-3">
            {methods.map((method) => (
              <label
                key={method.id}
                className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  paymentMethod === method.id
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border hover:border-muted-foreground/30'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${paymentMethod === method.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    <method.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-sm">{method.name}</span>
                </div>
                <input
                  type="radio"
                  className="w-4 h-4 text-primary focus:ring-primary border-gray-300"
                  name="paymentMethod"
                  value={method.id}
                  checked={paymentMethod === method.id}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
              </label>
            ))}
          </div>

          <div className="flex flex-col space-y-3">
            <button
              type="submit"
              className="w-full h-12 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center space-x-2"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/shipping')}
              className="w-full h-10 text-sm font-medium hover:text-primary transition-colors flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Shipping
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default PaymentPage;
