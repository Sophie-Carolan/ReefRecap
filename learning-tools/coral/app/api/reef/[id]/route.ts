import { isOwner } from "@/lib/owner";
import { env } from "cloudflare:workers";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { reefSubmissions } from "@/db/schema";

const allowed=isOwner;
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){
 if(!allowed(request)) return Response.json({error:"Owner sign-in required."},{status:401});
 const {id}=await params; const body=await request.json() as {status?:string};
 if(body.status!=="approved"&&body.status!=="pending") return Response.json({error:"Invalid status."},{status:400});
 await getDb().update(reefSubmissions).set({status:body.status}).where(eq(reefSubmissions.id,id));
 return Response.json({ok:true});
}
export async function DELETE(request:Request,{params}:{params:Promise<{id:string}>}){
 if(!allowed(request)) return Response.json({error:"Owner sign-in required."},{status:401});
 const {id}=await params; const db=getDb();
 const [row]=await db.select().from(reefSubmissions).where(eq(reefSubmissions.id,id)).limit(1);
 if(!row) return Response.json({error:"Not found."},{status:404});
 if(env.BUCKET) await env.BUCKET.delete(row.objectKey);
 await db.delete(reefSubmissions).where(eq(reefSubmissions.id,id));
 return Response.json({ok:true});
}
