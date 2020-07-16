ChatGPT said:

# Tic Tac Toe Online

## Overview
Tic Tac Toe Online is a web-based multiplayer Tic Tac Toe game built with Python, Starlette, WebSockets, and Uvicorn. Players can log in, create games, join online games, view top scores, and track their personal stats in real time.

## Features
- Real-time multiplayer gameplay with WebSockets
- User authentication (signup, login, logout)
- List of online players
- Create and join games
- Top 10 leaderboard
- Personal statistics tracking
- Responsive and interactive UI

## Requirements
- Python >= 3.10
- Starlette
- WebSockets
- Uvicorn

## Installation

### Using pip
```
 pip install -r requirements.txt uvicorn main:app --reload 
```
### Using Docker
```
 docker-compose build docker-compose up 
```
or
```
 docker-compose up --build 
```
## Environment Variables
Update the following environment variables as needed:
```
 SECRET_KEY=123321 
 DEBUG=1 
 CORS_ALLOWED_HOSTS=http://127.0.0.1:8000 
```
## Game UI
- Login, Signup, Logout buttons
- Online users display
- Buttons for Top 10 leaderboard and My Stats
- New game creation button
- List of active games
- Tic Tac Toe game board with interactive cells
- Game status display
- Quit game button
- Modal dialogs for login, signup, Top 10, and My Stats

## Running the App
- Start the server (pip or Docker)
- Open the browser at http://127.0.0.1:8000
- Signup or login
- Create a new game or join an existing one
- Play and track your stats

## File Structure
- main.py - App entry point
- uv.toml / uv.lock - Dependency management
- static/ - CSS and JS files (style.css, script.js, modals.js)
- templates/ - HTML templates
- docker-compose.yml - Docker setup
- requirements.txt - Python dependencies
