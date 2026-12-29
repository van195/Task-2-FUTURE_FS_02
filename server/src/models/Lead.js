import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"

export const LeadSchema = sequelize.define('leadSchema',
    {
        Id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement: true
        },
        Name:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Email:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Phone:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        Company:{
            type:DataTypes.STRING,
            allowNull:true
        },
        Subject:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Message:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        Status:{
            type:DataTypes.ENUM('new','contacted','converted'),
            allowNull:false,
            defaultValue:'new'
        },
        AssignedTo:{
            type:DataTypes.INTEGER,
            allowNull:true
        }
        
    }
);
