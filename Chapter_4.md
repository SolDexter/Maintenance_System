# CHAPTER 4: SYSTEM IMPLEMENTATION AND TESTING

## 4.1 Introduction
This chapter provides an exhaustive overview of the implementation phase of the Campus Maintenance Management System (CMMS). The implementation translates the conceptual models and system design outlined in the previous chapters into a robust, functional, and scalable software application. This chapter discusses the development environment, the technologies utilized, the modular breakdown of the system components, and the step-by-step implementation process. Furthermore, it presents a detailed account of the graphical user interfaces (GUI) designed for various stakeholder roles and outlines the comprehensive testing procedures adopted to ensure system reliability, security, and performance.

## 4.2 Development Environment and Tools
The selection of an appropriate technology stack was paramount to meeting the system's performance and scalability requirements. The development environment was carefully configured to support modern software engineering practices.

### 4.2.1 Hardware Requirements
The development and testing of the system were carried out on a machine with the following minimum specifications to ensure smooth execution of both the frontend and backend development servers concurrently:
- **Processor:** Intel Core i5 or equivalent AMD Ryzen 5 (Minimum 2.4 GHz)
- **Memory (RAM):** 8 GB (16 GB recommended for optimal performance during local compilation)
- **Storage:** 256 GB SSD (Solid State Drive) for rapid file access and database operations.

### 4.2.2 Software Requirements
- **Operating System:** Windows 11 Pro, utilized for its compatibility with the Microsoft development ecosystem.
- **Integrated Development Environment (IDE):** Visual Studio Code (VS Code) was chosen for its lightweight nature, extensive extension marketplace, and robust support for both JavaScript/React and C# development.
- **Version Control:** Git, in conjunction with GitHub, was used for source code management, tracking changes, and facilitating continuous integration.

## 4.3 Technologies and Frameworks
The system was built upon a modern, decoupled Client-Server architecture utilizing industry-standard frameworks.

### 4.3.1 Frontend Development
- **Next.js 14:** Utilized as the core React framework. Next.js provided out-of-the-box optimizations such as server-side rendering (SSR), static site generation (SSG), and file-based routing, which significantly enhanced the application's performance and SEO capabilities.
- **JavaScript & React:** Employed for constructing dynamic, stateful UI components.
- **CSS3 & CSS Modules:** A custom 'Premium Dark Mode' aesthetic was implemented using advanced CSS3 features, including glassmorphism (backdrop-filter), CSS variables for dynamic theming, and keyframe animations for fluid user interactions.
- **Lucide-React:** Integrated for a consistent, scalable, and lightweight icon set across the application.

