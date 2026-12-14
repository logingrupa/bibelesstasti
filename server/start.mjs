import {createServer} from 'node:http'
import {comicHandler} from './http.mjs'

const port=Number(process.env.PORT||3000)
const origin=process.env.PUBLIC_URL||'http://127.0.0.1:'+port
const server=createServer(comicHandler(origin))
server.listen(port,process.env.HOST||'127.0.0.1',()=>console.log(origin))
