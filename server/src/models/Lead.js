import { DataTypes } from "sequelize"
import sequelize from "../config/db"
import { FollowUp } from "./FollowUp.js";

export const LeadSchema = sequelize.define('leadSchema',
    {
        Id:{
            type:DataTypes.INTEGER,
            primaryKey:true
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
            type:DataTypes.STRING,
            allowNull:false
        },
        Status:{
            type:DataTypes.STRING,
            allowNull:false
        },
        AssignedTo:{
            type:DataTypes.ENUM('new','contacted','converted'),
            defaultValue:'new',
            allowNull:false
        }
        
    }
);
LeadSchema.hasMany(FollowUp, {
    foreignKey: 'LeadId'
});

FollowUp.belongsTo(LeadSchema, {
    foreignKey: 'LeadId'
});