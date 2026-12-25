# 🎟️ Ashor – Discover Events, Create Experiences

\<p align="center">   A role-based event discovery and management platform that connects event attendees, organizers, and administrators in one place. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white](https://img.shields.io/badge/Next.js-000000?style=for-the-badge\&logo=next.js\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-20232A?style=for-the-badge\&logo=react\&logoColor=61DAFB)" />   \<img src="[https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" /> \</p>

---

## 📖 About The Project

**Ashor** is an event discovery and management platform designed to simplify how people discover events, organize experiences, and manage event-related activities.

Finding interesting events, managing registrations, and coordinating event operations can often be challenging when everything is handled through separate platforms. Ashor aims to bring these activities together in one centralized system.

The platform provides dedicated experiences for three different user roles: **Clients, Organizers, and Administrators**, allowing each user to access the functionality relevant to their responsibilities.

## 🎯 Problem Statement

Event discovery and management often involve several disconnected processes:

- Attendees struggle to discover events that match their interests.
- Event organizers need an organized way to manage their events and attendees.
- Administrators need centralized control over platform activities and users.
- Event registration, payment, and ticket verification can become difficult to coordinate.

**Ashor addresses these challenges** by providing a centralized platform with role-based access and integrated event-related functionality.

## 👥 User Roles

### 1. 🎫 Client

Clients are users who explore and participate in events.

- Discover and explore available events.
- View event details and relevant information.
- Access event registration and booking functionality.
- Manage their event participation.
- Access digital ticketing functionality.

### 2. 🎤 Organizer

Organizers are responsible for creating and managing events.

- Access a dedicated organizer dashboard.
- Create and manage event information.
- Organize event-related activities.
- Manage attendee and booking information.
- Monitor event operations.

### 3. 🛡️ Administrator

Administrators oversee the platform and its activities.

- Access the admin dashboard.
- Manage platform users and activities.
- Monitor event-related operations.
- Maintain centralized platform oversight.
- Manage the overall platform environment.

## ✨ Key Features

### 1. 🔎 Event Discovery

Explore events through an organized interface and access essential event information to find interesting experiences.

### 2. 🎟️ Event Registration & Ticketing

A streamlined event participation experience with payment integration and digital ticketing capabilities.

### 3. 📊 Role-Based Dashboards

Dedicated dashboard experiences for clients, organizers, and administrators, ensuring that each role has access to relevant platform functionality.

### 4. 📱 QR Code Ticketing

QR code generation for digital tickets, providing a convenient foundation for ticket identification and event entry verification.

### 5. 💳 Secure Authentication & Payment Integration

Authentication powered by Better Auth and payment processing infrastructure powered by Stripe to support account management and event transactions.

## 🛠️ Technology Stack

| Technology              | Purpose                           |
| ----------------------- | --------------------------------- |
| **Next.js 16**          | Full-stack React framework        |
| **React 19**            | User interface development        |
| **TypeScript**          | Type-safe development             |
| **Tailwind CSS 4**      | Responsive styling                |
| **shadcn/ui & Base UI** | Reusable UI components            |
| **Lucide React**        | Icons                             |
| **MongoDB**             | Database                          |
| **Better Auth**         | Authentication and authorization  |
| **Stripe**              | Payment integration               |
| **QR Code React**       | QR code generation                |
| **Swiper**              | Interactive sliders and carousels |
| **Motion**              | Animations and transitions        |

## 🌐 Live Links

| Resource              | Link                                              |
| --------------------- | ------------------------------------------------- |
| **Live Application**  | [Ashor](https://ashor-client.vercel.app)                   |
| **GitHub Repository** | [Ashor](https://github.com/arijitbarua-dev/Ashor) |

## 🔑 Demo Credentials

Use the following demo accounts to explore the platform's different user roles.

| Role          | Email                                            | Password    |
| ------------- | ------------------------------------------------ | ----------- |
| **Client**    | [nusrat@example.com](mailto\:nusrat@example.com) | `123456@Ab` |
| **Organizer** | [arijit@gmail.com](mailto\:arijit@gmail.com)     | `123456@Ab` |
| **Admin**     | [labony@gmail.com](mailto\:labony@gmail.com)     | `123456@Ab` |

**Admin Login:** Use the administrator credentials above to access the admin dashboard and explore administrative functionality.

> **Security Note:** These credentials are intended strictly for demonstration purposes. Do not use real personal accounts or production passwords in a public README. Ensure these demo accounts have restricted permissions and no access to sensitive data.

## 🎨 Design Decision

### Role-Based Dashboard Architecture

One important design decision in Ashor was implementing separate dashboard experiences for Clients, Organizers, and Administrators.

**Why?**

Each user group interacts with the platform differently. Combining every functionality into one generic dashboard could make the interface confusing and unnecessarily complicated.

By separating the experiences based on user roles:

- Clients can focus on discovering and participating in events.
- Organizers can focus on event operations and management.
- Administrators can focus on platform-wide oversight.

This approach improves navigation, reduces interface complexity, and makes the overall user experience more organized.

## ⚙️ Installation & Setup

Follow these steps to run Ashor locally.

**1. Clone the repository**

```bash
git clone https://github.com/arijitbarua-dev/Ashor.git
```

**2. Navigate to the project directory**

```bash
cd Ashor
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the root directory and add the required configuration for:

- MongoDB connection
- Better Auth
- Stripe API keys

**5. Start the development server**

```bash
npm run dev
```

**6. Open the application**

Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Repository

**GitHub:** [https://github.com/arijitbarua-dev/Ashor](https://github.com/arijitbarua-dev/Ashor)

---

\<p align="center">
&#x20; \<b>Ashor – Bringing People Together Through Experiences.\</b>
&#x20; \<br />
&#x20; Built with ❤️
\</p>
