# Course Registration System

This is a frontend application built with React for the Course Registration System, which communicates with an existing Spring Boot backend. The application allows users to view available courses, register for courses, and view enrolled students.

## Project Structure

```
course-registration-frontend
├── public
│   └── index.html
├── src
│   ├── main.jsx
│   ├── App.jsx
│   ├── pages
│   │   ├── Home.jsx
│   │   ├── CourseRegistration.jsx
│   │   └── EnrolledStudents.jsx
│   ├── components
│   │   ├── layout
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   └── common
│   │       ├── Button.jsx
│   │       └── FormField.jsx
│   ├── services
│   │   ├── api.js
│   │   ├── courseService.js
│   │   └── studentService.js
│   ├── routes
│   │   └── AppRoutes.jsx
│   ├── hooks
│   │   └── useFetch.js
│   ├── styles
│   │   ├── globals.css
│   │   └── layout.css
│   └── utils
│       └── validators.js
├── .gitignore
├── .env.example
├── package.json
├── vite.config.js
└── README.md
```

## Features

- **Home Page**: Displays a list of available courses with details such as course name, duration, and amount.
- **Course Registration Page**: Provides a form for students to register for courses, including dropdowns for course selection and fields for student information.
- **Enrolled Students Page**: Lists all students who have registered for courses, showing their names, email IDs, and the courses they are enrolled in.

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd course-registration-frontend
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Start the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage

- Navigate through the application using the header links.
- Register for courses using the Course Registration page.
- View enrolled students on the respective page.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.