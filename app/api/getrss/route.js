import { NextResponse } from "next/server";
import axios from "axios";
import xml2js from "xml2js";

async function getRssFeed() {
  try {
    // Fetch the RSS feed
    const response = await axios.get(
      "https://www.voetbalprimeur.nl/feed/news.xml",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      },
    );

    //  console.log('RSS feed response:', response.data); // Log the raw XML response for debugging

    // Parse the XML
    const parser = new xml2js.Parser();
    const rssData = await parser.parseStringPromise(response.data);

    // Extract items
    const items = rssData.rss.channel[0].item;

    // Add image URL to each filtered item for easier access in React components
    const itemsWithImages = items.map((item) => {
      let imageUrl = null;

      // Extract image URL from enclosure if available
      // The structure from AT5.nl RSS feed: array of objects with '$' property containing the url
      if (
        item.enclosure &&
        Array.isArray(item.enclosure) &&
        item.enclosure.length > 0
      ) {
        const firstEnclosure = item.enclosure[0];

        // Check if the first enclosure has a '$' property with 'url'
        if (
          firstEnclosure &&
          typeof firstEnclosure === "object" &&
          firstEnclosure["$"] &&
          firstEnclosure["$"].url
        ) {
          imageUrl = firstEnclosure["$"].url;
        }
      }

      return {
        ...item,
        enclosure: imageUrl,
      };
    });
    // console.log('RSS feed parsed:', itemsWithImages);

    return itemsWithImages;
  } catch (error) {
    console.error("Error fetching or parsing RSS feed:", error);
    throw error;
  }
}

export async function GET() {
  try {
    const feed = await getRssFeed();
    // console.log('RSS feed response:', feed);
    return NextResponse.json(feed);
  } catch (error) {
    // console.error('Failed to serve RSS feed:', error);
    return NextResponse.json(
      { error: "Failed to fetch RSS feed" },
      { status: 500 },
    );
  }
}
