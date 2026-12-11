# Movie-Ticket-Booking

The Movie Ticket Booking Backend is a Node.js and Express.js application with MongoDB. It allows users to view movies, check available showtimes, and book tickets. It validates booking details, generates unique confirmation codes, and stores booking information securely. It also supports optional payment simulation and seat capacity management.

This project is about building a backend system for a Movie Ticket Booking Application. It allows users to view available movies, select showtimes, and book tickets. The backend manages movie information, booking details, and booking confirmations.

## There are two main roles in this application:
1. Admin
   
The admin manages movie information.
- Adds new movies.
- Provides movie descriptions and duration.
- Adds available show dates and times.
- Specifies the theater or screen name.
- Manages movie information using Postman or MongoDB Compass.
No separate admin user interface is required.

2. User
   
The user books movie tickets through a frontend application.
- Views all available movies.
- Selects a particular movie.
- Checks available showtimes.
- Selects a preferred showtime.
- Enters their name and email address.
- Selects the number of tickets.
- Confirms the booking.
- Receives a unique booking confirmation code.
No user login or registration is required.

## Screenshots  

### Postman- Add movie details
![Add movie](postman1.png)

### Postman- Sucess msg after adding
![Success](postman2.png)

### Home
![Home](home.png)

### Seat booking
![Seat](seat.png)

### Success
![Success](success.png)

## Check this out

**[Demo link]([https://jasnafathim.github.io/Digital-Clock/](https://jasnafathim.github.io/Movie-Ticket-Booking/))** 

## Tools and Technologies required

- **Node.js**
  
Runs JavaScript on the server. It is used to develop backend application.

- **Express.js**
  
Used to create backend APIs and handle HTTP requests such as GET and POST.

- **MongoDB**
  
Database used to store movie details, showtimes, and customer bookings.

- **Mongoose**
  
Helps Node.js communicate with MongoDB. Used to create movie and booking data models and validate information.

- **Postman**
  
Used to test backend APIs, add movies, retrieve movie details, and create bookings.

- **Visual Studio Code**
  
Code editor used to create and manage your backend project files.

## Workflow

1. **Admin adds movies**
   
The admin adds movie details such as title, description, duration, theater name, and available showtimes to the database.

2. **User views movies**
   
The frontend requests the list of movies from the backend. The backend retrieves movie details from MongoDB and sends them to the frontend.

3. **User selects a movie**
   
The user chooses a movie and views its details, including available show dates and times.

4. **User selects a showtime**
   
The user selects one of the available showtimes for that particular movie.

5. **User enters booking details**
    
The user provides their name, email address, movie selection, showtime, and number of tickets.

6. **Backend validates the booking**
    
The backend checks whether:

- The name and email are provided.
- The email format is valid.
- The movie exists.
- The selected showtime belongs to that movie.
- The ticket count is at least one.

7. **Booking is created**
   
If all details are valid, the backend saves the booking information in MongoDB.

8. **Confirmation code is generated**
    
The backend automatically generates a unique confirmation code for the booking and returns it to the user.

## Main database collections

The application uses two main data models.
1. **Movie Collection**
   
Stores movie information:
- Movie title
- Description
- Duration
- Available showtimes
- Theater name

2. **Booking Collection**
   
Stores customer booking information:
- Customer name
- Email address
- Movie reference
- Selected showtime
- Number of tickets
- Unique confirmation code
- Payment status

The payment status is initially false, meaning the booking is not marked as paid.

## Final understanding

The main purpose of this project is to develop a backend API that connects a movie booking frontend with a MongoDB database.

The most important functionality is:
- Admin can add movies and showtimes.
- Users can view movies and showtimes.
- Users can book tickets.
- Backend validates all booking details.
- Backend generates a unique confirmation code.
- Booking details are stored in MongoDB.

## Connect with Me
- [![LinkedIn](https://img.shields.io/badge/LinkedIn-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/jasnafathim/)
- [![Medium](https://img.shields.io/badge/Medium-black?style=flat&logo=medium)](https://medium.com/@jasnafathim/)
- [![GitHub](https://img.shields.io/badge/GitHub-black?style=flat&logo=github)](https://github.com/Jasnafathim/)
