
A full-stack application for scheduling interviews using AI to match availability.

## Technologies
- Frontend: React.js with React Hook Form
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- AI: OpenAI API for parsing availability text
- Note: OpenAI parsing is mocked for demo purposes to avoid API costs
- Email: SendGrid for notifications with .ics invites

## Setup
1. Start the server: `cd server && npm start`
2. Start the client: `cd client && npm start`

## Usage
- Submit availability as candidate or interviewer via the form.
- The system parses the text using OpenAI and stores slots.
- Propose interview slots by calling the API.
- Emails with calendar invites are sent automatically.

## API Endpoints
- POST /api/users - Create user
- POST /api/users/:email/availability - Submit availability
- POST /api/schedule/propose - Propose slots

