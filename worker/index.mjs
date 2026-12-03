const json = (data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname==='/api/visit'){
   if(request.method!=='POST')return json({error:'Method not allowed'},405);
   if(request.headers.get('Origin')!==url.origin)return json({error:'Forbidden'},403);
   if(!env.BUCKET)return json({error:'Statistics storage unavailable'},503);
   if(/bot|crawler|spider|headless/i.test(request.headers.get('User-Agent')||''))return json({recorded:false});
   // Only coarse location and minute-level time are persisted, never IP or identifiers.
   const cf=request.cf||{};
   const now=new Date(Math.floor(Date.now()/60000)*60000).toISOString();
   const record={country:String(cf.country||'Unknown').slice(0,80),city:String(cf.city||'').slice(0,100),time:now};
   const key='visits/'+String(9999999999999-Date.now()).padStart(13,'0')+'-'+crypto.randomUUID();
   await env.BUCKET.put(key,JSON.stringify(record),{customMetadata:record});
   return json({recorded:true});
  }
  if(url.pathname==='/api/visitors'){
   if(request.method!=='GET')return json({error:'Method not allowed'},405);
   if(!env.BUCKET)return json({error:'Statistics storage unavailable'},503);
   const listing=await env.BUCKET.list({prefix:'visits/',limit:1000,include:['customMetadata']});
   const rows=listing.objects.map(x=>x.customMetadata).filter(Boolean);
   const counts=new Map();for(const row of rows)counts.set(row.country,(counts.get(row.country)||0)+1);
   return json({count:rows.length,limit:1000,countries:[...counts].map(([country,count])=>({country,count})).sort((a,b)=>b.count-a.count),recent:rows.slice(0,6)});
  }
  if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405});
  const asset=ASSETS[url.pathname==='/'?'/index.html':url.pathname];
  if(!asset)return new Response('Not found',{status:404});
  const body=Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0));
  return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':asset[0],'Cache-Control':'public, max-age=60','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}});
 }
};
