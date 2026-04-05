let todos = JSON.parse(localStorage.getItem("todos")) || [];

//دالة اضافة مهمة
const add = () => {
    //مناخد ادخال المستخدم
    const titel = document.getElementById("titel").value;
    const description = document.getElementById("description").value;

    //اضافتها للقاءمة
    if (titel === "") {
        return;
    }
    
    todos.push({
        titel: titel,
        status: false,
        description: description,
    });
    
    document.getElementById("titel").value = "";
    document.getElementById("description").value = "";
    render();
    //تخزين البيانات ضمن localStorage
    localStorage.setItem("todos", JSON.stringify(todos));
}

// دالة تاخد الباينات من القائمةوتعرضها في المتصفح 
function render() {
    //const list العنصر اللي يكون فيه المهام
    const list = document.getElementById("list");
    //تنظيف القائمة
    list.innerHTML = "";
    
    //حلقة بتمر على كل العناصر
    todos.forEach((todo, i) => {
        //ثلاث عناصر لكل مهمة عنصر جديد
        const li = document.createElement("li");
        const div = document.createElement("div");
        const span = document.createElement("span");
        const small = document.createElement("small");
        const del = document.createElement("button");
        
        //تعبئة المحتوى   
        span.textContent = todo.titel;
        small.textContent = todo.description;
        del.textContent = "x";
        
        //عند الضغط على ❌ → حذف
        //عند الضغط على النص → تغيير الحالة
        del.onclick = () => remove(i);
        span.onclick = () => toggleStatus(i);
        
        //إذا منجزة → خط عليها
        if (todo.status) span.classList.add("done");
        
        //عرض العناصر
        div.appendChild(span);
        div.appendChild(small);
        li.appendChild(div);
        li.appendChild(del);
        list.appendChild(li);
    });
}

//دالة حذف مهمة
const remove = (index) => {
    todos.splice(index, 1);
    render();
    //تخزين البيانات ضمن localStorage
    localStorage.setItem("todos", JSON.stringify(todos));
}

//تغيير الشكل
function toggleStatus(index) {
    todos[index].status = !todos[index].status;
    render();
    //تخزين البيانات ضمن localStorage
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Initial render
render();