### 4.3.2 Backend Development
- **ASP.NET Core (C#):** The robust framework was used to construct the RESTful Application Programming Interface (API). It handled all server-side business logic, request validation, and data processing.
- **Entity Framework (EF) Core:** Served as the Object-Relational Mapper (ORM), abstracting direct SQL queries and allowing developers to interact with the database using strongly-typed C# objects. It also managed database migrations.
- **JSON Web Tokens (JWT):** Implemented for stateless, secure authentication. Upon successful login, the server issues a JWT which the client includes in the Authorization header of subsequent requests.

## 4.4 System Architecture Implementation
The application adheres to a strict separation of concerns, divided into two distinct layers communicating via HTTP/HTTPS.

1. **Presentation Layer (Client):** The Next.js application running in the user's browser. It is responsible for rendering the UI, maintaining local state (e.g., AuthContext), and capturing user input.
2. **Business Logic & Data Access Layer (Server):** The ASP.NET Core Web API. It exposes endpoints (e.g., `/api/tickets`, `/api/auth/login`) that process incoming JSON payloads, enforce business rules, interact with the database via EF Core, and return structured JSON responses.

## 4.5 Implementation of Core Modules
The implementation was broken down into several functional modules to ensure code maintainability.

### 4.5.1 Authentication and Authorization Module
The system implements role-based access control (RBAC). The database maintains a `Users` table with a `Role` column (Student, Technician, Admin). When a user logs in, the backend verifies their credentials, hashes the password using bcrypt or PBKDF2, and generates a JWT. The frontend `AuthContext` decodes this token to extract the user's role and conditionally render navigation elements or restrict access to specific routes (e.g., an unauthorized user attempting to access `/admin/dashboard` is redirected to the landing page).

### 4.5.2 Ticket Management Module
This is the core functionality of the system. 
- **Creation:** Students submit a payload containing `Title`, `Description`, `Category`, and `RoomId`.
- **Assignment:** Administrators can fetch all tickets with a status of 'Pending' and assign them to specific `TechnicianId`s via a PUT request.
- **Resolution:** Technicians view tickets assigned to them and can update the `Status` to 'Resolved', triggering an update in the database.

## 4.6 Graphical User Interfaces (GUI)
The user interface was designed with a focus on usability, accessibility, and modern aesthetics. Below are the implemented interfaces for the system.

### 4.6.1 Landing Page
The landing page provides the first impression of the system. It features a responsive layout with a dark theme, highlighted by subtle glowing background elements. It clearly communicates the purpose of the platform and provides distinct call-to-action buttons directing users to either register or log in.
*(Screenshot: Landing Page)*
![Landing Page](screenshots/landing_page.png)

### 4.6.2 Registration and Authentication
The authentication modals are designed to be intuitive. Input fields feature custom focus states with glowing borders, providing immediate visual feedback. The forms include client-side validation to ensure required fields are populated before submission, reducing unnecessary server load.
*(Screenshot: Authentication Portal)*
![Authentication Modal](screenshots/login_modal.png)

### 4.6.3 Student Dashboard
The student portal provides a personalized view for the user. It displays a summary of their submitted tickets, categorized by their current status. The use of status badges (e.g., a green badge for 'Resolved', yellow for 'Pending') allows for quick scanning of information.
*(Screenshot: Student Dashboard)*
![Student Dashboard](screenshots/student_dashboard.png)

### 4.6.4 Ticket Submission Interface
This interface allows students to report new issues. It is structured as a clear, single-column form to prevent cognitive overload. Dropdown menus are utilized for predefined categories (e.g., Plumbing, Electrical) to ensure data consistency in the backend.
*(Screenshot: Ticket Creation)*
![Ticket Creation](screenshots/ticket_creation.png)

### 4.6.5 Administrator Console
The Admin Console is the control center of the application. It features a sidebar for navigation and a main content area dominated by analytical data. It presents an aggregated view of all maintenance activities across the campus, enabling administrators to identify bottlenecks and assign tasks efficiently.
*(Screenshot: Admin Dashboard)*
![Admin Dashboard](screenshots/admin_dashboard.png)

### 4.6.6 Technician Hub
Designed for efficiency, the Technician Hub lists only the tickets specifically assigned to the logged-in technician. The interface prioritizes actionable data, such as the exact location of the issue and its description, allowing technicians to focus on their work.
*(Screenshot: Technician Hub)*
![Technician Hub](screenshots/technician_hub.png)

## 4.7 Testing and Quality Assurance
Rigorous testing methodologies were employed to validate the system against its functional and non-functional requirements.

### 4.7.1 Unit Testing
Unit tests were written for critical backend components, particularly the authentication logic and data validation services. This ensured that individual functions performed exactly as expected in isolation.

### 4.7.2 Integration Testing
Integration tests verified the correct interaction between the Next.js frontend and the ASP.NET Core backend. This included testing API endpoint responses under various conditions (e.g., providing an invalid JWT, attempting to access a non-existent ticket) to ensure the frontend handled HTTP error codes gracefully.

### 4.7.3 User Acceptance Testing (UAT)
UAT involved simulating real-world scenarios. A test script was created where a mock "Student" reported an issue, an "Admin" assigned it, and a "Technician" resolved it. This end-to-end testing confirmed that the system workflow was logical, intuitive, and met the initial project objectives.

### 4.7.4 Performance and Responsive Testing
The frontend was tested across various screen sizes (mobile, tablet, desktop) using browser developer tools to ensure the responsive design adapted correctly. Furthermore, the glassmorphism CSS effects were optimized to ensure they did not cause rendering lag on lower-end devices.
