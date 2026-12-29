import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"
import { userSchema } from "./User.js";
export const FollowUp = sequelize.define('followUp',
    {
        Id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement: true
        },
        LeadId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        UserId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        Note:{
            type:DataTypes.TEXT,
            allowNull:false
        }
        
    }
);
