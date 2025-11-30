import { Metadata } from "next"
import CollectionPage, { sampleCollection } from "@modules/collections/templates/CollectionPage"

export const metadata: Metadata = {
  title: "Collection Page Test - AuraVapour",
  description: "Testing the collection page component with sample data.",
}

export default function TestCollectionPage() {
  return <CollectionPage collection={sampleCollection} />
}

