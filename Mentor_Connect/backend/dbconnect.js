const { Pool } = require('pg');
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'mentor',
  password: 'root',
  port: 5432,
});

async function selectQuery(){
await pool.query('SELECT * FROM USERS',(err,res)=>
{
    if(err)
        console.log(err)
    console.table(res.rows)
})

}

async function insertQuery(values){
    console.log("hello")
    sql = "INSERT INTO USERS(NAME , EMAIL , DOB , PASSWORD , PROFESSION) VALUES($1 , $2 , $3 , $4 , $5)";
    console.log("World")
    await pool.query(sql,values,(err,result)=>
        {
            if(err){
                console.log("Error occured",err.message)
        }   
            else    
                console.log("Record Inserted Succesfully")

        })
 
    }

async function deleteQuery(email)
{
    sql = "DELETE FROM USERS WHERE EMAIL = $1"
    await pool.query(sql , [email] ,(err)=>
    {
        if(err)
            console.log(err.message)
        else
            console.log("Record Deleted Succesfully deleted \n")
    return;
    })
}


async function updateQuery(email , password)
{
    sql = "UPDATE USERS SET PASSWORD = $1 WHERE EMAIL = $2"
   await pool.query(sql,[password,email], (err)=>
    {
        if(err)
            console.log(err.message)
        else
            console.log("Record Updated Successfully")
    })
}

async function logIn(email , password)
    {
         sql = "SELECT * FROM USERS WHERE EMAIL = $1 AND PASSWORD = $2"
        await pool.query(sql,[email,password],(err,result)=>
        {
                if(result.rows.length > 0)
                    console.log("Login Succesful ",result.rows[0].email)
                else
                    console.log("invalid email or password")
        })
    }

// logIn('parth@gmail.com','mentoruser@7972')

module.exports = {
    pool
}
//comments