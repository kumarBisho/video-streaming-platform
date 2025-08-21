import express from 'express';
import cors from 'cors';
import multer from 'multer';
import {v4 as uuidv4} from 'uuid';
import path from 'path';
import fs from 'fs';
import { exec } from 'child_process';
import { stderr, stdout } from 'process';

const app = express()

// multer middleware for file uploads
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, 'uploads/')
    },
    filename: function(req, file, cb){
        // const uniqueSuffix = uuidv4() + '-' + Date.now();
        // cb(null, uniqueSuffix + '-' + file.originalname);
        cb(null, file.fieldname + '-' + uuidv4() + path.extname(file.originalname))
    }
})

// multer configuration
const upload = multer({storage: storage}) 


app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:8000, http://localhost:5173"],
    credentials: true
}))

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:5173");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
})

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use("/uploads", express.static("uploads"))


app.get('/', (req, res) =>{
    res.json({message: 'welcome to video streaming app'})
})

app.post('/upload', upload.single('file'), (req, res) => {
    // console.log(req.file);
    // if(!req.file){
    //     return res.status(400).json({error: 'No file uploaded'})
    // }
    // res.json({message: 'file uploaded successfully', file: req.file})


    const lessionId = uuidv4()
    const videoPath = req.file.path
    const outputpath = `uploads/courses/${lessionId}`
    const hlsPath = `${outputpath}/index.m3u8`
    console.log('hlsPath:', hlsPath)

    if(!fs.existsSync(outputpath)){
        fs.mkdirSync(outputpath, {recursive: true})
    }

    //ffmpedx command to convert video to HLS format
    const ffmpegCommand = `ffmpeg -i ${videoPath} -codec:v libx264 -codec:a aac -f hls -hls_time 10 -hls_playlist_type vod -hls_segment_filename "${outputpath}/segment%03d.ts" -start_number 0 ${hlsPath}`


    // this should not used in production grade code here 
    exec(ffmpegCommand, (error, stdout, stderr) => {
        if(error){
            console.error('Error during video conversion:', error)
            return res.status(500).json({error: 'Video conversion failed'})
        }
        console.log('stdout:', stdout)
        console.error('stderr:', stderr)

        const videoUrl = `http://localhost:8000/uploads/courses/${lessionId}/index.m3u8`

        res.json({
            message: 'Video uploaded and converted successfully',
            lessionId: lessionId,
            hlsPath: hlsPath,
            videoUrl: videoUrl,
        })
    })

})

app.listen(8000, () =>{
    console.log('server is running on port 8000')
})