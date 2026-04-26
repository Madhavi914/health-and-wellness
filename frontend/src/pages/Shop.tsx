import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import AppHeader from "@/components/layout/AppHeader";
import { ShoppingBag, Plus, Minus, ShoppingCart, Package, X } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
  stock: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const Shop = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [showOrders, setShowOrders] = useState(false);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    api.get<Product[]>("/shop/products").then(({ data }) => { if (data && Array.isArray(data)) setProducts(data); });
  }, []);

  useEffect(() => {
    if (!user) return;
    api.get<any[]>("/shop/orders").then(({ data }) => { if (data && Array.isArray(data)) setOrders(data); });
  }, [user]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev.map((i) => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
    toast({ title: `${product.name} added to cart` });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) => prev.map((i) => i.product.id === productId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i).filter((i) => i.quantity > 0));
  };

  const total = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const checkout = async () => {
    if (!user || cart.length === 0) return;
    const items = cart.map((i) => ({ name: i.product.name, quantity: i.quantity, price: i.product.price }));
    const { error } = await api.post("/shop/orders", { total, items });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Order placed! 🎉" });
      setCart([]);
      setShowCart(false);
      const { data } = await api.get<any[]>("/shop/orders");
      if (data && Array.isArray(data)) setOrders(data);
    }
  };

  if (loading) return null;

  const categoryIcons: Record<string, string> = { supplements: "💊", equipment: "🏋️", apparel: "👕", nutrition: "🥗" };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-3xl text-foreground flex items-center gap-3">
              <ShoppingBag className="w-8 h-8 text-primary" /> Wellness Shop
            </h1>
            <p className="text-muted-foreground mt-1">Premium health and wellness products.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowOrders(!showOrders)} className="gap-1">
              <Package className="w-4 h-4" /> Orders
            </Button>
            <Button onClick={() => setShowCart(!showCart)} className="gap-1 relative">
              <ShoppingCart className="w-4 h-4" /> Cart
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">{cart.length}</span>
              )}
            </Button>
          </div>
        </div>

        {/* Cart overlay */}
        {showCart && (
          <div className="glass-card rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg text-foreground">Shopping Cart</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowCart(false)}><X className="w-4 h-4" /></Button>
            </div>
            {cart.length === 0 ? <p className="text-sm text-muted-foreground">Your cart is empty.</p> : (
              <>
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm text-foreground">{item.product.name}</span>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" className="w-7 h-7" onClick={() => updateQuantity(item.product.id, -1)}><Minus className="w-3 h-3" /></Button>
                      <span className="text-sm w-6 text-center text-foreground">{item.quantity}</span>
                      <Button variant="outline" size="icon" className="w-7 h-7" onClick={() => updateQuantity(item.product.id, 1)}><Plus className="w-3 h-3" /></Button>
                      <span className="text-sm font-medium w-16 text-right text-foreground">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
                  <span className="font-semibold text-foreground">Total: ${total.toFixed(2)}</span>
                  <Button onClick={checkout}>Checkout</Button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Orders */}
        {showOrders && (
          <div className="glass-card rounded-2xl p-6 mb-6">
            <h3 className="font-serif text-lg text-foreground mb-4">Order History</h3>
            {orders.length === 0 ? <p className="text-sm text-muted-foreground">No orders yet.</p> : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div key={order.id} className="bg-muted rounded-xl p-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground font-medium">${order.total?.toFixed(2)}</span>
                      <span className="text-muted-foreground capitalize">{order.status}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(order.created_at).toLocaleDateString()}</p>
                    <div className="text-xs text-muted-foreground mt-1">
                      {(order.items as any[])?.map((i: any) => `${i.name} x${i.quantity}`).join(", ")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.id} className="glass-card rounded-2xl overflow-hidden hover-lift">
              <div className="h-32 bg-muted flex items-center justify-center text-4xl">
                {categoryIcons[p.category] || "📦"}
              </div>
              <div className="p-4">
                <span className="text-xs text-muted-foreground capitalize">{p.category}</span>
                <h3 className="font-semibold text-foreground mt-1">{p.name}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{p.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-lg font-bold text-foreground">${p.price.toFixed(2)}</span>
                  <Button size="sm" onClick={() => addToCart(p)} disabled={p.stock <= 0}>
                    {p.stock <= 0 ? "Sold Out" : "Add"}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-16"><p className="text-muted-foreground">No products available yet. Check back soon!</p></div>
        )}
      </main>
    </div>
  );
};

export default Shop;
