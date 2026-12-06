export function isOwner(request:Request){return request.headers.get("oai-authenticated-user-email")?.toLowerCase()==="s.carolan1@newcastle.ac.uk";}
