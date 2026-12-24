const SHEET="1rb7CKNEbPuwT6Wqjx1wuxQqioRx5u8yusoixtj5CzAw";
const u=(s,r)=>"https://docs.google.com/spreadsheets/d/"+SHEET+"/gviz/tq?tqx=out:csv&headers=0&sheet="+encodeURIComponent(s)+"&range="+r;
module.exports=async(req,res)=>{
try{
const [a,b]=await Promise.all([fetch(u("Özet","D14:D16")).then(r=>r.text()),fetch(u("Grafikler","A23:G142")).then(r=>r.text())]);
res.setHeader("Cache-Control","s-maxage=30, stale-while-revalidate=60");
res.setHeader("Content-Type","application/json; charset=utf-8");
res.status(200).send(JSON.stringify({ozet:a,grafik:b}));
}catch(e){res.status(502).json({error:String(e)})}
};
