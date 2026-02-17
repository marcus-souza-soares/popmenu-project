class AddIndexMenuMenuItems < ActiveRecord::Migration[8.0]
  def up
    add_index :menu_items, :name, unique: true
    add_index :menu_menu_items, [ :menu_id, :menu_item_id ], unique: true
  end

  def down
    remove_index :menu_items, :name
    remove_index :menu_menu_items, [ :menu_id, :menu_item_id ]
  end
end
