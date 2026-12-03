import {createcontext, usecontext} from "react"

export const Todocontext = createcontext({
    todos :[
        {
        id : 1,
        todo : "todomsg",
        completed : false,
        }
    ],
    addtodo : (todo) => {},
    updatetodo : (todo, id) => {},
    deletetodo : (id) => {},
    toggleCompletetodo : (id) => {},

})

export default useTodo = () =>{
    return usecontext(Todocontext)
}

export const Todoprovider = Todocontext.Provider
