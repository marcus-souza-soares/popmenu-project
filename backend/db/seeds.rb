return if Rails.env.production?

puts "🌱 Seeding database..."

MenuMenuItem.destroy_all
MenuItem.destroy_all
Menu.destroy_all
Restaurant.destroy_all

puts "Creating restaurants..."

tasty_bites = Restaurant.create!(name: "Tasty Bites")
ocean_grill = Restaurant.create!(name: "Ocean Grill & Bar")
bella_italia = Restaurant.create!(name: "Bella Italia")

puts "✅ Created #{Restaurant.count} restaurants"

puts "Creating menus for Tasty Bites..."
tb_breakfast = tasty_bites.menus.create!(name: "Breakfast Menu")
tb_lunch = tasty_bites.menus.create!(name: "Lunch Menu")
tb_dinner = tasty_bites.menus.create!(name: "Dinner Menu")
tb_kids = tasty_bites.menus.create!(name: "Kids Menu")

og_lunch = ocean_grill.menus.create!(name: "Lunch Specials")
og_dinner = ocean_grill.menus.create!(name: "Dinner Menu")
og_drinks = ocean_grill.menus.create!(name: "Drinks & Cocktails")

bi_lunch = bella_italia.menus.create!(name: "Pranzo (Lunch)")
bi_dinner = bella_italia.menus.create!(name: "Cena (Dinner)")
bi_desserts = bella_italia.menus.create!(name: "Dolci (Desserts)")

puts "✅ Created #{Menu.count} menus"

puts "Creating menu items..."

# Breakfast Items (menu_id: tb_breakfast)
pancakes = MenuItem.create!(name: "Buttermilk Pancakes", price_in_cents: 899, menu_id: tb_breakfast.id)
french_toast = MenuItem.create!(name: "French Toast", price_in_cents: 949, menu_id: tb_breakfast.id)
eggs_benedict = MenuItem.create!(name: "Eggs Benedict", price_in_cents: 1299, menu_id: tb_breakfast.id)
omelette = MenuItem.create!(name: "Veggie Omelette", price_in_cents: 1099, menu_id: tb_breakfast.id)
breakfast_burrito = MenuItem.create!(name: "Breakfast Burrito", price_in_cents: 1199, menu_id: tb_breakfast.id)

# Lunch/Dinner Items (menu_id: tb_lunch)
burger = MenuItem.create!(name: "Classic Burger", price_in_cents: 1299, menu_id: tb_lunch.id)
cheeseburger = MenuItem.create!(name: "Bacon Cheeseburger", price_in_cents: 1499, menu_id: tb_lunch.id)
caesar_salad = MenuItem.create!(name: "Caesar Salad", price_in_cents: 899, menu_id: tb_lunch.id)
grilled_chicken = MenuItem.create!(name: "Grilled Chicken Breast", price_in_cents: 1599, menu_id: tb_lunch.id)
fish_chips = MenuItem.create!(name: "Fish & Chips", price_in_cents: 1399, menu_id: tb_lunch.id)
ribeye_steak = MenuItem.create!(name: "Ribeye Steak", price_in_cents: 2899, menu_id: tb_dinner.id)

# Seafood Items
grilled_salmon = MenuItem.create!(name: "Grilled Salmon", price_in_cents: 2199, menu_id: og_lunch.id)
shrimp_scampi = MenuItem.create!(name: "Shrimp Scampi", price_in_cents: 1899, menu_id: og_dinner.id)
lobster_tail = MenuItem.create!(name: "Lobster Tail", price_in_cents: 3499, menu_id: og_dinner.id)
fish_tacos = MenuItem.create!(name: "Fish Tacos", price_in_cents: 1299, menu_id: tb_lunch.id)
clam_chowder = MenuItem.create!(name: "New England Clam Chowder", price_in_cents: 799, menu_id: og_lunch.id)

# Italian Items
margherita_pizza = MenuItem.create!(name: "Margherita Pizza", price_in_cents: 1499, menu_id: bi_lunch.id)
pepperoni_pizza = MenuItem.create!(name: "Pepperoni Pizza", price_in_cents: 1699, menu_id: bi_lunch.id)
spaghetti_carbonara = MenuItem.create!(name: "Spaghetti Carbonara", price_in_cents: 1599, menu_id: bi_lunch.id)
fettuccine_alfredo = MenuItem.create!(name: "Fettuccine Alfredo", price_in_cents: 1499, menu_id: bi_dinner.id)
lasagna = MenuItem.create!(name: "Homemade Lasagna", price_in_cents: 1799, menu_id: bi_dinner.id)
risotto = MenuItem.create!(name: "Mushroom Risotto", price_in_cents: 1699, menu_id: bi_dinner.id)
caprese_salad = MenuItem.create!(name: "Caprese Salad", price_in_cents: 999, menu_id: bi_lunch.id)

