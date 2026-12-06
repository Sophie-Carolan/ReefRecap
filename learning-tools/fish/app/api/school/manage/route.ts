import { requireAdminApi } from "@/lib/server";
export async function POST(request:Request){const error=requireAdminApi(request);if(error)return error;return Response.json({ok:true});}
