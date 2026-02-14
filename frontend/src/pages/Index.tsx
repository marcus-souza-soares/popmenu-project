import { mockRestaurants } from "@/data/mockData";
import RestaurantCard from "@/components/RestaurantCard";
import AppLayout from "@/components/AppLayout";
import { motion } from "framer-motion";

const Index = () => {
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockRestaurants.map((restaurant, i) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} index={i} />
          ))}
        </div>
      </motion.div>
    </AppLayout>
  );
};

export default Index;
