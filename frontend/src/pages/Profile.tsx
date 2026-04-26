import { useAuth } from "@/hooks/useAuth";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save, User } from "lucide-react";

const Profile = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    full_name: "",
    age: "",
    gender: "",
    height_cm: "",
    weight_kg: "",
    fitness_goal: "",
  });

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    api.get("/profiles").then(({ data }) => {
      if (data) {
        setForm({
          full_name: data.full_name || "",
          age: data.age?.toString() || "",
          gender: data.gender || "",
          height_cm: data.height_cm?.toString() || "",
          weight_kg: data.weight_kg?.toString() || "",
          fitness_goal: data.fitness_goal || "",
        });
      }
    });
  }, [user]);

  const save = async () => {
    if (!user) return;
    setSaving(true);

    const { error } = await api.put("/profiles", {
      full_name: form.full_name || null,
      age: form.age ? parseInt(form.age) : null,
      gender: form.gender || null,
      height_cm: form.height_cm ? parseFloat(form.height_cm) : null,
      weight_kg: form.weight_kg ? parseFloat(form.weight_kg) : null,
      fitness_goal: form.fitness_goal || null,
    });

    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else toast({ title: "Profile saved!" });

    setSaving(false);
  };

  if (loading) return null;

  return (
    <div className="min-h-screen relative text-white overflow-hidden">

      {/* 🌌 BACKGROUND */}
      <div className="bg-main"></div>
      <div className="bg-glow"></div>

      <div className="container max-w-2xl mx-auto py-10 px-6 relative z-10">

        {/* BACK BUTTON */}
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        {/* PROFILE HEADER */}
        <div className="profile-card mb-8">
          <div className="avatar">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-semibold mt-3">
            {form.full_name || "Your Profile"}
          </h2>
          <p className="text-sm text-gray-400">
            Manage your personal information
          </p>
        </div>

        {/* FORM */}
        <div className="form-card space-y-5">

          <div>
            <Label>Full Name</Label>
            <Input
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="input-dark"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Age</Label>
              <Input
                type="number"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <Label>Gender</Label>
              <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
                <SelectTrigger className="input-dark">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Height (cm)</Label>
              <Input
                type="number"
                value={form.height_cm}
                onChange={(e) => setForm({ ...form, height_cm: e.target.value })}
                className="input-dark"
              />
            </div>

            <div>
              <Label>Weight (kg)</Label>
              <Input
                type="number"
                value={form.weight_kg}
                onChange={(e) => setForm({ ...form, weight_kg: e.target.value })}
                className="input-dark"
              />
            </div>
          </div>

          <div>
            <Label>Fitness Goal</Label>
            <Select value={form.fitness_goal} onValueChange={(v) => setForm({ ...form, fitness_goal: v })}>
              <SelectTrigger className="input-dark">
                <SelectValue placeholder="Select goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight_loss">Weight Loss</SelectItem>
                <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                <SelectItem value="mental_health">Mental Health</SelectItem>
                <SelectItem value="general_fitness">General Fitness</SelectItem>
                <SelectItem value="flexibility">Flexibility</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={save} disabled={saving} className="save-btn w-full">
            <Save className="w-4 h-4 mr-2" />
            {saving ? "Saving..." : "Save Profile"}
          </Button>

        </div>
      </div>

      {/* 🎨 STYLES */}
      <style>{`

        .bg-main {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 30%, rgba(120,0,255,0.3), transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(0,120,255,0.25), transparent 40%),
            linear-gradient(135deg, #0a0a0f, #120018, #0d0d1f);
          z-index: -2;
        }

        .bg-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 70%);
          z-index: -1;
        }

        .profile-card {
          text-align: center;
          padding: 24px;
          border-radius: 20px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .avatar {
          width: 60px;
          height: 60px;
          margin: auto;
          border-radius: 50%;
          background: linear-gradient(135deg, #a855f7, #3b82f6);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .form-card {
          padding: 24px;
          border-radius: 20px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .input-dark {
          background: rgba(255,255,255,0.05) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          color: white !important;
        }

        .save-btn {
          background: linear-gradient(135deg, #a855f7, #3b82f6);
          font-weight: 600;
        }

      `}</style>
    </div>
  );
};

export default Profile;