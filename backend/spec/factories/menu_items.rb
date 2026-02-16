FactoryBot.define do
  factory :menu_item do
    name { "MyString" }
    description { "MyText" }
    price_in_cents { 1 }
    menu { nil }
  end
end
