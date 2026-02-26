const input=document.getElementById("todoInput")
const btn=document.getElementById("addBtn")


const getTodo=()=>{
    const data=localStorage.getItem("isler");

    return data? JSON.parse(data):[];
}



btn.addEventListener("click", ()=>{
    if(text==="")return

    const butunIsler=getTodo();

    const yeniIs={
        id:Date.now(),
        metn: text,
        hazirdir: false
    };

    butunIsler.push(yeniIs);
    localStorage.setItem("isler",JSON.stringify(butunIsler))

    input.value="";
    ekranCixart()
})


const silTodo=(id)=>{
    let butunIsler=getTodo()
    butunIsler=butunIsler.filter(is=>is.id !==id)

    localStorage.setItem("isler",JSON.stringify(butunIsler));
    ekranCixart()
};



const yenileTodo =(id)=>{
    let butunIsler=getTodo();
    butunIsler=butunIsler.map(is=>{
        if(is.id===id){
            is.hazirdir=!is.hazirdir
        }
        return is;
        
    })
    localStorage.setItem("isler",JSON.stringify(butunIsler))
}


const list = document.getElementById("todoList");

const ekranaCixar = () => {
    const isler = getTodos();
    list.innerHTML = ""; 

    isler.forEach(is => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span style="${is.hazirdir ? 'text-decoration: line-through' : ''}" onclick="yenileTodo(${is.id})">
                ${is.metn}
            </span>
            <button class="delete-btn" onclick="silTodo(${is.id})">Sil</button>
        `;
        list.appendChild(li);
    });
};


ekranaCixar();