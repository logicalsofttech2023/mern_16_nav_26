function College(name, department, address, contact, start, end) {
    this.name = name;
    this.department = department;
    this.address = address;
    this.contact = contact;
    this.start = start;
    this.end = end;

    // Method 1: Exam details
    this.exam = function (student, examTime, examSubject) {
        console.log(`--- College Exam ---
College Name: ${this.name}
Department: ${this.department}
Address: ${this.address}
Student: ${student}
Subject: ${examSubject}
Exam Time: ${examTime} (College Hours: ${this.start} - ${this.end})
`);
    };

    // Method 2: College function/event details
    this.collegeFunction = function (functionName, functionTime, totalStudents) {
        console.log(`--- College Event ---
College Name: ${this.name}
Department: ${this.department}
Event Name: ${functionName}
Event Time: ${functionTime}
Total Students: ${totalStudents}
Contact: ${this.contact}
`);
    };

}

// Create instances using the 'new' keyword
const rgpv = new College(
    "RGPV",
    "EC",
    "Gandhi Nagar, Bhopal",
    "8787878767",
    "10:00am",
    "4:00pm",
);

// const oct = new College(
//     "OCT",
//     "ME",
//     "Patel Nagar, Bhopal",
//     "98987676565",
//     "10:00am",
//     "4:00pm",
// );
// const lnct = new College(
//     "LNCT",
//     "CSE",
//     "Raisen Road, Bhopal",
//     "6565465656",
//     "10:00am",
//     "4:00pm",
// );

// Call the methods on each college object

rgpv.exam("Aarav", "11:00am", "Digital Electronics");

rgpv.collegeFunction("New Year Party", "11:00am", 500);



// oct.collegeFunction("Tech Fest", "2:00pm", 250);
// lnct.exam("Priya", "10:30am", "Data Structures");
