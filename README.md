### Backend

- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, minimalist web framework
- **MongoDB** - NoSQL database for flexible data storage
- **Mongoose** - ODM (Object Data Modeling) library for MongoDB

### Development Tools

- **tsx** - TypeScript execution for Node.js
- **nodemon** - Auto-restart server on file changes
- **ESLint** - Code quality and consistency

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB Atlas account** (or local MongoDB installation)

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev


## 🐛 Challenges Faced & Solutions

### 1. **TypeScript ES Modules Configuration**

**Challenge:**
When starting the project with `npx ts-node-esm src/server.ts`, encountered this error:
```

TypeError [ERR_UNKNOWN_FILE_EXTENSION]: Unknown file extension ".ts"

````

**Root Cause:**
- `ts-node-esm` doesn't properly handle `.ts` extensions in ESM mode
- Conflicts between Node.js ESM loader and TypeScript compilation

**Solution:**
Switched to `tsx` which has better TypeScript + ESM support:

```bash
npm install -D tsx
````

Updated `package.json`:

```json
{
  "scripts": {
    "dev": "nodemon --exec tsx src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

Updated `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "strict": true
  }
}
```

### 2. **MongoDB Connection String with Special Characters**

**Challenge:**
Connection failed with error:

```
Error: querySrv ENOTFOUND _mongodb._tcp.12
```

**Root Cause:**
Password contained `@` symbol (`Wanewa@12`), which is a reserved character in URIs used to separate credentials from hostname.

**Solution:**
URL-encoded the password:

```properties
# Before (BROKEN)
MONGO_URI=mongodb+srv://waneexw:Wanewa@12@cluster.mongodb.net/studentdb

# After (WORKING)
MONGO_URI=mongodb+srv://waneexw:Wanewa%4012@cluster.mongodb.net/studentdb
```

**Alternative Solution:**
Change password to avoid special characters entirely in MongoDB Atlas.

### 3. **Pagination Implementation**

**Challenge:**
Implementing server-side pagination correctly with MongoDB was tricky. Initial attempts had issues:

- Total count was incorrect
- Page calculations were wrong
- Skip/limit logic wasn't working properly
- Frontend couldn't get accurate total pages

**Root Cause:**

- Counting documents separately from the query
- Not returning metadata (total count, total pages) with response
- Improper calculation of skip value

**Solution:**
Implemented proper pagination with metadata:
