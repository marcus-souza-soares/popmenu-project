class Api::V1::MenusController < Api::V1::ApplicationController
  before_action :set_restaurant
  before_action :set_menu, only: %i[ show update destroy ]

  def index
    menus = @restaurant.menus.includes(:menu_items)
    render json: menus, each_serializer: Api::V1::MenuSerializer
  end

  def show
    render json: @menu, serializer: Api::V1::MenuSerializer
  end

  def create
    @menu = @restaurant.menus.build(menu_params)

    if @menu.save
      render json: @menu, serializer: Api::V1::MenuSerializer, status: :created
    else
      render json: @menu.errors, status: :unprocessable_entity
    end
  end

  def update
    if @menu.update(menu_params)
      render json: @menu, serializer: Api::V1::MenuSerializer, status: :ok
    else
      render json: @menu.errors, status: :unprocessable_entity
    end
  end

  def destroy
    if @menu.destroy
      render json: { message: "Menu was successfully destroyed." }, status: :ok
    else
      render json: @menu.errors, status: :unprocessable_entity
    end
  end

  private
    def set_restaurant
      super(id: params[:restaurant_id])
    end

    def set_menu
      super(id: params[:id])
    end

    def menu_params
      params.expect(menu: [ :name ])
    end
end
