import { DataTypes } from "sequelize"
import sequelize from "../config/db.js"
import { LeadSchema } from "./Lead.js";

export const userSchema = sequelize.define('userSchema',
    {
        Id:{
            type:DataTypes.INTEGER,
            primaryKey:true
        },
        FName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        LName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Email:{
            type:DataTypes.STRING,
            allowNull:false
        },
        Password:{
            type:DataTypes.TEXT,
            allowNull:false
        },
        Role:{
            type:DataTypes.ENUM('Admin,Staff'),
            defaultValue:'Admin'
        }
    }
);
userSchema.hasMany(LeadSchema, {
    foreignKey: 'AssignedTo'
});

LeadSchema.belongsTo(userSchema, {
    foreignKey: 'AssignedTo'
});