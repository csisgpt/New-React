import { useThemeStore } from "@/lib/stores/themeStore";
import { Button } from "@/components/ui/Button";

export default function SettingsPage() {
  const { theme, toggle } = useThemeStore();
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="flex items-center gap-3">
        <span>Theme: {theme}</span>
        <Button variant="ghost" onClick={toggle}>Toggle</Button>
      </div>
    </div>
  );
}
