import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Activity } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const BmiCalculator = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; bmr: number; category: string; calories: number } | null>(null);

  const calculate = async () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || !user) return;

    const bmi = w / ((h / 100) ** 2);
    const bmr = 10 * w + 6.25 * h - 5 * 25 + 5;
    const category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
    const calories = Math.round(bmr * 1.55);

    setResult({ bmi: Math.round(bmi * 10) / 10, bmr: Math.round(bmr), category, calories });

    const { error } = await api.post("/dashboard/bmi", {
      height_cm: h, weight_kg: w,
      bmi: Math.round(bmi * 10) / 10, bmr: Math.round(bmr),
    });
    if (error) toast({ title: "Error saving", description: error.message, variant: "destructive" });
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Activity className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-serif text-lg text-foreground">{t("bmi.title")}</h3>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div><Label>{t("bmi.height")}</Label><Input type="number" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="170" /></div>
        <div><Label>{t("bmi.weight")}</Label><Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="70" /></div>
      </div>
      <Button onClick={calculate} className="w-full mb-4">{t("bmi.calculate")}</Button>
      {result && (
        <div className="bg-muted rounded-xl p-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">BMI</span><span className="font-semibold text-foreground">{result.bmi}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">{t("bmi.category")}</span><span className="font-semibold text-foreground">{result.category}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">BMR</span><span className="font-semibold text-foreground">{result.bmr} kcal</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">{t("bmi.dailyCalories")}</span><span className="font-semibold text-foreground">{result.calories} kcal</span></div>
        </div>
      )}
    </div>
  );
};

export default BmiCalculator;
