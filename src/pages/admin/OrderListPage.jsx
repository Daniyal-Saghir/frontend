import { useGetOrdersQuery } from '@/redux/slices/ordersApiSlice';
import { motion } from 'framer-motion';
import { Eye, CheckCircle, Clock, ShoppingCart, ArrowRight, Loader2, User, Calendar, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderListPage = () => {
  const { data: response, isLoading, error } = useGetOrdersQuery();

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 animate-spin" /></div>;

  const orders = response?.data || [];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Orders</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitor and manage all customer transactions.</p>
        </div>
        <div className="text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-xl border border-primary/20 shadow-sm">
            {orders.length} Total Orders
        </div>
      </div>

      <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-muted/50 text-muted-foreground font-bold">
              <tr>
                <th className="px-6 py-4">Order ID & Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Delivery</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {orders.map((order, index) => (
                <motion.tr
                  key={order._id}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <p className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">{order._id.substring(0, 12)}...</p>
                      <div className="flex items-center text-[10px] text-muted-foreground">
                        <Calendar className="w-3 h-3 mr-1" /> {order.createdAt.substring(0, 10)}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-[10px] font-bold">
                        <User className="w-3 h-3" />
                      </div>
                      <span className="font-medium">{order.user ? order.user.name : 'Deleted User'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-foreground">
                    <div className="flex items-center">
                        <DollarSign className="w-3 h-3 mr-0.5 text-muted-foreground" />
                        {order.totalPrice.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${order.isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {order.isPaid ? 'Paid' : 'Pending'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${order.isDelivered ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'}`}>
                      {order.isDelivered ? 'Shipped' : 'Awaiting'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      to={`/order/${order._id}`}
                      className="inline-flex items-center justify-center w-8 h-8 bg-muted hover:bg-primary hover:text-primary-foreground rounded-full transition-all"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderListPage;
