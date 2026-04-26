import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, LogOut, User, LayoutDashboard, Dumbbell, Brain, Users, Calendar, Gamepad2, Trophy, ShoppingBag } from "lucide-react";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/ai-plans", icon: Brain, label: "AI Plans" },
  { to: "/workouts", icon: Dumbbell, label: "Workouts" },
  { to: "/community", icon: Users, label: "Community" },
  { to: "/appointments", icon: Calendar, label: "Appointments" },
  { to: "/mind-games", icon: Gamepad2, label: "Mind Games" },
  { to: "/leaderboard", icon: Trophy, label: "Leaderboard" },
  { to: "/shop", icon: ShoppingBag, label: "Shop" },
];

const AppHeader = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-serif text-xl text-foreground hidden sm:inline">VitalFlow</span>
        </Link>

        <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide mx-4">
          {navItems.map((item) => (
            <Link key={item.to} to={item.to}>
              <Button
                variant={location.pathname === item.to ? "secondary" : "ghost"}
                size="sm"
                className="shrink-0 text-xs gap-1.5"
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden lg:inline">{item.label}</span>
              </Button>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Link to="/profile">
            <Button variant="ghost" size="icon"><User className="w-5 h-5" /></Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={() => { signOut(); navigate("/"); }}>
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
