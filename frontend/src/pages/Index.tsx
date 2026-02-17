import { useState, useEffect } from "react";
import { fetchRestaurants } from "@/lib/api";
import RestaurantCard from "@/components/RestaurantCard";
import AppLayout from "@/components/AppLayout";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { Restaurant } from "@/types/models";

const Index = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchRestaurants()
      .then(setRestaurants)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground">Restaurants</h1>
          <p className="mt-1 text-muted-foreground">
            Manage menus and items for your restaurants
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <p className="py-20 text-center text-destructive">{error}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((restaurant, i) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} index={i} />
            ))}
          </div>
        )}
      </motion.div>
    </AppLayout>
  );
};

export default Index;
