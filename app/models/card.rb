class Card < ApplicationRecord
  validates :title, presence: true
  validates :column, inclusion: { in: %w[todo in_progress done] }
end
