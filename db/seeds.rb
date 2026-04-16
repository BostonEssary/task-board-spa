Card.destroy_all

Card.create!(title: "Design login page", description: "Create wireframes and mockups for the login page", column: "todo")
Card.create!(title: "Write API docs", description: "Document all REST API endpoints", column: "todo")
Card.create!(title: "Build search feature", description: "Implement full-text search across tasks", column: "in_progress")
Card.create!(title: "Fix nav bug", description: "Navigation breaks on mobile viewport", column: "in_progress")
Card.create!(title: "Set up CI pipeline", description: "Configure GitHub Actions for automated testing", column: "done")
Card.create!(title: "Create user model", description: "Set up user model with validations", column: "done")
