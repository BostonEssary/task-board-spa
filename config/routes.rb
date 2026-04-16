Rails.application.routes.draw do
  namespace :api do
    get "board", to: "board#show"
    resources :cards, only: [:show, :update]
    get "ai/stream", to: "ai#stream"
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
