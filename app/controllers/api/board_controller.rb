module Api
  class BoardController < ApplicationController
    def show
      cards = Card.all.group_by(&:column)
      render json: {
        columns: {
          todo: serialize_cards(cards["todo"]),
          in_progress: serialize_cards(cards["in_progress"]),
          done: serialize_cards(cards["done"])
        }
      }
    end

    private

    def serialize_cards(cards)
      (cards || []).map { |c| { id: c.id, title: c.title, description: c.description, column: c.column } }
    end
  end
end
