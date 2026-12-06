
# My Blog - Blog Application Enhancement

## Project Information

- Student: Truong Pham
- Course: Web Programming 1 (ITDEV-161-800)
- School: Milwaukee Area Technical College
- Final Project: Blog Application Enhancement
- Selected Path: Path B - Two Medium Enhancements

## Project Overview

My Blog is a full-stack web application that allows users to create, view, edit, delete, and search blog posts.

The application uses React for the front end, Node.js and Express for the back end, and MongoDB for database storage.

For my final project, I implemented two enhancements:

1. Markdown Support with Live Preview
2. Post Search with Debouncing

These enhancements improve the user experience while maintaining the existing authentication, authorization, and post management features.

## Features

### Existing Features

- User registration
- User login and logout
- JWT authentication
- Password hashing using bcryptjs
- Protected routes
- Create blog posts
- View blog posts
- Edit existing posts
- Delete posts
- Post ownership and authorization
- Form validation
- Responsive user interface

### Enhancement 1: Markdown Support

Markdown support allows users to format their blog posts without writing HTML.

Supported formatting includes:

- Headings
- Bold text
- Italic text
- Ordered lists
- Unordered lists
- Blockquotes
- Hyperlinks
- Code blocks
- Inline code
- Tables
- Task lists
- Strikethrough text

#### Live Markdown Preview

Users can preview their formatted content while creating or editing a post.

The preview updates as the user types, allowing users to see how their content will appear before saving it.

#### Clean Post Card Previews

Markdown formatting symbols are removed from post card previews to make the home page easier to read.

#### Markdown Security

Raw HTML is not rendered as executable HTML.

Script tags and HTML event handlers were tested to verify that the tested examples did not execute JavaScript.

#### Packages Added

| Package | Version | Purpose |
|---|---|---|
| react-markdown | ^10.1.0 | Render Markdown content |
| remark-gfm | ^4.0.1 | Support GitHub-flavored Markdown |
| remove-markdown | ^0.8.3 | Remove Markdown symbols from previews |

#### Main Files Updated

- `client/src/components/PostForm.jsx`
- `client/src/components/PostForm.css`
- `client/src/components/PostCard.jsx`
- `client/src/pages/PostDetail.jsx`
- `client/src/pages/PostDetail.css`

No database schema changes were required. Markdown content is stored as plain text in the existing Post model.

### Enhancement 2: Post Search

The search feature allows users to find blog posts using keywords.

#### Search Features

- Search by post title
- Search by post body content
- Case-insensitive searching
- Automatic search with a 300ms debounce delay
- Search button
- Enter key support
- Clear button
- Search results counter
- No-results message
- Search access without logging in
- Literal searching for special regex characters

#### Back-End Search

The existing GET /api/posts endpoint was updated to accept an optional search query parameter.

MongoDB uses the $or and $regex operators to search both the title and body fields.

Special regular expression characters are escaped before searching.

When the search parameter is empty or missing, the API returns all posts.

#### API Examples

Get all posts:

```http
GET /api/posts
```

Search for MongoDB:

```http
GET /api/posts?search=MongoDB
```

Case-insensitive search:

```http
GET /api/posts?search=MONGODB
```

Search for Markdown:

```http
GET /api/posts?search=Markdown
```

Search for a literal asterisk:

```http
GET /api/posts?search=%2A
```

#### Debouncing

The search feature uses React hooks and a 300ms debounce delay to reduce unnecessary API requests.

Instead of sending a request after every keystroke, the application waits until the user stops typing for a short period.

No additional packages were required for this enhancement.

#### Main Files Updated

- `server.js`
- `client/src/services/api.js`
- `client/src/pages/Home.jsx`
- `client/src/pages/Home.css`

## Technologies Used

### Front-End

- React
- Vite
- React Router DOM
- Axios
- JWT Decode
- React Markdown
- Remark GFM
- Remove Markdown
- HTML
- CSS
- JavaScript

