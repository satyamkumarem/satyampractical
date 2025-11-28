// Web Scrapping using Node js and Cherio Request
// npm install cherio
// npm install request
const express = require('express');
const app = express();
const port = 3000;
const ejs = require('ejs'); // Correct
const path = require('path');


app.set('view engine', 'ejs'); // Set the view engine to EJS for templating
app.set('views', path.join(__dirname));



const fs = require('fs');

const imageLinks = fs.readFileSync('ImagesLink.txt', 'utf-8').split('\n');

app.get('/', (req, res) => {
  res.render('index', { imageLinks }); // Pass the image links to the view
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


// Imports 
const cherio = require('cherio');
const request = require('request');

// Create a Write Stream 
var WriteStream  = fs.createWriteStream("ImagesLink.txt", "UTF-8");



request('https://www.slideshare.net/AnushkaRai4/physical-education-practical-file-class-12th', (err, resp, html)=>{

    if(!err && resp.statusCode == 200){
        console.log("Request was success ");

        // Define Cherio or $ Object 
        const $ = cherio.load(html);

        $("img").each((index, image)=>{

            var img = $(image).attr('src');
            WriteStream.write(img);
            WriteStream.write("\n");
        });

    }else{
        console.log("Request Failed ");
    }

});


