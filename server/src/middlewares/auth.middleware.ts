import { auth } from "../lib/auth";

export const protect = async (req: any, res: any, next: any) => {
    const session = await auth.api.getSession({ headers: req.headers });
    
    if (!session) return res.status(401).json({ message: "Unauthorized" });
    req.user = session.user;
    next();
};