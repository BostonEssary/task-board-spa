module Api
  class CardsController < ApplicationController
    def show
      card = Card.find(params[:id])
      render json: {
        card: { id: card.id, title: card.title, description: card.description, column: card.column, subtasks: [] }
      }
    end

    def update
      card = Card.find(params[:id])
      card.update!(column: params[:column])
      render json: {
        card: { id: card.id, title: card.title, description: card.description, column: card.column }
      }
    end
  end
end
