import Person from "./Person.js";

class Student extends Person {

constructor(name, age, grade){

    super(name, age)
    this.grade=grade;
}

getstudentdetails(){

    const Parentdetails =super.getDetails()
    return `${Parentdetails}, Grade: ${this.grade}`
 

}
}
export default Student;