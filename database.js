const {createPool

}=require ('mysql')
const pool = createPool({
    host:'localhost',
    user:'root',
    password:'root',
    database:'database',
    connectionLimit:10
})
pool.query('select omaz from fo_tabla',(err,results,fields)=>{
    if(err){
        return console.error('Hiba a lekérdezés során:', err);
        
    }
    return console.log('Lekérdezés eredménye:', results);
})
module.exports=pool;
//asdasd