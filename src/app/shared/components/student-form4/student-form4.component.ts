import { Component, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../../modules/students';
import { NgForm } from '@angular/forms';
import { StduentsService } from '../../services/stduents.service';
import { SNService } from '../../services/sn.service';

@Component({
  selector: 'app-student-form4',
  templateUrl: './student-form4.component.html',
  styleUrls: ['./student-form4.component.scss']
})
export class StudentForm4Component implements OnInit {

  isEditMode :boolean = false

  @ViewChild('stdform4') stdform4 !: NgForm

  constructor(private stdserv : StduentsService,
    private snserv : SNService
  ) { }

  ngOnInit(): void {
    this.OnEdit()
  }


  OnSubmit(){
    if(this.stdform4.valid){
      let newstd :Istd = {
        ...this.stdform4.value,
        id:this.snserv.Uid()
      }
      this.stdserv.OnPost(newstd)
      .subscribe({
        next:res=>{
         this.snserv.Opensnackbar(res.msg)
         this.stdform4.reset()

        },
        error:err=>{
          this.snserv.Opensnackbar(err)
        }
      })
    }
  }


  GetEdit!:Istd
  OnEdit(){
    this.stdserv.edit$.subscribe({
      next:res=>{
        this.stdform4.form.patchValue(res)
        this.isEditMode=true
        this.GetEdit = res

      },
      error:err=>{
        this.snserv.Opensnackbar(err)
      }
    })
  }



  onUpdte(){
    if(this.stdform4.valid){
      let uobj : Istd ={
        ...this.stdform4.value,
        id:this.GetEdit.id
      }
      this.stdserv.OnUpdate(uobj).subscribe({
        next:res=>{
          this.stdform4.reset()
          console.log(uobj);
          this.isEditMode = false
          this.snserv.Opensnackbar(res.msg)

        },
        error:err=>{
          this.snserv.Opensnackbar(err)
        }
      })
    }
  }





}
