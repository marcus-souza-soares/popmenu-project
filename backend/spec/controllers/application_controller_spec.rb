require "rails_helper"

RSpec.describe Api::V1::ApplicationController, type: :controller do
  describe "rate limiting configuration" do
    it "has rate limit configured with correct parameters" do
      expect(Api::V1::ApplicationController::RATE_LIMIT_CONFIG[:to]).to eq(100)
      expect(Api::V1::ApplicationController::RATE_LIMIT_CONFIG[:within]).to eq(1.minute)
      expect(Api::V1::ApplicationController::RATE_LIMIT_CONFIG[:store]).to eq(Rails.cache)
    end
  end
end
