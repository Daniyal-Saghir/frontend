import { useSelector } from 'react-redux';
import { useGetMyOrdersQuery } from '@/redux/slices/ordersApiSlice';
import { motion } from 'framer-motion';
import { User, Mail, Shield, CheckCircle, Clock, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { data: response, isLoading, error } = useGetMyOrdersQuery();

  const orders = response?.data || [];

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Profile Sidebar */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="md:col-span-1 space-y-6">
          <div className="p-8 bg-card rounded-2xl border shadow-sm text-center space-y-4">
            <div className="relative inline-block">
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary border-4 border-background">
                    <User className="w-12 h-12" />
                </div>
                {userInfo.role === 'admin' && (
                    <div className="absolute -bottom-1 -right-1 p-1.5 bg-background border shadow-sm rounded-full" title="Admin User">
                        <Shield className="w-4 h-4 text-primary fill-primary/20" />
                    </div>
                )}
            </div>
            <div>
              <h2 className="text-xl font-bold">{userInfo.name}</h2>
              <p className="text-sm text-muted-foreground">{userInfo.email}</p>
            </div>
            <div className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded inline-block ${userInfo.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'}`}>
                {userInfo.role} Account
            </div>
          </div>
          
          <div className="p-6 bg-card rounded-2xl border shadow-sm space-y-2 text-sm">
             <h3 className="font-bold mb-4 flex items-center opacity-60"><Shield className="w-4 h-4 mr-2" /> Account Security</h3>
             <p className="text-muted-foreground">Joined on {new Date(userInfo.createdAt).toLocaleDateString()}</p>
             <Link to="/profile" className="block text-primary hover:underline font-medium">Reset Password</Link>
          </div>
        </motion.div>

        {/* Order History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-3 space-y-8">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold tracking-tight">Order History</h2>
          </div>

          {isLoading ? (
            <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 animate-spin text-muted-foreground" /></div>
          ) : error ? (
            <div className="p-10 bg-destructive/5 rounded-2xl text-center text-destructive border border-dashed">Error loading orders.</div>
          ) : orders.length === 0 ? (
            <div className="p-20 bg-muted/20 rounded-2xl text-center space-y-4 border-2 border-dashed">
                <p className="text-muted-foreground">You haven&apos;t placed any orders yet.</p>
                <Link to="/" className="inline-flex items-center text-primary font-bold hover:underline">Start Shopping <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {orders.map((order) => (
                <Link key={order._id} to={`/order/${order._id}`}>
                  <div className="group p-6 bg-card rounded-2xl border shadow-sm hover:border-primary transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-muted-foreground">{order._id.substring(0, 12)}...</p>
                      <h4 className="font-bold text-lg">${order.totalPrice.toFixed(2)}</h4>
                      <p className="text-xs text-muted-foreground">{order.createdAt.substring(0, 10)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center ${order.isPaid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        {order.isPaid ? <CheckCircle className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
                        {order.isPaid ? 'Paid' : 'Unpaid'}
                      </div>
                      <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center ${order.isDelivered ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                        {order.isDelivered ? <CheckCircle className="w-3 h-3 mr-1" /> : <Clock className="w-3 h-3 mr-1" />}
                        {order.isDelivered ? 'Delivered' : 'Processing'}
                      </div>
                      <div className="p-2 bg-muted rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

const Loader2 = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
);

export default ProfilePage;
