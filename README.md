# Cloud Task Tracker

A serverless cloud-based task management application built using AWS. It allows users to create, view, update, delete, and manage tasks through a simple web interface. Task data is stored persistently in Amazon DynamoDB.

## Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Persistent data storage
- HTTP API integration
- Automatic frontend deployment using AWS Amplify

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Webpage structure |
| CSS | User interface styling |
| JavaScript | Frontend functionality |
| AWS Amplify | Frontend hosting and deployment |
| Amazon API Gateway | HTTP API endpoints |
| AWS Lambda | Serverless backend logic |
| Amazon DynamoDB | NoSQL database |
| Git & GitHub | Version control and source code hosting |

## Architecture

The application follows a serverless architecture.

```text
       User
        |
        v
  Web Application
  (HTML, CSS, JavaScript)
        |
        v
   AWS Amplify
   (Frontend Hosting)
        |
        v
 Amazon API Gateway
      (HTTP API)
        |
        v
    AWS Lambda
   (Backend Logic)
        |
        v
  Amazon DynamoDB
    (Task Storage)
```

### Application Workflow

1. The user interacts with the web application.
2. JavaScript sends HTTP requests to Amazon API Gateway.
3. API Gateway invokes the AWS Lambda function.
4. Lambda processes the requested operation.
5. Amazon DynamoDB stores, updates, retrieves, or deletes task records.
6. The API response is returned to the frontend.

## API Endpoints

| Method | Endpoint | Function |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/{taskId}` | Update task details or completion status |
| DELETE | `/tasks/{taskId}` | Delete a task |

## Project Structure

```text
cloud-task-tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Testing

The following functionalities have been tested successfully:

- Adding new tasks
- Displaying saved tasks
- Editing existing tasks
- Deleting tasks
- Marking tasks as completed
- Verifying data persistence after refreshing the webpage

## Learning Outcomes

Through this project, I gained practical experience with:

- AWS cloud services
- Serverless application development
- HTTP API integration
- AWS Lambda functions
- NoSQL database operations
- IAM permissions and access management
- Git and GitHub
- Cloud deployment using AWS Amplify

## Future Improvements

- Add user authentication
- Improve application security
- Add task priorities and deadlines
- Implement search and filtering
- Improve responsive design

## Author

**Samiksha Gumphekar**

GitHub: [samikshagumphekar](https://github.com/samikshagumphekar)