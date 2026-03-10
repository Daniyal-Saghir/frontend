import { useGetUsersQuery, useDeleteUserMutation, useUpdateUserMutation } from '@/redux/slices/usersApiSlice';
import { motion } from 'framer-motion';
import { Trash2, UserCog, Check, X, Shield, User, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const UserListPage = () => {
  const { data: response, isLoading, error, refetch } = useGetUsersQuery();
  const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();
  const [updateUser, { isLoading: loadingUpdate }] = useUpdateUserMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(id).unwrap();
        refetch();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const toggleStatusHandler = async (user) => {
    try {
      await updateUser({ userId: user._id, isActive: !user.isActive }).unwrap();
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleRoleHandler = async (user) => {
    const newRole = user.role === 'admin' ? 'customer' : 'admin';
    try {
      await updateUser({ userId: user._id, role: newRole }).unwrap();
      refetch();
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 animate-spin" /></div>;

  const users = response?.data || [];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Manage Users</h1>
        <div className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">{users.length} Users Total</div>
      </div>

      <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-muted/50 text-muted-foreground font-bold">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users.map((user, index) => (
                <motion.tr
                    key={user._id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     <button 
                        onClick={() => toggleRoleHandler(user)}
                        className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all ${user.role === 'admin' ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                     >
                        {user.role === 'admin' ? <Shield className="w-3 h-3 mr-1" /> : <User className="w-3 h-3 mr-1" />}
                        {user.role}
                     </button>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                        onClick={() => toggleStatusHandler(user)}
                        className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase transition-all ${user.isActive ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-destructive/10 text-destructive hover:bg-destructive/20'}`}
                    >
                      {user.isActive ? <Check className="w-3 h-3 mr-1" /> : <X className="w-3 h-3 mr-1" />}
                      {user.isActive ? 'Active' : 'Deactivated'}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {user.createdAt.substring(0, 10)}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button 
                        onClick={() => deleteHandler(user._id)}
                        disabled={loadingDelete}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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

export default UserListPage;
