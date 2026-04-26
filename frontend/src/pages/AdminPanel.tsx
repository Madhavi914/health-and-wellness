import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import AppHeader from "@/components/layout/AppHeader";
import { Shield, Users, Package, BarChart3, Plus, Trash2 } from "lucide-react";

const AdminPanel = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isAdmin, setIsAdmin] = useState(false);
  const [tab, setTab] = useState<"users" | "products" | "workouts" | "stats">("stats");
  
  // Products state
  const [products, setProducts] = useState<any[]>([]);
  const [newProduct, setNewProduct] = useState({ name: "", description: "", price: "", category: "supplements", stock: "10" });
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Stats
  const [stats, setStats] = useState({ users: 0, orders: 0, posts: 0, workouts: 0 });

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    api.get<{ isAdmin: boolean }>("/admin/check").then(({ data }) => {
      if (data?.isAdmin) setIsAdmin(true);
      else { toast({ title: "Access denied", description: "Admin role required.", variant: "destructive" }); navigate("/dashboard"); }
    });
  }, [user]);

  useEffect(() => {
    if (!isAdmin) return;
    api.get<{ profiles: number; orders: number; forumPosts: number; workouts: number }>("/admin/stats").then(({ data }) => {
      if (data) setStats({ users: data.profiles, orders: data.orders, posts: data.forumPosts, workouts: data.workouts });
    });
    api.get<any[]>("/admin/products").then(({ data }) => { if (data && Array.isArray(data)) setProducts(data); });
  }, [isAdmin]);

  const addProduct = async () => {
    if (!newProduct.name || !newProduct.price) return;
    const { error } = await api.post("/admin/products", {
      name: newProduct.name,
      description: newProduct.description || null,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      stock: parseInt(newProduct.stock),
    });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else {
      toast({ title: "Product added!" });
      setNewProduct({ name: "", description: "", price: "", category: "supplements", stock: "10" });
      setShowAddProduct(false);
      const { data } = await api.get<any[]>("/admin/products");
      if (data && Array.isArray(data)) setProducts(data);
    }
  };

  const deleteProduct = async (id: string) => {
    await api.delete(`/admin/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };

  if (loading || !isAdmin) return null;

  const statCards = [
    { label: "Total Users", value: stats.users, icon: Users, color: "text-primary" },
    { label: "Orders", value: stats.orders, icon: Package, color: "text-accent" },
    { label: "Forum Posts", value: stats.posts, icon: BarChart3, color: "text-primary" },
    { label: "Workouts", value: stats.workouts, icon: BarChart3, color: "text-accent" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-foreground flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary" /> Admin Panel
          </h1>
          <p className="text-muted-foreground mt-1">Manage users, content, products, and view analytics.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["stats", "products", "workouts"] as const).map((t) => (
            <Button key={t} variant={tab === t ? "default" : "outline"} size="sm" onClick={() => setTab(t)} className="capitalize">{t}</Button>
          ))}
        </div>

        {tab === "stats" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-6">
                <s.icon className={`w-6 h-6 ${s.color} mb-2`} />
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {tab === "products" && (
          <div>
            <div className="flex justify-end mb-4">
              <Button onClick={() => setShowAddProduct(!showAddProduct)} className="gap-1"><Plus className="w-4 h-4" /> Add Product</Button>
            </div>
            {showAddProduct && (
              <div className="glass-card rounded-2xl p-6 mb-4 space-y-3">
                <Input placeholder="Product name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
                <Textarea placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} />
                <div className="grid grid-cols-3 gap-3">
                  <Input type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} />
                  <Input placeholder="Category" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} />
                  <Input type="number" placeholder="Stock" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} />
                </div>
                <Button onClick={addProduct} className="w-full">Save Product</Button>
              </div>
            )}
            <div className="space-y-2">
              {products.map((p) => (
                <div key={p.id} className="glass-card rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{p.name}</p>
                    <p className="text-sm text-muted-foreground">${p.price} · {p.category} · Stock: {p.stock}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteProduct(p.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "workouts" && (
          <p className="text-center py-8 text-muted-foreground">Workout management coming soon. Use the Workouts page to browse content.</p>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
