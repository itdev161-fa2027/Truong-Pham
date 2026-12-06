
# Final Project Plan - Blog Application Enhancement

## Student Information

- Course: Web Programming 1 (ITDEV-161-800)
- Project: My Blog
- Selected Path: Path B - Two Medium Enhancements

## Milestone 1: Plan

Path: B

## Selected Enhancements

### Enhancement 1: Markdown Support

**Description:**

I will add Markdown support to my blog application so users can format their posts with headings, bold text, italic text, lists, links, and code blocks. Users will also be able to preview their formatted posts before saving them.

**Back-End Changes:**

No back-end changes are required. Markdown content will be stored as plain text in the existing `body` field of the Post model.

**Front-End Changes:**

- Update `PostDetail.jsx` to display formatted Markdown content.
- Update `PostForm.jsx` to add a Markdown preview.
- Update `PostCard.jsx` to display a readable preview without Markdown symbols.
- Add CSS styling for headings, lists, links, and code blocks.

**Packages:**

- `react-markdown` - Render Markdown content in React.
- `remark-gfm` - Support GitHub-flavored Markdown, including tables.
- `remove-markdown` - Remove Markdown symbols from post card previews.

**Testing Plan:**

1. Create a post with headings, bold text, italic text, and links. Verify that the formatting displays correctly.
2. Create a post with ordered and unordered lists. Verify that both list types display correctly.
3. Create a post with a code block. Verify that the code appears in a monospace font.
4. Enter Markdown in the post form and verify that the preview matches the published post.
5. Enter HTML containing a script tag and verify that the script does not execute.
6. Verify that post cards display readable previews without Markdown formatting symbols.

### Enhancement 2: Search

**Description:**

I will add a search feature to my blog application so users can find posts by entering keywords. The search will check both post titles and body content. Search results will update automatically after the user stops typing for a short time.

**Back-End Changes:**

- Update the existing `GET /api/posts` route in `server.js` to accept a search query parameter.
- Use MongoDB `$regex` with `$or` to search both the `title` and `body` fields.
- Make the search case-insensitive.
- Escape special regular expression characters such as `.` and `*` before searching.
- Return all posts when the search parameter is empty or missing.

**Front-End Changes:**

- Add a search input and a Clear button to `Home.jsx`.
- Use React state to store the search text.
- Implement debouncing with `useEffect` and `setTimeout` to avoid sending a request after every keystroke.
- Update the `getPosts()` function in `client/src/services/api.js` to send the search text as a query parameter.
- Display a message when no posts match the search.
- Keep the search bar visible while results are loading.

**Packages:**

No additional packages are required. I will use React hooks, Axios, Express, and MongoDB, which are already part of the application.

**Testing Plan:**

1. Search for a word in a post title and verify that the correct post appears.
2. Search for a word in the post body and verify that the correct post appears.
3. Search using uppercase and lowercase letters and verify that the results are the same.
4. Type a search term and verify that results update after a short delay.
5. Search for `*` and verify that the application does not produce an error.
6. Search for `.` and verify that only posts containing a period appear.
7. Click the Clear button and verify that all posts appear again.
8. Search for a word that does not exist and verify that a "No posts found" message appears.

### Task List

1. Create the final project plan and set up the final-project branch - Week 1
2. Install react-markdown, remark-gfm, and remove-markdown - Week 2
3. Update PostDetail.jsx to render Markdown content - Week 2
4. Update PostForm.jsx to add a Markdown preview - Week 2
5. Update PostCard.jsx to display clean text previews - Week 2
6. Add CSS styling for Markdown elements and test Markdown support - Week 2
7. Update GET /api/posts in server.js to support searching by title and body - Week 3
8. Add case-insensitive searching and escape special regex characters - Week 3
9. Update getPosts() in api.js to send the search query - Week 3
10. Add a search input, Clear button, and debouncing to Home.jsx - Week 3
11. Test Search and update the Milestone 2 progress section - Week 3
12. Test both enhancements and verify existing blog features still work - Week 4
13. Update project-plan.md with final test results and AI usage - Week 4
14. Update README.md with new features and setup instructions - Week 4
15. Record a 1-3 minute demonstration video - Week 4
16. Commit final changes, create a pull request, and merge into main - Week 4

### Questions or Risks

One challenge may be making sure Markdown formatting displays correctly in both the preview and the published post. I will test different Markdown elements and compare the results.

Another challenge may be implementing the search feature without sending too many requests to the server. I plan to use debouncing to reduce unnecessary API calls.

