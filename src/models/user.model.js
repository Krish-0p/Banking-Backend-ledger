const mongoose = require("mongoose");
const { unlink, use } = require("../app");

const userSchema = mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required for creating a user"],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please use a valid email address"],
    unique: [true, "Email already exists"]
  },
  name: {
    type: String,
    required: [true, "Name is required for creating a user"]
  },
  password: {
    type: String,
    required: [true, "Password is required for creating a user"],
    minlength: [8, "Password must be at least 8 characters long"],
    select: false
  },
  systemUser: {
          type: Boolean,
          default: false,
          immutable: true,
          select: false
      }
   
});
 timestamp:true
userSchema.pre("save",async function () {
  if (!this.isModified("password")){
    return 
  }
  const hash = await bcrypt.hash(this.password, 10)
  this.password = hash;
  return 
  
});
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
}

const userModel = mongoose.model("user", userSchema)

module.exports = userModel 