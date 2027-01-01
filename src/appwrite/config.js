import conf from "../conf/conf.js";

import { Client,TablesDB, Storage, Query, ID } from "appwrite";


export class Service{
    client=new Client();
    tablesDB;
    bucket;

    constructor(){
        this.client
        .setEndpoint(conf.appwriteUrl)
        .setProject(conf.appwriteProjectId)

        this.tablesDB= new TablesDB(this.client)
        this.bucket= new Storage(this.client)
    }


    async createPost({title,slug,content,featuredImage,status,userId}){
        try {

            return await this.tablesDB.createRow({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteTableId,
                rowId:slug,
                data:{
                    title,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            })
            
        } catch (error) {
            console.log("Appwrite service :: createPost :: error",error)
        }
    }


    async updatePost(slug,{title,content,featuredImage,status}){
        try {
            return await this.tablesDB.updateRow({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteTableId,
                rowId:slug,
                data:{
                    title,
                    content,
                    featuredImage,
                    status
                }

            })
        } catch (error) {
            console.log("Apprite Service :: updatePost :: error :",error)
        }
    }


    async deletePost(slug){
        try {
            await this.tablesDB.deleteRow({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteTableId,
                rowId:slug
            })
            return true
        } catch (error) {
            console.log("Appwrite Service :: deletePost :: error :",error)
            return false;
        }
    }


    async getPost(slug){
        try {
            return await this.tablesDB.getRow({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteTableId,
                rowId:slug
            })
        } catch (error) {
            console.log("Appwrite Service :: getPost :: error :",error)
            return false
        }
    }


    async getAllPost(queries=[Query.equal("status","active")]){
        try {
            return await this.tablesDB.listRows({
                databaseId:conf.appwriteDatabaseId,
                tableId:conf.appwriteTableId,
                queries
            })
        } catch (error) {
            console.log("Appwrite Service :: getAllPost :: error :",error)
            return false;
        }
    }

    // file upload service

    async uploadFile(file){
        try {

            return await this.bucket.createFile({
                bucketId:conf.appwriteBucketId,
                fileId:ID.unique(),
                file
            })
            
        } catch (error) {
            console.log("Appwrite Service :: uploadFile :: error :",error)
            return false;
        }
    }


    async deleteFIle(fileId){
        try {
            await this.bucket.deleteFile({
                bucketId:conf.appwriteBucketId,
                fileId
            })
        } catch (error) {
            console.log("Appwrite Service :: deleteFile :: error :",error)
            return false;
        }
    }

    async filePreview(fileId){
        try {
            return this.bucket.getFilePreview({
                bucketId:conf.appwriteBucketId,
                fileId
            })
        } catch (error) {
            console.log("Appwrite Service :: filePreview :: error :",error)
            return false;
        }
    }




}



const service=new Service();

export default service