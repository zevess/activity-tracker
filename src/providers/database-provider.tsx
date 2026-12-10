import { StatusMessage } from "@/components/ui/status-message";
import { db } from "@/data/db";
import { seedDatabase } from "@/data/db/seed";
import migrations from "@/drizzle/migrations";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { useDrizzleStudio } from "expo-drizzle-studio-plugin";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  const { success, error } = useMigrations(db, migrations);
  const [isSeeded, setIsSeeded] = useState(false);

  useEffect(() => {
    if (success && !isSeeded) {
      seedDatabase().finally(() => setIsSeeded(true));
    }
  }, [success, isSeeded]);

  const expoDb = useSQLiteContext();
  useDrizzleStudio(expoDb);
  if (error) return <StatusMessage text="Ошибка миграции" />;
  if (!success) return <StatusMessage isLoading />;
  return <>{children}</>;
}
