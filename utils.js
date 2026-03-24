export const students = [
  { name: "Aarav", marks: [78, 82, 69] },
  { name: "Diya", marks: [45, 50, 48] },
  { name: "Kiran", marks: [88, 91, 85] },
  { name: "Meera", marks: [60, 64, 58] }
];

export function filterPassed(students, callback) {
  return students.filter(callback);
}


export function calculateAverage(students) {
  const total = students.reduce((sum, s) => sum + s.marks, 0);
  return total / students.length;
}

export function fetchStudents() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
       { name: "Aarav", marks: [78, 82, 69] },
       { name: "Diya", marks: [45, 50, 48] },
       { name: "Kiran", marks: [88, 91, 85] },
       { name: "Meera", marks: [60, 64, 58] }
      ]);
    }, 1000);
  });
}