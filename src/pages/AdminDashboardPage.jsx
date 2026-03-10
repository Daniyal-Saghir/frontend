import { motion } from 'framer-motion';
import { Users, Package, ShoppingCart, TrendingUp, ArrowRight, ShieldCheck, UserPlus, BoxSelect } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useGetUsersQuery } from '@/redux/slices/usersApiSlice';
import { useGetOrdersQuery } from '@/redux/slices/ordersApiSlice';
import { useGetProductsQuery } from '@/redux/slices/productsApiSlice';

const AdminDashboardPage = () => {
  const { data: usersResponse } = useGetUsersQuery();
  const { data: ordersResponse } = useGetOrdersQuery();
  const { data: productsResponse } = useGetProductsQuery();

  const stats = [
    { label: 'Total Users', value: usersResponse?.count || 0, icon: Users, color: 'bg-blue-500', path: '/admin/userlist' },
    { label: 'Total Products', value: productsResponse?.count || 0, icon: Package, color: 'bg-emerald-500', path: '/admin/productlist' },
    { label: 'Total Orders', value: ordersResponse?.count || 0, icon: ShoppingCart, color: 'bg-amber-500', path: '/admin/orderlist' },
    { label: 'Revenue', value: `$${ordersResponse?.data?.reduce((acc, order) => acc + (order.isPaid ? order.totalPrice : 0), 0).toFixed(2) || '0.00'}`, icon: TrendingUp, color: 'bg-indigo-500', path: '/admin/orderlist' },
  ];

  return (
    <div className="space-y-12">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col space-y-2">
        <div className="flex items-center space-x-3">
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <ShieldCheck className="w-8 h-8 text-primary opacity-20" />
        </div>
        <p className="text-muted-foreground">Manage your store operations and monitor key performance indicators.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 bg-card border rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.color} text-white shadow-lg shadow-${stat.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <Link to={stat.path} className="mt-6 flex items-center text-xs font-semibold text-primary hover:underline">
                View Details <ArrowRight className="w-3 h-3 ml-1" />
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="space-y-6">
            <h3 className="text-xl font-bold flex items-center"><UserPlus className="w-5 h-5 mr-3 text-primary" /> Management Hub</h3>
            <div className="grid grid-cols-2 gap-4">
                <Link to="/admin/productlist" className="p-10 border rounded-2xl bg-card hover:border-primary transition-all flex flex-col items-center justify-center space-y-3 shadow-sm hover:shadow-lg">
                    <Package className="w-8 h-8 text-primary" />
                    <span className="font-bold text-sm">Products</span>
                </Link>
                <Link to="/admin/userlist" className="p-10 border rounded-2xl bg-card hover:border-primary transition-all flex flex-col items-center justify-center space-y-3 shadow-sm hover:shadow-lg">
                    <Users className="w-8 h-8 text-primary" />
                    <span className="font-bold text-sm">Users</span>
                </Link>
                <Link to="/admin/orderlist" className="p-10 border rounded-2xl bg-card hover:border-primary transition-all flex flex-col items-center justify-center space-y-3 shadow-sm hover:shadow-lg col-span-2">
                    <TrendingUp className="w-8 h-8 text-primary" />
                    <span className="font-bold text-sm">Finances & Orders</span>
                </Link>
            </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="space-y-6">
            <h3 className="text-xl font-bold flex items-center"><BoxSelect className="w-5 h-5 mr-3 text-primary" /> Current Activity</h3>
            <div className="p-1 border rounded-2xl bg-muted/20 overflow-hidden divide-y">
                <div className="p-4 flex items-center justify-between text-sm bg-card hover:bg-muted/10 transition-colors">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="font-medium text-muted-foreground">Server uptime: 99.9%</span>
                    </div>
                </div>
                <div className="p-4 flex items-center justify-between text-sm bg-card hover:bg-muted/10 transition-colors">
                    <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 rounded-full bg-blue-500" />
                        <span className="font-medium text-muted-foreground">Real-time sync active</span>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
