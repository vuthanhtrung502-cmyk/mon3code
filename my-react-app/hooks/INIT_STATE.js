export const STATE = {
    cart: [],
    favourite: [],
    loading: false,
    permissions:[]
};
if(localStorage.getItem("state")){
    date = JSON.parse(localStorage.getItem("state"));
}

export const STATE = data;