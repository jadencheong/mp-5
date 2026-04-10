"use server";

import getCollection, { LINKS_COLLECTION } from "@/db";

export type LinkProps = {
    alias: string;
    url: string;
};

// shape of what we return back to the form after submission
// 3 possible outcomes
// 1. success
// 2. name alr taken (alias)
// 3. not a valid URL
export type CreateLinkResult =
    | { success: true; alias: string }
    | { success: false; error: string };

export default async function createLink(
    alias: string,
    url: string
): Promise<CreateLinkResult> {

    if (alias.includes(" ")) {
        return { success: false, error: "Alias cannot contain spaces" };
    }

    try {
        new URL(url);
    } catch {
        return { success: false, error: "Please enter a valid URL."};
    }

    const collection = await getCollection(LINKS_COLLECTION);
    const existing = await collection.findOne({ alias });

    if (existing) {
        return { success: false, error: "That alias is already taken."};
    }

    await collection.insertOne({ alias, url });

    return { success: true, alias };
}