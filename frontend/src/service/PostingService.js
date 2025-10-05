import Api from "./api";

export default{
    changeEmail (data){
        return Api().post('change-email', data)
    },
    changePassword (data){
        return Api().post('change-password', data)
    },
    changeUsername (data){
        return Api().post('change-username', data)
    },
    bookmarks (data){
        return Api().post('bookmarks', data)
    },
    discussion (data){
        return Api().post('discussion', data)
    },
    respond (data){
        return Api().post('respond', data)
    },
}