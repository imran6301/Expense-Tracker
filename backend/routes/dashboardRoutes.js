const express=require("express");
const{
    getDashboardData
}=require("../controllers/dashboardController");
const {Protect}=require("../middleware/authMiddleware");

const router =express.Router();

router.get("/",Protect,getDashboardData);

module.exports=router;