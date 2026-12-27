\# Cloud Task Tracker



A cloud-based task management application built using AWS services. Users can add, view, update, and delete tasks through a simple web interface. Task data is stored persistently in Amazon DynamoDB.



\## Features



\- Add new tasks

\- View all tasks

\- Edit existing tasks

\- Delete tasks

\- Persistent data storage

\- REST API integration

\- Automatic frontend deployment using AWS Amplify



\## Technologies Used



| Technology | Purpose |

|---|---|

| HTML | Webpage structure |

| CSS | User interface styling |

| JavaScript | Frontend functionality |

| AWS Amplify | Frontend hosting and deployment |

| Amazon API Gateway | HTTP API endpoints |

| AWS Lambda | Backend logic |

| Amazon DynamoDB | Database |

| Git \& GitHub | Version control and source code hosting |



\## Architecture



The application follows this workflow:



1\. The user interacts with the frontend.

2\. JavaScript sends HTTP requests to Amazon API Gateway.

3\. API Gateway invokes AWS Lambda.

4\. Lambda processes the request.

5\. Amazon DynamoDB stores or retrieves task information.

6\. The response is returned to the frontend.



\## API Endpoints



| Method | Endpoint | Function |

|---|---|---|

| GET | `/tasks` | Retrieve all tasks |

| POST | `/tasks` | Create a new task |

| PUT | `/tasks/{taskId}` | Update a task |

| DELETE | `/tasks/{taskId}` | Delete a task |



\## Project Structure



```text

cloud-task-tracker/

│

├── index.html

├── style.css

├── script.js

└── README.md

```



\## Testing



The following functionalities have been tested:



\- Adding tasks successfully

\- Displaying saved tasks

\- Updating existing tasks

\- Deleting tasks

\- Verifying data persistence after refreshing the webpage



\## Learning Outcomes



Through this project, I gained practical experience with:



\- AWS cloud services

\- Serverless application development

\- REST API integration

\- AWS Lambda functions

\- NoSQL database operations

\- Git and GitHub

\- Cloud deployment using AWS Amplify



\## Future Improvements



\- Add user authentication

\- Improve application security

\- Add task status and priority

\- Implement search and filtering

\- Improve responsive design



\## Author



\*\*Samiksha Gumphekar\*\*



GitHub: \[samikshagumphekar](https://github.com/samikshagumphekar)

