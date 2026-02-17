import { Restaurant } from "@/types/models";
import { Link } from "react-router-dom";
import { MapPin, ChefHat, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface RestaurantCardProps {
  restaurant: Restaurant;
  index: number;
}

const RestaurantCard = ({ restaurant, index }: RestaurantCardProps) => {
  const totalItems = new Set(restaurant.menus.flatMap((m) => m.menuItems.map((i) => i.id))).size;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Link
        to={`/restaurant/${restaurant.id}`}
        className="group block rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
              {restaurant.name}
            </h3>
            {restaurant.address ? (
              <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {restaurant.address}
              </div>
            ) : null}
          </div>
          {restaurant.cuisine ? (
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              {restaurant.cuisine}
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
             <BookOpen className="h-4 w-4" />
             <span>{restaurant.menus.length} {restaurant.menus.length === 1 ? "menu" : "menus"}</span>
           </div>
           <div className="flex items-center gap-1.5">
             <ChefHat className="h-4 w-4" />
             <span>{totalItems} items</span>
           </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RestaurantCard;
