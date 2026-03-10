import { 
  useGetProductsQuery, 
  useDeleteProductMutation, 
  useCreateProductMutation 
} from '@/redux/slices/productsApiSlice';
import { motion } from 'framer-motion';
import { Trash2, Edit, Plus, Package, Loader2, Star, BoxSelect, MoreVertical } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const ProductListPage = () => {
  const navigate = useNavigate();
  const { data: response, isLoading, error, refetch } = useGetProductsQuery();
  const [deleteProduct, { isLoading: loadingDelete }] = useDeleteProductMutation();
  const [createProduct, { isLoading: loadingCreate }] = useCreateProductMutation();

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
        refetch();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const createProductHandler = async () => {
    if (window.confirm('Are you sure you want to create a new product?')) {
      try {
        const res = await createProduct().unwrap();
        refetch();
        navigate(`/admin/product/${res.data._id}/edit`);
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 animate-spin" /></div>;

  const products = response?.data || [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product Inventory</h1>
          <p className="text-sm text-muted-foreground mt-1">Add, edit, or remove products from your store.</p>
        </div>
        <button
          onClick={createProductHandler}
          disabled={loadingCreate}
          className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20 active:scale-95"
        >
          {loadingCreate ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
          Create Product
        </button>
      </div>

      <div className="bg-card border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-muted/50 text-muted-foreground font-bold">
              <tr>
                <th className="px-6 py-4">Product Detail</th>
                <th className="px-6 py-4">Category / Brand</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((product, index) => (
                <motion.tr
                  key={product._id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-muted flex-shrink-0 border overflow-hidden">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground truncate max-w-[200px]">{product.name}</p>
                        <div className="flex items-center text-amber-500 text-[10px] font-bold">
                          <Star className="w-3 h-3 fill-current mr-1" /> {product.rating} ({product.numReviews})
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                        <span className="font-medium">{product.category}</span>
                        <span className="text-[10px] text-muted-foreground">{product.brand}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold text-foreground">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${product.countInStock > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-destructive/10 text-destructive'}`}>
                        {product.countInStock > 0 ? `${product.countInStock} In Stock` : 'Sold Out'}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right space-x-1">
                    <Link
                      to={`/admin/product/${product._id}/edit`}
                      className="p-2 inline-block text-muted-foreground hover:bg-primary/10 hover:text-primary rounded-full transition-all"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => deleteHandler(product._id)}
                      disabled={loadingDelete}
                      className="p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-full transition-all"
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

export default ProductListPage;
