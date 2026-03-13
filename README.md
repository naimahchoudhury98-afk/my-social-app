# MoodMap 🗺️

A social network app built with Next.js, Supabase, and Clerk authentication.

## Requirements Achieved
- User sign-up and login using Clerk
- Custom 404 not-found and error pages
- Radix UI Tooltip component used in navigation
- User profile with biography using a form
- Posts associated with Clerk userId displayed on profile page
- Edit and delete own posts
- Like/unlike posts
- View other users' profiles at /users/[userID]


## What I Found Difficult
- Setting up Clerk middleware with the src directory
- Understanding how clerk_id connects users to posts in the database
- Debugging the dynamic user profile route
- Found some dependency conflics when installing packages, I think it is due to versions installed. Used google to try and debug this. When deploying to Vercel, there was an error. Used google to troubleshoot, and used .npmrc to fix this. 

## What Went Well
- Connecting Next.js to Supabase using pg
- Building server functions for forms
- Setting up authentication with Clerk

## What Could Have Been Better
- More time for additional stretch goals like following users

by Naimah