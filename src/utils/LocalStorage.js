const legacyEmployees = [
  {
    id: 1,
    name: "Ayaan",
    email: "employee1@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Design Login Page",
        description: "Create a responsive login page UI using Tailwind CSS.",
        date: "2026-12-14",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Build Navbar",
        description: "Develop a responsive navigation bar for the dashboard.",
        date: "2026-12-15",
        category: "Development",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Button Alignment",
        description: "Correct button spacing and alignment issues.",
        date: "2026-12-11",
        category: "UI Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Create Dashboard",
        description: "Build the employee dashboard layout.",
        date: "2026-12-16",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Update Documentation",
        description: "Document all completed frontend components.",
        date: "2026-12-12",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    name: "Zaid",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Create User Profile",
        description: "Develop a user profile page with editable fields.",
        date: "2026-12-14",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Design Landing Page",
        description: "Create an attractive landing page for the application.",
        date: "2026-12-15",
        category: "Design",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Test Login Form",
        description: "Test login validation and error handling.",
        date: "2026-12-10",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Optimize Images",
        description: "Compress images and improve page loading speed.",
        date: "2026-12-17",
        category: "Optimization",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix API Integration",
        description: "Resolve issues with the user API integration.",
        date: "2026-12-12",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    name: "Hamza",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Build Sidebar",
        description: "Create a collapsible sidebar for dashboard navigation.",
        date: "2026-12-14",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Create Task Cards",
        description: "Design reusable cards to display employee tasks.",
        date: "2026-12-16",
        category: "UI Design",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Responsive Layout",
        description: "Make the dashboard responsive on mobile devices.",
        date: "2026-12-11",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Add Search Feature",
        description: "Implement search functionality for employee tasks.",
        date: "2026-12-18",
        category: "Development",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Resolve CSS Issues",
        description: "Fix layout inconsistencies across dashboard pages.",
        date: "2026-12-12",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    name: "Faizan",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 2,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Develop Settings Page",
        description: "Create a settings page for account preferences.",
        date: "2026-12-15",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Implement Dark Mode",
        description: "Add dark mode support throughout the application.",
        date: "2026-12-16",
        category: "Frontend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Validate Form Fields",
        description: "Add validation to all employee form fields.",
        date: "2026-12-10",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Improve Accessibility",
        description: "Add accessible labels and keyboard navigation.",
        date: "2026-12-18",
        category: "Accessibility",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Date Picker",
        description: "Resolve date selection issues in task creation.",
        date: "2026-12-12",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    name: "Salman",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Build Reports Page",
        description: "Develop a reports page displaying task statistics.",
        date: "2026-12-14",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Create Notifications",
        description: "Implement notifications for newly assigned tasks.",
        date: "2026-12-16",
        category: "Frontend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Test Dashboard",
        description: "Perform functional testing of dashboard components.",
        date: "2026-12-11",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Implement Filters",
        description: "Add filtering by task category and status.",
        date: "2026-12-17",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Logout Feature",
        description: "Resolve session cleanup issues during logout.",
        date: "2026-12-12",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];

const KEYS = {
  employees: "ems:employees:v2",
  session: "ems:session:v2",
};

const statusOf = (t) =>
  t.active ? "active" : t.completed ? "completed" : t.failed ? "failed" : "new";

const seedEmployees = legacyEmployees.map((emp) => ({
  id: emp.id,
  name: emp.name,
  email: emp.email,
  password: emp.password,
  tasks: emp.tasks.map((t, i) => ({
    id: `${emp.id}-${i + 1}`,
    title: t.title,
    description: t.description,
    date: t.date,
    category: t.category,
    status: statusOf(t),
  })),
}));

export const admins = [
  { id: 1, name: "Kaif", email: "admin@example.com", password: "123" },
];

const read = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("localStorage write failed:", error);
  }
};

export const loadEmployees = () => {
  const stored = read(KEYS.employees);
  if (stored) return stored;
  write(KEYS.employees, seedEmployees);
  return seedEmployees;
};

export const saveEmployees = (employees) => write(KEYS.employees, employees);

export const loadSession = () => read(KEYS.session);
export const saveSession = (session) => write(KEYS.session, session);
export const clearSession = () => localStorage.removeItem(KEYS.session);