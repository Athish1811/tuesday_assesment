import {students,calculateAverage, filterPassed,fetchStudents} from "./utils.js";

async function main() {
  try {
    const students = await fetchStudents();
    const Students = filterPassed(students, student => student.mark >= 35);
    const averageMark = calculateAverage(Students);
    console.log("Students",students);
    
    console.log("Average Mark:", averageMark);
    console.log("Passed Students:", Students);
  } catch (error) {
    console.error("Error fetching students:", error);
  } finally {
    console.log("Operation completed.");
  }     
}

main();

