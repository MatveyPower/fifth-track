import {env} from 'cloudflare:workers'
const answers=['6184','2317','472','315','воронов','25','1']
export async function POST(req:Request){
 const fail=(msg:string)=>Response.json({error:msg})
 const db=env.DB!
 let {id,key,op,value,step}=await req.json() as any
 if(!/^[a-f0-9]{32}$/.test(key)||typeof key!=='string')return fail('Не удалось проверить ключ')
 const now=Date.now()
 if(op==='new'){
 await db.prepare('DELETE FROM rooms WHERE expires<?').bind(now).run()
 id=Array.from(crypto.getRandomValues(new Uint8Array(7)),x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('')
 await db.prepare('INSERT INTO rooms(id,a,expires) VALUES(?,?,?)').bind(id,key,now+86400000).run()
 }
 if(!/^[A-Z2-9]{7}$/.test(id))return fail('Нужны семь знаков кода')
 if(op==='join')await db.prepare('UPDATE rooms SET b=? WHERE id=? AND b IS NULL AND a<>?').bind(key,id,key).run()
 const read=()=>db.prepare('SELECT * FROM rooms WHERE id=? AND expires>?').bind(id,now).first<any>()
 let row=await read()
 if(!row)return fail('Комната не найдена или прошли сутки')
 const role=row.a===key?0:row.b===key?1:-1
 if(role===-1)return fail('Комната занята. Вернитесь в исходный браузер')
 if(op==='act'&&row.step===step){
 if(!row.b||role!==step%2||step>=answers.length)return fail('Сейчас ход напарника')
 if(value!==answers[step]&&!(step===6&&value==='2'))return fail('Не сходится. Сверьте улики ещё раз.')
 await db.prepare('UPDATE rooms SET step=? WHERE id=? AND step=?').bind(step===6&&value==='2'?8:step+1,id,step).run()
 row=await read()
 }
 return Response.json({id,role,step:row.step,paired:!!row.b})
}
