import { useState } from "react";
import { authApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Leaf, ArrowLeft } from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await authApi.signIn(email, password);
        if (error) {
          toast({ title: "Error", description: error.message, variant: "destructive" });
        } else if (data) {
          navigate("/dashboard");
        }
      } else {
        const { data, error } = await authApi.signUp(email, password, fullName);
        if (error) {
          toast({ title: "Error", description: error.message, variant: "destructive" });
        } else if (data) {
          toast({ title: "Account created!", description: "You can now sign in." });
          setIsLogin(true);
        }
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  // 🔥 COMMON INPUT STYLE (reuse everywhere)
  const inputStyle = {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "white",
    marginBottom: "12px",
    WebkitTextFillColor: "white" as any, // fixes password white issue
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "linear-gradient(135deg, #020617, #0f172a, #064e3b)",
        color: "white",
      }}
    >
      <div style={{ width: "100%", maxWidth: "400px" }}>
        
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "#cbd5f5",
            marginBottom: "20px",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        >
          <ArrowLeft size={16} /> Back to home
        </button>

        {/* Card */}
        <div
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "16px",
            padding: "24px",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "linear-gradient(to right, #4ade80, #3b82f6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Leaf size={18} color="white" />
            </div>
            <span style={{ fontSize: "18px", fontWeight: 600 }}>VitalFlow</span>
          </div>

          {/* Heading */}
          <h2 style={{ fontSize: "22px", marginBottom: "6px" }}>
            {isLogin ? "Welcome back" : "Start your journey"}
          </h2>
          <p style={{ color: "#cbd5e1", marginBottom: "16px" }}>
            {isLogin ? "Sign in to your dashboard" : "Create your account"}
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            
            {!isLogin && (
              <>
                <Label style={{ color: "#cbd5e1" }}>Full Name</Label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  required
                  style={inputStyle}
                />
              </>
            )}

            <Label style={{ color: "#cbd5e1" }}>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              style={inputStyle}
            />

            <Label style={{ color: "#cbd5e1" }}>Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              style={inputStyle}
            />

            {/* Button */}
            <Button
              type="submit"
              className="w-full"
              style={{
                background: "linear-gradient(to right, #4ade80, #3b82f6)",
                color: "white",
              }}
              disabled={loading}
            >
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          {/* Toggle */}
          <p style={{ marginTop: "16px", textAlign: "center", color: "#94a3b8" }}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <span
              onClick={() => setIsLogin(!isLogin)}
              style={{ color: "#60a5fa", cursor: "pointer" }}
            >
              {isLogin ? "Sign up" : "Sign in"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;