const express = require("express");
const URL = require('./model/url');
const app = express();
const path = require("path");
const PORT = 8000;
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const {connectToAtlas} = require("./connect");
const staticRoute = require("./routes/staticRoute");
const urlRoute = require("./routes/url");
const userRoute = require("./routes/user");
const { checkForAuthentication, restrictTo } = require("./middleware/auth");

dotenv.config();


connectToAtlas(process.env.MONGO_URI);

app.set('view engine', 'ejs');
app.set('views', path.resolve("./views")); 


app.use(express.static(path.resolve("./views")));  


app.use(express.json());
app.use(express.urlencoded({ extended : false }));
app.use(cookieParser());
app.use(checkForAuthentication);


app.use('/user', userRoute);


app.use('/', staticRoute);
app.use('/url', restrictTo(["NORMAL"]), urlRoute);




app.get('/redirect/:shortId', async(req, res)=> {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId 
    },{
        $push: {
            visitCount: {
                timestamp: Date.now(),
            }
        },
    });

    res.redirect(entry.redirectUrl);
});




app.listen(PORT, ()=> console.log(`Server started on Port : ${PORT}`));