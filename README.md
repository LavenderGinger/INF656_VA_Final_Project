Pet Profile Organizer:

Links:
Backend URL: https://inf656-va-final-project.onrender.com/api/v1/pets
Frontend URL: https://inf656-va-final-project-1.onrender.com/

Project structure:
'final_project' folder = Frontend
'server folder' = Backend

Features:
- Add, edit, delete, and view pets.
- Lists pets on a dashboard, search option available
- Form validation
- User friendly error messages

Setup instructions:
- Download the code.
- Use 'cd server', 'npm install', and create a '.env' file, then 'npm start'
- .env:
MONGODB_USERNAME
MONGODB_PASSWORD
MONGODB_URI (I used the legacy URL string)
CLIENT_ORIGIN

Validating data:
Enter pet data in the form, but leave either the name or the petType empty. The field should show an error and not send the request.

Error handler:
- Use a pet URL that doesn't exist or
- Stop the backend from running and reload.

Testing:
Frontend - 'ng test' (I used Firefox to run the tests)
Backend - 'npm test'
