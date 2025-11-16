const PROXY_URL = "https://api.allorigins.win/get?url=";

export function corsRequest(url) {
  return fetch(PROXY_URL + encodeURIComponent(url))
    .then((response) => response.json())
    .then((data) => ({
      json: () => Promise.resolve(JSON.parse(data.contents)),
    }));
}