# Desserts
tiramisu = MenuItem.create!(name: "Tiramisu", price_in_cents: 799, menu_id: bi_desserts.id)
cheesecake = MenuItem.create!(name: "New York Cheesecake", price_in_cents: 699, menu_id: tb_dinner.id)
gelato = MenuItem.create!(name: "Gelato", price_in_cents: 599, menu_id: bi_desserts.id)
brownie = MenuItem.create!(name: "Chocolate Brownie", price_in_cents: 649, menu_id: tb_dinner.id)

# Drinks
coffee = MenuItem.create!(name: "Coffee", price_in_cents: 299, menu_id: tb_breakfast.id)
lemonade = MenuItem.create!(name: "Fresh Lemonade", price_in_cents: 399, menu_id: tb_lunch.id)
mojito = MenuItem.create!(name: "Mojito", price_in_cents: 899, menu_id: og_drinks.id)
margarita = MenuItem.create!(name: "Margarita", price_in_cents: 999, menu_id: og_drinks.id)
wine_red = MenuItem.create!(name: "House Red Wine", price_in_cents: 799, menu_id: og_drinks.id)
wine_white = MenuItem.create!(name: "House White Wine", price_in_cents: 799, menu_id: og_drinks.id)

# Kids Items
kids_burger = MenuItem.create!(name: "Kids Burger", price_in_cents: 699, menu_id: tb_kids.id)
kids_pasta = MenuItem.create!(name: "Kids Pasta", price_in_cents: 599, menu_id: tb_kids.id)
chicken_nuggets = MenuItem.create!(name: "Chicken Nuggets", price_in_cents: 649, menu_id: tb_kids.id)
grilled_cheese = MenuItem.create!(name: "Grilled Cheese Sandwich", price_in_cents: 549, menu_id: tb_kids.id)

puts "✅ Created #{MenuItem.count} menu items"

puts "Assigning items to menus..."

# Tasty Bites - Breakfast Menu
MenuMenuItem.create!(menu: tb_breakfast, menu_item: pancakes)
MenuMenuItem.create!(menu: tb_breakfast, menu_item: french_toast)
MenuMenuItem.create!(menu: tb_breakfast, menu_item: eggs_benedict)
MenuMenuItem.create!(menu: tb_breakfast, menu_item: omelette)
MenuMenuItem.create!(menu: tb_breakfast, menu_item: breakfast_burrito)
MenuMenuItem.create!(menu: tb_breakfast, menu_item: coffee)

# Tasty Bites - Lunch Menu
MenuMenuItem.create!(menu: tb_lunch, menu_item: burger)
MenuMenuItem.create!(menu: tb_lunch, menu_item: cheeseburger)
MenuMenuItem.create!(menu: tb_lunch, menu_item: caesar_salad)
MenuMenuItem.create!(menu: tb_lunch, menu_item: grilled_chicken)
MenuMenuItem.create!(menu: tb_lunch, menu_item: fish_chips)
MenuMenuItem.create!(menu: tb_lunch, menu_item: fish_tacos)
MenuMenuItem.create!(menu: tb_lunch, menu_item: lemonade)

# Tasty Bites - Dinner Menu (reusing some lunch items + adding premium items)
MenuMenuItem.create!(menu: tb_dinner, menu_item: burger)
MenuMenuItem.create!(menu: tb_dinner, menu_item: cheeseburger)
MenuMenuItem.create!(menu: tb_dinner, menu_item: grilled_chicken)
MenuMenuItem.create!(menu: tb_dinner, menu_item: ribeye_steak)
MenuMenuItem.create!(menu: tb_dinner, menu_item: grilled_salmon)
MenuMenuItem.create!(menu: tb_dinner, menu_item: caesar_salad)
MenuMenuItem.create!(menu: tb_dinner, menu_item: cheesecake)
MenuMenuItem.create!(menu: tb_dinner, menu_item: brownie)

MenuMenuItem.create!(menu: tb_kids, menu_item: kids_burger)
MenuMenuItem.create!(menu: tb_kids, menu_item: kids_pasta)
MenuMenuItem.create!(menu: tb_kids, menu_item: chicken_nuggets)
MenuMenuItem.create!(menu: tb_kids, menu_item: grilled_cheese)
MenuMenuItem.create!(menu: tb_kids, menu_item: lemonade)

