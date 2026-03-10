import { useParams } from 'react-router-dom';
import { useGetProductsQuery } from '@/redux/slices/productsApiSlice';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';

const HomePage = () => {
  const { keyword } = useParams();
  const { data: response, isLoading, error } = useGetProductsQuery(keyword);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold text-destructive">Error Loading Products</h2>
        <p className="text-muted-foreground">{error?.data?.message || error?.error}</p>
      </div>
    );
  }

  const products = response?.data || [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col space-y-2"
      >
        <h1 className="text-3xl font-bold tracking-tight">Latest Products</h1>
        <p className="text-muted-foreground">
          Discover our newest arrivals and trending items.
        </p>
      </motion.div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-muted/30 rounded-2xl border-2 border-dashed">
          <h3 className="text-lg font-medium">No products found</h3>
          <p className="text-muted-foreground mt-1">Try a different search term or check back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
