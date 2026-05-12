# SmartNotes - Full Stack Implementation Exercise

This project is a professional note-taking application that allows users to create, edit, delete, archive, and categorize notes. It was developed as a Full Stack solution using Spring Boot and React.

## 1. Project Requirements & Compliance

This implementation covers both phases of the exercise:

### Phase 1: Note Creation (Mandatory)
* **CRUD Operations:** Users can create, edit, and delete notes.
* **Archive System:** Users can archive and unarchive notes to manage their workspace.
* **Filtering:** Functional views for "Active Notes" and "Archived Notes".
* **Persistence:** All data is persisted in a relational database (MySQL) using JPA/Hibernate.

### Phase 2: Tag Application and Filtering (Extra Points)
* **Category Management:** Users can create, edit, and delete categories independently.
* **Note Tagging:** Implementation of a Many-to-Many relationship allowing multiple categories per note.
* **Advanced Filtering:** A dynamic filter that allows users to view notes by specific categories.

## 2. Deliverables & Project Structure

The project follows the required directory structure:
* `/backend`: Java Spring Boot REST API.
* `/frontend`: React SPA (Single Page Application).
* `README.md`: This documentation file.

## 3. Technologies Used

### Backend
* **Java 17**
* **Spring Boot 3.x** (Data JPA, Web, Validation)
* **MySQL** (Relational Database)
* **Postman** (API testing and documentation during development)
* **Maven** (Dependency Management)

### Frontend
* **React 18**
* **Axios** (API Communication)
* **Lucide-React** (Iconography)
* **CSS3** (Responsive Custom Styling)

## 4. Architecture

As per the requirements, the backend is strictly separated into logical layers:
1.  **Controllers:** Handle REST requests and responses.
2.  **Services:** Contain the business logic (including DTO-to-Entity mapping).
3.  **Repositories:** Interface with the MySQL database using Spring Data JPA.
4.  **Models/Entities:** Define the data structure and relationships.

## 5. How to Run the Application

### Prerequisites
* Java JDK 17
* Node.js (v18 or higher)
* MySQL Server

### Step 1: Database Setup
The app uses the MySQL schema `notes_db` (it is created automatically if it does not exist). Tables are created/updated by Hibernate.

If you previously used another schema name locally, you can point to it from `backend/application-local.properties` (see Step 2).

### Step 2: Start Backend
1.  Navigate to the `/backend` folder.
2.  **MySQL password (not committed to Git):** copy `application-local.properties.example` to `application-local.properties` in the same `/backend` folder and set `spring.datasource.password` to your MySQL password. That file is listed in `.gitignore`.
3.  Run Spring Boot from this folder so the local config file is found (working directory = `backend`). On Windows: `.\mvnw.cmd spring-boot:run` — on macOS/Linux: `./mvnw spring-boot:run`

### Step 3: Start Frontend
1.  Navigate to the `/frontend` folder.
2.  Install dependencies: `npm install`
3.  Run the application: `npm run dev`

---
**Author:** Amadeo Gabriel Moyano Manchon