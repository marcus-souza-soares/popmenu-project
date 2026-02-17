FactoryBot.define do
  factory :menu_item do
    sequence(:name) { |n| "Menu Item #{n}" }
    price_in_cents { 1299 }
    menu_id { create(:menu).id }
  end
end
