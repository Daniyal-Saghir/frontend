import { Link } from 'react-router-dom';
import { ShoppingCart, User, Search, LogOut, LayoutDashboard } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '@/redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { auth } from '@/config/firebase';
import { signOut } from 'firebase/auth';

const Navbar = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
          E-COMMERCE
        </Link>

        {/* Search Bar Placeholder */}
        <div className="hidden md:flex flex-1 max-w-sm mx-8">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search products..."
              className="flex h-10 w-full rounded-md border border-input bg-background px-9 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Link to="/cart" className="relative p-2 hover:bg-accent rounded-full transition-colors">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-0 right-0 h-4 w-4 bg-primary text-[10px] font-bold text-primary-foreground rounded-full flex items-center justify-center">
              0
            </span>
          </Link>

          {userInfo ? (
            <div className="flex items-center space-x-3">
              <Link to="/profile" className="flex items-center space-x-2 p-2 hover:bg-accent rounded-md transition-colors">
                <User className="h-5 w-5" />
                <span className="hidden sm:inline text-sm font-medium">{userInfo.name}</span>
              </Link>
              
              {userInfo.role === 'admin' && (
                <Link to="/admin" className="p-2 hover:bg-accent rounded-md transition-colors" title="Admin Dashboard">
                  <LayoutDashboard className="h-5 w-5" />
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="p-2 hover:bg-destructive/10 text-destructive rounded-md transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
