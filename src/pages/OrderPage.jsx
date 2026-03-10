import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetOrderDetailsQuery, usePayOrderMutation, useDeliverOrderMutation } from '@/redux/slices/ordersApiSlice';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, ShoppingBag, CheckCircle, Clock, Loader2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderPage = () => {
  const { id: orderId } = useParams();
  const { data: response, isLoading, error, refetch } = useGetOrderDetailsQuery(orderId);
  const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
  const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();

  const { userInfo } = useSelector((state) => state.auth);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 bg-destructive/5 rounded-2xl border border-destructive/20">
        <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
        <h2 className="text-xl font-bold text-destructive">Order Not Found</h2>
        <p className="text-muted-foreground mt-2">{error?.data?.message || 'Could not load order details'}</p>
        <Link to="/" className="mt-6 inline-flex items-center text-primary font-semibold hover:underline">
          Return to Shopping
        </Link>
      </div>
    );
  }

  const order = response?.data;

  const deliverHandler = async () => {
    try {
      await deliverOrder(orderId).unwrap();
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const payHandler = async () => {
    try {
      // Manual payment simulation
      await payOrder({ orderId, details: { id: 'SIMULATED_ID', status: 'COMPLETED', update_time: new Date().toISOString(), payer: { email_address: userInfo.email } } }).unwrap();
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Order Details</h1>
          <p className="text-xs font-mono text-muted-foreground bg-muted w-fit px-2 py-1 rounded">ID: {order._id}</p>
        </div>
        <div className="flex items-center space-x-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${order.isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {order.isPaid ? 'Paid' : 'Awaiting Payment'}
            </span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${order.isDelivered ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                {order.isDelivered ? 'Delivered' : 'Processing'}
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Shipping */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-card rounded-2xl border shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-primary">
              <MapPin className="w-5 h-5" />
              <h2 className="text-lg font-bold">Shipping Information</h2>
            </div>
            <div className="text-sm space-y-2">
              <p><span className="text-muted-foreground mr-2">Name:</span> {order.user.name}</p>
              <p><span className="text-muted-foreground mr-2">Email:</span> {order.user.email}</p>
              <p><span className="text-muted-foreground mr-2">Address:</span> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
            </div>
            {order.isDelivered ? (
              <div className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" /> Delivered on {order.deliveredAt.substring(0, 10)}
              </div>
            ) : (
              <div className="p-3 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-xs flex items-center">
                <Clock className="w-4 h-4 mr-2" /> Processing for shipment
              </div>
            )}
          </motion.div>

          {/* Payment */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-6 bg-card rounded-2xl border shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-primary">
              <CreditCard className="w-5 h-5" />
              <h2 className="text-lg font-bold">Payment Status</h2>
            </div>
            <p className="text-sm"><span className="text-muted-foreground mr-2">Method:</span> {order.paymentMethod}</p>
            {order.isPaid ? (
              <div className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-lg text-xs flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" /> Paid on {order.paidAt.substring(0, 10)}
              </div>
            ) : (
              <div className="p-3 bg-amber-50 text-amber-700 border border-amber-100 rounded-lg text-xs flex items-center">
                <Clock className="w-4 h-4 mr-2" /> Pending Payment
              </div>
            )}
          </motion.div>

          {/* Items */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-6 bg-card rounded-2xl border shadow-sm space-y-6">
            <div className="flex items-center space-x-2 text-primary">
              <ShoppingBag className="w-5 h-5" />
              <h2 className="text-lg font-bold">Order Items</h2>
            </div>
            <div className="divide-y">
              {order.orderItems.map((item, index) => (
                <div key={index} className="py-4 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded bg-muted object-cover" />
                    <div>
                      <Link to={`/product/${item.product}`} className="text-sm font-semibold hover:underline line-clamp-1">{item.name}</Link>
                      <p className="text-[10px] text-muted-foreground font-mono">{item.qty} x ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="text-sm font-bold">${(item.qty * item.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-card rounded-2xl border shadow-lg space-y-6">
            <h3 className="text-lg font-bold border-b pb-4">Summarized Total</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground"><span>Items</span><span>${(order.totalPrice - order.taxPrice - order.shippingPrice).toFixed(2)}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Shipping</span><span>${order.shippingPrice.toFixed(2)}</span></div>
              <div className="flex justify-between text-muted-foreground"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
              <div className="flex justify-between text-lg font-bold pt-3 border-t"><span>Total</span><span className="text-primary">${order.totalPrice.toFixed(2)}</span></div>
            </div>

            {!order.isPaid && (
                <button 
                  onClick={payHandler}
                  disabled={loadingPay}
                  className="w-full bg-primary text-primary-foreground h-11 rounded-lg font-bold hover:bg-primary/90 transition-all flex items-center justify-center"
                >
                  {loadingPay ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Pay Now (Simulation)'}
                </button>
            )}

            {userInfo && userInfo.role === 'admin' && order.isPaid && !order.isDelivered && (
                <button 
                  onClick={deliverHandler}
                  disabled={loadingDeliver}
                  className="w-full bg-blue-600 text-white h-11 rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center"
                >
                  {loadingDeliver ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Mark As Delivered'}
                </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPage;