MenuMenuItem.create!(menu: og_lunch, menu_item: fish_tacos)
MenuMenuItem.create!(menu: og_lunch, menu_item: caesar_salad)
MenuMenuItem.create!(menu: og_lunch, menu_item: clam_chowder)
MenuMenuItem.create!(menu: og_lunch, menu_item: fish_chips)
MenuMenuItem.create!(menu: og_lunch, menu_item: grilled_salmon)
MenuMenuItem.create!(menu: og_lunch, menu_item: lemonade)

MenuMenuItem.create!(menu: og_dinner, menu_item: grilled_salmon)
MenuMenuItem.create!(menu: og_dinner, menu_item: shrimp_scampi)
MenuMenuItem.create!(menu: og_dinner, menu_item: lobster_tail)
MenuMenuItem.create!(menu: og_dinner, menu_item: ribeye_steak)
MenuMenuItem.create!(menu: og_dinner, menu_item: clam_chowder)
MenuMenuItem.create!(menu: og_dinner, menu_item: caesar_salad)
MenuMenuItem.create!(menu: og_dinner, menu_item: cheesecake)

MenuMenuItem.create!(menu: og_drinks, menu_item: mojito)
MenuMenuItem.create!(menu: og_drinks, menu_item: margarita)
MenuMenuItem.create!(menu: og_drinks, menu_item: wine_red)
MenuMenuItem.create!(menu: og_drinks, menu_item: wine_white)
MenuMenuItem.create!(menu: og_drinks, menu_item: lemonade)
MenuMenuItem.create!(menu: og_drinks, menu_item: coffee)

MenuMenuItem.create!(menu: bi_lunch, menu_item: margherita_pizza)
MenuMenuItem.create!(menu: bi_lunch, menu_item: pepperoni_pizza)
MenuMenuItem.create!(menu: bi_lunch, menu_item: spaghetti_carbonara)
MenuMenuItem.create!(menu: bi_lunch, menu_item: caprese_salad)
MenuMenuItem.create!(menu: bi_lunch, menu_item: coffee)

MenuMenuItem.create!(menu: bi_dinner, menu_item: margherita_pizza)
MenuMenuItem.create!(menu: bi_dinner, menu_item: pepperoni_pizza)
MenuMenuItem.create!(menu: bi_dinner, menu_item: spaghetti_carbonara)
MenuMenuItem.create!(menu: bi_dinner, menu_item: fettuccine_alfredo)
MenuMenuItem.create!(menu: bi_dinner, menu_item: lasagna)
MenuMenuItem.create!(menu: bi_dinner, menu_item: risotto)
MenuMenuItem.create!(menu: bi_dinner, menu_item: caprese_salad)
MenuMenuItem.create!(menu: bi_dinner, menu_item: wine_red)
MenuMenuItem.create!(menu: bi_dinner, menu_item: wine_white)

MenuMenuItem.create!(menu: bi_desserts, menu_item: tiramisu)
MenuMenuItem.create!(menu: bi_desserts, menu_item: gelato)
MenuMenuItem.create!(menu: bi_desserts, menu_item: cheesecake)
MenuMenuItem.create!(menu: bi_desserts, menu_item: coffee)

puts "✅ Created #{MenuMenuItem.count} menu assignments"

puts "\n🎉 Seeding completed successfully!"
puts "\n📊 Summary:"
puts "  • #{Restaurant.count} restaurants"
puts "  • #{Menu.count} menus"
puts "  • #{MenuItem.count} unique menu items"
puts "  • #{MenuMenuItem.count} menu item placements"

puts "\n🍽️  Restaurants:"
Restaurant.all.each do |restaurant|
  puts "\n  #{restaurant.name}"
  restaurant.menus.each do |menu|
    puts "    └─ #{menu.name} (#{menu.menu_items.count} items)"
  end
end

puts "\n✨ Example of item reusability:"
shared_items = MenuItem.joins(:menu_menu_items).group("menu_items.id").having("COUNT(menu_menu_items.id) > 1")
puts "  #{shared_items.count} items appear on multiple menus:"
shared_items.limit(5).each do |item|
  menu_count = item.menus.count
  puts "    • '#{item.name}' appears on #{menu_count} menus"
end

puts "\n🚀 Ready to go! Try accessing:"
puts "  • http://localhost:3000/restaurants"
puts "  • http://localhost:3000/restaurants.json"