I also need to make sure special characters such as * and . do not cause errors in MongoDB searches. I will test these cases and escape special regex characters.

I will check that all existing features, including registration, login, and post CRUD operations, continue to work after adding the new enhancements.

## Milestone 2: Progress Update

### Task Status

- [x] Create the final project plan.
- [x] Create the final-project branch.
- [x] Install the required Markdown packages.
- [x] Implement Markdown rendering in PostDetail.jsx.
- [x] Add live Markdown preview to PostForm.jsx.
- [x] Display clean text previews in PostCard.jsx.
- [x] Add CSS styling for Markdown elements.
- [x] Implement back-end post search.
- [x] Add case-insensitive search.
- [x] Escape special regex characters.
- [x] Update the front-end API service.
- [x] Add the search input and Clear button.
- [x] Implement 300ms debouncing.
- [x] Test the search feature.
- [x] Perform final integration testing.
- [x] Complete remaining Markdown edge-case tests.
- [x] Complete special character search testing.
- [x] Document final test results and AI usage.
- [x] Update README.md.
- [ ] Record the demonstration video.
- [ ] Commit final documentation changes.
- [ ] Merge final-project into main.

### What Is Working

#### Markdown Support

Users can write posts using Markdown and see a live preview before saving. Published posts display formatted headings, bold text, italic text, lists, blockquotes, links, and code blocks.

GitHub-flavored Markdown features, including tables, task lists, and strikethrough text, are also supported.

Post cards display readable text previews instead of showing unnecessary Markdown formatting symbols.

Raw HTML and JavaScript in the tested examples are displayed as plain text instead of being executed.

#### Post Search

Users can search for posts by entering keywords from the title or body content.

The search is case-insensitive and supports automatic searching with a 300ms debounce delay. Users can also click the Search button or press Enter to submit a search.

The application displays the number of matching posts and a message when no results are found. The Clear button resets the search and displays all posts.

Special regular expression characters are escaped so they are treated as literal text.

### Git Commits

Back-end search implementation commit:

- `Implement backend post search functionality`

- `43d508b - Implement frontend post search with 300ms debounce`

The Markdown and search implementation changes were committed and pushed to the final-project branch.

### Changes to the Original Plan

I kept both enhancements from my original plan.

I also added a Search button and a search results counter to improve the user experience.

The search form remains visible while results are loading. I added cleanup logic to prevent outdated requests from replacing newer search results.

I expanded the testing plan to include advanced Markdown formatting, direct API authorization testing, and integration testing between Markdown support and post search.

### Problems Encountered and Solutions

#### Duplicate API Routes

During back-end testing, I noticed that the search endpoint returned all posts even when a search keyword was provided.

The problem was caused by two GET /api/posts routes in server.js. Express was using the original route before reaching the new search route.

I removed the duplicate route and combined the required functionality into one route.

After fixing the problem, the API returned the correct search results.

#### Login User Name

The application previously displayed "Hello, User" instead of the user's actual name after login.

I updated the JWT payload to include the user's name. After testing the login feature again, the application displayed the correct name.

#### Search Request Frequency

Sending an API request after every keystroke could create unnecessary requests to the server.

I implemented a 300ms debounce delay using React hooks.

I tested the feature using Chrome DevTools and confirmed that typing a complete keyword quickly resulted in only one search API request.

#### Special Regular Expression Characters

Characters such as periods and asterisks have special meanings in regular expressions.

I added regex escaping to make sure these characters are treated as literal text when users search for them.

I created an additional test post without punctuation and confirmed that searching for a period or an asterisk did not return that post.

### Remaining Work

The implementation and all planned tests are complete.

The remaining work includes recording the demonstration video, committing the final documentation, and merging the final-project branch into main.

## Final: Test Results

### Testing Environment

- Front-end: React and Vite
- Back-end: Node.js and Express
- Database: MongoDB
- Browser: Google Chrome
- Front-end URL: http://localhost:5173
- Back-end URL: http://localhost:3000
- Testing tools: Chrome DevTools, browser interface, and direct API requests

