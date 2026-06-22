import type {userType} from "../models/user";


let currentUser: userType;


const setCurrentUserState = (user: userType) => {
    currentUser = user;
}
const getCurrentUserState = () => {
    return currentUser;
}
export {
    getCurrentUserState,
    setCurrentUserState,
}