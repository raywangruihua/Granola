# Todo

[x] Fundamental Requirements

    [x] Data is stored in multiple PostgreSQL tables with only id, foreign key, and JSONB columns only
    [x] Server exposes an authenticated OpenAPI restricted RESTful interface
    [x] UI is written in React and Material UI

[ ] Basic Requirements

    [x] Users can log in if they supply valid credentials
    [x] Authenticated users can see a list of all posts they are allowed to see (public posts, private posts they created, and those in groups they belong to or own) sorted by date, most recent first
    [ ] Responsive: Mobile and Desktop view (ongoing)
    [x] End-to-End tests for required basic functionality must exist and pass

[ ] Additional Requirements

    [ ] Make a short YouTube video of Web App demonstrating features
    [ ] Make unlisted
    [ ] No more than 3 minutes
    [ ] Demonstrate all features with e2e tests
    [ ] Include bulleted list of e2e tested features in video description
    [x] Mandatory user accounts
        [x] molly@books.com, mollymember
        [x] anna@books.com, annaadmin
        [x] Mandatory users have at least 3 groups with at least 4 posts in each
    [ ] No plain text password in database

Advanced Features

[x] Login screen displays "Incorrect username or password" when invalid credentials provided
[x] Redirects from home screen to login screen when unauthenticated (to prevent users from accessing home screen through typing in URL)
[x] Redirects from login screen to home screen when authenticated
[x] Logout
[x] Home screen contains group list that can be opened or closed
[x] Selecting a group in the group list only displays posts from that group
[x] Group posts are rendered using deep links
[x] View own posts
[ ] Create new posts
[ ] Delete own posts
[ ] Edit posts
