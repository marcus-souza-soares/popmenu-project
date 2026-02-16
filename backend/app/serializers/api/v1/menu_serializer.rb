# frozen_string_literal: true

module Api
  module V1
    class MenuSerializer < ActiveModel::Serializer
      attributes :id, :name

      has_many :menu_items, serializer: Api::V1::MenuItemSerializer
    end
  end
end
