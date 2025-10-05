<template>
  <div>
    <div v-for="item in discussion" :key="item" class="border rounded-lg px-5 py-3 m-5 font-quicksand">
      <h2 class="font-semibold">{{item.username}}</h2>
      <h2 class="text-sm">{{item.discussionGrade}}</h2>
      <hr>
      <p class="my-3">{{item.discussionContent}}</p>
    </div>
    <div class="flex flex-row items-center mx-5">
      <textarea id="postArea" name="postArea" type="text" placeholder="Berikan Jawaban..." v-model="respondContent" class="rounded w-3/4 h-10"></textarea>
      <button @click="postRespond" class="bg-emerald-200 w-1/4 rounded ml-1 border">Send</button>
    </div>
    <div v-for="item in respond" :key="item" class="border rounded-lg px-5 py-3 m-5 font-quicksand">
      <h2 class="font-semibold">{{item.username}}</h2>
      <h2 class="text-sm">{{item.createdAt}}</h2>
      <hr>
      <p class="my-3">{{item.respondContent}}</p>
    </div>
  </div>  
</template>

<script>
import {  v4 as uuidv4 } from 'uuid'
import axios from 'axios'
import PostingService from '../service/PostingService'

export default {
  data(){
    return{
      discussion: "",
      respond: "",
      discussionId: window.location.pathname.split("/")[2],
      respondContent: "",
    }
  },
  methods: {
    async getSelectedDiscussion(){
      try{
        const response = await axios.get('http://localhost:3000/selected-discussion', {params: { discussionId : this.discussionId}, withCredentials: true})
        this.discussion = response.data.payload.datas
        console.log(window.location)
      }catch(error){
          console.log(error)
      }
    },
    async postRespond(){
      try{
        const respondId = uuidv4().split("-")[1]
        const dates = new Date()
        const createdAt = `${dates.getFullYear()}-${dates.getMonth()}-${dates.getDate()}`
        await PostingService.respond({
            respondId: respondId,
            discussionId: this.discussionId,
            createdAt: createdAt,
            respondContent: this.respondContent
        }).catch(function (error){
          if(error.response){
            if(error.response.data.payload.datas == "Unauthorized"){
                alert("Unauthorized, Please login to use this service")
            }
          }
        })
        this.getSelectedRespond()
      }catch(error){
          console.log(error)
      }
    },
    async getSelectedRespond(){
      try{
        const response = await axios.get('http://localhost:3000/selected-respond', {params: { discussionId : this.discussionId }, withCredentials: true})
        this.respond = response.data.payload.datas
        console.log(this.respond)
      }catch(error){
          console.log(error)
      }
    }, 
  },
  mounted(){
    this.getSelectedDiscussion()
    this.getSelectedRespond()
  }
}
</script>

<style>

</style>