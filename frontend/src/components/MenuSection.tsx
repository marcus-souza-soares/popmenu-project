import { Menu } from "@/types/models";
import { ChefHat, Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface MenuSectionProps {
  menu: Menu;
  index: number;
}

const MenuSection = ({ menu, index }: MenuSectionProps) => {
  const [expanded, setExpanded] = useState(true);
  const categories = [...new Set(menu.menuItems.map((i) => i.category).filter(Boolean))];
  const fallbackCategories = categories.length > 0 ? categories : ["Items"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="rounded-xl border bg-card overflow-hidden"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
      >
        <div>
          <h3 className="font-display text-lg font-semibold text-card-foreground">{menu.name}</h3>
          {menu.description ? (
            <p className="mt-0.5 text-sm text-muted-foreground">{menu.description}</p>
          ) : null}
        </div>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
           <ChefHat className="h-4 w-4" />
           {menu.menuItems.length} items
         </span>
      </button>

      {expanded && (
        <div className="border-t px-5 pb-5">
          {fallbackCategories.map((category) => (
            <div key={category} className="mt-4">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {category}
              </h4>
              <div className="space-y-2">
                {menu.menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-start justify-between rounded-lg p-3 transition-colors",
                        item.available !== false ? "bg-muted/40" : "bg-muted/20 opacity-60"
                      )}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-card-foreground">{item.name}</span>
                          {item.available === false ? (
                            <X className="h-3.5 w-3.5 text-destructive" />
                          ) : (
                            <Check className="h-3.5 w-3.5 text-success" />
                          )}
                        </div>
                        <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <span className="ml-4 font-semibold text-primary whitespace-nowrap">
                        R$ {item.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default MenuSection;
