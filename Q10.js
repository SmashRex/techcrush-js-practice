function summarizeStudent(students) {

    return students.map(student => {
        const studentName = student.name.trim()
        const studentScore = student.score
        
        grade(studentScore)

    return `${studentName} scored ${studentScore} - Grade ${grade(studentScore)}`

}
   ) }
    
const grade = (score) => {
            if (score >= 70 && score<=100) {
                return "A"
            } else if (score >= 60 && score<=69) {
                return "B"
            } else if (score>=50 && score<=59){
                return "C"
            } else if (score >=40 && score<=49) {
                return "D"
            } else if (score >=0 && score < 40){
                return "F"
            }

        }
const studentData = [
    {name: "Amara", score: 88},
    {name: "Emmanuel", score: 66},
    {name: "Rex", score: 50}
]

console.log(summarizeStudent(studentData));
