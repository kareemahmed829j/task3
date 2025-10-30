const students = [
  {
    name: "Ahmed",
    age: 17,
    grade: "A",
    subject: "Math",
    teacher: "Mr. Khaled",
    isPresent: true,
    absences: 1,
    score: 92,
  },
  {
    name: "Mahmoud",
    age: 18,
    grade: "B",
    subject: "Physics",
    teacher: "Ms. Salma",
    isPresent: true,
    absences: 2,
    score: 85,
  },
  {
    name: "Sara",
    age: 17,
    grade: "A+",
    subject: "English",
    teacher: "Mr. Tamer",
    isPresent: false,
    absences: 0,
    score: 98,
  },
  {
    name: "Omar",
    age: 16,
    grade: "C",
    subject: "History",
    teacher: "Mrs. Dina",
    isPresent: false,
    absences: 4,
    score: 67,
  },
  {
    name: "Nour",
    age: 17,
    grade: "B+",
    subject: "Biology",
    teacher: "Mr. Yasser",
    isPresent: true,
    absences: 1,
    score: 89,
  },
  {
    name: "Youssef",
    age: 18,
    grade: "A-",
    subject: "Chemistry",
    teacher: "Ms. Fatma",
    isPresent: true,
    absences: 0,
    score: 91,
  },
  {
    name: "Hala",
    age: 16,
    grade: "C+",
    subject: "Geography",
    teacher: "Mr. Ahmed",
    isPresent: false,
    absences: 3,
    score: 72,
  },
];
// --------------------------------------------------------------------


// استخدم Template Literals
//  علشان تنسق المخرجات داخل عناصر HTML بطريقة أنيقة:

let i = 0;
let absentCount = 0;
let topStudents = 0;

while (i < students.length) {
  // عدد الغائبين
  if (students[i].isPresent === false) {
    absentCount++;
  }

  // عدد المتفوقين
  if (students[i].score >= 90) {
    topStudents++;
  }

  i++;
}
// طباعة النتائج
document.write(`
<h1>قائمه الطلاب</h1>
  <div class="text">
    <h3 class="absentCount">عدد الطلاب الغائبين: ${absentCount}⚠️</h3>
    <h3 class="topStudents">عدد الطلاب المتفوقين: ${topStudents}🥇</h3>
  
  </div>

<hr>
`);



















// الحضور والدرجات:
// لو الطالب حاضر ودرجته ≥ 90 → اطبع "🏅 Excellent Student"




for (const student of students){

if (student.isPresent && student.score >= 90){
    console.log("🏅 Excellent Student")
}
// --------------------------------------------------------------

// لو الطالب غايب أكتر من 3 مرات أو درجته أقل من 50 → اطبع "⚠️ Needs Tracking"
// غير كده → "🆕 New Student"
else if(student.absences > 3 || student.score < 50){
    console.log("⚠️ Needs Tracking")
}
else{
    console.log("🆕 New Student")
}
// ---------------------------------------------------------------------------

// التصنيف حسب التقدير (switch case):
// switch (student.grade){
//     case "A": 
//     console.log("🥇 ممتاز");
//     break;
//     case "A+": 
//     console.log("🎉 ممتاز جدًا جدًا");
//     break;
//     case "A-": 
//     console.log("🥈 جيد جدًا");
//     break;
//     case "B+": 
//     console.log("👍 جيد");
//     break;
//     case "B": 
//     console.log("🙂 مقبول");
//     break;
//     case "C+": 
//     console.log("⚠️ تحت المتوسط");
//     break;
//     case "C": 
//     console.log("❌ ضعيف");
//     break;
// default:
//     console.log("📚 غير مصنف")
// ;
// }

































document.write(`
  <div class="Container">
  <div class="box">


  <div class="name">
  <h3>  ${student.name}</h3>

 
  
  </div>
<hr>



  <div class="age">
  ${student.age}
     : العمر 
  </div>





  <div class="subject">
  ${student.subject}
     : الماده 
  </div>




  <div class="teacher">
  ${student.teacher}
     : المعلم 
  </div>





  <div class="grade">
  ${student.grade}
     : الدرجه 
  </div>






  <div class="absences">
  ${student.absences}
     : الغيابات 
  </div>



  <div class="absences">
  ${student.absences}
     : الغيابات 
  </div>
 












  
  
  `)





document.write(`
  <div class="score">
  ${student.score}
     : الدرجه 
  </div>
 

  
  
  `)






  

if (student.isPresent === true){
  document.write(`<div class="isPresentTrue">✅حاضر </div>`)
}else{
  document.write(`<div class="isPresentFalse">❌غائب  </div>`)}


























if (student.isPresent && student.score >= 90){
    document.write(`<div class="Excellent">🏅 Excellent Student </div>`)
}
// --------------------------------------------------------------

// لو الطالب غايب أكتر من 3 مرات أو درجته أقل من 50 → اطبع "⚠️ Needs Tracking"
// غير كده → "🆕 New Student"
else if(student.absences > 3 || student.score < 50){
    document.write(`<div class="NeedsTracking "> ⚠️ NeedsTracking  </div> `)
}
else{
    document.write( `<div class=" NewStudent ">🆕 New Student</div>`)
}

















switch (student.grade){
    case "A": 
     document.write(`<div class="Grades1">🥇 ممتاز</div>`);
    break;
    case "A+": 
     document.write( `<div class="Grades2">🎉 ممتاز جدًا جدًا</div>`);
    break;
    case "A-": 
     document.write(`<div class="Grades3">🥈 جيد جدًا</div>`);
    break;
    case "B+": 
     document.write(`<div class="Grades4">👍 جيد</div>`);
    break;
    case "B": 
     document.write( `<div class="Grades5">🙂 مقبول</div>`);
    break;
    case "C+": 
     document.write(`<div class="Grades6"> ⚠️ تحت المتوسط</div>`);
    break;
    case "C": 
     document.write(`<div class="Grades7"> ❌ ضعيف</div>`);
    break;
default:
     document.write( `<div class="Grades8"> 📚 غير مصنف</div>`)
;
}





document.write(`
  
  
  
  </div>
  
  
  
  </div>
  
  
  
  `)







}























 


// `);






















