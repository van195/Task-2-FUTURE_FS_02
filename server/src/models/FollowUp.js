import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"
import { userSchema } from "./User.js";
export const FollowUp = sequelize.define('followUp',
    {
        Id:{
            type:DataTypes.INTEGER,
            primaryKey:true
        },
        LeadId:{
            type:DataTypes.INTEGER,
            allowNull:false
        },
        UserId:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Note:{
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
userSchema.hasMany(FollowUp, {
    foreignKey: 'UserId'
});

FollowUp.belongsTo(userSchema, {
    foreignKey: 'UserId'
});