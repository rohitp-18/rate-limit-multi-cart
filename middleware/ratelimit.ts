import expressAsyncHandler from "express-async-handler";
import ErrorHandler from "../utils/ErrorHandler.js";
import User from "../model/userModel.js";



const rateLimit = expressAsyncHandler(async (req, res, next) => {
  const lastCommits = req.user.lastCommits;
  console.log(new Date())

  if (lastCommits.length < 5) {
    await User.findByIdAndUpdate(req.user._id, { $push: { lastCommits: new Date(Date.now()) } })
    next();
  }

  const currDate = new Date(Date.now()).getTime();
  const lastFif = new Date(lastCommits[lastCommits.length - 5]).getTime() || 0;

  if ((currDate - lastFif) < 60000) {
    return next(new ErrorHandler("too many requests", 429))
  }

  await User.findByIdAndUpdate(req.user._id, { $push: { lastCommits: { $each: [new Date(Date.now())], $slice: -6 } } })
  next()
})

export default rateLimit