### Back-End

- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token
- Express Validator
- CORS
- dotenv
- config

### Development Tools

- Visual Studio Code
- Git
- GitHub
- Nodemon
- ESLint
- Google Chrome DevTools

## Prerequisites

Before running the application, make sure the following are available:

- Node.js 22.12 or later in the Node.js 22 release line, or a compatible newer version
- npm
- Git
- MongoDB or MongoDB Atlas
- A valid MongoDB connection string
- A JWT secret

## Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/itdev161-fa2027/Truong-Pham.git
```

Navigate to the project directory:

```bash
cd Truong-Pham
```

### Step 2: Install Back-End Dependencies

From the root project directory, run:

```bash
npm install
```

This installs the back-end dependencies listed in package.json.

### Step 3: Install Front-End Dependencies

Navigate to the client directory:

```bash
cd client
```

Install the front-end dependencies:

```bash
npm install
```

Return to the root project directory:

```bash
cd ..
```

### Step 4: Configure MongoDB and JWT

Create a `.env` file in the root project directory.

Add the following environment variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
PORT=3000
```

Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.

The application uses dotenv to load environment variables. MongoDB credentials can also be provided through the existing config/default.json configuration.

Do not commit database credentials, JWT secrets, or other sensitive information to GitHub.

## Running the Application

The front-end and back-end servers should run in separate terminals.

### Terminal 1: Start the Back-End

From the root project directory:

```bash
npm run server
```

The back-end server uses Nodemon during development.

The API is available at:

http://localhost:3000

The back-end can also be started without Nodemon:

```bash
npm start
```

### Terminal 2: Start the Front-End

From the root project directory:

```bash
cd client
npm run dev
```

The front-end application is available at:

http://localhost:5173

Open this URL in a web browser.

### Production Build

To create a production build of the front end:

```bash
cd client
npm run build
```

To preview the production build:

```bash
npm run preview
```

### Linting

To run ESLint on the front-end code:

```bash
cd client
npm run lint
```

## API Endpoints

| Method | Endpoint | Description | Authentication Required |
|---|---|---|---|
| POST | /api/users | Register a new user | No |
| POST | /api/auth | Log in a user | No |
| GET | /api/posts | Get all posts or search posts | No |
| GET | /api/posts/:id | Get a specific post | No |
| POST | /api/posts | Create a new post | Yes |
| PUT | /api/posts/:id | Update an existing post | Yes |
| DELETE | /api/posts/:id | Delete an existing post | Yes |

Users can only edit or delete posts that they own.

## How to Use the Application

### Register and Log In

1. Open the application.
2. Click Register.
3. Enter your name, email address, and password.
4. Create your account.
5. Log in if necessary.

### Create a Markdown Post

1. Log in to your account.
2. Click Create New Post.
3. Enter a post title.
4. Write content using Markdown.
5. Check the live preview.
6. Click Create Post.

### Markdown Example

```markdown
# My First Markdown Post

## Introduction

This is a **bold** word.

This is an *italic* word.

### Technologies

- React
- Node.js
- MongoDB

### Task List

- [x] Create a post
- [x] Add Markdown
- [ ] Publish another post

[Visit GitHub](https://github.com)
```

### Search for Posts

1. Open the home page.
2. Enter a keyword in the search bar.
3. Wait for the automatic search results or click Search.
4. Review the matching posts.
5. Click Clear to display all posts again.

Users do not need to log in to use the search feature.

### Edit a Post

1. Log in to the account that created the post.
2. Open the post.
3. Click Edit.
4. Update the title or content.
5. Check the Markdown preview.
6. Save the changes.

### Delete a Post

1. Log in to the account that created the post.
2. Open the post.
3. Click Delete.
4. Confirm the deletion.

## Project Structure

```text
Truong-Pham/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│   └── package.json
├── config/
├── middleware/
├── models/
│   ├── User.js
│   └── Post.js
├── server.js
├── package.json
├── project-plan.md
└── README.md
```

