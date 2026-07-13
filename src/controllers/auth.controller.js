const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
/**
* - user register controller
* - POST /api/auth/register 
*/


async function userRegister(req, res) {
  const { email, password, name } = req.body
  
  const isUserExist = await userModel.findOne({email:email}).select("+password")
  
  if (isUserExist) {
    return res.status(422).json({
      message: "User already exists",
      status: "Failed"
    })
  }
  const user = await userModel.create({
    email,
    password,
    name
  })
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
  res.cookie("token", token)
  res.status(201).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name
    },
    token
  })
}
  
/**
 * - user login controller
 * - POST /api/auth/login
 */

async function userLoginController(req, res) {
  const { email, password } = req.body
  const user = await userModel.findone({ email })
  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    })
    
  }
  const isValidPassword = await user.comparePassword(password) 
  if (!isValidPassword) {
    return res.status(401).json({
      message: "Invalid credentials",
  
    })
  }
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "3d" })
  res.cookie("token", token)
  res.status(200).json({
    user: {
      _id: user._id,
      email: user.email,
      name: user.name
    },
    token
  })
}
/**
 * - User Logout Controller
 * - POST /api/auth/logout
  */
async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }



    await tokenBlackListModel.create({
        token: token
    })

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })

}
module.exports = { userRegisterController: userRegister, userLoginController }