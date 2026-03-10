import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Shop</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">All Products</Link>
              <Link to="/" className="hover:text-foreground">New Arrivals</Link>
              <Link to="/" className="hover:text-foreground">Best Sellers</Link>
            </div>
          </div>
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Support</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Contact Us</Link>
              <Link to="/" className="hover:text-foreground">Shipping Policy</Link>
              <Link to="/" className="hover:text-foreground">Refund Policy</Link>
            </div>
          </div>
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider">Social</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Instagram</Link>
              <Link to="/" className="hover:text-foreground">Twitter</Link>
              <Link to="/" className="hover:text-foreground">Facebook</Link>
            </div>
          </div>
          <div className="flex flex-col space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider">About</h4>
            <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground">Our Story</Link>
              <Link to="/" className="hover:text-foreground">Careers</Link>
              <Link to="/" className="hover:text-foreground">Press</Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} E-COMMERCE Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/" className="hover:text-foreground">Privacy Policy</Link>
            <Link to="/" className="hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
