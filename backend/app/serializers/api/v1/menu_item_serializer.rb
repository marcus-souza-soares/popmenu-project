# frozen_string_literal: true

module Api
  module V1
    class MenuItemSerializer < ActiveModel::Serializer
      attributes :id, :name, :description, :price_in_cents
    end
  end
end
