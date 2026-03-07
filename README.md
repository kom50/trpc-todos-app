# Todo App - tRPC Monorepo

A full-stack todo application built with **tRPC**, **React**, **Express**, and **MongoDB**. This monorepo demonstrates end-to-end type safety with a modern tech stack.

## 🚀 Features

- ✅ Create, read, update, and delete todos
- 🎨 Beautiful UI with TailwindCSS
- 🔄 Real-time syncing with React Query
- 📝 Form validation with Zod
- 🎯 Type-safe API with tRPC
- 🗄️ MongoDB with Prisma ORM
- 📦 Monorepo structure with shared types
- 🔄 CORS-enabled Express server
- ⚡ Hot-reload development

## 🛠️ Tech Stack

### Frontend

- **React** 19.2 - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool with HMR
- **TailwindCSS** 4 - Styling
- **TanStack React Query** - Server state management
- **TanStack React Router** - Client-side routing
- **tRPC Client** - Type-safe API client
- **Zod** - Schema validation
- **Lucide React** - Icons

### Backend

- **Node.js** - Runtime
- **Express** - Web framework
- **tRPC Server** - RPC framework for type-safe APIs
- **Prisma** - ORM for MongoDB
- **MongoDB** - Database
- **Zod** - Schema validation
- **CORS** - Cross-Origin Resource Sharing

## 📁 Project Structure

```
todo-app/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── todo/        # Todo-specific components
│   │   │   └── ui/          # UI primitives
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utilities and tRPC setup
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Helper functions
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── server/                    # Express + tRPC backend
│   ├── src/
│   │   ├── routers/         # tRPC routers
│   │   ├── services/        # Business logic
│   │   ├── schemas/         # Zod validation schemas
│   │   ├── middleware/      # Express middleware
│   │   ├── lib/             # Utilities (Prisma client)
│   │   ├── trpc/            # tRPC setup
│   │   └── index.ts         # Server entry point
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   ├── tsconfig.json
│   └── docker-compose.yml   # MongoDB setup
│
├── package.json              # Root package (monorepo config)
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18
- **npm** or **yarn**
- **MongoDB** (local or Docker)

### Installation

1. **Clone or navigate to the project:**

   ```bash
   cd todo-app
   ```

2. **Install dependencies for all workspaces:**

   ```bash
   npm run install:all
   ```

3. **Set up environment variables:**

   Create `server/.env` file:

   ```env
   DATABASE_URL=mongodb://localhost:27017/todos
   PORT=4000
   CORS_ORIGIN=http://localhost:5173
   ```

4. **Start MongoDB** (using Docker Compose):

   ```bash
   cd server
   docker-compose up -d
   ```

5. **Generate Prisma Client:**

   ```bash
   npm run prisma:generate
   ```

6. **Push schema to database:**
   ```bash
   npm run prisma:push
   ```

### Development

Start both client and server with hot-reload:

```bash
npm run dev
```

This runs:

- **Server** on `http://localhost:4000`
- **Client** on `http://localhost:5173`

### Separate Commands

Start only the server:

```bash
npm run dev:server
```

Start only the client:

```bash
npm run dev:client
```

## 📚 Available Scripts

### Root Level

```bash
npm run dev              # Start dev server + client
npm run dev:server      # Start dev server only
npm run dev:client      # Start dev client only
npm run build           # Build both client and server
npm run build:server    # Build server only
npm run build:client    # Build client only
npm run start           # Start production builds
npm run start:server    # Start production server
npm run start:client    # Start production client
npm run install:all     # Install deps in all workspaces
npm run prisma:generate # Generate Prisma Client
npm run prisma:push     # Push schema to database
```

### Database Management

```bash
# In server directory
npm run db:generate     # Generate Prisma Client
npm run db:push         # Push schema changes to MongoDB
npm run db:studio       # Open Prisma Studio UI
```

## 🔌 API Endpoints

The tRPC server provides the following procedures:

### Todo Router

- `todo.list()` - Get all todos
- `todo.get(id)` - Get a single todo by ID
- `todo.create(data)` - Create a new todo
- `todo.update(id, data)` - Update a todo
- `todo.delete(id)` - Delete a todo
- `todo.toggle(id)` - Toggle todo completion status

All endpoints are fully type-safe through tRPC's end-to-end type checking.

## 🗄️ Database Schema

**Todo Model**

```prisma
model Todo {
  id          String   @id @default(auto()) @map("_id") @db.ObjectId
  title       String
  description String   @default("")
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

Future plans include User authentication and per-user todos.

## 🔐 Type Safety

This project leverages tRPC to provide:

- **Automatic type inference** - Client types match server types
- **Runtime validation** - Zod schemas validate input/output
- **IDE autocompletion** - Full TypeScript autocomplete on API calls
- **Compile-time safety** - Catch errors before runtime

## 🧪 Development Tips

### Prisma Studio

View and edit your database visually:

```bash
npm run prisma:studio
```

### Hot Module Replacement (HMR)

Both client and server support HMR for instant feedback during development.

### Adding New Todo Properties

1. Update `server/prisma/schema.prisma`
2. Run `npm run prisma:push`
3. Update `server/src/schemas/todo.schema.ts` validation
4. Update `client/src/types/todo.ts` types
5. Update components as needed

## 📦 Building for Production

```bash
npm run build
```

This produces optimized builds in:

- `client/dist/` - Static client bundle
- `server/dist/` - Compiled server code

Then start with:

```bash
npm run start
```

## 🐛 Troubleshooting

**MongoDB connection error:**

- Ensure Docker is running: `docker-compose up -d` in the server directory
- Check `DATABASE_URL` in `.env`

**Port already in use:**

- Server default: 4000 → set `PORT` in `.env`
- Client default: 5173 → set `VITE_PORT` in `client/.env`

**Type errors in editor:**

- Run `npm run prisma:generate` to update Prisma types
- Restart TypeScript server in your editor

## 📝 Future Enhancements

- [ ] User authentication & authorization
- [ ] Per-user todos with relationships
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Dark mode
- [ ] Offline support with service workers
- [ ] Real-time updates with WebSockets
