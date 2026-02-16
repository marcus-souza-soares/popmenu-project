# frozen_string_literal: true

module Api
  module V1
    class RestaurantSerializer < ActiveModel::Serializer
      attributes :id, :name

      has_many :menus, serializer: Api::V1::MenuSerializer
    end
  end
end
