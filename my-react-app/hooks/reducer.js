export const ACTION = {
    UPDATE_CART: "UPDATE_CART",
    UPDATE_FAVOURITE: "UPDATE_FAVORITE",
    LOADING: "LOADING",
    HIDE_LOADING: "HIDE_LOADING"
}

export default reducer = (state,action)=>{
    switch(action,type){
        case ACTION.UPDATE_CART: return {...state,cart:action.payload};
        case ACTION.LOADING: return {...state,loading:true};
        case ACTION.HIDE_LOADING: return {...state,loading:false;}
    }
}