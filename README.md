# Real-Time Chat Application

A full-stack real-time chat application built with the MERN stack, featuring authentication, real-time messaging, online user presence, and modern UI styling.

---

## Features

- **Real-time communication** using Socket.io
- **Authentication & authorization** with JWT
- **Online user presence** tracking
- **Global state management** with Zustand
- **Styling** with Tailwind CSS and DaisyUI
- **Robust error handling** on both server and client

---

## Tech Stack

- **Frontend:** React, Tailwind CSS, DaisyUI, Zustand  
- **Backend:** Node.js, Express  
- **Database:** MongoDB  
- **Real-time:** Socket.io  
- **Authentication:** JWT  

---

## Setup & Running the App

### External Services

This project requires the following external services:

#### MongoDB

You must have access to a MongoDB instance. You can use either:

- **Local MongoDB instance**
  - MongoDB installed and running locally
  - Example connection string:
    ```
    mongodb://localhost:27017/your-db-name
    ```

- **MongoDB Atlas (cloud-hosted, free tier available)**
  - Create an account at: https://www.mongodb.com/atlas
  - Use the provided connection string as `MONGODB_URI`

---

#### Cloudinary

Cloudinary is used for image/file uploads.

- A **free Cloudinary account** is sufficient
- Create an account at: https://cloudinary.com
- Obtain the following credentials from your Cloudinary dashboard:
  - `CLOUDINARY_CLOUD_NAME`
  - `CLOUDINARY_API_KEY`
  - `CLOUDINARY_API_SECRET`

---

### Environment Variables

This project uses environment variables to configure database access, authentication, and third-party services.

Create a `.env` file in the `backend/` directory and provide the following values:

```env
MONGODB_URI=
PORT=5502
JWT_SECRET=
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Build the app
From the project root:
```shell
npm run build
```

### Start the app
From the project root:
```shell
npm start
```
