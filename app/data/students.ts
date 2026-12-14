export interface Student {
  name: string
  studentId: string
  course: string
  year: number
  bio: string
  photo?: string
}

export const students: Student[] = [
  {
    name: 'Mara Velasco',
    studentId: '2024-00118',
    course: 'BS Computer Science',
    year: 2,
    bio: 'Likes small, tidy web apps and keeps a notebook of keyboard shortcuts.',
  },
  {
    name: 'Tobin Arcega',
    studentId: '2023-00452',
    course: 'BS Information Technology',
    year: 3,
    bio: 'Runs the campus robotics club and fixes printers nobody else will touch.',
  },
  {
    name: 'Lena Oduya',
    studentId: '2025-00031',
    course: 'BS Multimedia Arts',
    year: 1,
    bio: 'Draws interface sketches on index cards before opening any design tool.',
  },
  {
    name: 'Rafael Santoro',
    studentId: '2022-00287',
    course: 'BS Computer Engineering',
    year: 4,
    bio: 'Building a weather station for his thesis and logs every reading.',
  },
  {
    name: 'Isha Delmonte',
    studentId: '2024-00305',
    course: 'BS Information Systems',
    year: 2,
    bio: 'Enjoys turning messy spreadsheets into clean, searchable tables.',
  },
  {
    name: 'Noel Briones',
    studentId: '2023-00076',
    course: 'BS Computer Science',
    year: 3,
    bio: 'Tutors first-years in programming basics every Thursday afternoon.',
  },
]
