let inputTasks = document.querySelector(".inputTask");
let addTask = document.getElementById("addTask");
let taskList = document.querySelector(".task-list");



let tasks = JSON.parse(localStorage.getItem("tasks")) || [] ; 

function render(){
    taskList.innerHTML = "";

tasks.forEach((task , index) => {
   
    let li = document.createElement("li") ; 
    li.textContent = task ; 
    taskList.appendChild(li) ;

    let Deleted = document.createElement("button") ; 
    Deleted.textContent = "X" ; 
    li.appendChild(Deleted) ;


    Deleted.onclick = function() 
    {
        tasks.splice(index, 1 ) ; 
        localStorage.setItem("tasks" , JSON.stringify(tasks)) ; 
        render() ; 

    }    


})








}




addTask.onclick = function()
{
if(inputTasks.value === "")
{
        alert("من فضلك املأ الحقل قبل الإضافة!");
    return;

}

    tasks.push(inputTasks.value) ; 
      localStorage.setItem("tasks" , JSON.stringify(tasks)) ; 
        render() ; 
        inputTasks.value = "" ; 
}


        render() ; 
