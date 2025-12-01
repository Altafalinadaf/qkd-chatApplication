import express from "express";
const router = express.Router();

router.get("/count", (req,res)=>{
  res.json({ users:10, active:3 });
});

export default router;
