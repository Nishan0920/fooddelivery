import { createContext,useContext,useReducer } from "react";
const CartStateContext = createContext()
const CartDispatchContext = createContext()
const Reducer = (state,action)=>{
   switch(action.type){
    case "ADD":
        return [...state,
            {
                id : action.id,
                name : action.name,
                price : action.price,
                size : action.size,
                qty : action.qty
            }
        ]
    case "REMOVE":
        const newArray =[...state]
        newArray.splice(action.index,1)
        return newArray
    default : 
      console.log("Error in reducer")
      return state    
   }
}
export const Cartprovider = ({children})=>{
    const [state,dispatch] = useReducer(Reducer,[])
    return(
        <CartDispatchContext.Provider value={dispatch}>
            <CartStateContext.Provider value={state}>
                {children}
            </CartStateContext.Provider>
        </CartDispatchContext.Provider>
    )
}
export const useCart = ()=>useContext(CartStateContext)
export const useDispatch = ()=> useContext(CartDispatchContext)