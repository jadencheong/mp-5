import { redirect } from "next/navigation";
import getCollection, { LINKS_COLLECTION } from "@/db";

// Next.js passes URL segment as 'params.alias' automatically
// e.g. /banana > params.alis === "banana"
type Props = {
    params: Promise<{ alias: string }>;
};

export default async function AliasPage({ params }: Props) {
    const { alias } = await params;

    // look up alias in MongoDB
    const collection = await getCollection(LINKS_COLLECTION);
    const link = await collection.findOne({ alias });


    // if alias doesn't exist in DB --> send to home page
    if (!link) {
        redirect("/");
    }

    // otherwise, redirect to original URL
    redirect(link.url);
}
