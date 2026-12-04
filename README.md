# Todo

[x] Implement authentication

    [x] Database table with primary key and JSONB column for user data
    [x] Single, unauthenticated end point to present credentials (email/password) and return a security token (JWT)
    [x] Logging out deletes JWT token
    [x] Mobile login screen
    [x] Desktop login screen

[x] Implement posts

    [x] Database table with primary key and JSONB coloumn for post objects, with foreign key to link posts to users
    [x] Authenticated GET endpoint for posts, return all posts for now
    [x] Simple home page with toolbar containing one post list sorted by date
    [x] Mobile
    [x] Desktop

[x] Implement groups

    [x] Homepage shows list of groups the user is a member of
    [x] When a group is selected the posts list changes to only show posts from that group
    [x] Add navigation bar to home page to switch between group posts and all posts
    [x] Authenticated GET endpoint for groups the authenticated user is a member of
    [x] Authenticated GET endpoint for posts in a group
    [x] Reject requests from users not a member of the group
    [x] Database table with primary key and a JSONB column for group objects, with foreign key to link users to groups as the owner
    [x] Join tables to link users to groups as members
    [ ] Selecting a group shows a list of groups via a deep link

[ ] Misc
    
    [x] Implement authenticated routes using context (redirect to login if not authenticated)
    [x] Refactor password field into form
    [x] Harden SQL queries with PostgreSQL SQL detection feature
    [x] Add "mollymember" and "annaadmin" to submissions
    [ ] molly and anna have at least 3 groups with at least 4 posts
    [ ] Encrypt passwords in database
    [x] Table names should be singular
    [x] Investigate join table for modelling group membership (example in slides)
    [x] Browser clears cookie on logout
