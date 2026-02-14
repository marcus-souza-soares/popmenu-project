import { useParams, Link } from "react-router-dom";
import { mockRestaurants } from "@/data/mockData";
import MenuSection from "@/components/MenuSection";
import AppLayout from "@/components/AppLayout";
import { ArrowLeft, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const RestaurantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const restaurant = mockRestaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-20">
          <h2 className="font-display text-2xl font-bold text-foreground">Restaurant not found</h2>
          <Link to="/" className="mt-4 text-primary hover:underline">
            Back to list
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <div className="mb-8">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">{restaurant.name}</h1>
              <div className="mt-1 flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {restaurant.address}
              </div>
            </div>
            <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              {restaurant.cuisine}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {restaurant.menus.map((menu, i) => (
            <MenuSection key={menu.id} menu={menu} index={i} />
          ))}
        </div>
      </motion.div>
    </AppLayout>
  );
};

export default RestaurantDetail;
