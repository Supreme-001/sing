const jwt = require("jsonwebtoken")
const verifyAuth = (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1]
    ?req.headers["authorization"]?.split(" ")[1]
    :req.headers["authorization"]?.split(" ")[0]



    
    try {
    
    jwt.verify(token, process.env.JWT_SECRET, function(err,decoded){
        console.log(token);
        
        if(err){
            res.status(401).send({
                message:"user unauthorized"
            })
            return
        }
        req.user=decoded
        console.log(decoded);
        next()
        
    })
    } catch (error) {
        console.log(error);
        res.status(401).send({
                message:"user unauthorized"
            })
    }
};

module.exports = verifyAuth