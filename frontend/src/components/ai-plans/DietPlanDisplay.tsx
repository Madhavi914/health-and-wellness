import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, RefreshCw, Utensils } from "lucide-react";
import MacroProgressBar from "./MacroProgressBar";

interface DietPlanDisplayProps {
  plan: any;
  onRegenerate: () => void;
  loading: boolean;
}

const DietPlanDisplay = ({ plan, onRegenerate, loading }: DietPlanDisplayProps) => {
  const [expandedDay, setExpandedDay] = useState<number>(0);
  const content = plan.plan_content;

  if (!content?.days) return null;

  const macroTargets = content.macro_targets || {
    calories: content.daily_calories || content.days?.[0]?.daily_totals?.calories || 2000,
    protein_g: content.days?.[0]?.daily_totals?.protein_g || 150,
    carbs_g: content.days?.[0]?.daily_totals?.carbs_g || 200,
    fat_g: content.days?.[0]?.daily_totals?.fat_g || 65,
  };

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* Header with calorie target */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-serif text-xl text-foreground">{content.title || "Your Meal Plan"}</h3>
            <p className="text-sm text-muted-foreground mt-0.5">7-day personalized macro plan</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-primary">{macroTargets.calories}</span>
            <p className="text-xs text-muted-foreground">kcal / day</p>
          </div>
        </div>
        <div className="grid gap-3">
          <MacroProgressBar label="Protein" current={macroTargets.protein_g} target={macroTargets.protein_g} unit="g" color="hsl(var(--primary))" />
          <MacroProgressBar label="Carbs" current={macroTargets.carbs_g} target={macroTargets.carbs_g} unit="g" color="hsl(var(--accent))" />
          <MacroProgressBar label="Fat" current={macroTargets.fat_g} target={macroTargets.fat_g} unit="g" color="hsl(var(--sage))" />
        </div>
      </div>

      {/* Day cards */}
      <div className="space-y-3">
        {content.days.map((day: any, i: number) => {
          const isOpen = expandedDay === i;
          return (
            <div key={i} className="glass-card rounded-2xl overflow-hidden">
              <button
                onClick={() => setExpandedDay(isOpen ? -1 : i)}
                className="w-full p-4 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{day.day}</p>
                    {day.daily_totals && (
                      <p className="text-xs text-muted-foreground">
                        {day.daily_totals.calories} kcal · P:{day.daily_totals.protein_g}g · C:{day.daily_totals.carbs_g}g · F:{day.daily_totals.fat_g}g
                      </p>
                    )}
                  </div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">
                  {day.meals?.map((meal: any, j: number) => (
                    <div key={j} className="bg-muted/60 rounded-xl p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Utensils className="w-3.5 h-3.5 text-accent" />
                          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{meal.meal}</span>
                        </div>
                        <span className="text-xs font-medium text-primary">{meal.calories} kcal</span>
                      </div>
                      <p className="font-medium text-foreground mb-2">{meal.recipe_name}</p>

                      <div className="flex gap-3 text-xs text-muted-foreground mb-3">
                        {meal.protein_g != null && <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full">P: {meal.protein_g}g</span>}
                        {meal.carbs_g != null && <span className="bg-accent/10 text-accent px-2 py-0.5 rounded-full">C: {meal.carbs_g}g</span>}
                        {meal.fat_g != null && <span className="bg-muted-foreground/10 px-2 py-0.5 rounded-full">F: {meal.fat_g}g</span>}
                      </div>

                      {meal.ingredients?.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-medium text-foreground mb-1.5">Ingredients</p>
                          <div className="flex flex-wrap gap-1">
                            {meal.ingredients.map((ing: any, k: number) => (
                              <span key={k} className="text-xs bg-background rounded-md px-2 py-0.5 text-muted-foreground border border-border/50">
                                {ing.amount} {ing.item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {meal.instructions?.length > 0 && (
                        <div className="mb-2">
                          <p className="text-xs font-medium text-foreground mb-1.5">Instructions</p>
                          <ol className="text-xs text-muted-foreground list-decimal list-inside space-y-1">
                            {meal.instructions.map((step: string, k: number) => (
                              <li key={k}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {meal.tips && <p className="text-xs text-accent italic mt-2">💡 {meal.tips}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Grocery List */}
      {content.grocery_list?.length > 0 && (
        <div className="glass-card rounded-2xl p-5">
          <h4 className="font-serif text-lg text-foreground mb-3">🛒 Weekly Grocery List</h4>
          <div className="flex flex-wrap gap-1.5">
            {content.grocery_list.map((item: string, i: number) => (
              <span key={i} className="text-xs bg-muted rounded-lg px-3 py-1.5 text-foreground border border-border/30">{item}</span>
            ))}
          </div>
        </div>
      )}

      {content.notes && <p className="text-sm text-muted-foreground italic px-1">💡 {content.notes}</p>}

      <Button variant="outline" onClick={onRegenerate} disabled={loading} className="w-full gap-2">
        <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
        Regenerate Plan
      </Button>
    </div>
  );
};

export default DietPlanDisplay;
