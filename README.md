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

[x] Misc
    
    [x] Implement authenticated routes using context (redirect to login if not authenticated)
    [x] Refactor password field into form
    [ ] Harden SQL queries with PostgreSQL SQL detection feature