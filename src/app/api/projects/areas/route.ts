import { readDBProjects } from "@/utils/dataHandler"

export const dynamic = 'force-static';

export function GET() {
    const {areas, data} = readDBProjects();

    return Response.json(areas);
}