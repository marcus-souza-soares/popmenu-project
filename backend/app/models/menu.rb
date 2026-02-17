class Menu < ApplicationRecord
  belongs_to :restaurant
  has_many :menu_menu_items, dependent: :destroy
  has_many :menu_items, through: :menu_menu_items
  has_many :direct_menu_items, class_name: "MenuItem", foreign_key: :menu_id, inverse_of: :menu

  before_destroy :reassign_or_destroy_direct_menu_items

  validates :name, presence: true

  private

  def reassign_or_destroy_direct_menu_items
    MenuItem.where(menu_id: id).find_each do |menu_item|
      other_menu = menu_item.menu_menu_items.where.not(menu_id: id).first&.menu
      if other_menu
        menu_item.update_column(:menu_id, other_menu.id)
      else
        menu_item.destroy
      end
    end
  end
end
