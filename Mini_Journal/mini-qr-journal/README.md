# Smart Task Prioritization Mobile App

A React Native Expo app for task management with Supabase integration, featuring authentication, task CRUD operations, analytics, and a modern UI.

## 🚀 Features

- **Authentication**: Email/password login and signup with Supabase
- **Task Management**: Create, read, update, and delete tasks
- **Priority System**: High, Medium, Low priority levels with color coding
- **Deadline Tracking**: Due date management with overdue indicators
- **Analytics Dashboard**: Task completion rates and productivity insights
- **Modern UI**: Clean design with blue primary color (#2563EB) and card-based layout
- **Responsive Design**: Optimized for mobile devices

## 📱 Screens

- **LoginScreen**: Authentication with email/password
- **TaskListScreen**: View all tasks with completion and deletion actions
- **AddTaskScreen**: Create new tasks with title, description, priority, and deadline
- **AnalyticsScreen**: Productivity insights and task statistics
- **ProfileScreen**: User profile and app settings

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Update `lib/supabase.js` with your credentials:

```javascript
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
```

### 3. Database Schema

Create the following table in your Supabase SQL editor:

```sql
-- Create tasks table
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  priority INTEGER NOT NULL CHECK (priority IN (1, 2, 3)), -- 1=High, 2=Medium, 3=Low
  deadline TIMESTAMP WITH TIME ZONE NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own tasks" ON tasks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tasks" ON tasks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tasks" ON tasks
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tasks" ON tasks
  FOR DELETE USING (auth.uid() = user_id);
```

### 4. Run the App

```bash
# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## 🎨 Design System

### Colors
- **Primary**: #2563EB (Blue)
- **Secondary**: #F3F4F6 (Light Gray)
- **Success**: #22C55E (Green)
- **Warning**: #FACC15 (Yellow)
- **Error**: #EF4444 (Red)
- **Text**: #1F2937 (Dark Gray)
- **Muted**: #6B7280 (Medium Gray)

### Typography
- **Font Family**: System default (Inter on iOS, Roboto on Android)
- **Headings**: Bold, 28px
- **Body**: Regular, 16px
- **Captions**: Medium, 12px

### Components
- **Cards**: White background, 16px border radius, subtle shadows
- **Buttons**: 12px border radius, primary blue background
- **Inputs**: 12px border radius, light gray background
- **Icons**: Ionicons from @expo/vector-icons

## 📊 Task Priority System

- **High Priority (1)**: Red indicator, urgent tasks
- **Medium Priority (2)**: Yellow indicator, normal tasks  
- **Low Priority (3)**: Green indicator, low urgency tasks

## 🔐 Authentication Flow

1. User opens app → LoginScreen if not authenticated
2. User signs up/in → Supabase handles authentication
3. Session persists using AsyncStorage
4. User navigates to MainTabs (TaskList, AddTask, Analytics, Profile)
5. Sign out returns to LoginScreen

## 📱 Navigation Structure

```
App
├── LoginScreen (if not authenticated)
└── MainTabs (if authenticated)
    ├── Home (TaskListScreen)
    ├── AddTask (AddTaskScreen)
    ├── Analytics (AnalyticsScreen)
    └── Profile (ProfileScreen)
```

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up Supabase project and configure credentials
4. Create the database schema
5. Run the app: `npm start`

## 📝 Notes

- The app uses Supabase for authentication and data storage
- All tasks are user-specific (Row Level Security enabled)
- The UI follows Material Design principles with custom styling
- Icons are from Ionicons (@expo/vector-icons)
- Navigation uses React Navigation v6 with bottom tabs

## 🔧 Troubleshooting

- Make sure Supabase credentials are correctly configured
- Ensure the database schema is created with proper RLS policies
- Check that all dependencies are installed correctly
- For iOS: Make sure you have Xcode installed
- For Android: Make sure you have Android Studio and SDK installed