## Testing

Manual testing was performed using Google Chrome, Chrome DevTools, and direct API requests.

### Markdown Testing

| Test | Result |
|---|---|
| Headings | PASS |
| Bold and italic formatting | PASS |
| Ordered and unordered lists | PASS |
| Blockquotes and links | PASS |
| Code blocks | PASS |
| Inline code | PASS |
| GFM tables | PASS |
| Task lists | PASS |
| Strikethrough | PASS |
| Live Markdown preview | PASS |
| Clean post card previews | PASS |
| Script tag test | PASS |
| Raw HTML test | PASS |
| HTML event handler test | PASS |

### Search Testing

| Test | Result |
|---|---|
| Search by title | PASS |
| Search by body content | PASS |
| Case-insensitive search | PASS |
| Empty search | PASS |
| No matching results | PASS |
| Special character search | PASS |
| Search button | PASS |
| Clear button | PASS |
| Enter key support | PASS |
| Search results counter | PASS |
| 300ms debouncing | PASS |
| Search without authentication | PASS |

### Existing Feature Testing

| Test | Result |
|---|---|
| User registration | PASS |
| User login | PASS |
| User logout | PASS |
| Display user name | PASS |
| Create post | PASS |
| View post | PASS |
| Edit post | PASS |
| Delete post | PASS |
| Cancel deletion | PASS |
| Search after editing | PASS |
| Search after deleting | PASS |
| Front-end authorization | PASS |
| Back-end edit authorization | PASS |
| Back-end delete authorization | PASS |

All planned manual test cases passed.

Detailed test results are available in [project-plan.md](project-plan.md).

## Performance

The search debounce feature was tested using the Network tab in Chrome DevTools.

Test results:

- Search keyword: mongodb
- Characters entered: 7
- Debounce delay: 300ms
- API requests observed: 1
- HTTP status: 200 OK
- API request time: 53ms

Compared with sending one request for each character, this test represents an approximately 85.7% reduction in search requests.

The API request time does not include the debounce delay.

These results represent one local development test. Actual performance may vary depending on typing speed, database size, network conditions, and server performance.

## Security

The application includes the following security features:

- Password hashing using bcryptjs
- JWT-based authentication
- Protected routes
- Post ownership verification
- Server-side authorization
- Input validation
- Regular expression escaping
- Markdown rendering without executable raw HTML

Unauthorized edit and delete requests were tested using separate user accounts.

The application successfully rejected the tested unauthorized operations.

The security tests cover specific scenarios and do not represent a complete security audit.

## AI Usage

I used ChatGPT as a development and learning assistant throughout this project.

ChatGPT helped me:

- Understand the final project requirements.
- Organize the project plan.
- Generate and revise Markdown rendering code.
- Implement live Markdown preview.
- Implement MongoDB search queries.
- Add case-insensitive searching.
- Escape special regular expression characters.
- Implement search debouncing.
- Troubleshoot application errors.
- Create manual test cases.
- Review test results.
- Prepare project documentation.

I reviewed the suggested changes, integrated them into my application, and tested the functionality locally before keeping the changes.

Additional AI usage information is available in [project-plan.md](project-plan.md).

## What I Learned

Through this project, I gained experience with:

- React components and hooks
- Markdown rendering
- REST API development
- MongoDB queries
- Axios requests
- Search debouncing
- Authentication and authorization
- Debugging and troubleshooting
- Manual application testing
- Git branches and version control
- Technical documentation

I also learned how to add new features to an existing application without breaking its original functionality.

## Future Improvements

Possible future improvements include:

- Post categories and tags
- Pagination
- User profile pages
- Post comments
- Image uploads
- Dark mode
- Automated testing
- More advanced search filters

## Repository

https://github.com/itdev161-fa2027/Truong-Pham

## License

ISC

## Author

Truong Pham

Milwaukee Area Technical College

Web Programming 1 - ITDEV-161-800
