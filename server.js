const http=require('node:http'),fs=require('node:fs'),os=require('node:os'),crypto=require('node:crypto'),QR=require('./QRCode')
const rooms=new Map(), answers=['6184','2317','472','315','воронов','25','1']
function play({op,id,key,step,value}){
 if(typeof key!=='string'||!/^[a-f0-9]{32}$/.test(key))return {error:'Неверный ключ'}
 if(op==='new'){
 do{id=Array.from(crypto.randomBytes(7),x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('')}while(rooms.has(id))
 rooms.set(id,{keys:[key],step:0})
 }
 const room=rooms.get(id)
 if(!room)return {error:'Нет такой комнаты. Проверьте код.'}
 if(op==='join'&&room.keys.length===1&&room.keys[0]!==key)room.keys.push(key)
 const role=room.keys.indexOf(key),paired=room.keys.length===2
 if(role<0)return {error:'Комната уже занята'}
 if(op==='act'&&step===room.step){
 if(!paired||step%2!==role||step>6)return {error:'Подождите напарника'}
 if(value!==answers[step]&&!(step===6&&value==='2'))return {error:'Не сходится. Сверьте улики ещё раз.'}
 room.step+=step===6&&value==='2'?2:1
 }
 return {id,role,paired,step:room.step}
}
const page='<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Пятый путь</title><link rel="stylesheet" href="/globals.css"><main id="root"></main><script src="/play.js"></script></html>'
const port=Number(process.env.PORT)||8715
let network={}
try{network=os.networkInterfaces()}catch{}
const urls=Object.values(network).flat().filter(a=>a.family==='IPv4'&&!a.internal&&/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>'http://'+a.address+':'+port)
if(!urls.length)urls.push("http://127.0.0.1:"+port)
function qr(url){
 const q=new QR(-1,1);q.addData(url);q.make()
 const n=q.getModuleCount();let paths=''
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))paths+='M'+j+' '+i+'h1v1h-1z'
 return '<div><svg style="width:244px" viewBox="-4 -4 '+(n+8)+' '+(n+8)+'"><rect x="-4" y="-4" width="100%" height="100%" fill="white"/><path d="'+paths+'"/></svg>'+url+'</div>'
}
const files={'/':page,'/play.js':fs.readFileSync(__dirname+'/play.js'),'/globals.css':fs.readFileSync(__dirname+'/globals.css')}
http.createServer(async(req,res)=>{
 const path=req.url.split('?')[0];res.setHeader('Cache-Control','no-store')
 if(path==='/api'&&req.method==='POST'){
 res.setHeader('Content-Type','application/json')
 if(req.headers['content-type']!=='application/json')return res.end('{}')
 try{let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>1500)throw Error()}return res.end(JSON.stringify(play(JSON.parse(raw))))}catch{return res.end('{}')}
 }
 res.setHeader('Content-Type',(path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html')+';charset=utf-8')
 if(path==='/start')return res.end('<meta charset=utf-8><title>Пятый путь</title><body style="background:#071219;color:white;font:18px Arial;text-align:center;padding:50px"><h1>Пятый путь</h1><p>Оба телефона в той же сети Wi-Fi, что и Mac. Сканируйте один и тот же код.</p><center>'+urls.map(qr).join('<br>')+'</center><p>Один создаёт партию, второй вводит полученный код.</p><a style="color:#ffbb70" href="/">Играть на компьютере</a></body>')
 if(!Object.hasOwn(files,path)){res.statusCode=404;return res.end()}
 res.end(files[path])
}).listen(port,'0.0.0.0',()=>{console.log('Пятый путь • оставьте терминал открытым. Остановка Ctrl+C',urls,'QR: http://localhost:'+port+'/start');if(process.platform==='darwin')require('node:child_process').spawn('open',['http://localhost:'+port+'/start'])})
