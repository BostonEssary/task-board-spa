class CreateCards < ActiveRecord::Migration[8.1]
  def change
    create_table :cards do |t|
      t.string :title, null: false
      t.text :description
      t.string :column, default: "todo", null: false

      t.timestamps
    end
  end
end
