import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SNService {

  constructor(private snackbar : MatSnackBar) { }



  Opensnackbar(msg:string){
    this.snackbar.open(msg ,'Closed',{
      duration:3000,
      verticalPosition:'top',
      horizontalPosition:'left'
    })
  }

  Uid(){
    return crypto.randomUUID()
  }
}
