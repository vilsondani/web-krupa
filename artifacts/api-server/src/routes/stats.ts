import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.get("/stats", (_req, res) => {
  res.json({
    years: "18+",
    clients: "1000+",
    projects: "5000+",
    support: "24/7",
  });
});

export default router;
