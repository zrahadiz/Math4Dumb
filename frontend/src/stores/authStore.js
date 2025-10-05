import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('authStore', {
  state: () => ({
    token: null,
    username: null,
    email: null,
    createdAt: null,
    isLoggedIn: false,
    bookmarks: null,
    discussion: null,
    totalBookmarks: 0,
    totalDiscussion: 0
  }),

  actions: {
    async getToken() {
        try{
            const response = await axios.get('http://localhost:3000/', {withCredentials: true})
            if(response.data.payload.status_code == 200){
              this.token = response.data.payload.datas[0].userId
              this.username = response.data.payload.datas[0].username
              this.email = response.data.payload.datas[0].email
              this.createdAt = response.data.payload.datas[0].createdAt
              this.isLoggedIn = true
            }
        }catch (error){
            console.log(error)
        }
      },
      async getBookmarks(){
        try{
          const response = await axios.get('http://localhost:3000/bookmarks', {withCredentials: true})
          this.bookmarks = response.data.payload.datas
          this.totalBookmarks = Object.keys(this.bookmarks).length
        }catch(error){
          console.log(error)
        }
      },
      async getDiscussion(){
        try{
          const response = await axios.get('http://localhost:3000/discussion', {withCredentials: true})
          this.discussion = response.data.payload.datas
          this.totalDiscussion = Object.keys(this.discussion).length
        }catch(error){
          console.log(error)
        }
      },
  }
})