### Enhancement 1: Markdown Support

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Headings | Display formatted headings | Headings displayed correctly | PASS |
| Bold text | Display bold formatting | Bold text displayed correctly | PASS |
| Italic text | Display italic formatting | Italic text displayed correctly | PASS |
| Unordered lists | Display bullet points | Bullet points displayed correctly | PASS |
| Ordered lists | Display numbered items | Numbered items displayed correctly | PASS |
| Blockquotes | Display formatted quotations | Blockquote displayed correctly | PASS |
| Links | Display formatted hyperlinks | Hyperlink displayed correctly | PASS |
| Live preview | Update preview while editing | Preview updated correctly | PASS |
| Published Markdown | Display formatted post after saving | Post displayed correctly | PASS |
| Post card preview | Display readable plain text | Markdown symbols were removed from the tested previews | PASS |
| Script tag | Prevent script execution | Script displayed as plain text | PASS |
| Raw HTML | Prevent raw HTML execution | HTML displayed as plain text | PASS |
| HTML event handler | Prevent JavaScript execution | Event handler displayed as plain text | PASS |
| Code blocks | Display formatted code | Code displayed correctly | PASS |
| GFM tables | Display formatted tables | Tables displayed correctly | PASS |
| Inline code | Display inline code formatting | Inline code displayed correctly | PASS |
| Task lists | Display checkboxes | Checkboxes displayed correctly | PASS |
| Strikethrough | Display crossed-out text | Strikethrough displayed correctly | PASS |

### Advanced Markdown Testing

I created a post named "Markdown Advanced Test" to test additional Markdown features.

The post included:

- A JavaScript code block.
- A table containing React, Express, and MongoDB.
- Inline code using npm install.
- A task list with checked and unchecked items.
- Strikethrough text.

I verified that the Markdown elements displayed correctly in both the live preview and the published post.

All advanced Markdown tests passed.

### Enhancement 2: Post Search

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Search by title | Return matching posts | Correct posts returned | PASS |
| Search by body | Return matching posts | Correct posts returned | PASS |
| Search for MongoDB | Return one matching post | One post returned during the original test | PASS |
| Search for Markdown | Return three matching posts | Three posts returned during the original test | PASS |
| Uppercase search | Return the same matching posts | MONGODB returned the same result | PASS |
| Lowercase search | Return the same matching posts | mongodb returned the same result | PASS |
| Empty search | Return all posts | All posts returned | PASS |
| Search for * | Treat the character as literal text | Posts without an asterisk were excluded | PASS |
| Search for . | Treat the character as literal text | Posts without a period were excluded | PASS |
| No matching results | Display a no-results message | Correct message displayed | PASS |
| Clear button | Reset search results | All posts displayed again | PASS |
| Enter key | Submit the search | Correct results displayed | PASS |
| Search button | Submit the search | Correct results displayed | PASS |
| Debouncing | Reduce unnecessary API requests | One search request after typing quickly | PASS |
| Results counter | Display matching post count | Correct count displayed | PASS |
| Guest search | Allow searching without login | Search worked while logged out | PASS |

### Special Character Testing

I created an additional test post named "Regex Search Test" with the following body:

This post contains no punctuation

The purpose of this test was to verify that special regular expression characters were treated as literal text.

| Search Input | Expected Result | Actual Result | Status |
|---|---|---|---|
| Regex Search Test | Find the test post | Test post appeared | PASS |
| . | Exclude the test post | Test post did not appear | PASS |
| * | Exclude the test post | Test post did not appear | PASS |
| Clear | Display all posts | All posts appeared | PASS |

After completing the test, I deleted the temporary test post.

The results confirmed that the tested special characters did not behave as regular expression operators.

### Existing Application Features

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Register | Create a new user account | Alex Test account created | PASS |
| Login | Authenticate the user | Login successful | PASS |
| Logout | End the current session | Login and Register links displayed | PASS |
| User name | Display the correct user name | Correct name displayed | PASS |
| Create Post | Save a new post | Test post created successfully | PASS |
| View Post | Display the selected post | Post displayed correctly | PASS |
| Edit Post | Save updated content | Updated post saved successfully | PASS |
| Delete Post | Remove the selected post | Test post deleted successfully | PASS |
| Cancel Delete | Keep the selected post | Post was not deleted | PASS |
| Search after editing | Find updated content | Updated keyword found | PASS |
| Search after deleting | Exclude deleted posts | Deleted post was not found | PASS |

### Authorization and Security Testing

I used separate user accounts to test post ownership and authorization.

The test accounts included John Doe and Alex Test.

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Owner controls | Show Edit and Delete buttons to the owner | Buttons displayed correctly | PASS |
| Non-owner controls | Hide Edit and Delete buttons | Buttons were hidden | PASS |
| Direct edit URL | Block editing another user's post | Permission error displayed | PASS |
| Unauthorized PUT request | Reject the request | HTTP 401 - User not authorized | PASS |
| Unauthorized DELETE request | Reject the request | Request rejected and test post remained available | PASS |
| Markdown script test | Prevent script execution | Script displayed as plain text | PASS |
| HTML event handler test | Prevent JavaScript execution | No execution observed in the tested example | PASS |

