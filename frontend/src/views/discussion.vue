<template>
    <div>
        <div class="border m-5 p-5 font-quicksand space-y-3">
            <h2 for="postArea" class="font-semibold text-lg truncate">Ajukan Kebingunganmu</h2>
            <textarea id="postArea" name="postArea" v-model="postContent" class="rounded w-full h-32"></textarea><br>
            <select v-model="gradeOption" class="w-2/5 sm:w-56 truncate">
                <option selected disabled hidden>Pilih Tingkatan Kelas</option>
                <option>Sekolah Dasar</option>
                <option>Sekolah Menengah Pertama</option>
                <option>Sekolah Menengah Atas</option>
            </select><br>
            <button @click="postDiscussion" class="bg-emerald-600 rounded-lg text-white font-bold text-xs sm:text-md p-2 w-auto sm:w-44">Post Pertanyaanmu</button>
        </div>
        <div v-for="item in authStore.discussion" :key="item" class="border rounded-lg px-5 py-3 m-5 font-quicksand">
            <h2 class="font-semibold">{{item.username}}</h2>
            <h2 class="text-sm">{{item.discussionGrade}}</h2>
            <hr>
            <p class="mt-3">{{item.discussionContent}}</p>
            <div class="flex justify-end my-3">
                <router-link :to="{ name: 'discussionId', params:{ postId: item.discussionId}}" class="bg-emerald-200 rounded p-1.5 text-sm">Jawab</router-link>
            </div>
        </div>
    </div>
</template>

<script>
import { useAuthStore } from '../stores/authStore'
import {  v4 as uuidv4 } from 'uuid'
import axios from 'axios'
import PostingService from '../service/PostingService'

export default {
    data(){
        return{
            authStore: useAuthStore(),
            postContent: "",
            gradeOption: "Pilih Tingkatan Kelas",
            discussion: "",
        }
    },
    methods: {
        async postDiscussion(){
            try{
                const discussionId = uuidv4().split("-")[1]
                await PostingService.discussion({
                    discussionId: discussionId,
                    discussionGrade: this.gradeOption,
                    discussionContent: this.postContent
                }).catch(function (error){
                    if(error.response){
                        if(error.response.data.payload.datas == "Unauthorized"){
                            alert("Unauthorized, Please login to use this service")
                        }
                    }
                    
                })
                this.authStore.getDiscussion()
            }catch(error){
                console.log(error)
            }
        },
    },
}
</script>

<style>

</style>