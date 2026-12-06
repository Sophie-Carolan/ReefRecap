import { and, eq, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { reefSubmissions, reefVotes } from "@/db/schema";

export async function POST(request: Request, { params }: { params: Promise<{id:string}> }) {
  try {
    const {id} = await params;
    const {vote,voterId} = await request.json() as {vote?:"approve"|"check";voterId?:string};
    if (!voterId || !["approve","check"].includes(vote || "")) return Response.json({error:"Invalid review."},{status:400});
    const db=getDb();
    const prior=await db.select().from(reefVotes).where(and(eq(reefVotes.submissionId,id),eq(reefVotes.voterId,voterId))).limit(1);
    if(prior.length) return Response.json({error:"You have already reviewed this photo."},{status:409});
    await db.insert(reefVotes).values({submissionId:id,voterId,vote:vote!});
    await db.update(reefSubmissions).set(vote==="approve"?{approveVotes:sql`${reefSubmissions.approveVotes}+1`}:{checkVotes:sql`${reefSubmissions.checkVotes}+1`}).where(eq(reefSubmissions.id,id));
    const [row]=await db.select().from(reefSubmissions).where(eq(reefSubmissions.id,id)).limit(1);
    if(row && row.approveVotes>=2 && row.approveVotes>row.checkVotes) await db.update(reefSubmissions).set({status:"approved"}).where(eq(reefSubmissions.id,id));
    return Response.json({ok:true});
  } catch(error){console.error("reef vote failed",error);return Response.json({error:"Review could not be saved."},{status:500})}
}
