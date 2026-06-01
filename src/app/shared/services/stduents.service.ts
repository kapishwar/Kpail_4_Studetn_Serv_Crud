import { Injectable } from '@angular/core';
import { Ires, Istd } from '../modules/students';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StduentsService {

  students : Istd[] = [
  {
    id: '1',
    fullName: 'Aarav Sharma',
    attendance: 92,
    grade: 'A',
    gender:'🙋🏼‍♂️'
  },
  {
    id: '2',
    fullName: 'Diya Patel',
    attendance: 45,
    grade: 'C',
    gender:'🙋🏼‍♀️'
  },
  {
    id: '3',
    fullName: 'Rohan Mehta',
    attendance: 76,
    grade: 'B',
    gender:'🙋🏼‍♂️'
  },
  {
    id: '4',
    fullName: 'Anaya Singh',
    attendance: 55,
    grade: 'A+',
    gender:'🙋🏼‍♀️'
  }
];

  constructor() { }


  //fech api call
  fetch(){
    return this.students
  }

  //post api call 
  OnPost(std : Istd):Observable<Ires<Istd>>{
    this.students.unshift(std)

    return of({
      msg:`${std.fullName} is Created successfully...`,
      data:std
    })

  }


  //edit api call
  edit$ : Subject<Istd> = new Subject()


  //Update api call
  OnUpdate(std:Istd):Observable<Ires<Istd>>{
    let uid = this.students.findIndex(t=>t.id === std.id)
    this.students[uid]=std

    return of({
      msg:`${std.fullName} student is Updated successfully...`,
      data:std
    })
  }

  //remove api call
  onREmove(stdid:string):Observable<Ires<string>>{
    let rid = this.students.findIndex(t=> t.id === stdid)
    this.students.splice(rid,1)


    return of({
      msg:`${stdid} students is Removed Successfully...`,
      data:stdid
    })
  }


}
