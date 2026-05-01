# User Management UI

User Management application built with React + Vite that consumes the [JSONPlaceholder](https://jsonplaceholder.typicode.com) REST API.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | ^19 | UI framework |
| [Vite](https://vite.dev) | ^8 | Build tool & dev server |
| [TanStack React Query](https://tanstack.com/query) | ^5 | Data fetching & caching |
| [Material UI (MUI)](https://mui.com) | ^9 | UI component library |
| [Axios](https://axios-http.com) | ^1 | HTTP client |

## Features

- **Fetch & Display Users** — loads all users from `/users` via `useQuery`, displayed in a MUI data table with columns: ID, Name, Email, Company
- **Add User** — dialog form (Name + Email) with input validation, submitted via `useMutation`, result inserted into query cache
- **Edit User** — per-row edit dialog, updates user data via `PUT /users/:id`, reflects change in cache
- **Delete User** — per-row delete with confirmation dialog, removes user via `DELETE /users/:id`
- **Search** — real-time client-side filtering by name
- **Pagination** — MUI `TablePagination` with 5 / 10 / 25 rows per page options
- **Loading state** — skeleton rows shown while fetching
- **Error state** — MUI Alert shown on fetch failure

## Project Structure

```
src/
├── api/
│   └── users.js              # Axios API calls (fetchUsers, createUser, updateUser, deleteUser)
├── components/
│   ├── UserTable.jsx          # Main table with search & pagination
│   ├── AddUserDialog.jsx      # Add user form dialog
│   ├── EditUserDialog.jsx     # Edit user form dialog
│   └── DeleteUserButton.jsx   # Delete button with confirmation dialog
├── App.jsx                    # App layout & page header
└── main.jsx                   # React Query provider & MUI theme setup
```

## API

Base URL: `https://jsonplaceholder.typicode.com/users`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/users` | Fetch all users |
| POST | `/users` | Create a user (dummy response) |
| PUT | `/users/:id` | Update a user (dummy response) |
| DELETE | `/users/:id` | Delete a user (dummy response) |

> **Note:** JSONPlaceholder is a mock API. POST / PUT / DELETE return dummy responses and do not persist data. The UI simulates persistence by updating the React Query cache directly via `queryClient.setQueryData`.

## Getting Started

### Prerequisites

- Node.js >= 18

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.
