import { apps } from "@/lib/apps";
import AppTile from "@/components/AppTile";

export default function AppGrid() {
  return (
    <div className="grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-4 md:grid-cols-6 md:gap-x-10">
      {apps.map((app) => (
        <AppTile key={app.name} {...app} />
      ))}
    </div>
  );
}
