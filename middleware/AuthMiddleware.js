import jwt from 'jsonwebtoken';


export const AuthMiddleware = async (req,res,next)=>{
    
    const token = req.cookies.jwtToken;

    // || req.cookie.jwtToken||"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiVXNlciIsImlkIjoiNmIyOGYyNjRiZGM2OTc3NzE1MWU0YjQwIiwiaWF0IjoxNzk3ODY0MjE0LCJleHAiOjE3OTc4NjU0MTR9.-aJ3M_xsXdL9hy_gP2n_4HQkD1O_fNCdLRaLfsdfUVQ";
    
    if (!token) {
        return res.status(405).json({
            message:"UnAuthorized User,Login Please",
            success:false
        })
    }
     const secretkey = "##AnPra!2tap00!@shi$$suryawanshi_swi#&";

    try {
     const decodedToken = jwt.verify(token,secretkey)

      if (!decodedToken) {
        return res.json({
            message:"UnAuthorized Access,Login Please",
            success:false
        })
      }
       // console.log(decodedToken)

      req.user = decodedToken;
      next();

    } catch (error) {
        console.log("error while verifying Token :",error);
        return;
    }
}