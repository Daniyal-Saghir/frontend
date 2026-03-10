import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { 
  useGetProductDetailsQuery, 
  useUpdateProductMutation 
} from '@/redux/slices/productsApiSlice';
import { motion } from 'framer-motion';
import { Save, ChevronLeft, Package, FileText, Image as ImageIcon, Tag, Hash, DollarSign, Loader2 } from 'lucide-react';

const ProductEditPage = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');

  const { data: response, isLoading, error, refetch } = useGetProductDetailsQuery(productId);
  const [updateProduct, { isLoading: loadingUpdate }] = useUpdateProductMutation();

  useEffect(() => {
    if (response?.data) {
      const p = response.data;
      setName(p.name);
      setPrice(p.price);
      setImage(p.image);
      setBrand(p.brand);
      setCategory(p.category);
      setCountInStock(p.countInStock);
      setDescription(p.description);
    }
  }, [response]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await updateProduct({
        productId,
        name,
        price,
        image,
        brand,
        category,
        countInStock,
        description,
      }).unwrap();
      refetch();
      navigate('/admin/productlist');
    } catch (err) {
        console.error(err);
    }
  };

  if (isLoading) return <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 animate-spin" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <Link to="/admin/productlist" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Products
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Edit Product</h1>
        <div className="text-xs font-mono bg-muted p-1 px-2 rounded opacity-50">UID: {productId}</div>
      </div>

      <motion.form
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        onSubmit={submitHandler}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <div className="md:col-span-2 p-6 bg-card border rounded-2xl shadow-sm space-y-6">
            <h3 className="font-bold text-lg flex items-center"><Package className="w-5 h-5 mr-3 text-primary" /> Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Product Name</label>
                    <div className="relative">
                        <Tag className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-10 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Price ($)</label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(Number(e.target.value))} required className="flex h-10 w-full rounded-md border border-input bg-background px-10 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                </div>
            </div>
        </div>

        <div className="p-6 bg-card border rounded-2xl shadow-sm space-y-6">
            <h3 className="font-bold text-lg flex items-center"><ImageIcon className="w-5 h-5 mr-3 text-primary" /> Asset Management</h3>
            <div className="space-y-4">
                <div className="w-full aspect-video rounded-xl bg-muted border overflow-hidden relative">
                    {image ? <img src={image} className="w-full h-full object-cover" /> : <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground italic text-xs">No image provided</div>}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Image URL</label>
                    <input type="text" value={image} onChange={(e) => setImage(e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" placeholder="/images/sample.jpg" />
                </div>
            </div>
        </div>

        <div className="p-6 bg-card border rounded-2xl shadow-sm space-y-6">
            <h3 className="font-bold text-lg flex items-center"><Hash className="w-5 h-5 mr-3 text-primary" /> Inventory & Details</h3>
            <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Brand</label>
                        <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Category</label>
                        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Count In Stock</label>
                    <input type="number" value={countInStock} onChange={(e) => setCountInStock(Number(e.target.value))} required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none" />
                </div>
            </div>
        </div>

        <div className="md:col-span-2 p-6 bg-card border rounded-2xl shadow-sm space-y-6">
            <h3 className="font-bold text-lg flex items-center"><FileText className="w-5 h-5 mr-3 text-primary" /> Product Description</h3>
            <div className="space-y-2">
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="5" required className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none resize-none"></textarea>
            </div>
        </div>

        <div className="md:col-span-2 flex justify-end">
            <button
                type="submit"
                disabled={loadingUpdate}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-8 py-4 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-xl hover:shadow-primary/20 active:scale-95"
            >
                {loadingUpdate ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Save className="w-5 h-5 mr-2" />}
                Save Changes
            </button>
        </div>
      </motion.form>
    </div>
  );
};

export default ProductEditPage;
