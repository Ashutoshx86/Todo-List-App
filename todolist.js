const myproject = document.getElementById("my project");
myproject.style.height = "600px";
myproject.style.width = "600px";
myproject.style.border = "5px solid black";
myproject.style.margin = "10px";
myproject.style.padding = "10px";


const mydiv1 = document.createElement("div");
mydiv1.style.height = "600px";
mydiv1.style.width = "600px";
myproject.appendChild(mydiv1);

const myaddbutton1 = document.createElement("button");
myaddbutton1.innerHTML = "Add Task";
myaddbutton1.style.height = "50px";
myaddbutton1.style.width = "100px";
myaddbutton1.style.backgroundColor = "red";

mydiv1.appendChild(myaddbutton1);

myaddbutton1.onclick = function () {
   mydiv1.style.display = "none";
   description.style.display = "block";
}

const description = document.createElement("form");
description.style.width = "400px";
description.style.height = "400px";
description.style.display = "none";

const input = document.createElement("input");

input.placeholder = "Enter Task Title";
const br = document.createElement("br");
const textarea = document.createElement("textarea");
textarea.placeholder = "Enter Task Description";
const myaddbutton2 = document.createElement("button");
myaddbutton2.innerHTML = "Save Task";
myaddbutton2.style.height = "40px";
myaddbutton2.style.width = "100px";
myaddbutton2.style.backgroundColor = "red";

myaddbutton2.type = "button";
description.appendChild(input);
description.appendChild(textarea);
description.appendChild(myaddbutton2);
myproject.appendChild(description);
myproject.appendChild(description);

const tasks = document.createElement("ul");
mydiv1.appendChild(tasks);

myaddbutton2.onclick = function () {
   const tasktitle = input.value.trim();
   const taskdescription = textarea.value.trim();

   if (tasktitle || taskdescription) {
      const li = document.createElement("li");
      li.textContent = tasktitle + " - " + taskdescription;
      tasks.appendChild(li);
      input.value = "";
      textarea.value = "";
   }

   description.style.display = "none";
   mydiv1.style.display = "block";
};




myaddbutton2.onclick = function () {
   const tasktitle = input.value.trim();
   const taskdescription = textarea.value.trim();

   if (tasktitle || taskdescription) {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = tasktitle + " - " + taskdescription;
      li.appendChild(span);

      const editButton = document.createElement("button");
      editButton.textContent = "Edit";
      editButton.style.marginLeft = "10px";
      editButton.onclick = function () {
         input.value = tasktitle;
         textarea.value = taskdescription;


         tasks.removeChild(li);
         description.style.display = "block";
         mydiv1.style.display = "none";
      };

      li.appendChild(editButton);
      tasks.appendChild(li);

      input.value = "";
      textarea.value = "";
   }

   description.style.display = "none";
   mydiv1.style.display = "block";
};





















