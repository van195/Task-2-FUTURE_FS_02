import { app } from "./app.js";
import sequelize from "./config/db.js";
import './models/index.js';

app.listen('8080',async()=>{

    try {
      await sequelize.authenticate();
      console.log('Connection has been established successfully.');

        // Inside your server startup function:
        await sequelize.authenticate();

        await sequelize.sync();

        console.log('Database synchronized!');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
    console.log('hey...., we are alive-.😁')
})