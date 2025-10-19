import { Outlet, NavLink } from "react-router-dom";
import { useThemeStore } from "@/lib/stores/themeStore";
import { Button } from "@/components/ui/Button";

export const BaseLayout = () => {
  const { theme, toggle } = useThemeStore();
  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr]">
      <header className="border-b px-4 h-14 flex items-center gap-4">
        <NavLink to="/dashboard" className="font-bold">App</NavLink>
        <nav className="flex gap-3 text-sm">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
        <div className="ml-auto flex items-center gap-2 text-xs opacity-70">
          <span>{theme}</span>
          <Button variant="ghost" onClick={toggle}>Toggle theme</Button>
        </div>
      </header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
};
