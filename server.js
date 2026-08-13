const express = require("express");
const fs = require("fs");
const path = require("path");
const morgan = require("morgan");

const app = express();

const PORT = 3000;


/* =====================================================
   MIDDLEWARE
===================================================== */

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


/* =====================================================
   LOG FILE
===================================================== */

const accessLogStream = fs.createWriteStream(

    path.join(__dirname, "access.log"),

    {
        flags: "a"
    }

);


app.use(
    morgan("combined", {
        stream: accessLogStream
    })
);


/* =====================================================
   STATIC WEBSITE FILES
===================================================== */

app.use(express.static(__dirname));


/* =====================================================
   HOME PAGE
===================================================== */

app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "index.html")
    );

});


/* =====================================================
   SUBSCRIBERS FILE
===================================================== */

const subscribersFile =
    path.join(__dirname, "subscribers.json");


/* Create subscribers file if it doesn't exist */

if (!fs.existsSync(subscribersFile)) {

    fs.writeFileSync(
        subscribersFile,
        "[]"
    );

}


/* =====================================================
   SUBSCRIBE API
===================================================== */

app.post("/subscribe", (req, res) => {


    const {
        name,
        email
    } = req.body;


    /* Validate input */

    if (!name || !email) {

        return res.status(400).json({

            message:
                "Please provide your name and email address."

        });

    }


    /* Read existing subscribers */

    let subscribers = [];


    try {

        subscribers =
            JSON.parse(
                fs.readFileSync(
                    subscribersFile,
                    "utf8"
                )
            );

    } catch (error) {

        subscribers = [];

    }


    /* Check duplicate email */

    const existing =
        subscribers.find(

            subscriber =>
                subscriber.email.toLowerCase()
                === email.toLowerCase()

        );


    if (existing) {

        return res.status(409).json({

            message:
                "This email is already subscribed."

        });

    }


    /* Create subscriber */

    const subscriber = {

        id: subscribers.length + 1,

        name: name,

        email: email,

        subscribedAt:
            new Date().toISOString()

    };


    /* Add subscriber */

    subscribers.push(subscriber);


    /* Save file */

    fs.writeFileSync(

        subscribersFile,

        JSON.stringify(
            subscribers,
            null,
            2
        )

    );


    /* Send response */

    res.status(201).json({

        message:
            "Thank you! You are now subscribed to NewsWave."

    });

});


/* =====================================================
   NEWS API
===================================================== */

app.get("/api/news", (req, res) => {


    const news = [

        {
            id: 1,

            category: "Technology",

            title:
                "Artificial Intelligence Is Changing How We Live and Work",

            url:
                "/article1.html"

        },


        {
            id: 2,

            category: "Sports",

            title:
                "India's Sports Stars Shine on the Global Stage",

            url:
                "/article2.html"

        },


        {
            id: 3,

            category: "Lifestyle",

            title:
                "Healthy Lifestyle Trends People Are Embracing in 2026",

            url:
                "/article3.html"

        }

    ];


    res.json({

        success: true,

        count: news.length,

        articles: news

    });

});


/* =====================================================
   HEALTH CHECK
===================================================== */

app.get("/api/health", (req, res) => {

    res.json({

        status: "online",

        website: "NewsWave",

        time: new Date().toISOString()

    });

});


/* =====================================================
   404 PAGE
===================================================== */

app.use((req, res) => {

    res.status(404).send(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>404 — NewsWave</title>

            <link
                rel="stylesheet"
                href="/style.css"
            >

        </head>

        <body>

            <main class="form">

                <div class="formbox">

                    <span class="eyebrow">
                        ERROR 404
                    </span>

                    <h1>
                        Page not found
                    </h1>

                    <p>
                        Sorry, the page you are looking
                        for does not exist.
                    </p>

                    <a
                        href="/"
                        class="btn"
                    >
                        Back to NewsWave
                    </a>

                </div>

            </main>

        </body>

        </html>

    `);

});


/* =====================================================
   START SERVER
===================================================== */

app.listen(PORT, () => {

    console.log(
        `NewsWave is running at http://localhost:${PORT}`
    );

});