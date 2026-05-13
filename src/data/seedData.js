export const defaultClasses = [
  {
    id: 'class-stem-a',
    name: 'STEM Explorers A',
    level: 'Primary 5',
    teacher: 'Ms. Lim',
    schedule: 'Saturday 10:00 AM',
    courses: ['Robotics', 'Arduino', 'Drone Technology'],
    status: 'active',
  },
  {
    id: 'class-robotics-b',
    name: 'Robotics Builders B',
    level: 'Primary 4',
    teacher: 'Mr. Kumar',
    schedule: 'Wednesday 4:00 PM',
    courses: ['Robotics', 'micro:bit'],
    status: 'active',
  },
];

export const defaultUsers = [
  {
    id: 'teacher-main',
    name: 'Edison Teacher',
    username: 'teacher',
    password: 'Edison@123',
    role: 'teacher',
    level: 'Teacher',
    classId: 'class-stem-a',
    avatar: 'ET',
    status: 'active',
  },
  {
    id: 'student-aiden',
    name: 'Aiden Tan',
    username: 'aiden.tan',
    password: 'edison123',
    role: 'student',
    level: 'Primary 5',
    classId: 'class-stem-a',
    avatar: 'AT',
    status: 'active',
  },
];
