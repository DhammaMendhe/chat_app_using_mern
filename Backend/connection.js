const mongoose = require('mongoose')
MONGO_URI = 'mongodb+srv://send2dhammadipmendhe:CsVqDvk5Zbzaqw0o@cluster0.ke16gtv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'


const connection  = async ()=>{

await mongoose.connect(MONGO_URI,{
    

    }).then(() => {
            console.log("connected sucessfully to database...");
        })

        .catch((error) => {
            console.log(error);
        })

};



module.exports = connection

