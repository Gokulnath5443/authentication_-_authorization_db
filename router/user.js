let express=require("express")
let router=express.Router()
let bcrypt=require("bcrypt")
let conn=require("../connection/db")



// ---------------------------sign up page code ------------------------------------

router.post("/users/post", (req, resu) => {
  bcrypt.hash(req.body.password, 10, (err, hashPassword) => {
    if (err) throw err;
    conn.query(
      `INSERT INTO users(name,email,password) VALUES('${req.body.name}','${req.body.email}','${hashPassword}')`,
      (err, res) => {
        if (err){
          return resu.send({
            success:false,
            message:"Email already exists"
          })
        }
        let idd=res.insertId
        conn.query(`INSERT INTO user_role(user_id,role)VALUES(${idd},"user")`,(err,resp)=>{
            if (err)throw err
            resu.send({
    success: true,
    message: "User registered successfully"
});
        })
      },
    );
  });
});



// ---------------------login page code ------------------------------------------


router.post("/post/user/login",(req,resu)=>{
    conn.query(`SELECT u.id ,u.name, u.password,u.email,ur.role FROM users u JOIN user_role ur ON ur.user_id = u.id WHERE u.email ='${req.body.email}'`,(err,res)=>{
    if (err) throw err;
    if (res.length === 0) {
    return resu.send({success:false,message:"invalid email"});
   }
      bcrypt.compare(req.body.password,res[0].password,(err,isMatch)=>{
        if (err) throw err;
        if(isMatch){
          resu.send({success:true,message:"login successful",user:res[0].id,role:res[0].role})
        }
        else{
           resu.send({success:false,message:"invalid password"})
        }
      })
    })
})



module.exports = router;