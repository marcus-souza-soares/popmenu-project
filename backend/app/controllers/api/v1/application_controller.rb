# frozen_string_literal: true

class Api::V1::ApplicationController < ActionController::Base

  include Pundit::Authorization

  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  RATE_LIMIT_CONFIG = {
    to: 100,
    within: 1.minute,
    store: Rails.cache,
    by: -> { request.domain },
    with: -> { render json: { error: "Too many requests on domain!, Please try after some time" }, status: :too_many_requests }
  }.freeze

  allow_browser versions: :modern
  protect_from_forgery with: :null_session, if: -> { request.format.json? }
  rate_limit **RATE_LIMIT_CONFIG

  rescue_from ActiveRecord::RecordNotFound, with: :not_found
  rescue_from Pundit::NotAuthorizedError, with: :forbidden

  private
    def set_restaurant(id:)
      @restaurant = Restaurant.find_by(id:)

      if @restaurant.blank?
        render json: { error: "Restaurant not found" }, status: :not_found
      end
    end

    def set_menu(id:)
      @menu = @restaurant.menus.find_by(id:)

      if @menu.blank?
        render json: { error: "Menu not found" }, status: :not_found
      end
    end

    def not_found
      render json: { error: "Not Found" }, status: :not_found
    end

    def forbidden
      render json: { error: "Forbidden" }, status: :forbidden
    end
end
