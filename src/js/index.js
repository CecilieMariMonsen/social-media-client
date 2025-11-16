import router from "./router/index.js";
import ui from "./ui/index.js";
import { corsRequest } from "./utils/cors.js";

ui();
router();

async function get() {
  try {
    const response = await corsRequest(
      "https://www.ceciliemmonsen.no/wp-json/wp/v2/posts",
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
}

async function getheding() {
  try {
    const response = await corsRequest(
      "https://www.ceciliemmonsen.no/wp-json/wp/v2/pages/265",
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching page:", error);
    throw error;
  }
}
