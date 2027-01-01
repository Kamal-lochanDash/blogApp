import conf from "../conf/conf.js";

import { Client,TablesDB, Storage, Query } from "appwrite";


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




}



const service=new Service();

export default service