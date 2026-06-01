export interface Istd {
      id: string;
    fullName: string;
    attendance: number;
    grade: string;
    gender:string
}

export interface Ires<T>{
    msg : string;
    data:T
}