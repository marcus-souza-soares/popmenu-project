class Api::V1::RestaurantsController < Api::V1::ApplicationController
  before_action :set_restaurant, only: %i[ show edit update destroy ]

  def index
    restaurants = Restaurant.all.includes(menus: :menu_items)
    render json: restaurants, each_serializer: Api::V1::RestaurantSerializer
  end

  def show
    render json: @restaurant, serializer: Api::V1::RestaurantSerializer
  end

  def new
    @restaurant = Restaurant.new
  end

  def edit
  end

  def create
    @restaurant = Restaurant.new(restaurant_params)

    if @restaurant.save
      render json: @restaurant, serializer: Api::V1::RestaurantSerializer, status: :created
    else
      render json: @restaurant.errors, status: :unprocessable_entity
    end
  end

  def update
    if @restaurant.update(restaurant_params)
      render json: @restaurant, serializer: Api::V1::RestaurantSerializer, status: :ok
    else
      render json: @restaurant.errors, status: :unprocessable_entity
    end
  end

  def destroy
    if @restaurant.destroy
      render json: { message: "Restaurant was successfully destroyed." }, status: :ok
    else
      respond_to do |format|
        render json: @restaurant.errors, status: :unprocessable_entity
      end
    end
  end

  private
    def set_restaurant
      super(id: params[:id])
    end

    def restaurant_params
      params.expect(restaurant: [ :name ])
    end
end
