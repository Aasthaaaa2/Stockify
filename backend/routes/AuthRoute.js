const { Signup,Login,Logout } = require("../controllers/AuthController");
const { userVerification } = require("../middleware/AuthMiddleware");
const router = require("express").Router();

router.post("/signup", Signup);
router.post('/login', Login);
router.get('/verify',userVerification);
router.get('/logout',Logout);

module.exports = router;