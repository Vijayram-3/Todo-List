let arr=[];
let req=prompt("enter your request");
while(true){
    if(req == "quit"){
        console.log("you are quitted");
        break;

    }
    else if(req=="list"){
        for(let i=0;i<arr.length;i++){
            console.log(i,arr[i]);
        }
    }
    else if(req=="add"){
        let task=prompt("please enter the task you want add");
        arr.push(task);
        console.log("task is added")
    }

    else if(req=="delete"){
        let idx=prompt("please enter idx you want to delete");
        arr.splice(idx,1);
        console.log("task deleted")
    }

    else{
        console.log("wrong request please try again")
    }
    req=prompt("enter your request");
}