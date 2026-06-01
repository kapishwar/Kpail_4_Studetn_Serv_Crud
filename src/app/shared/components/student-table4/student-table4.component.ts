import { Component, OnInit } from '@angular/core';
import { StduentsService } from '../../services/stduents.service';
import { SNService } from '../../services/sn.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istd } from '../../modules/students';
import { Observable } from 'rxjs';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table4',
  templateUrl: './student-table4.component.html',
  styleUrls: ['./student-table4.component.scss']
})
export class StudentTable4Component implements OnInit {

  constructor(private stdserv : StduentsService,
    private snserv : SNService,
    private dialog : MatDialog
  ) { }

  StudentArr !: Istd[]

  ngOnInit(): void {
    this.fetchdata()

  }


  fetchdata(){
   this.StudentArr =  this.stdserv.fetch()
  }


  onTrackby(index : number, std : Istd){
    return std.id
  }


  OnEdit(std:Istd){
    this.stdserv.edit$.next(std)
  }


  OnRemove(stdid : string){
    

    let config = new MatDialogConfig()
    config.width='300px'
    config.disableClose=true
    config.data=`Are you sure to Remove this ${stdid} student`

    let matdialog = this.dialog.open(GetConfirmComponent,config)

    matdialog.afterClosed()
    .subscribe(isconfig =>{
      if(isconfig===true){
        this.stdserv.onREmove(stdid).subscribe({
          next:res=>{
            this.snserv.Opensnackbar(res.msg)
          },
          error:err=>{
            this.snserv.Opensnackbar(err)
          }
        })
      }
    })
  }

}
