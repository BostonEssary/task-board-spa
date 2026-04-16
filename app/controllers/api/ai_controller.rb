module Api
  class AiController < ActionController::Base
    include ActionController::Live

    WORDS = %w[Analyze Review Create Test Validate Document Implement Refactor Debug Deploy Monitor Optimize Research Design Integrate].freeze

    def stream
      response.headers["Content-Type"] = "text/event-stream"
      response.headers["Cache-Control"] = "no-cache"
      response.headers["X-Accel-Buffering"] = "no"
      response.headers["Access-Control-Allow-Origin"] = "http://localhost:5173"

      15.times do
        word = WORDS.sample
        response.stream.write("data: #{word}\n\n")
        sleep 0.3
      end

      response.stream.write("event: done\ndata: complete\n\n")
    rescue ActionController::Live::ClientDisconnected
      # Client disconnected
    ensure
      response.stream.close
    end
  end
end
