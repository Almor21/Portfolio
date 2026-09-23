import { readDBSkills } from "@/utils/dataHandler"

export const dynamic = 'force-static';

export function GET() {
    const {categories, areas, data} = readDBSkills();

    return Response.json(categories);
}