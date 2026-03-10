import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProductDetailsQuery, useCreateReviewMutation } from '@/redux/slices/productsApiSlice';
import { addToCart } from '@/redux/slices/cartSlice';
import { motion } from 'framer-motion';
import { ChevronLeft, Star, ShoppingCart, Check, XCircle } from 'lucide-react';

const ProductDetailsPage = () => {
  const { id: productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const { data: response, isLoading, error, refetch } = useGetProductDetailsQuery(productId);
  const [createReview, { isLoading: loadingReview }] = useCreateReviewMutation();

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
      <div className="text-center py-10">
        <h2 className="text-xl font-semibold text-destructive">Error Loading Product</h2>
        <p className="text-muted-foreground">{error?.data?.message || error?.error}</p>
        <Link to="/" className="mt-4 inline-flex items-center text-primary hover:underline">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Home
        </Link>
      </div>
    );
  }

  const product = response?.data;

  const addToCartHandler = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate('/cart');
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await createReview({ productId, rating, comment }).unwrap();
      refetch();
      setRating(0);
      setComment('');
      // Toast notification would be nice here
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back to Results
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative aspect-square rounded-2xl overflow-hidden bg-muted border"
        >
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full"
          />
        </motion.div>

        {/* Product Info */}
        <div className="flex flex-col space-y-6">
          <div className="space-y-2">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">{product.brand}</span>
            <h1 className="text-4xl font-bold tracking-tight">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-muted'}`}
                  />
                ))}
                <span className="ml-2 text-sm font-semibold text-foreground">{product.rating}</span>
              </div>
              <span className="text-sm text-muted-foreground">({product.numReviews} active reviews)</span>
            </div>
          </div>

          <div className="text-3xl font-bold">${product.price.toFixed(2)}</div>

          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div className="p-6 rounded-xl border bg-card/50 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">Status</span>
              <span className="flex items-center font-semibold">
                {product.countInStock > 0 ? (
                  <span className="text-emerald-600 flex items-center">
                    <Check className="w-4 h-4 mr-1" /> In Stock
                  </span>
                ) : (
                  <span className="text-destructive flex items-center">
                    <XCircle className="w-4 h-4 mr-1" /> Out of Stock
                  </span>
                )}
              </span>
            </div>

            {product.countInStock > 0 && (
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Quantity</span>
                <select
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="bg-background border rounded px-2 py-1 focus:ring-2 focus:ring-primary outline-none"
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={addToCartHandler}
              disabled={product.countInStock === 0}
              className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground h-12 rounded-xl font-bold hover:bg-primary/90 transition-all disabled:opacity-50 disabled:grayscale"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add To Cart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section Placeholder */}
      <div className="pt-12 border-t">
        <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
                {product.reviews.length === 0 ? (
                    <div className="p-6 rounded-xl bg-muted/30 text-muted-foreground text-sm">No reviews yet. Be the first to review!</div>
                ) : (
                    product.reviews.map(review => (
                        <div key={review._id} className="p-6 rounded-xl border bg-card">
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-bold">{review.name}</span>
                                <div className="flex text-amber-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : 'text-muted'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{review.comment}</p>
                            <span className="text-[10px] text-muted-foreground mt-4 block">{review.createdAt.substring(0, 10)}</span>
                        </div>
                    ))
                )}
            </div>

            {userInfo ? (
                <form onSubmit={submitHandler} className="space-y-4 p-6 rounded-xl border bg-card">
                    <h3 className="font-bold">Write a Customer Review</h3>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Rating</label>
                        <select
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                            className="w-full bg-background border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                        >
                            <option value="">Select...</option>
                            <option value="1">1 - Poor</option>
                            <option value="2">2 - Fair</option>
                            <option value="3">3 - Good</option>
                            <option value="4">4 - Very Good</option>
                            <option value="5">5 - Excellent</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Comment</label>
                        <textarea
                            rows="4"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full bg-background border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Share your experience..."
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={loadingReview}
                        className="w-full bg-primary text-primary-foreground h-10 rounded-md font-semibold hover:bg-primary/90 transition-colors"
                    >
                        Submit Review
                    </button>
                </form>
            ) : (
                <div className="p-6 rounded-xl bg-muted/30 text-sm italic">
                    Please <Link to="/login" className="text-primary hover:underline">sign in</Link> to write a review.
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