These tests verify the specific authorization and security cases that were tested. They do not guarantee protection against every possible security vulnerability.

### Debouncing Performance Test

I used the Network tab in Chrome DevTools to test the debounce feature.

Test keyword: `mongodb`

- Number of characters: 7
- Debounce delay: 300ms
- Search API requests observed: 1
- HTTP status: 200 OK
- API request time: 53ms
- Matching posts: 1

Without debouncing, sending one request per character could produce seven requests. In this test, only one search request was sent after I typed the keyword quickly.

This represents an approximately 85.7% reduction compared with sending one request per character.

The 53ms request time does not include the debounce delay.

### Final Integration Test Summary

Both enhancements are implemented and working together.

I created a new account and used it to create a Markdown post named "Final Integration Test."

I edited the post and added a unique search keyword, Integration2026. I then verified that the search feature could find the updated content.

After deleting the test post, I searched for the same keyword again and confirmed that the deleted post was no longer returned.

I also tested post ownership by attempting to edit and delete another user's post. The application rejected the unauthorized operations.

Additional testing confirmed that advanced Markdown elements displayed correctly and that special regular expression characters were treated as literal text.

The existing authentication, post management, and search features passed the integration tests performed.

### Final Test Checklist

- [x] Markdown rendering.
- [x] Live Markdown preview.
- [x] Advanced Markdown formatting.
- [x] Clean post card previews.
- [x] Markdown security test cases.
- [x] Search by title.
- [x] Search by body content.
- [x] Case-insensitive search.
- [x] Special character search.
- [x] Empty search.
- [x] No-results message.
- [x] Search and Clear buttons.
- [x] Search results counter.
- [x] 300ms debouncing.
- [x] Guest search.
- [x] User registration.
- [x] User login and logout.
- [x] Create, read, update, and delete posts.
- [x] Front-end authorization.
- [x] Back-end edit authorization.
- [x] Back-end delete authorization.
- [x] Integration testing between Markdown and Search.

All planned manual test cases passed.

## AI Usage

**Tools:** ChatGPT

### Planning

I used ChatGPT to:

- Understand the final project requirements.
- Compare the available enhancement options.
- Organize the project plan and task list.
- Identify possible technical challenges.
- Create a testing plan for both enhancements.

### Implementation

I used ChatGPT to:

- Generate and revise code for Markdown rendering and live preview.
- Help integrate react-markdown, remark-gfm, and remove-markdown.
- Generate and revise the back-end search route.
- Implement case-insensitive searching and regex escaping.
- Update the Axios API service.
- Generate and revise the React search interface.
- Implement 300ms debouncing.
- Help with CSS styling.
- Troubleshoot duplicate API routes and JWT payload issues.

### Testing and Documentation

I used ChatGPT to:

- Create manual test cases for both enhancements.
- Explain how to use Chrome DevTools to inspect network requests.
- Generate local API test requests for authorization testing.
- Review screenshots and test results.
- Create additional tests for advanced Markdown formatting.
- Create additional tests for special regular expression characters.
- Help organize and draft the final project documentation.

### How I Checked the Results

- I compared the suggested changes with my existing application structure.
- I reviewed and integrated the suggested code into the appropriate project files.
- I ran the front-end and back-end servers locally.
- I tested Markdown formatting and live preview in the browser.
- I tested advanced Markdown features, including code blocks, tables, task lists, and strikethrough.
- I tested the search API using different keywords and special characters.
- I used Chrome DevTools to verify search requests and debouncing.
- I tested registration, login, logout, and post CRUD operations.
- I used different user accounts to test post ownership.
- I tested unauthorized API requests.
- I checked that both enhancements worked together.
- I committed and pushed the implementation changes to the final-project branch.

I used AI as a development and learning assistant. I tested the suggested implementation in my own application before keeping the changes.

## Conclusion

This project improved my blog application by adding Markdown support and post search.

Markdown support makes it easier for users to create organized and formatted posts. The live preview allows users to see how their content will look before saving.

The search feature helps users find posts by title or content. Debouncing reduces unnecessary API requests and improves the search experience.

Through this project, I gained more experience with React hooks, Axios, Express routes, MongoDB queries, Markdown rendering, authentication, authorization, and application testing.

I also learned the importance of testing new features together with existing functionality to identify problems before final submission.

Both selected enhancements were successfully implemented, and all planned manual tests passed.
